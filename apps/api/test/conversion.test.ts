import { readFile, readdir, rm, stat, mkdir, utimes } from 'node:fs/promises';
import path from 'node:path';

import type { FastifyInstance } from 'fastify';
import sharp from 'sharp';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { convert, form, png, pngFile, resultOf, testApp, waitForJob } from './helpers.ts';

const HEIC = path.resolve(import.meta.dirname, '../../web/e2e/fixtures/sunset.heic');
const isWebp = (b: Buffer) =>
  b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP';

/**
 * The conversion flow, run against the in-process queue, and against BullMQ when a Redis URL
 * is given for tests (CI): same behaviour expected from both drivers.
 */
const drivers: Array<{ name: string; vars: Record<string, string> }> = [
  { name: 'memory queue', vars: {} },
  ...(process.env.REDIS_URL_TEST
    ? [{ name: 'BullMQ queue', vars: { REDIS_URL: process.env.REDIS_URL_TEST } }]
    : []),
];

for (const driver of drivers) {
  describe(`conversion flow (${driver.name})`, () => {
    let app: FastifyInstance;
    let dir: string;
    let clock: { now: number };

    beforeAll(async () => {
      ({ app, dir, clock } = await testApp(
        { ...driver.vars, FREE_DAILY_QUOTA: '1000', RATE_LIMIT_PER_MINUTE: '1000' },
        `test-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      ));
    });
    afterAll(async () => {
      await app.close();
    });

    it('converts PNG to WebP, serves it once signed, and deletes the input right away', async () => {
      const res = await convert(app, 'webp', await pngFile(), { quality: 70 });
      expect(res.statusCode).toBe(202);
      const { jobId, expiresAt } = res.json<{ jobId: string; expiresAt: string }>();
      expect(new Date(expiresAt).getTime()).toBe(clock.now + 3600_000);

      const job = await waitForJob(app, jobId);
      expect(job).toMatchObject({
        id: jobId,
        status: 'done',
        progress: 100,
        result: { format: 'webp', width: 64, height: 48 },
      });
      expect(await readdir(path.join(dir, jobId))).toEqual(['output.webp']);

      const file = await app.inject({ method: 'GET', url: resultOf(job).url });
      expect(file.statusCode).toBe(200);
      expect(file.headers['content-type']).toBe('image/webp');
      expect(file.headers['content-disposition']).toBe('attachment; filename="imgalchemy.webp"');
      expect(file.headers['cache-control']).toBe('private, no-store');
      expect(isWebp(file.rawPayload)).toBe(true);
      expect(file.rawPayload.length).toBe(resultOf(job).size);
    });

    it('streams the job status as server-sent events', async () => {
      const { jobId } = (await convert(app, 'jpg', await pngFile())).json<{ jobId: string }>();
      const res = await app.inject({
        method: 'GET',
        url: `/v1/jobs/${jobId}/events`,
        headers: { origin: 'http://localhost:3000' },
      });
      expect(res.headers['content-type']).toBe('text/event-stream; charset=utf-8');
      expect(res.headers['access-control-allow-origin']).toBe('http://localhost:3000');
      const events = res.body
        .split('\n\n')
        .filter((e) => e.startsWith('event: status'))
        .map((e) => JSON.parse(e.split('data: ')[1] ?? '{}'));
      expect(events.at(-1)).toMatchObject({ status: 'done', result: { format: 'jpg' } });
    });

    it('deletes a job and its files on request ("Delete my file now")', async () => {
      const { jobId } = (await convert(app, 'png', await pngFile())).json<{ jobId: string }>();
      await waitForJob(app, jobId);
      const res = await app.inject({ method: 'DELETE', url: `/v1/jobs/${jobId}` });
      expect(res.statusCode).toBe(204);
      await expect(stat(path.join(dir, jobId))).rejects.toThrow();
      const gone = await app.inject({ method: 'GET', url: `/v1/jobs/${jobId}` });
      expect(gone.statusCode).toBe(404);
      expect(gone.json()).toMatchObject({ error: { code: 'JOB_NOT_FOUND' } });
    });

    it('refuses the link of a file that is gone, and a link it did not sign', async () => {
      const { jobId } = (await convert(app, 'webp', await pngFile())).json<{ jobId: string }>();
      const { url } = resultOf(await waitForJob(app, jobId));
      await rm(path.join(dir, jobId, 'output.webp'));
      const gone = await app.inject({ method: 'GET', url });
      expect(gone.statusCode).toBe(404);
      expect(gone.json()).toMatchObject({ error: { code: 'JOB_NOT_FOUND' } });
      await app.inject({ method: 'DELETE', url: `/v1/jobs/${jobId}` });
      expect((await app.inject({ method: 'GET', url })).statusCode).toBe(404);
      const forged = await app.inject({ method: 'GET', url: '/v1/files/not.signed' });
      expect(forged.json()).toMatchObject({ error: { code: 'NOT_FOUND' } });
    });

    it('reports a file that only fails while decoding as a job error', async () => {
      const truncated = (await png(200, 200)).subarray(0, 120);
      const res = await convert(app, 'webp', { name: 'x.png', type: 'image/png', data: truncated });
      expect(res.statusCode).toBe(202);
      const job = await waitForJob(app, res.json<{ jobId: string }>().jobId);
      expect(job).toMatchObject({ status: 'error', error: { code: 'CORRUPT_FILE' } });
      expect(job.result).toBeUndefined();
    });

    it('expires results after the TTL and the cleanup deletes them', async () => {
      const { jobId } = (await convert(app, 'webp', await pngFile())).json<{ jobId: string }>();
      const result = resultOf(await waitForJob(app, jobId));
      const start = clock.now;
      try {
        clock.now += 3600_000;
        expect(
          (await app.inject({ method: 'GET', url: `/v1/jobs/${jobId}` })).json(),
        ).toMatchObject({ status: 'expired' });
        const file = await app.inject({ method: 'GET', url: result.url });
        expect(file.statusCode).toBe(410);
        expect(file.json()).toMatchObject({ error: { code: 'JOB_EXPIRED' } });

        expect(await app.cleanup()).toBeGreaterThanOrEqual(1);
        await expect(stat(path.join(dir, jobId))).rejects.toThrow();
        expect((await app.inject({ method: 'GET', url: `/v1/jobs/${jobId}` })).statusCode).toBe(
          404,
        );
      } finally {
        clock.now = start;
      }
    });

    it('reports its queue in /health', async () => {
      const res = await app.inject({ method: 'GET', url: '/v1/health' });
      expect(res.json()).toEqual({
        ok: true,
        version: expect.any(String),
        queue: { waiting: expect.any(Number), active: expect.any(Number) },
      });
    });
  });
}

describe('input checks', () => {
  let app: FastifyInstance;
  let dir: string;

  beforeAll(async () => {
    ({ app, dir } = await testApp({
      MAX_FILE_SIZE_MB: '1',
      MAX_PIXELS: '10000',
      RATE_LIMIT_PER_MINUTE: '1000',
      FREE_DAILY_QUOTA: '1000',
    }));
  });
  afterAll(async () => {
    await app.close();
  });

  const errorOf = async (res: {
    statusCode: number;
    json: () => unknown;
  }): Promise<{ status: number; code: string; details?: unknown }> => ({
    status: res.statusCode,
    ...(res.json() as { error: { code: string; details?: unknown } }).error,
  });

  it('refuses files over the size limit, and leaves nothing on disk', async () => {
    const before = await readdir(dir);
    const big = { name: 'big.png', type: 'image/png', data: Buffer.alloc(1024 * 1024 + 10, 1) };
    expect(await errorOf(await convert(app, 'webp', big))).toMatchObject({
      status: 413,
      code: 'FILE_TOO_LARGE',
      details: { limit: 1048576 },
    });
    expect(await readdir(dir)).toEqual(before);
  });

  it('refuses images over the pixel limit from their header (decompression bombs)', async () => {
    expect(await errorOf(await convert(app, 'webp', await pngFile(200, 100)))).toMatchObject({
      status: 422,
      code: 'TOO_MANY_PIXELS',
      details: { limit: 10000, width: 200, height: 100 },
    });
  });

  it('uses the real format, not the name or the sent type', async () => {
    const text = { name: 'photo.png', type: 'image/png', data: Buffer.from('not an image') };
    expect(await errorOf(await convert(app, 'webp', text))).toMatchObject({
      status: 415,
      code: 'UNSUPPORTED_INPUT',
    });
    const res = await convert(app, 'webp', { ...(await pngFile()), name: 'renamed.jpg' });
    expect(res.statusCode).toBe(202);
  });

  it('refuses inputs this server cannot read yet', async () => {
    const psd = {
      name: 'a.psd',
      type: 'image/x-photoshop',
      data: Buffer.from('8BPS\0\x01\0\0\0\0'),
    };
    expect(await errorOf(await convert(app, 'png', psd))).toMatchObject({
      status: 415,
      code: 'UNSUPPORTED_INPUT',
      details: { format: 'psd' },
    });
    // SVG waits for sanitizing (spec §11): never rasterized here.
    const svg = {
      name: 'a.svg',
      type: 'image/svg+xml',
      data: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"/>'),
    };
    expect((await errorOf(await convert(app, 'png', svg))).code).toBe('UNSUPPORTED_INPUT');
  });

  it('refuses outputs this server cannot write', async () => {
    for (const to of ['psd', 'heic', 'svg']) {
      expect(await errorOf(await convert(app, to, await pngFile()))).toMatchObject({
        status: 422,
        code: 'UNSUPPORTED_OUTPUT',
      });
    }
  });

  it('refuses damaged files whose header cannot be read', async () => {
    const sig = { name: 'x.png', type: 'image/png', data: (await png()).subarray(0, 12) };
    expect((await errorOf(await convert(app, 'webp', sig))).code).toBe('CORRUPT_FILE');
  });

  it('validates the form: file, target, options', async () => {
    const missing = form({ to: 'webp' });
    expect(
      await errorOf(await app.inject({ method: 'POST', url: '/v1/convert', ...missing })),
    ).toMatchObject({ status: 400, code: 'VALIDATION_ERROR' });
    expect((await errorOf(await convert(app, 'nope', await pngFile()))).code).toBe(
      'VALIDATION_ERROR',
    );
    const two = form({ to: 'webp' }, [await pngFile(), await pngFile()]);
    expect(
      (await errorOf(await app.inject({ method: 'POST', url: '/v1/convert', ...two }))).code,
    ).toBe('VALIDATION_ERROR');
    const notJson = form({ to: 'webp', options: '{oops' }, [await pngFile()]);
    expect(
      (await errorOf(await app.inject({ method: 'POST', url: '/v1/convert', ...notJson }))).code,
    ).toBe('VALIDATION_ERROR');
    expect(
      await errorOf(await convert(app, 'webp', await pngFile(), { quality: 500 })),
    ).toMatchObject({
      status: 400,
      code: 'VALIDATION_ERROR',
      details: { issues: [expect.stringMatching(/quality/)] },
    });
    expect((await errorOf(await convert(app, 'webp', await pngFile(), { evil: true }))).code).toBe(
      'VALIDATION_ERROR',
    );
  });

  it('converts HEIC when this libvips build can (Docker image), refuses it otherwise', async () => {
    const heic = { name: 'IMG.HEIC', type: 'image/heic', data: await readFile(HEIC) };
    const res = await convert(app, 'jpg', heic);
    const formats = (await app.inject({ method: 'GET', url: '/v1/formats' })).json<{
      formats: Array<{ id: string; read: boolean }>;
    }>();
    const canRead = formats.formats.find((f) => f.id === 'heic')?.read;
    expect(res.statusCode).toBe(canRead ? 202 : 415);
  });

  it('lists what this server reads and writes, with its limits', async () => {
    const res = await app.inject({ method: 'GET', url: '/v1/formats' });
    const body = res.json<{ formats: Array<Record<string, unknown>>; limits: unknown }>();
    expect(body.formats).toContainEqual({ id: 'png', label: 'PNG', read: true, write: true });
    expect(body.formats).toContainEqual({ id: 'psd', label: 'PSD', read: false, write: false });
    expect(body.formats).toContainEqual(expect.objectContaining({ id: 'svg', read: false }));
    expect(body.limits).toEqual({
      maxFileSize: 1048576,
      maxPixels: 10000,
      fileTtlSeconds: 3600,
      dailyQuota: 1000,
    });
  });
});

describe('options and metadata', () => {
  let app: FastifyInstance;
  beforeAll(async () => {
    ({ app } = await testApp({ RATE_LIMIT_PER_MINUTE: '1000', FREE_DAILY_QUOTA: '1000' }));
  });
  afterAll(async () => {
    await app.close();
  });

  const jpegWithExif = () =>
    sharp({ create: { width: 16, height: 8, channels: 3, background: '#808080' } })
      .withExif({ IFD0: { Copyright: 'Somebody', Software: 'test' } })
      .jpeg()
      .toBuffer();

  const outputOf = async (to: string, data: Buffer, options?: Record<string, unknown>) => {
    const res = await convert(app, to, { name: 'a.jpg', type: 'image/jpeg', data }, options);
    const job = await waitForJob(app, res.json<{ jobId: string }>().jobId);
    return (await app.inject({ method: 'GET', url: resultOf(job).url })).rawPayload;
  };

  it('removes metadata by default and keeps it on request', async () => {
    const source = await jpegWithExif();
    expect((await sharp(source).metadata()).exif).toBeDefined();
    expect((await sharp(await outputOf('jpg', source)).metadata()).exif).toBeUndefined();
    const kept = await outputOf('jpg', source, { keepMetadata: true });
    expect((await sharp(kept).metadata()).exif).toBeDefined();
  });

  it('applies format options (lossless WebP, GIF colors, TIFF compression)', async () => {
    const source = await jpegWithExif();
    expect((await sharp(await outputOf('gif', source, { colors: 4 })).metadata()).format).toBe(
      'gif',
    );
    const deflate = await outputOf('tiff', source, { compression: 'deflate' });
    const none = await outputOf('tiff', source, { compression: 'none' });
    expect((await sharp(deflate).metadata()).format).toBe('tiff');
    expect(none.length).toBeGreaterThan(deflate.length);
    const lossy = await outputOf('webp', source, { quality: 10 });
    const lossless = await outputOf('webp', source, { lossless: true });
    expect(lossless.length).not.toBe(lossy.length);
  });

  it('flattens transparency on a background for JPEG', async () => {
    const transparent = await sharp({
      create: { width: 4, height: 4, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
    })
      .png()
      .toBuffer();
    const res = await convert(
      app,
      'jpg',
      { name: 't.png', type: 'image/png', data: transparent },
      {
        background: '#ff0000',
      },
    );
    const job = await waitForJob(app, res.json<{ jobId: string }>().jobId);
    const out = (await app.inject({ method: 'GET', url: resultOf(job).url })).rawPayload;
    const { data } = await sharp(out).raw().toBuffer({ resolveWithObject: true });
    expect(data[0]).toBeGreaterThan(240);
    expect(data[1]).toBeLessThan(20);
  });
});

describe('limits', () => {
  it('enforces the free daily quota per IP, and resets it the next day', async () => {
    const { app, clock } = await testApp({ FREE_DAILY_QUOTA: '2', RATE_LIMIT_PER_MINUTE: '1000' });
    try {
      expect((await convert(app, 'webp', await pngFile())).statusCode).toBe(202);
      expect((await convert(app, 'webp', await pngFile())).statusCode).toBe(202);
      const third = await convert(app, 'webp', await pngFile());
      expect(third.statusCode).toBe(429);
      expect(third.json()).toMatchObject({
        error: { code: 'QUOTA_EXCEEDED', details: { limit: 2 } },
      });
      // Refused requests don't count: a bad request doesn't eat the quota either.
      clock.now += 24 * 3600_000;
      expect((await convert(app, 'webp', await pngFile())).statusCode).toBe(202);
    } finally {
      await app.close();
    }
  });

  it('limits requests per minute (health checks excepted)', async () => {
    const { app } = await testApp({ RATE_LIMIT_PER_MINUTE: '3' });
    try {
      for (let i = 0; i < 3; i++) {
        expect((await app.inject({ method: 'GET', url: '/v1/formats' })).statusCode).toBe(200);
      }
      const limited = await app.inject({ method: 'GET', url: '/v1/formats' });
      expect(limited.statusCode).toBe(429);
      expect(limited.json()).toMatchObject({
        error: { code: 'RATE_LIMITED', details: { limit: 3 } },
      });
      expect((await app.inject({ method: 'GET', url: '/v1/health' })).statusCode).toBe(200);
    } finally {
      await app.close();
    }
  });
});

describe('downloads and jobs', () => {
  let app: FastifyInstance;
  let dir: string;
  let clock: { now: number };
  beforeAll(async () => {
    ({ app, dir, clock } = await testApp({
      RATE_LIMIT_PER_MINUTE: '1000',
      FREE_DAILY_QUOTA: '1000',
    }));
  });
  afterAll(async () => {
    await app.close();
  });

  it('refuses tampered and foreign download links', async () => {
    const { jobId } = (await convert(app, 'webp', await pngFile())).json<{ jobId: string }>();
    const result = resultOf(await waitForJob(app, jobId));
    const token = String(result.url).split('/').pop() ?? '';
    const [payload, signature] = token.split('.');
    const forged = `${Buffer.from(JSON.stringify({ jobId, exp: clock.now + 1e9 })).toString('base64url')}.${signature}`;
    for (const url of [
      `/v1/files/${forged}`,
      `/v1/files/${payload}.AAAA`,
      `/v1/files/${payload}`,
      '/v1/files/nonsense',
    ]) {
      const res = await app.inject({ method: 'GET', url });
      expect(res.statusCode, url).toBe(404);
      expect(res.json()).toMatchObject({ error: { code: 'NOT_FOUND' } });
    }
  });

  it('answers JOB_NOT_FOUND for unknown or malformed ids', async () => {
    for (const id of ['00000000-0000-4000-8000-000000000000', '../etc/passwd', 'abc']) {
      for (const method of ['GET', 'DELETE'] as const) {
        const res = await app.inject({ method, url: `/v1/jobs/${encodeURIComponent(id)}` });
        expect(res.statusCode).toBe(404);
        expect(res.json()).toMatchObject({ error: { code: 'JOB_NOT_FOUND' } });
      }
    }
    const events = await app.inject({ method: 'GET', url: '/v1/jobs/abc/events' });
    expect(events.statusCode).toBe(404);
  });

  it('cleans folders left without a job once they are older than the TTL', async () => {
    const orphan = '11111111-1111-4111-8111-111111111111';
    await mkdir(path.join(dir, orphan));
    const old = new Date(clock.now - 2 * 3600_000);
    await utimes(path.join(dir, orphan), old, old);
    expect(await app.cleanup()).toBeGreaterThanOrEqual(1);
    await expect(stat(path.join(dir, orphan))).rejects.toThrow();
  });
});
