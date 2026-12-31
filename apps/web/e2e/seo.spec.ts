import { expect, test } from '@playwright/test';

import { CLOUD } from './flags.ts';

/** The priority pair pages (spec §12.1), in English; every other language has the same set. */
/** Pairs only our server converts: noindex "coming soon" pages while the cloud is off (v1). */
const CLOUD_ONLY = ['jpg-to-jxl'];

const PAIRS = [
  'heic-to-jpg',
  'heic-to-png',
  'webp-to-jpg',
  'webp-to-png',
  'png-to-jpg',
  'jpg-to-png',
  'png-to-webp',
  'jpg-to-webp',
  'avif-to-jpg',
  'avif-to-png',
  'jpg-to-avif',
  'png-to-avif',
  'png-to-ico',
  'svg-to-png',
  'gif-to-webp',
  'webp-to-gif',
  'jfif-to-jpg',
  'tiff-to-jpg',
  'bmp-to-jpg',
  'raw-to-jpg',
  'nef-to-jpg',
  'cr2-to-jpg',
  'dng-to-jpg',
  'psd-to-png',
  'pdf-to-jpg',
  'pdf-to-png',
  'jxl-to-jpg',
  'jpg-to-jxl',
];

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('a pair page is complete as static HTML (spec §12.2)', async ({ page }) => {
    await page.goto('/heic-to-jpg');
    await expect(page).toHaveTitle('HEIC to JPG Converter — Free, No Upload | ImgAlchemy');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Convert HEIC to JPG');
    await expect(page.getByText(/^To convert HEIC to JPG, drop your iPhone photos/)).toBeVisible();
    for (const h2 of [
      'How to convert HEIC to JPG',
      'Why convert HEIC to JPG?',
      'How do HEIC and JPG compare?',
      'Frequently asked questions',
      'Related conversions',
    ]) {
      await expect(page.getByRole('heading', { level: 2, name: h2 })).toBeVisible();
    }
    await expect(
      page.getByRole('listitem').filter({ hasText: /^Drop your HEIC files/ }),
    ).toBeVisible();
    await expect(
      page.getByRole('cell', { name: 'Apple devices; limited elsewhere' }),
    ).toBeVisible();
    await expect(page.getByText('How do I convert HEIC to JPG on Windows?')).toBeVisible();
    await expect(page.getByText(/^Last updated:/)).toBeVisible();
    await expect(
      page.getByRole('navigation', { name: 'Home' }).getByRole('link', { name: 'Home' }),
    ).toHaveAttribute('href', '/');
  });

  test('pages link to each other with plain links (crawlable)', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'HEIC to JPG', exact: true }).click();
    await expect(page).toHaveURL(/\/heic-to-jpg$/);
    await page.getByRole('link', { name: 'HEIC to PNG', exact: true }).click();
    await expect(page).toHaveURL(/\/heic-to-png$/);
    await page.goto('/formats');
    await page.getByRole('link', { name: 'WebP', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/WebP/);
    await page.getByRole('link', { name: 'Convert to WebP' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Convert to WebP');
  });
});

test('every pair page answers, with valid structured data', async ({ request }) => {
  for (const slug of PAIRS) {
    const res = await request.get(`/${slug}`);
    expect(res.status(), slug).toBe(200);
    const html = await res.text();
    const blocks = [
      ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g),
    ].flatMap(([, json]) => {
      const data: unknown = JSON.parse(json ?? 'null');
      return Array.isArray(data) ? data : [data];
    }) as Array<{ '@context': string; '@type': string }>;
    expect(
      blocks.every((b) => b['@context'] === 'https://schema.org'),
      slug,
    ).toBe(true);
    expect(html, slug).toMatch(/<link rel="canonical" href="[^"]+\/[a-z0-9]+-to-[a-z0-9]+"/);
    if (!CLOUD && CLOUD_ONLY.includes(slug)) {
      // v1: reachable, but promises nothing and isn't indexed.
      expect(blocks.map((b) => b['@type']).sort(), slug).toEqual([
        'BreadcrumbList',
        'Organization',
      ]);
      expect(html, slug).toContain('<meta name="robots" content="noindex, follow"/>');
      expect(html, slug).not.toContain('hrefLang="x-default"');
      continue;
    }
    expect(blocks.map((b) => b['@type']).sort(), slug).toEqual([
      'BreadcrumbList',
      'FAQPage',
      'HowTo',
      'Organization',
      'WebApplication',
    ]);
    expect(html, slug).toContain('hrefLang="x-default"');
  }
});

