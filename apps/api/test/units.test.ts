import { describe, expect, it } from 'vitest';

import { loadEnv } from '../src/env.ts';
import { parseOptions } from '../src/lib/options.ts';
import { dayOf, hashIp } from '../src/lib/privacy.ts';
import { MemoryQuota } from '../src/lib/quota.ts';
import { signFileToken, verifyFileToken } from '../src/lib/signing.ts';
import { LocalStorage } from '../src/lib/storage.ts';

const NOW = Date.UTC(2026, 10, 30, 12);

describe('signed file tokens', () => {
  const claim = { jobId: '6f1c1e0a-1111-4111-8111-111111111111', exp: NOW + 1000 };

  it('accepts its own tokens until they expire', () => {
    const token = signFileToken(claim, 'secret-one');
    expect(verifyFileToken(token, 'secret-one', NOW)).toEqual({ ok: true, claim });
    expect(verifyFileToken(token, 'secret-one', NOW + 1000)).toEqual({
      ok: false,
      reason: 'expired',
    });
  });

  it('refuses another secret, edits and junk', () => {
    const token = signFileToken(claim, 'secret-one');
    expect(verifyFileToken(token, 'secret-two', NOW)).toEqual({ ok: false, reason: 'invalid' });
    expect(verifyFileToken(`${token}x`, 'secret-one', NOW).ok).toBe(false);
    expect(verifyFileToken('a.b.c', 'secret-one', NOW).ok).toBe(false);
    const notJson = `${Buffer.from('nope').toString('base64url')}`;
    const signed = signFileToken(claim, 'k').split('.')[1];
    expect(verifyFileToken(`${notJson}.${signed}`, 'k', NOW).ok).toBe(false);
  });
});

describe('signed tokens that hold something else', () => {
  it('are refused, even with a good signature', () => {
    for (const claim of [null, 5, {}, { jobId: 1, exp: NOW }, { jobId: 'a', exp: 'later' }]) {
      const token = signFileToken(claim as never, 'k');
      expect(verifyFileToken(token, 'k', NOW), JSON.stringify(claim)).toEqual({
        ok: false,
        reason: 'invalid',
      });
    }
  });
});

describe('options', () => {
  it('fills registry defaults and keeps valid values', () => {
    expect(parseOptions('jpg', { quality: 50 })).toEqual({
      ok: true,
      options: { quality: 50, progressive: true, background: '#ffffff', keepMetadata: false },
    });
  });

  it('refuses unknown keys, wrong types, out-of-range and off-step values', () => {
    for (const raw of [{ x: 1 }, { quality: '50' }, { quality: 0 }, { quality: 50.5 }, null, []]) {
      expect(parseOptions('jpg', raw).ok, JSON.stringify(raw)).toBe(false);
    }
    expect(parseOptions('tiff', { compression: 'zip' }).ok).toBe(false);
    expect(parseOptions('jpg', { background: 'red' }).ok).toBe(false);
  });
});

describe('privacy', () => {
  it('hashes IPs with a salt that changes every day', () => {
    const today = hashIp('203.0.113.7', 'k', NOW);
    expect(today).toMatch(/^[0-9a-f]{32}$/);
    expect(today).not.toContain('203');
    expect(hashIp('203.0.113.7', 'k', NOW + 3600_000)).toBe(today);
    expect(hashIp('203.0.113.7', 'k', NOW + 24 * 3600_000)).not.toBe(today);
    expect(dayOf(NOW)).toBe('2026-11-30');
  });
});

describe('MemoryQuota', () => {
  it('counts per hashed IP and per day', async () => {
    const quota = new MemoryQuota();
    expect(await quota.take('a', 1, NOW)).toBe(true);
    expect(await quota.take('a', 1, NOW)).toBe(false);
    expect(await quota.take('b', 1, NOW)).toBe(true);
    expect(await quota.take('a', 1, NOW + 24 * 3600_000)).toBe(true);
  });
});

describe('LocalStorage', () => {
  it('only accepts its own keys', () => {
    const storage = new LocalStorage('/tmp/x');
    expect(() => storage.path('../../etc', 'passwd')).toThrow();
    expect(() => storage.path('6f1c1e0a-1111-4111-8111-111111111111', '../x')).toThrow();
    expect(storage.path('6f1c1e0a-1111-4111-8111-111111111111', 'output.webp')).toBe(
      '/tmp/x/6f1c1e0a-1111-4111-8111-111111111111/output.webp',
    );
  });
});

describe('loadEnv', () => {
  it('uses the in-process queue without REDIS_URL and checks it otherwise', () => {
    expect(loadEnv({}).REDIS_URL).toBe('');
    expect(loadEnv({ REDIS_URL: 'redis://localhost:6379' }).REDIS_URL).toBe(
      'redis://localhost:6379',
    );
    expect(() => loadEnv({ REDIS_URL: 'http://nope' })).toThrow(/REDIS_URL/);
  });

  it('refuses the default signing secret in production', () => {
    expect(() => loadEnv({ NODE_ENV: 'production' })).toThrow(/SIGNING_SECRET/);
    expect(
      loadEnv({ NODE_ENV: 'production', SIGNING_SECRET: 'a-long-random-secret' }).NODE_ENV,
    ).toBe('production');
  });

  it('says S3 storage is not available yet', () => {
    expect(() => loadEnv({ STORAGE_DRIVER: 's3' })).toThrow(/STORAGE_DRIVER/);
  });

  it('reads the limits as numbers', () => {
    expect(loadEnv({ MAX_FILE_SIZE_MB: '10', FILE_TTL_SECONDS: '600' })).toMatchObject({
      MAX_FILE_SIZE_MB: 10,
      FILE_TTL_SECONDS: 600,
    });
    expect(() => loadEnv({ FILE_TTL_SECONDS: '5' })).toThrow(/FILE_TTL_SECONDS/);
  });
});

describe('logs', () => {
  it('never contain IPs or download tokens (spec §11)', async () => {
    const { Writable } = await import('node:stream');
    const { mkdtemp } = await import('node:fs/promises');
    const { tmpdir } = await import('node:os');
    const path = await import('node:path');
    const { buildApp } = await import('../src/app.ts');
    const { convert, pngFile, waitForJob, resultOf } = await import('./helpers.ts');
    const lines: string[] = [];
    const stream = new Writable({
      write(chunk: Buffer, _enc, done) {
        lines.push(chunk.toString());
        done();
      },
    });
    const app = await buildApp({
      env: loadEnv({
        NODE_ENV: 'test',
        STORAGE_LOCAL_DIR: await mkdtemp(path.join(tmpdir(), 'imgalchemy-log-')),
      }),
      logger: { level: 'info', stream },
    });
    try {
      const { jobId } = (await convert(app, 'webp', await pngFile())).json<{ jobId: string }>();
      const url = resultOf(await waitForJob(app, jobId)).url;
      await app.inject({ method: 'GET', url, remoteAddress: '203.0.113.9' });
      const logs = lines.join('\n');
      expect(logs).toContain('/v1/files/[token]');
      expect(logs).not.toContain(url.split('/').pop());
      expect(logs).not.toMatch(/203\.0\.113\.9|127\.0\.0\.1|remoteAddress|photo\.png/);
    } finally {
      await app.close();
    }
  });
});
