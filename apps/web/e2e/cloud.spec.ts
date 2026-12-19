import { readFile } from 'node:fs/promises';

import { type Page, expect, test } from '@playwright/test';

import { CLOUD } from './flags.ts';
import { isWebp, readZip } from './zip.ts';

// The cloud path is off in v1 (lib/flags.ts): these run in the CI job that builds with it on.
test.skip(!CLOUD, 'cloud path off (NEXT_PUBLIC_CLOUD_ENABLED)');

const TGA = new URL('../../api/test/fixtures/sunset.tga', import.meta.url);
const API = 'http://127.0.0.1:4000/v1';

/**
 * Picks PNGs made in the page and the TGA fixture at once, like a user selecting a folder:
 * PNG converts on the device, TGA needs the secure server.
 */
async function pickMixed(page: Page, pngs: string[], tgas: string[]) {
  const tga = [...(await readFile(TGA))];
  await page.evaluate(
    async ({ pngs, tgas, tga }) => {
      const transfer = new DataTransfer();
      for (const [n, name] of pngs.entries()) {
        const canvas = new OffscreenCanvas(48, 32);
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('no 2d context');
        ctx.fillStyle = `hsl(${n * 60} 70% 50%)`;
        ctx.fillRect(0, 0, 48, 32);
        transfer.items.add(new File([await canvas.convertToBlob({ type: 'image/png' })], name));
      }
      for (const name of tgas) {
        transfer.items.add(new File([new Uint8Array(tga)], name, { type: 'image/x-tga' }));
      }
      const input = document.querySelector<HTMLInputElement>('[data-testid="file-input"]');
      if (!input) throw new Error('file input missing');
      input.files = transfer.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    },
    { pngs, tgas, tga },
  );
}

const notice = (page: Page) => page.getByRole('region', { name: /secure server/ });

/** As if the user had already pressed "Continue" in this browser session. */
async function consentGiven(page: Page) {
  await page.evaluate(() => sessionStorage.setItem('imgalchemy:cloud-consent', 'granted'));
  await page.reload();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('a mixed batch (device + secure server) ends in one ZIP', async ({ page }) => {
  await pickMixed(page, ['a.png', 'b.png'], ['poster.tga']);
  await expect(page.getByText('Converted to WebP')).toHaveCount(2);
  // Nothing leaves the device before the user agrees.
  await expect(notice(page)).toContainText(
    "1 file needs our secure server. They're deleted within 1 hour.",
  );
  await expect(page.getByText('Needs our secure server: waiting for your OK')).toBeVisible();
  await expect(page.getByText('On your device')).toHaveCount(2);
  await expect(page.getByText('Secure cloud')).toHaveCount(1);

  await notice(page).getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Converted to WebP')).toHaveCount(3);
  await expect(notice(page)).toHaveCount(0);

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download all (ZIP)' }).click(),
  ]);
  const files = readZip(await readFile(await download.path()));
  expect(files.map((f) => f.name)).toEqual(['a.webp', 'b.webp', 'poster.webp']);
  for (const file of files) expect(isWebp(file.head), file.name).toBe(true);
});

test('"Skip these files" keeps them on the device, and the answer lasts for the session', async ({
  page,
}) => {
  await pickMixed(page, ['a.png'], ['one.tga', 'two.tga']);
  await notice(page).getByRole('button', { name: 'Skip these files' }).click();
  await expect(page.getByText('Skipped: needs our secure server')).toHaveCount(2);
  await expect(page.getByText('Converted to WebP')).toHaveCount(1);

  await page.reload();
  await pickMixed(page, [], ['three.tga']);
  await expect(page.getByText('Skipped: needs our secure server')).toBeVisible();
  await expect(notice(page)).toHaveCount(0);
});

test('deletes a cloud result from the server on request', async ({ page, request }) => {
  await consentGiven(page);
  const jobs: string[] = [];
  page.on('response', async (res) => {
    if (res.url().endsWith('/v1/convert') && res.status() === 202) {
      jobs.push(((await res.json()) as { jobId: string }).jobId);
    }
  });
  await pickMixed(page, [], ['poster.tga']);
  await expect(page.getByText('Converted to WebP')).toBeVisible();
  expect(jobs).toHaveLength(1);
  expect((await request.get(`${API}/jobs/${jobs[0]}`)).status()).toBe(200);

  await page.getByRole('button', { name: 'Delete poster.tga from our server now' }).click();
  await expect(page.getByText('Deleted from our server.')).toBeVisible();
  expect((await request.get(`${API}/jobs/${jobs[0]}`)).status()).toBe(404);
  // The converted copy in the browser stays downloadable.
  await expect(page.getByRole('link', { name: 'Download poster.webp' })).toBeVisible();
});

test('explains API refusals: daily quota, file too large', async ({ page }) => {
  await consentGiven(page);
  let call = 0;
  await page.route('**/v1/convert', (route) => {
    call++;
    return route.fulfill(
      call === 1
        ? {
            status: 429,
            json: { error: { code: 'QUOTA_EXCEEDED', message: 'quota', details: { limit: 20 } } },
          }
        : {
            status: 413,
            json: {
              error: { code: 'FILE_TOO_LARGE', message: 'big', details: { limit: 52428800 } },
            },
          },
    );
  });
  await pickMixed(page, [], ['one.tga', 'two.tga']);
  await expect(
    page.getByText(
      "Today's free cloud conversions are used up. Formats your browser converts still work.",
    ),
  ).toBeVisible();
  await expect(
    page.getByText(
      'This file is too large for cloud conversion (max 50 MB). Try resizing it first.',
    ),
  ).toBeVisible();
});

test('offline: says so, then retries by itself when the connection is back', async ({
  page,
  context,
}) => {
  await consentGiven(page);
  // The user was converting, then lost the connection (the app's code is already loaded).
  await pickMixed(page, ['before.png'], []);
  await expect(page.getByText('Converted to WebP')).toBeVisible();
  await context.setOffline(true);
  await pickMixed(page, [], ['poster.tga']);
  await expect(page.getByText("You're offline — will retry when you're back.")).toBeVisible();
  await context.setOffline(false);
  await expect(page.getByText('Converted to WebP')).toHaveCount(2);
});

test('the cloud notice is accessible in Arabic (RTL)', async ({ page }) => {
  await page.goto('/ar');
  await pickMixed(page, [], ['poster.tga']);
  const region = page.getByRole('region', { name: /خادمنا الآمن/ });
  await expect(region).toBeVisible();
  await expect(region.getByRole('button', { name: 'متابعة' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
});
