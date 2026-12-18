#!/usr/bin/env node
/**
 * Serves `out/` the way Cloudflare Pages does, for e2e tests, Lighthouse and local previews
 * (`pnpm start`): static files with pretty URLs (.html optional), _redirects, _headers, the
 * nearest 404.html, and the Pages Function (functions/_middleware.ts) on the routes of
 * _routes.json. Not a full Pages implementation: only what this site uses.
 *
 * Usage: node scripts/pages-serve.ts [--port 3000]
 */
import { readFile, stat } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { onRequest } from '../functions/_middleware.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'out');
const portArg = process.argv.indexOf('--port');
const port = Number(portArg > 0 ? process.argv[portArg + 1] : (process.env.PORT ?? 3000));

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.xml': 'application/xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

const matches = (pattern: string, p: string) =>
  pattern.endsWith('/*') ? p.startsWith(pattern.slice(0, -1)) : p === pattern;

const redirects = (await readFile(path.join(out, '_redirects'), 'utf8'))
  .trim()
  .split('\n')
  .map((line) => line.split(/\s+/) as [string, string, string]);

const headerRules: Array<{ pattern: string; headers: Array<[string, string]> }> = [];
for (const line of (await readFile(path.join(out, '_headers'), 'utf8')).split('\n')) {
  if (!line.trim()) continue;
  if (!line.startsWith(' ')) headerRules.push({ pattern: line.trim(), headers: [] });
  else {
    const i = line.indexOf(':');
    headerRules.at(-1)?.headers.push([line.slice(0, i).trim(), line.slice(i + 1).trim()]);
  }
}

const routes = JSON.parse(await readFile(path.join(out, '_routes.json'), 'utf8')) as {
  include: string[];
  exclude: string[];
};

const isFile = (f: string) =>
  stat(f).then(
    (s) => s.isFile(),
    () => false,
  );

/** The static file for a path: exact, then .html, then /index.html. */
async function find(p: string): Promise<string | null> {
  const candidates = p === '/' ? ['/index.html'] : [p, `${p}.html`, `${p}/index.html`];
  for (const c of candidates) {
    const f = path.join(out, c);
    if (f.startsWith(out) && (await isFile(f))) return f;
  }
  return null;
}

/** Nearest 404.html, walking up from the path's folder. */
async function notFound(p: string): Promise<string> {
  for (let dir = path.posix.dirname(p); ; dir = path.posix.dirname(dir)) {
    const f = path.join(out, dir, '404.html');
    if (await isFile(f)) return f;
    if (dir === '/') return path.join(out, '404.html');
  }
}

/** The static site: redirects, then files, then 404, with _headers applied. */
async function serveStatic(url: URL): Promise<Response> {
  const p = decodeURIComponent(url.pathname);
  for (const [from, to, code] of redirects) {
    const splat = from.endsWith('/*') && p.startsWith(from.slice(0, -1));
    if (splat || p === from) {
      const target = splat ? to.replace(':splat', p.slice(from.length - 1)) : to;
      return new Response(null, { status: Number(code), headers: { location: target } });
    }
  }
  const file = await find(p);
  const status = file ? 200 : 404;
  const body = file ?? (await notFound(p));
  const headers = new Headers({
    'content-type': TYPES[path.extname(body)] ?? 'application/octet-stream',
  });
  for (const rule of headerRules) {
    if (matches(rule.pattern, p)) for (const [k, v] of rule.headers) headers.set(k, v);
  }
  return new Response(await readFile(body), { status, headers });
}

http
  .createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (typeof v === 'string') headers.set(k, v);
    }
    const request = new Request(url, { method: req.method, headers });
    const useFunction =
      routes.include.some((r) => matches(r, url.pathname)) &&
      !routes.exclude.some((r) => matches(r, url.pathname));
    const response = useFunction
      ? await onRequest({ request, next: () => serveStatic(url) })
      : await serveStatic(url);
    res.statusCode = response.status;
    response.headers.forEach((value, key) => res.setHeader(key, value));
    const cookies = response.headers.getSetCookie();
    if (cookies.length > 0) res.setHeader('set-cookie', cookies);
    res.end(req.method === 'HEAD' ? undefined : Buffer.from(await response.arrayBuffer()));
  })
  .listen(port, () => process.stdout.write(`pages-serve: http://localhost:${port} (out/)\n`));
