import { readFile } from 'node:fs/promises';

import { type Page, expect, test } from '@playwright/test';

const fixture = async (name: string, mimeType: string) => ({
  name,
  mimeType,
  buffer: await readFile(new URL(`./fixtures/${name}`, import.meta.url)),
});

/** First bytes of the converted file behind the card's download link. */
const outputHead = (page: Page) =>
  page
    .locator('a[download]')
    .first()
    .evaluate(async (a) => {
      const bytes = new Uint8Array(
        await (await fetch((a as HTMLAnchorElement).href)).arrayBuffer(),
      );
      return String.fromCharCode(...bytes.slice(0, 12));
    });

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('converts a TIFF on the device', async ({ page }) => {
  await page.getByTestId('file-input').setInputFiles(await fixture('sunset.tif', 'image/tiff'));
  await expect(page.getByText('Converted to WebP')).toBeVisible();
  expect((await outputHead(page)).slice(8, 12)).toBe('WEBP');
  await expect(page.getByRole('link', { name: 'Download sunset.webp' })).toBeVisible();
});

test('converts LZW TIFFs, and every page of a multi-page one', async ({ page }) => {
  await page
    .getByTestId('file-input')
    .setInputFiles([
      await fixture('sunset-lzw.tif', 'image/tiff'),
      await fixture('two-pages.tif', 'image/tiff'),
    ]);
  await expect(page.getByText('Converted to WebP')).toHaveCount(3);
  for (const name of ['sunset-lzw.webp', 'two-pages-p01.webp', 'two-pages-p02.webp']) {
    await expect(page.getByRole('link', { name: `Download ${name}` })).toBeVisible();
  }
  // Two different pictures, not twice the first page.
  const [first, second] = await page.getByRole('link', { name: /two-pages/ }).evaluateAll((links) =>
    Promise.all(
      links.map(async (a) => {
        const file = await (await fetch((a as HTMLAnchorElement).href)).arrayBuffer();
        const hash = await crypto.subtle.digest('SHA-256', file);
        return [...new Uint8Array(hash)].join();
      }),
    ),
  );
  expect(first).not.toBe(second);
});

test('says that a TIFF cut short is damaged', async ({ page }) => {
  const file = await fixture('sunset.tif', 'image/tiff');
  const buffer = file.buffer.subarray(0, file.buffer.length / 2);
  await page.getByTestId('file-input').setInputFiles({ ...file, buffer });
  await expect(page.getByText("This file seems damaged and couldn't be read.")).toBeVisible();
  await expect(page.locator('a[download]')).toHaveCount(0);
});

test('writes a PDF on the device', async ({ page }) => {
  await page.evaluate(() => localStorage.setItem('imgalchemy:target', 'pdf'));
  await page.reload();
  await page.getByTestId('file-input').setInputFiles(await fixture('sunset.tif', 'image/tiff'));
  await expect(page.getByText('Converted to PDF')).toBeVisible();
  expect((await outputHead(page)).slice(0, 5)).toBe('%PDF-');
  await expect(page.getByRole('link', { name: 'Download sunset.pdf' })).toBeVisible();
});

test('joins converted PDFs into one document', async ({ page }) => {
  await page.evaluate(() => localStorage.setItem('imgalchemy:target', 'pdf'));
  await page.reload();
  await page
    .getByTestId('file-input')
    .setInputFiles([
      await fixture('sunset.tif', 'image/tiff'),
      await fixture('sunset-lzw.tif', 'image/tiff'),
    ]);
  await expect(page.getByText('Converted to PDF')).toHaveCount(2);
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download as one PDF' }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/^imgalchemy-\d{4}-\d{2}-\d{2}\.pdf$/);
  const body = (await readFile(await download.path())).toString('latin1');
  expect(body.startsWith('%PDF-')).toBe(true);
  expect(body).toContain('/Count 2');
});

test('decodes JPEG XL on the device', async ({ page }) => {
  await page.getByTestId('file-input').setInputFiles(await fixture('sunset.jxl', 'image/jxl'));
  await page.getByLabel('Convert to').selectOption('png');
  await expect(page.getByText('Converted to PNG')).toBeVisible();
  expect((await outputHead(page)).slice(1, 4)).toBe('PNG');
});

test('writes still and animated GIFs', async ({ page }) => {
  await page.evaluate(() => localStorage.setItem('imgalchemy:target', 'gif'));
  await page.reload();
  await page
    .getByTestId('file-input')
    .setInputFiles([
      await fixture('sunset.tif', 'image/tiff'),
      await fixture('animated.gif', 'image/gif'),
    ]);
  await expect(page.getByText('Converted to GIF')).toHaveCount(2);
  expect((await outputHead(page)).slice(0, 6)).toBe('GIF89a');
  await expect(page.getByText('Animation kept: 2 frames.')).toHaveCount(1);

  await page.getByRole('button', { name: /^Settings/ }).click();
  await expect(page.getByLabel('Colors')).toHaveValue('256');
  await expect(page.getByLabel('Dithering')).toBeChecked();
});

test('converts HEIC on the device in every browser', async ({ page }) => {
  await page.getByTestId('file-input').setInputFiles(await fixture('sunset.heic', 'image/heic'));
  // Default target for a HEIC input: JPG.
  await expect(page.getByText('Converted to JPEG')).toBeVisible();
  const head = await outputHead(page);
  expect(head.charCodeAt(0)).toBe(0xff);
  expect(head.charCodeAt(1)).toBe(0xd8);
  await expect(page.getByRole('link', { name: 'Download sunset.jpg' })).toBeVisible();
});
