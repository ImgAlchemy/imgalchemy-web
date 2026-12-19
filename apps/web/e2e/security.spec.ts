import { readFile } from 'node:fs/promises';

import { type Page, expect, test } from '@playwright/test';

import { CLOUD } from './flags.ts';

const TGA = new URL('../../api/test/fixtures/sunset.tga', import.meta.url);

/** Records every Content-Security-Policy violation of the page, workers included. */
async function watchCsp(page: Page) {
  const violations: string[] = [];
  page.on('console', (message) => {
    if (/Content Security Policy/i.test(message.text())) violations.push(message.text());
  });
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (event) => {
      console.error(
        `Content Security Policy violation: ${event.violatedDirective} ${event.blockedURI}`,
      );
    });
  });
  return violations;
}

test('pages are served with the security headers (spec §11)', async ({ request }) => {
  for (const url of ['/', '/fr/heic-to-jpg', '/_next/static/not-found.js']) {
    const headers = (await request.get(url)).headers();
    const csp = headers['content-security-policy'] ?? '';
    expect(csp, url).toContain("script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'");
    expect(csp, url).toContain("object-src 'none'");
    expect(csp, url).toContain("frame-ancestors 'none'");
    expect(csp, url).toContain('connect-src');
    // v1: the browser never talks to the conversion API, so the CSP doesn't allow it.
    expect(csp.includes(':4000'), url).toBe(CLOUD);
    expect(headers['x-content-type-options'], url).toBe('nosniff');
    expect(headers['referrer-policy'], url).toBe('strict-origin-when-cross-origin');
    expect(headers['x-frame-options'], url).toBe('DENY');
    expect(headers['permissions-policy'], url).toContain('camera=()');
  }
});

test('converting on the device and on the server breaks no CSP rule', async ({ page }) => {
  test.slow();
  const violations = await watchCsp(page);
  await page.goto('/');
  // Workers, WebAssembly codecs (AVIF), blob: previews and downloads.
  await page.evaluate(() => localStorage.setItem('imgalchemy:target', 'avif'));
  await page.reload();
  const tga = [...(await readFile(TGA))];
  await page.evaluate(async (tga) => {
    const canvas = new OffscreenCanvas(48, 32);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('no 2d context');
    ctx.fillRect(0, 0, 48, 32);
    const transfer = new DataTransfer();
    transfer.items.add(new File([await canvas.convertToBlob({ type: 'image/png' })], 'a.png'));
    transfer.items.add(new File([new Uint8Array(tga)], 'poster.tga', { type: 'image/x-tga' }));
    const input = document.querySelector<HTMLInputElement>('[data-testid="file-input"]');
    if (!input) throw new Error('file input missing');
    input.files = transfer.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, tga);
  await expect(page.getByText('Converted to AVIF').first()).toBeVisible({ timeout: 60_000 });
  if (CLOUD) {
    // The API on another origin: upload, progress stream and download.
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Converted to AVIF')).toHaveCount(2, { timeout: 60_000 });
  } else {
    await expect(page.getByText('Converting TGA to AVIF is coming soon.')).toBeVisible();
  }
  expect(violations).toEqual([]);
});
