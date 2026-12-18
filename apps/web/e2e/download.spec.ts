import { readFile } from 'node:fs/promises';

import { type Download, type Page, expect, test } from '@playwright/test';

import { type ZipFile, isWebp, readZip } from './zip.ts';

/** PNGs with noisy content, created in the page and picked with the file input. */
async function pickPngs(page: Page, names: string[], w = 64, h = 48) {
  await page.evaluate(
    async ({ names, w, h }) => {
      const transfer = new DataTransfer();
      for (const [n, name] of names.entries()) {
        const canvas = new OffscreenCanvas(w, h);
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('no 2d context');
        const img = ctx.createImageData(w, h);
        for (let i = 0; i < img.data.length; i += 4) {
          img.data[i] = (i * 7 + n * 13) % 256;
          img.data[i + 1] = Math.floor(Math.random() * 256);
          img.data[i + 2] = (i >> 6) % 256;
          img.data[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
        const blob = await canvas.convertToBlob({ type: 'image/png' });
        transfer.items.add(new File([blob], name, { type: 'image/png' }));
      }
      const input = document.querySelector<HTMLInputElement>('[data-testid="file-input"]');
      if (!input) throw new Error('file input missing');
      input.files = transfer.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    },
    { names, w, h },
  );
}

const downloadAll = (page: Page) => page.getByRole('button', { name: 'Download all (ZIP)' });

async function zipFrom(page: Page): Promise<{ download: Download; files: ZipFile[] }> {
  const [download] = await Promise.all([page.waitForEvent('download'), downloadAll(page).click()]);
  const path = await download.path();
  return { download, files: readZip(await readFile(path)) };
}

const linkNames = (page: Page) =>
  page.locator('a[download]').evaluateAll((links) => links.map((a) => a.getAttribute('download')));

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('downloads 100 converted files as one ZIP', async ({ page }) => {
  test.slow();
  const names = Array.from({ length: 100 }, (_, i) => `photo-${i + 1}.png`);
  await pickPngs(page, names, 48, 32);
  await expect(page.getByRole('status').filter({ hasText: 'All converted' })).toBeVisible({
    timeout: 120_000,
  });

  const { download, files } = await zipFrom(page);
  expect(download.suggestedFilename()).toMatch(/^imgalchemy-\d{4}-\d{2}-\d{2}\.zip$/);
  expect(files.map((f) => f.name)).toEqual(names.map((n) => n.replace('.png', '.webp')));
  for (const file of files) expect(isWebp(file.head), file.name).toBe(true);
});

test('gives duplicates -1, -2 and applies the rename pattern without converting again', async ({
  page,
}) => {
  await pickPngs(page, ['photo.png', 'photo.png', 'Photo.png']);
  await expect(page.getByText('Converted to WebP')).toHaveCount(3);
  expect(await linkNames(page)).toEqual(['photo.webp', 'photo-1.webp', 'Photo-2.webp']);
  expect((await zipFrom(page)).files.map((f) => f.name)).toEqual([
    'photo.webp',
    'photo-1.webp',
    'Photo-2.webp',
  ]);

  const before = await page
    .locator('a[download]')
    .evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).href));
  await page.getByRole('button', { name: /^Settings/ }).click();
  const field = page.getByLabel('File names');
  await expect(field).toHaveValue('{name}.{ext}');
  const previews = page.getByTestId('rename-preview').getByRole('listitem');
  await expect(previews).toHaveText(['photo.webp', 'photo-1.webp', 'Photo-2.webp']);
  await page.getByRole('button', { name: 'Name + number' }).press('Enter');
  await expect(previews).toHaveText(['photo-1.webp', 'photo-2.webp', 'Photo-3.webp']);
  await page.getByRole('button', { name: 'Number only' }).click();
  await expect(previews).toHaveText(['1.webp', '2.webp', '3.webp']);
  await expect.poll(() => linkNames(page)).toEqual(['1.webp', '2.webp', '3.webp']);
  await page.getByRole('button', { name: 'Original name' }).click();
  await expect(field).toHaveValue('{name}.{ext}');
  await field.fill('holiday-{n}');
  await expect(previews).toHaveText(['holiday-1.webp', 'holiday-2.webp', 'holiday-3.webp']);
  await field.press('Enter');
  await expect
    .poll(() => linkNames(page))
    .toEqual(['holiday-1.webp', 'holiday-2.webp', 'holiday-3.webp']);
  // Same results: renaming doesn't convert again.
  expect(
    await page
      .locator('a[download]')
      .evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).href)),
  ).toEqual(before);
  expect((await zipFrom(page)).files.map((f) => f.name)).toEqual([
    'holiday-1.webp',
    'holiday-2.webp',
    'holiday-3.webp',
  ]);

  // Remembered on the device.
  await page.reload();
  await pickPngs(page, ['x.png']);
  await page.getByRole('button', { name: /^Settings/ }).click();
  await expect(page.getByLabel('File names')).toHaveValue('holiday-{n}');
});

test('downloads one file, and shows the size saved', async ({ page }) => {
  await pickPngs(page, ['cat.png'], 320, 240);
  await expect(page.getByText('Converted to WebP')).toBeVisible();
  await expect(downloadAll(page)).toHaveCount(0);
  await expect(page.getByText(/\d+\s?% smaller/)).toBeVisible();

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name: 'Download cat.webp' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe('cat.webp');
  expect(isWebp((await readFile(await download.path())).subarray(0, 12))).toBe(true);
});

test('warns before leaving with results not downloaded', async ({ page }) => {
  await pickPngs(page, ['a.png', 'b.png']);
  await expect(page.getByText('Converted to WebP')).toHaveCount(2);
  // The browser only asks after the user interacted with the page.
  await page.getByRole('button', { name: /^Settings/ }).click();

  const dialog = page.waitForEvent('dialog');
  await page.close({ runBeforeUnload: true });
  const shown = await dialog;
  expect(shown.type()).toBe('beforeunload');
  await shown.accept();
});

test('no warning once everything was downloaded', async ({ page }) => {
  await pickPngs(page, ['a.png', 'b.png']);
  await expect(page.getByText('Converted to WebP')).toHaveCount(2);
  await zipFrom(page);

  let warned = false;
  page.on('dialog', (d) => {
    warned = true;
    void d.accept();
  });
  await page.close({ runBeforeUnload: true });
  expect(warned).toBe(false);
});
