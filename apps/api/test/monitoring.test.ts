import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { describe, expect, it, vi } from 'vitest';

import { buildApp } from '../src/app.ts';
import { loadEnv } from '../src/env.ts';
import { initMonitoring, scrub } from '../src/lib/monitoring.ts';
import { noTools } from './helpers.ts';

/** Stands in for Sentry: nothing is sent. */
const sentry = vi.hoisted(() => ({
  init: vi.fn(),
  captureException: vi.fn(),
  onUncaughtExceptionIntegration: () => 'uncaught',
  onUnhandledRejectionIntegration: () => 'rejection',
  dedupeIntegration: () => 'dedupe',
}));
vi.mock('@sentry/node', () => sentry);

describe('error monitoring (spec §19.4)', () => {
  it('is off without a DSN', async () => {
    const report = await initMonitoring(loadEnv({ NODE_ENV: 'test' }));
    expect(() => report(new Error('x'))).not.toThrow();
  });

  it('sends the error, and nothing about the request, the person or the files', async () => {
    const report = await initMonitoring(
      loadEnv({ NODE_ENV: 'test', SENTRY_DSN: 'https://key@sentry.example/1' }),
    );
    const error = new Error('x');
    report(error);
    expect(sentry.captureException).toHaveBeenCalledWith(error);

    const { beforeSend } = sentry.init.mock.calls[0]?.[0] as {
      beforeSend: (event: object) => object;
    };
    expect(
      beforeSend({
        request: { url: '/v1/files/secret' },
        user: { ip_address: '203.0.113.7' },
        breadcrumbs: [{ message: 'holiday.heic' }],
        server_name: 'host',
        message: 'GET /v1/files/secret.token failed',
        exception: { values: [{ value: 'cannot read /tmp/jobs/1/input.heic' }, { type: 'Error' }] },
      }),
    ).toEqual({
      message: 'GET /v1/files/[token] failed',
      exception: { values: [{ value: 'cannot read [path]' }, { type: 'Error' }] },
    });
    expect(beforeSend({ level: 'error' })).toEqual({ level: 'error' });
  });

  it('reports unexpected errors, not client errors', async () => {
    const reported: unknown[] = [];
    const app = await buildApp({
      env: loadEnv({
        NODE_ENV: 'test',
        STORAGE_LOCAL_DIR: await mkdtemp(path.join(tmpdir(), 'imgalchemy-test-')),
      }),
      logger: false,
      run: noTools,
      which: async () => false,
      report: (error) => reported.push(error),
    });
    app.get('/boom', async () => {
      throw new Error('disk on fire');
    });
    expect((await app.inject({ method: 'GET', url: '/boom' })).statusCode).toBe(500);
    expect((await app.inject({ method: 'GET', url: '/v1/nope' })).statusCode).toBe(404);
    expect(reported).toHaveLength(1);
    expect(String(reported[0])).toContain('disk on fire');
    await app.close();
  });

  it('removes download tokens and file paths from error texts', () => {
    expect(scrub('GET /v1/files/abc.def.ghi failed')).toBe('GET /v1/files/[token] failed');
    expect(scrub('cannot read /tmp/jobs/1234/input.heic')).toBe('cannot read [path]');
  });
});