test('every language has its pages, and unknown pairs are 404', async ({ request }) => {
  for (const url of [
    '/foo-to-bar',
    '/pdf-to-xyz',
    '/de/foo-to-bar',
    '/convert/heic',
    '/formats/nope',
  ]) {
    expect((await request.get(url)).status(), url).toBe(404);
  }
  for (const url of [
    '/convert/webp',
    '/convert/jxl',
    '/formats/heic',
    '/formats/raw',
    '/jpg-to-pdf',
  ]) {
    expect((await request.get(url)).status(), url).toBe(200);
  }
  for (const locale of ['fr', 'es', 'de', 'pt', 'ar']) {
    for (const path of ['/heic-to-jpg', '/convert/webp', '/formats/heic']) {
      expect((await request.get(`/${locale}${path}`)).status(), `/${locale}${path}`).toBe(200);
    }
  }
});

test('translated pages are written in their language, with every alternate', async ({ page }) => {
  await page.goto('/fr/heic-to-jpg');
  await expect(page).toHaveTitle('Convertir HEIC en JPG — gratuit et privé | ImgAlchemy');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await expect(page.getByRole('heading', { level: 2, name: 'Questions fréquentes' })).toBeVisible();
  for (const lang of ['en', 'fr', 'es', 'de', 'pt', 'ar', 'x-default']) {
    await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveCount(1);
  }
  await page.goto('/ar/jpg-to-jxl');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  if (CLOUD) {
    await expect(page.getByText('رفع آمن، وحذف خلال ساعة واحدة').first()).toBeVisible();
    await expect(page.getByText('ملفاتك لا تغادر جهازك أبدًا')).toHaveCount(0);
  } else {
    await expect(page.getByRole('heading', { name: 'قريبًا' })).toBeVisible();
  }
});

test('a pair page presets the converter and keeps its privacy promise honest', async ({ page }) => {
  await page.goto('/png-to-jpg');
  await page.evaluate(async () => {
    const canvas = new OffscreenCanvas(16, 16);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('no 2d context');
    ctx.fillRect(0, 0, 16, 16);
    const transfer = new DataTransfer();
    transfer.items.add(new File([await canvas.convertToBlob({ type: 'image/png' })], 'a.png'));
    const input = document.querySelector<HTMLInputElement>('[data-testid="file-input"]');
    if (!input) throw new Error('no input');
    input.files = transfer.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await expect(page.getByText('Converted to JPEG')).toBeVisible();
  await expect(page.getByText('Your files never leave your device').first()).toBeVisible();

  if (CLOUD) {
    // A pair that uses our server never claims "no upload" (spec §21).
    await page.goto('/jpg-to-jxl');
    await expect(page.getByText('Your files never leave your device')).toHaveCount(0);
    await expect(page.getByText('Uploaded securely, deleted within 1 hour').first()).toBeVisible();
  } else {
    // v1: no converter and no promise on a conversion that needs the server.
    await page.goto('/jpg-to-jxl');
    await expect(page.getByRole('heading', { name: 'Coming soon' })).toBeVisible();
    await expect(page.getByTestId('file-input')).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'JPG to PNG' })).toBeVisible();
    // HEIC stays live: every browser converts it on the device.
    await page.goto('/heic-to-jpg');
    await expect(page.getByText('Your files never leave your device').first()).toBeVisible();
    await expect(page.getByText(/secure server/)).toHaveCount(0);
  }
});

test('staging is never indexed (spec §12.2)', async ({ request }) => {
  // The e2e build runs with NEXT_PUBLIC_ENV unset, i.e. "development": like staging.
  const page = await request.get('/heic-to-jpg');
  expect(page.headers()['x-robots-tag']).toBe('noindex, nofollow');
  expect(await page.text()).toContain('<meta name="robots" content="noindex, nofollow"/>');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/User-Agent: \*\s+Disallow: \//);
});

