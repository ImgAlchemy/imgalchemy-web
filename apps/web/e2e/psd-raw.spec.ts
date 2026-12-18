import { readFileSync } from 'node:fs';

import AxeBuilder from '@axe-core/playwright';
import { type Page, expect, test } from '@playwright/test';
import { writePsdUint8Array } from 'ag-psd';

import { CLOUD } from './flags.ts';
import { cr3, nef, raf } from './raw-files.ts';

const api = (name: string) =>
  new Uint8Array(readFileSync(new URL(`../../api/test/fixtures/${name}`, import.meta.url)));
/** 64×48 gradient: red grows left to right, green top to bottom. */
const JPEG = api('sunset.jpg');
/** The same without its EXIF segment, like the JPEG most cameras put in their RAW files. */
const BARE_JPEG = Uint8Array.from([...JPEG.slice(0, 20), ...JPEG.slice(20 + 2 + 0x70)]);

const upload = (page: Page, name: string, bytes: Uint8Array) =>
  page
    .getByTestId('file-input')
    .setInputFiles({ name, mimeType: 'application/octet-stream', buffer: Buffer.from(bytes) });

/** Size and corner colors (top left, top right, bottom left) of the converted file. */
const result = (page: Page) =>
  page.evaluate(async () => {
    const link = document.querySelector<HTMLAnchorElement>('a[download]');
    if (!link) throw new Error('no download link');
    const bitmap = await createImageBitmap(await (await fetch(link.href)).blob());
    const { width, height } = bitmap;
    const ctx = new OffscreenCanvas(width, height).getContext('2d');
    if (!ctx) throw new Error('no 2d context');
    ctx.drawImage(bitmap, 0, 0);
    const at = (x: number, y: number) => [...ctx.getImageData(x, y, 1, 1).data];
    return { width, height, corners: [at(1, 1), at(width - 2, 1), at(1, height - 2)] };
  });

/** A 40×30 PSD with a layer, its left half transparent. */
const psd = (hasRealMergedData: boolean, blank = false) => {
  const picture = (color: (x: number) => number[]) => {
    const data = new Uint8ClampedArray(40 * 30 * 4);
    for (let i = 0; i < 40 * 30; i++) data.set(color(i % 40), i * 4);
    return { width: 40, height: 30, data } as ImageData;
  };
  const art = picture((x) => (x < 20 ? [0, 0, 0, 0] : [20, 90, 200, 255]));
  return writePsdUint8Array({
    width: 40,
    height: 30,
    imageData: blank ? picture(() => [255, 255, 255, 255]) : art,
    children: [{ name: 'Art', imageData: art }],
    imageResources: {
      versionInfo: { hasRealMergedData, writerName: 'test', readerName: 'test', fileVersion: 1 },
    },
  });
};

test('a NEF becomes an upright JPG from its built-in preview', async ({ page }) => {
  const sent: string[] = [];
  page.on('request', (r) => {
    if (r.postDataBuffer()) sent.push(r.url());
  });
  await page.goto('/nef-to-jpg');
  await upload(page, 'DSC_0001.NEF', nef(BARE_JPEG, JPEG.slice(0, 20), 6));
  await expect(page.getByText('Converted to JPEG')).toBeVisible();
  await expect(page.getByText(/^Made from the JPEG preview your camera saved/)).toContainText(
    /48\s×\s64/,
  );
  await expect(page.getByText('On your device').first()).toBeVisible();
  const { width, height, corners } = await result(page);
  expect([width, height]).toEqual([48, 64]);
  // Turned a quarter clockwise: green now grows right to left, red top to bottom.
  const [topLeft = [], topRight = [], bottomLeft = []] = corners;
  expect(topLeft[1]).toBeGreaterThan(200);
  expect(topRight[1]).toBeLessThan(50);
  expect(topLeft[0]).toBeLessThan(50);
  expect(bottomLeft[0]).toBeGreaterThan(200);
  expect(sent).toEqual([]);
});

test('CR3 and RAF files are converted too, in one batch', async ({ page }) => {
  await page.goto('/raw-to-jpg');
  await page.getByTestId('file-input').setInputFiles([
    { name: 'a.CR3', mimeType: '', buffer: Buffer.from(cr3(JPEG)) },
    { name: 'b.RAF', mimeType: '', buffer: Buffer.from(raf(JPEG)) },
  ]);
  await expect(page.getByText('Converted to JPEG')).toHaveCount(2);
  await expect(page.getByText(/^Made from the JPEG preview/)).toHaveCount(2);
});

test('a RAW result can be compared with its preview', async ({ page }) => {
  await page.goto('/raw-to-jpg');
  await upload(page, 'a.CR3', cr3(BARE_JPEG, 6));
  await page.getByRole('button', { name: 'Compare a.CR3 with the original' }).click();
  const original = page.getByRole('dialog').getByRole('img', { name: 'Original' });
  await expect(original).toBeVisible();
  await expect
    .poll(() => original.evaluate((img: HTMLImageElement) => [img.naturalWidth, img.naturalHeight]))
    .toEqual([48, 64]);
});

test('a RAW file without a preview explains the local limit or requests cloud consent', async ({
  page,
}) => {
  await page.goto('/dng-to-jpg');
  await upload(page, 'sensor.dng', api('sunset.dng'));
  if (CLOUD) {
    await expect(page.getByText('Needs our secure server: waiting for your OK')).toBeVisible();
    await page.getByRole('button', { name: 'Skip this file' }).click();
    await expect(page.getByText('Skipped: needs our secure server')).toBeVisible();
    return;
  }
  await expect(
    page.getByText("This RAW file has no JPEG preview inside, so it can't be converted here."),
  ).toBeVisible();
});

test('a PSD becomes a PNG with its transparency; ag-psd is only loaded then', async ({ page }) => {
  const scripts: string[] = [];
  page.on('response', async (r) => {
    if (!r.url().endsWith('.js')) return;
    const body = await r.text().catch(() => '');
    if (body.includes('Invalid PSD file version')) scripts.push(r.url());
  });
  await page.goto('/psd-to-png');
  await upload(page, 'photo.jpg', JPEG);
  await expect(page.getByText('Converted to PNG')).toBeVisible();
  expect(scripts).toEqual([]);
  await page
    .getByRole('button', { name: /^Remove/ })
    .first()
    .click();

  await upload(page, 'poster.psd', psd(true));
  await expect(page.getByText('Converted to PNG')).toBeVisible();
  const { width, height, corners } = await result(page);
  expect([width, height]).toEqual([40, 30]);
  expect(corners[0]?.[3]).toBe(0);
  expect(corners[1]).toEqual([20, 90, 200, 255]);
});

test('a PSD without its flattened image explains what to do', async ({ page }) => {
  await page.goto('/psd-to-png');
  await upload(page, 'layers.psd', psd(false, true));
  await expect(page.getByText(/turn on “Maximize compatibility”/)).toBeVisible();
  await expect(page.locator('a[download]')).toHaveCount(0);
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the preview note is accessible in Arabic (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/ar/nef-to-jpg');
    await upload(page, 'DSC_0001.NEF', nef(JPEG, JPEG.slice(0, 20)));
    await expect(page.getByText(/^أُنشئت من معاينة JPEG/)).toBeVisible();
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
