import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';

import { loadEnv } from '../src/env.ts';
import { testApp } from './helpers.ts';

let app: FastifyInstance;

beforeAll(async () => {
  ({ app } = await testApp());
});

afterAll(async () => {
  await app.close();
});

describe('GET /v1/health', () => {
  it('returns ok and the version', async () => {
    const res = await app.inject({ method: 'GET', url: '/v1/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({
      ok: true,
      version: expect.any(String),
      queue: { waiting: 0, active: 0 },
    });
  });

  it('allows the web origin through CORS', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/v1/health',
      headers: { origin: 'http://localhost:3000' },
    });
    expect(res.headers['access-control-allow-origin']).toBe('http://localhost:3000');
  });

  it('does not allow other origins', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/v1/health',
      headers: { origin: 'https://evil.example' },
    });
    expect(res.headers['access-control-allow-origin']).toBeUndefined();
  });
});

describe('security headers (spec §11)', () => {
  it('ask for HTTPS in production only', async () => {
    const header = async (instance: FastifyInstance) =>
      (await instance.inject({ method: 'GET', url: '/v1/health' })).headers[
        'strict-transport-security'
      ];
    expect(await header(app)).toBeUndefined();
    const { app: live } = await testApp({
      NODE_ENV: 'production',
      SIGNING_SECRET: 'a-long-random-secret',
    });
    expect(await header(live)).toMatch(/max-age=\d+/);
    await live.close();
  });

  it('come with a clean error when a request is malformed', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/v1/convert',
      headers: { 'content-type': 'application/json' },
      payload: '{',
    });
    expect(res.statusCode).toBeGreaterThanOrEqual(400);
    expect(res.statusCode).toBeLessThan(500);
    expect(res.json()).toMatchObject({ error: { code: 'VALIDATION_ERROR' } });
  });

  it('are sent on every response, errors included', async () => {
    for (const url of ['/v1/health', '/v1/nope']) {
      const res = await app.inject({ method: 'GET', url });
      expect(res.headers['content-security-policy'], url).toBe(
        "default-src 'none'; frame-ancestors 'none'; base-uri 'none'",
      );
      expect(res.headers['x-content-type-options'], url).toBe('nosniff');
      expect(res.headers['x-frame-options'], url).toBe('DENY');
      expect(res.headers['referrer-policy'], url).toBe('no-referrer');
      // HSTS only in production (NODE_ENV=test here).
      expect(res.headers['strict-transport-security'], url).toBeUndefined();
    }
  });
});

describe('unknown routes', () => {
  it('use the shared error format', async () => {
    const res = await app.inject({ method: 'GET', url: '/v1/nope' });
    expect(res.statusCode).toBe(404);
    expect(res.json()).toMatchObject({ error: { code: 'NOT_FOUND' } });
  });
});

describe('loadEnv', () => {
  it('parses a comma-separated CORS list', () => {
    expect(loadEnv({ CORS_ORIGINS: 'http://a.test, http://b.test' }).CORS_ORIGINS).toEqual([
      'http://a.test',
      'http://b.test',
    ]);
  });

  it('fails with a clear message on invalid values', () => {
    expect(() => loadEnv({ PORT: 'abc' })).toThrow(/PORT/);
  });
});
