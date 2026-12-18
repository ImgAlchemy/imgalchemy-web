import { type Page, expect, test } from '@playwright/test';

/** A photo-like PNG (smooth gradients with a little grain), encoded by the browser itself. */
async function photo(page: Page, w: number, h: number) {
  const bytes = await page.evaluate(
    async ({ w, h }) => {
      const canvas = new OffscreenCanvas(w, h);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('no 2d context');
      const img = ctx.createImageData(w, h);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          const grain = Math.random() * 40;
          img.data[i] = ((x / w) * 255 + grain) % 256;
          img.data[i + 1] = ((y / h) * 255 + grain) % 256;
          img.data[i + 2] = (((x + y) / (w + h)) * 255 + grain) % 256;
          img.data[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      const blob = await canvas.convertToBlob({ type: 'image/png' });
      return [...new Uint8Array(await blob.arrayBuffer())];
    },
    { w, h },
  );
  return { name: 'photo.png', mimeType: 'image/png', buffer: Buffer.from(bytes) };
}

/** Size and pixel dimensions of the converted file, read back from its download link. */
const output = (page: Page) =>
  page.evaluate(async () => {
    const link = document.querySelector<HTMLAnchorElement>('a[download]');
    if (!link) throw new Error('no download link');
    const blob = await (await fetch(link.href)).blob();
    const bitmap = await createImageBitmap(blob);
    return { name: link.download, size: blob.size, width: bitmap.width, height: bitmap.height };
  });

test('compresses an image under the chosen size', async ({ page }) => {
  test.slow();
  await page.goto('/compress');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Compress images to a target size',
  );
  await page.getByLabel('Other (KB)').fill('60');
  await page.getByTestId('file-input').setInputFiles(await photo(page, 1600, 1200));
  await expect(page.getByText('Converted to JPEG')).toBeVisible({ timeout: 60_000 });
  const result = await output(page);
  expect(result.name).toBe('photo.jpg');
  expect(result.size).toBeLessThanOrEqual(60_000);
  // Compressing never changes the dimensions.
  expect([result.width, result.height]).toEqual([1600, 1200]);
});

test('resizes an image with a preset, cropping around the center', async ({ page }) => {
  test.slow();
  await page.goto('/resize');
  await page.getByRole('button', { name: 'Instagram post' }).click();
  await expect(page.getByRole('button', { name: 'Instagram post' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.getByTestId('file-input').setInputFiles(await photo(page, 1600, 1200));
  await page.getByLabel('Convert to').selectOption('webp');
  await expect(page.getByText('Converted to WebP')).toBeVisible({ timeout: 60_000 });
  await expect(page.getByText('1,080 × 1,080', { exact: true })).toBeVisible();
  const result = await output(page);
  expect([result.width, result.height]).toEqual([1080, 1080]);
});

test('leaves the plain converter untouched by the tool settings', async ({ page }) => {
  test.slow();
  await page.goto('/resize');
  await page.getByRole('button', { name: 'Instagram post' }).click();
  await page.goto('/');
  await page.getByTestId('file-input').setInputFiles(await photo(page, 1600, 1200));
  await page.getByLabel('Convert to').selectOption('jpg');
  await expect(page.getByText('Converted to JPEG')).toBeVisible({ timeout: 60_000 });
  const result = await output(page);
  expect([result.width, result.height]).toEqual([1600, 1200]);
});

test('custom size can be cleared without losing the last valid target', async ({ page }) => {
  await page.goto('/compress');
  const kb = page.getByLabel('Other (KB)');
  await kb.fill('75');
  await kb.clear();
  await expect(kb).toHaveValue('');
  await expect(kb).toHaveAccessibleDescription(/75 kB/i);
  await kb.pressSequentially('123');
  await expect(kb).toHaveValue('123');
  for (const invalid of ['0', '2.5', '100001']) {
    await kb.fill(invalid);
    await expect(kb).toHaveAttribute('aria-invalid', 'true');
    await expect(kb).toHaveAccessibleDescription(/123 kB/i);
    await kb.press('Escape');
    await expect(kb).toHaveValue('123');
  }
  await kb.clear();
  await kb.press('Tab');
  await expect(kb).toHaveValue('123');
  await page.reload();
  await expect(kb).toHaveValue('123');
  await kb.clear();
  await page.getByRole('button', { name: /^50 kB$/i }).click();
  await expect(kb).toHaveValue('50');
});

test('swaps dimensions and previews proportional sizing', async ({ page }) => {
  await page.goto('/resize');
  const w = page.getByLabel('Width (px)');
  const h = page.getByLabel('Height (px)');
  await w.fill('120');
  await h.clear();
  await page.getByTestId('file-input').setInputFiles(await photo(page, 320, 240));
  await expect(page.getByText('First image after resizing')).toContainText('120 × 90');
  await page.getByRole('button', { name: 'Swap width and height' }).press('Enter');
  await expect(w).toHaveValue('');
  await expect(h).toHaveValue('120');
  await expect(page.getByText('First image after resizing')).toContainText('160 × 120');
});
