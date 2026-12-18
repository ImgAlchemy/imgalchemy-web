import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { type Page, expect, test } from '@playwright/test';

interface FilePayload {
  name: string;
  mimeType: string;
  buffer: Buffer;
}

/** Real images encoded by the browser itself, so the tests don't need binary fixtures. */
async function makeImage(page: Page, type: 'image/png' | 'image/jpeg', w: number, h: number) {
  const bytes = await page.evaluate(
    async ({ type, w, h }) => {
      const canvas = new OffscreenCanvas(w, h);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('no 2d context');
      ctx.fillStyle = '#6d28d9';
      ctx.fillRect(0, 0, w, h);
      const blob = await canvas.convertToBlob({ type });
      return [...new Uint8Array(await blob.arrayBuffer())];
    },
    { type, w, h },
  );
  return Buffer.from(bytes);
}

const queue = (page: Page) =>
  page
    .getByRole('region', { name: /file/ })
    .or(page.locator('section[aria-labelledby="queue-title"]'));

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('adds files with the picker, shows thumbnails, real format and dimensions', async ({
  page,
}) => {
  const png = await makeImage(page, 'image/png', 640, 480);
  const files: FilePayload[] = [
    { name: 'holiday.png', mimeType: 'image/png', buffer: png },
    // A PNG pretending to be a JPG.
    { name: 'liar.jpg', mimeType: 'image/jpeg', buffer: png },
  ];
  await page.getByTestId('file-input').setInputFiles(files);

  const list = queue(page);
  await expect(list.getByRole('heading', { name: '2 files' })).toBeVisible();
  await expect(list.getByRole('img', { name: 'holiday.png' })).toBeVisible();
  await expect(list.getByText('640 × 480').first()).toBeVisible();
  await expect(list.getByText('Detected as PNG')).toBeVisible();
  await expect(page.getByText('2 files added')).toBeAttached();
});

test('rejects unsupported files with a friendly message', async ({ page }) => {
  await page.getByTestId('file-input').setInputFiles({
    name: 'report.docx',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    buffer: Buffer.from('PK\u0003\u0004 not an image'),
  });
  // Next.js has its own (empty) route announcer with role="alert".
  const alert = page.getByRole('alert').filter({ hasText: "couldn't be added" });
  await expect(alert).toContainText("1 file couldn't be added");
  await expect(alert).toContainText('report.docx');
  await expect(alert).toContainText('Supported formats: JPEG, PNG');
  await alert.getByRole('button', { name: 'Dismiss' }).click();
  await expect(alert).toHaveCount(0);
});

test('adds files by drag and drop', async ({ page }) => {
  const jpg = [...(await makeImage(page, 'image/jpeg', 32, 16))];
  const dataTransfer = await page.evaluateHandle((bytes) => {
    const dt = new DataTransfer();
    dt.items.add(new File([new Uint8Array(bytes)], 'dropped.jpg', { type: 'image/jpeg' }));
    return dt;
  }, jpg);
  const zone = page.getByRole('region', { name: 'Drop your images here' });
  await zone.dispatchEvent('dragenter', { dataTransfer });
  await expect(zone).toHaveAttribute('data-dragging', 'true');
  await zone.dispatchEvent('drop', { dataTransfer });
  await expect(queue(page).getByText('dropped.jpg')).toBeVisible();
  await expect(queue(page).getByText('32 × 16')).toBeVisible();
});

test('adds an image pasted with Ctrl/Cmd+V', async ({ page }) => {
  const png = [...(await makeImage(page, 'image/png', 8, 8))];
  await page.evaluate((bytes) => {
    const dt = new DataTransfer();
    dt.items.add(new File([new Uint8Array(bytes)], 'image.png', { type: 'image/png' }));
    document.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true }));
  }, png);
  await expect(queue(page).getByText('image.png')).toBeVisible();
});

test('adds the images of a folder', async ({ page }) => {
  const dir = await mkdtemp(path.join(tmpdir(), 'imgalchemy-'));
  const png = await makeImage(page, 'image/png', 4, 4);
  await writeFile(path.join(dir, 'one.png'), png);
  await writeFile(path.join(dir, 'two.png'), png);
  await page.getByTestId('folder-input').setInputFiles(dir);
  await expect(queue(page).getByRole('heading', { name: '2 files' })).toBeVisible();
});

test('removes one file, then clears all', async ({ page }) => {
  const png = await makeImage(page, 'image/png', 4, 4);
  await page.getByTestId('file-input').setInputFiles([
    { name: 'a.png', mimeType: 'image/png', buffer: png },
    { name: 'b.png', mimeType: 'image/png', buffer: png },
  ]);
  await page.getByRole('button', { name: 'Remove a.png' }).click();
  await expect(queue(page).getByRole('heading', { name: '1 file' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear all' }).click();
  await expect(page.locator('section[aria-labelledby="queue-title"]')).toHaveCount(0);
});

test('virtualizes long queues and keeps the page responsive', async ({ page }) => {
  const png = await makeImage(page, 'image/png', 4, 4);
  const files = Array.from({ length: 120 }, (_, i) => ({
    name: `img-${String(i).padStart(3, '0')}.png`,
    mimeType: 'image/png',
    buffer: png,
  }));
  await page.getByTestId('file-input').setInputFiles(files);
  await expect(queue(page).getByRole('heading', { name: '120 files' })).toBeVisible();
  const rendered = await page.locator('section[aria-labelledby="queue-title"] li').count();
  expect(rendered).toBeLessThan(60);
  await page.locator('section[aria-labelledby="queue-title"] li').last().scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 20_000);
  await expect(queue(page).getByText('img-119.png')).toBeVisible();
});

test('keyboard users can open the file picker', async ({ page }) => {
  const choose = page.getByRole('button', { name: 'Choose images' });
  await choose.focus();
  const chooser = page.waitForEvent('filechooser');
  await page.keyboard.press('Enter');
  const fileChooser = await chooser;
  expect(fileChooser.isMultiple()).toBe(true);
});

test.describe('French', () => {
  test('formats sizes and messages for the locale', async ({ page }) => {
    await page.goto('/fr');
    const png = await makeImage(page, 'image/png', 1200, 900);
    await page
      .getByTestId('file-input')
      .setInputFiles({ name: 'photo.png', mimeType: 'image/png', buffer: png });
    await expect(page.getByRole('heading', { name: '1 fichier' })).toBeVisible();
    await expect(page.getByText('1 200 × 900').or(page.getByText('1 200 × 900'))).toBeVisible();
  });
});

test('keyboard reveals formats and the picker stays usable after adding a file', async ({
  page,
}) => {
  const zone = page.getByRole('region', { name: 'Drop your images here' });
  const formats = zone.locator('summary');
  await formats.focus();
  await page.keyboard.press('Enter');
  await expect(zone.getByText(/^Accepted:/)).toBeVisible();
  const height = await zone.evaluate((element) => element.clientHeight);
  await page.getByTestId('file-input').setInputFiles({
    name: 'sky.png',
    mimeType: 'image/png',
    buffer: await makeImage(page, 'image/png', 24, 24),
  });
  await expect(zone).toHaveAttribute('data-compact', 'true');
  expect(await zone.evaluate((element) => element.clientHeight)).toBeLessThan(height);
  await expect(zone.getByRole('button', { name: 'Choose images' })).toBeEnabled();
});
