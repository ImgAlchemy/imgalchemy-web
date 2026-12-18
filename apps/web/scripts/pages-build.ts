#!/usr/bin/env node
/**
 * Turns the static export (`out/`, from `next build`) into a Cloudflare Pages site (step 14):
 * - English, the default language, is served without prefix: out/en/** moves to the root,
 *   and /en, /en/* redirect there (_redirects);
 * - each language keeps its own 404.html, which Pages serves for a missing URL below it;
 * - _headers carries the security headers of lib/security.ts (+ noindex outside production),
 *   the Open Graph images' content type and long caching for hashed assets;
 * - _routes.json runs the language Function (functions/_middleware.ts) on unprefixed pages only.
 * Run by `pnpm build`, after `next build`.
 */
import { cp, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { DEFAULT_LOCALE, LOCALE_CODES } from '../i18n/config.ts';
import { pageHeaders } from '../lib/security.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'out');
const exists = (p: string) =>
  stat(p).then(
    () => true,
    () => false,
  );

if (!(await exists(path.join(out, DEFAULT_LOCALE)))) {
  console.error('pages-build: out/ not found or already processed. Run `next build` first.');
  process.exit(1);
}

// 1. English at the root: out/en/** → out/**, out/en.html → out/index.html.
await cp(path.join(out, DEFAULT_LOCALE), out, { recursive: true });
for (const ext of ['html', 'txt']) {
  const file = path.join(out, `${DEFAULT_LOCALE}.${ext}`);
  if (await exists(file)) await rename(file, path.join(out, `index.${ext}`));
}
await rm(path.join(out, DEFAULT_LOCALE), { recursive: true });

// 2. Localized 404 pages: app/[locale]/404 exports <locale>/404.html; Pages looks for the
// nearest 404.html. The English one (now 404.html at the root) replaces the generic export.
for (const locale of LOCALE_CODES) {
  if (locale === DEFAULT_LOCALE) continue;
  if (!(await exists(path.join(out, locale, '404.html')))) {
    console.error(`pages-build: ${locale}/404.html is missing.`);
    process.exit(1);
  }
}

// 3. Headers.
const rule = (pattern: string, headers: Array<{ key: string; value: string }>) =>
  `${pattern}\n${headers.map((h) => `  ${h.key}: ${h.value}`).join('\n')}\n`;
await writeFile(
  path.join(out, '_headers'),
  [
    rule('/*', pageHeaders()),
    rule('/sw.js', [{ key: 'Cache-Control', value: 'no-cache' }]),
    // The pages.dev addresses serve the same site: only imgalchemy.com may be indexed.
    rule('https://:project.pages.dev/*', [{ key: 'X-Robots-Tag', value: 'noindex' }]),
    rule('https://:version.:project.pages.dev/*', [{ key: 'X-Robots-Tag', value: 'noindex' }]),
    // Extensionless files: Pages can't guess their type.
    rule('/og/*', [{ key: 'Content-Type', value: 'image/png' }]),
    rule('/_next/static/*', [
      { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
    ]),
  ].join(''),
);

// 4. Redirects: the default language has no prefix.
await writeFile(
  path.join(out, '_redirects'),
  `/${DEFAULT_LOCALE} / 301\n/${DEFAULT_LOCALE}/* /:splat 301\n`,
);

// 5. Where the language Function runs: unprefixed pages only (free plan: 100k requests a day).
// Root files (robots.txt, sitemap.xml…) are excluded; the RSC payloads (*.txt) next to the English
// pages are too many for the 100-rule limit, and the Function lets any file through untouched.
const files = (await readdir(out)).filter((f) =>
  /\.(xml|svg|ico|png|json|webmanifest)$|^(robots|llms)\.txt$/.test(f),
);
await writeFile(
  path.join(out, '_routes.json'),
  `${JSON.stringify(
    {
      version: 1,
      include: ['/*'],
      exclude: [
        '/_next/*',
        '/sw.js',
        '/share',
        '/og/*',
        '/icons/*',
        ...LOCALE_CODES.filter((l) => l !== DEFAULT_LOCALE).flatMap((l) => [`/${l}`, `/${l}/*`]),
        ...files.map((f) => `/${f}`),
      ],
    },
    null,
    2,
  )}\n`,
);

process.stdout.write('pages-build: out/ is ready for Cloudflare Pages.\n');

// Cache the converter shell before the first offline launch. Codecs stay on demand.
const html = await readFile(path.join(out, 'index.html'), 'utf8');
const shell = [
  ...new Set(
    ['/', ...html.matchAll(/\b(?:src|href)="(\/_next\/static\/[^"]+)"/g)].map((entry) =>
      typeof entry === 'string' ? entry : entry[1],
    ),
  ),
];
const worker = await readFile(path.join(root, 'scripts/offline.js'), 'utf8');
await writeFile(
  path.join(out, 'sw.js'),
  worker
    .replace('BUILD_ID', (await readFile(path.join(root, '.next/BUILD_ID'), 'utf8')).trim())
    .replace(/['"]SHELL['"]/, JSON.stringify(shell).slice(1, -1)),
);