test('sitemap, llms.txt and Open Graph images', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('<loc>http://localhost:3000/heic-to-jpg</loc>');
  expect(sitemap).toContain('hreflang="ar" href="http://localhost:3000/ar"');
  expect(sitemap).toMatch(/<lastmod>2026-11-30/);
  expect(sitemap).toContain('<loc>http://localhost:3000/fr/heic-to-jpg</loc>');
  if (!CLOUD) {
    expect(sitemap).not.toContain('/jpg-to-jxl');
    expect(sitemap).not.toContain('/convert/jxl');
    expect(await (await request.get('/llms.txt')).text()).not.toMatch(/jpg-to-jxl|secure server/);
  }
  expect(sitemap).toContain('hreflang="de" href="http://localhost:3000/de/formats/heic"');

  const llms = await request.get('/llms.txt');
  expect(llms.headers()['content-type']).toContain('text/plain');
  expect(await llms.text()).toContain('[HEIC to JPG](http://localhost:3000/heic-to-jpg)');

  const og = await request.get('/og/heic-to-jpg');
  expect(og.status()).toBe(200);
  expect(og.headers()['content-type']).toBe('image/png');
  expect((await request.get('/og/foo-to-bar')).status()).toBe(404);
});

test('a shared link has a preview: title, address and image', async ({ request }) => {
  for (const [path, locale, image] of [
    ['/', 'en_US', 'imgalchemy'],
    ['/fr', 'fr_FR', 'imgalchemy'],
    ['/es', 'es_ES', 'imgalchemy'],
    ['/de', 'de_DE', 'imgalchemy'],
    ['/pt', 'pt_BR', 'imgalchemy'],
    ['/ar', 'ar', 'imgalchemy'],
    ['/fr/compress', 'fr_FR', 'imgalchemy'],
    ['/convert/webp', 'en_US', 'imgalchemy'],
    ['/formats/heic', 'en_US', 'imgalchemy'],
    ['/fr/heic-to-jpg', 'fr_FR', 'heic-to-jpg'],
  ] as const) {
    const html = await (await request.get(path)).text();
    const meta = (name: string) =>
      new RegExp(`<meta (?:property|name)="${name}" content="([^"]+)"`).exec(html)?.[1];
    expect(meta('og:title'), path).toBeTruthy();
    expect(meta('og:description'), path).toBeTruthy();
    expect(meta('og:type'), path).toBe('website');
    expect(meta('og:site_name'), path).toBe('ImgAlchemy');
    expect(meta('og:locale'), path).toBe(locale);
    expect(meta('og:url'), path).toBe(
      /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1] ?? 'no canonical',
    );
    expect(meta('og:image'), path).toMatch(new RegExp(`^https?://[^/]+/og/${image}$`));
    expect(meta('twitter:card'), path).toBe('summary_large_image');
    expect(meta('twitter:image'), path).toBe(meta('og:image'));
  }
  const image = await request.get('/og/imgalchemy');
  expect(image.status()).toBe(200);
  expect(image.headers()['content-type']).toBe('image/png');
  const png = await image.body();
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
});

test('the footer links to the library, and fits a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  for (const [path, label] of [
    ['/', 'Library for developers'],
    ['/ar', 'مكتبة للمطورين'],
  ] as const) {
    await page.goto(path);
    const link = page.getByRole('contentinfo').getByRole('link', { name: label });
    await expect(link).toHaveAttribute('href', 'https://github.com/ImgAlchemy/imgalchemy');
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeInViewport({ ratio: 1 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      path,
    ).toBe(true);
  }
});

test('the flask logo is served as favicon, touch icon and app icons', async ({ request, page }) => {
  for (const [url, type] of [
    ['/icon.svg', 'image/svg+xml'],
    ['/favicon.ico', 'image/'],
    ['/apple-icon.png', 'image/png'],
    ['/icons/icon-192.png', 'image/png'],
    ['/icons/icon-512.png', 'image/png'],
    ['/icons/maskable-512.png', 'image/png'],
  ] as const) {
    const res = await request.get(url);
    expect(res.status(), url).toBe(200);
    expect(res.headers()['content-type'], url).toContain(type);
  }
  const manifest = (await (await request.get('/manifest.webmanifest')).json()) as {
    icons: Array<{ src: string; purpose?: string }>;
  };
  expect(manifest.icons.map((i) => i.src)).toContain('/icons/maskable-512.png');
  await page.goto('/');
  await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveCount(1);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', /apple-icon/);
  await expect(page.locator('link[rel="manifest"]')).toHaveCount(1);
});

test('pages load without errors and the server HTML is the same on every build machine', async ({
  page,
  request,
}) => {
  // The paste hint is Ctrl+V in the HTML, ⌘V only after hydration on Apple devices.
  expect(await (await request.get('/')).text()).toContain('paste an image or its link with Ctrl+V');
  for (const path of ['/', '/heic-to-jpg', '/fr', '/ar/heic-to-jpg', '/privacy', '/fr/legal']) {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    expect(errors, path).toEqual([]);
    page.removeAllListeners('pageerror');
  }
});
