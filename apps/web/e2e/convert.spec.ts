import { readFile } from 'node:fs/promises';

import { type Page, expect, test } from '@playwright/test';

import { formatBytes } from '../lib/format.ts';

import { CLOUD } from './flags.ts';
import { readZip } from './zip.ts';

/**
 * PNGs with noisy content (so encoders have real work), encoded by the browser itself and kept
 * in the page as `File`s (window.__pngs).
 */
async function generatePngs(page: Page, count: number, w: number, h: number) {
  await page.evaluate(
    async ({ count, w, h }) => {
      const files: File[] = [];
      for (let n = 0; n < count; n++) {
        const canvas = new OffscreenCanvas(w, h);
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('no 2d context');
        const img = ctx.createImageData(w, h);
        for (let i = 0; i < img.data.length; i += 4) {
          img.data[i] = (i * 7 + n * 13) % 256;
          img.data[i + 1] = Math.floor(Math.random() * 256);
          img.data[i + 2] = (i >> 6) % 256;
          img.data[i + 3] = i % 3 === 0 ? 128 : 255;
        }
        ctx.putImageData(img, 0, 0);
        const blob = await canvas.convertToBlob({ type: 'image/png' });
        files.push(new File([blob], `photo-${n + 1}.png`, { type: 'image/png' }));
      }
      (window as unknown as { __pngs: File[] }).__pngs = files;
    },
    { count, w, h },
  );
}

/** The generated PNGs as Playwright file payloads (for `setInputFiles`). */
async function makePngs(page: Page, count: number, w: number, h: number) {
  await generatePngs(page, count, w, h);
  const list = await page.evaluate(() =>
    Promise.all(
      (window as unknown as { __pngs: File[] }).__pngs.map(async (f) => [
        ...new Uint8Array(await f.arrayBuffer()),
      ]),
    ),
  );
  return list.map((bytes, i) => ({
    name: `photo-${i + 1}.png`,
    mimeType: 'image/png',
    buffer: Buffer.from(bytes),
  }));
}

/**
 * Picks the generated PNGs with the file input, like a user would. Unlike `setInputFiles`, the
 * files are already in the page: Playwright doesn't have to push megabytes of buffers through
 * the renderer's main thread, which the jank probe would otherwise blame on the app.
 */
const pickGeneratedPngs = (page: Page) =>
  page.evaluate(() => {
    const transfer = new DataTransfer();
    for (const file of (window as unknown as { __pngs: File[] }).__pngs) transfer.items.add(file);
    const input = document.querySelector<HTMLInputElement>('[data-testid="file-input"]');
    if (!input) throw new Error('file input missing');
    input.files = transfer.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });

/** Records the longest gap between animation frames: a frozen UI shows up as a long gap. */
async function startJankProbe(page: Page) {
  await page.evaluate(() => {
    const w = window as unknown as { __maxGap: number; __probe: boolean };
    w.__maxGap = 0;
    w.__probe = true;
    let last = performance.now();
    const tick = (now: number) => {
      w.__maxGap = Math.max(w.__maxGap, now - last);
      last = now;
      if (w.__probe) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

const stopJankProbe = (page: Page) =>
  page.evaluate(() => {
    const w = window as unknown as { __maxGap: number; __probe: boolean };
    w.__probe = false;
    return w.__maxGap;
  });

/** First bytes of every converted file, read back from its download link. */
const outputHeads = (page: Page) =>
  page.evaluate(async () => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>('a[download]')];
    return Promise.all(
      links.map(async (a) => ({
        name: a.download,
        head: [...new Uint8Array(await (await fetch(a.href)).arrayBuffer()).slice(0, 12)],
      })),
    );
  });

const ascii = (bytes: number[], from: number, to: number) =>
  String.fromCharCode(...bytes.slice(from, to));

const SIGNATURES = {
  webp: (b: number[]) => ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 12) === 'WEBP',
  jpg: (b: number[]) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  avif: (b: number[]) => ascii(b, 4, 8) === 'ftyp',
};

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

/** Starts on a given target, as if it was the last one used (section 3, rule 3). */
async function startWithTarget(page: Page, target: string) {
  await page.evaluate((t) => localStorage.setItem('imgalchemy:target', t), target);
  await page.reload();
}

const summary = (page: Page) => page.getByTestId('settings-summary');
const settingsButton = (page: Page) => page.getByRole('button', { name: /^Settings/ });

for (const [target, label, count] of [
  ['webp', 'WebP', 50],
  ['jpg', 'JPEG', 50],
  ['avif', 'AVIF', 50],
] as const) {
  test(`converts ${count} PNGs to ${label} automatically without freezing the page`, async ({
    page,
  }) => {
    test.slow();
    await startWithTarget(page, target);
    await generatePngs(page, count, 320, 240);
    await startJankProbe(page);
    await pickGeneratedPngs(page);
    await expect(page.getByRole('heading', { name: `${count} files` })).toBeVisible();
    await expect(page.getByLabel('Convert to')).toHaveValue(target);
    // Section 3, rule 4: no Convert click needed.
    await expect(page.getByRole('status').filter({ hasText: 'All converted' })).toBeVisible({
      timeout: 120_000,
    });
    const maxGap = await stopJankProbe(page);
    // The work runs in workers: the page keeps painting (a frozen UI would stall for seconds).
    expect(maxGap).toBeLessThan(1000);

    await expect(page.getByText(`Converted to ${label}`)).toHaveCount(count);
    const outputs = await outputHeads(page);
    expect(outputs).toHaveLength(count);
    for (const { name, head } of outputs) {
      expect(name).toMatch(new RegExp(`^photo-\\d+\\.${target}$`));
      expect(SIGNATURES[target](head), name).toBe(true);
    }
  });
}

test('remembers the last format and can cancel a batch', async ({ page }) => {
  await page.getByTestId('file-input').setInputFiles(await makePngs(page, 12, 320, 240));
  await page.getByLabel('Convert to').selectOption('avif');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.getByText('Converting…')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /^Convert \d+ files?$/ })).toBeVisible();
  await expect(page.getByText('Cancelled').first()).toBeVisible();

  await page.reload();
  await page.getByTestId('file-input').setInputFiles(await makePngs(page, 1, 32, 32));
  await expect(page.getByLabel('Convert to')).toHaveValue('avif');
  await expect(page.getByText('Converted to AVIF')).toBeVisible();
});

test('changing a setting converts the files again and the summary follows', async ({ page }) => {
  await page.getByTestId('file-input').setInputFiles(await makePngs(page, 2, 64, 48));
  await expect(page.getByText('Converted to WebP')).toHaveCount(2);
  await expect(summary(page)).toHaveText('Quality 80 · Effort 4 · No metadata');
  const before = await page
    .locator('a[download]')
    .evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));

  await settingsButton(page).click();
  await expect(page.getByRole('heading', { name: 'WebP settings' })).toBeVisible();
  await page.getByLabel('Quality').fill('50');
  await page.getByLabel('Lossless').check();
  await expect(summary(page)).toHaveText('Quality 50 · Lossless · Effort 4 · No metadata');
  await expect(page.getByText('Converted to WebP')).toHaveCount(2);
  await expect
    .poll(() =>
      page.locator('a[download]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href)),
    )
    .not.toEqual(expect.arrayContaining(before));

  // Each format keeps its own settings.
  await page.getByLabel('Convert to').selectOption('jpg');
  await expect(summary(page)).toHaveText(
    'Quality 82 · Progressive · White background · No metadata',
  );
  await expect(page.getByText('Converted to JPEG')).toHaveCount(2);

  // Remembered on the device.
  await page.reload();
  await page.getByTestId('file-input').setInputFiles(await makePngs(page, 1, 32, 32));
  await page.getByLabel('Convert to').selectOption('webp');
  await expect(summary(page)).toHaveText('Quality 50 · Lossless · Effort 4 · No metadata');

  await settingsButton(page).click();
  await page.getByRole('button', { name: 'Reset to defaults' }).click();
  await expect(summary(page)).toHaveText('Quality 80 · Effort 4 · No metadata');
  await expect(page.getByRole('button', { name: 'Reset to defaults' })).toBeDisabled();
});

test('auto-convert can be turned off for a manual Convert button', async ({ page }) => {
  await page.getByTestId('file-input').setInputFiles(await makePngs(page, 1, 32, 32));
  await expect(page.getByText('Converted to WebP')).toBeVisible();
  await settingsButton(page).click();
  await page.getByLabel('Convert automatically').uncheck();

  await page.reload();
  await page.getByTestId('file-input').setInputFiles(await makePngs(page, 2, 32, 32));
  await expect(page.getByRole('button', { name: 'Convert 2 files' })).toBeVisible();
  await expect(page.getByText('Converted to WebP')).toHaveCount(0);
  await page.getByRole('button', { name: 'Convert 2 files' }).click();
  await expect(page.getByText('Converted to WebP')).toHaveCount(2);

  await settingsButton(page).click();
  await expect(page.getByLabel('Convert automatically')).not.toBeChecked();
});

test('the settings panel works with the keyboard', async ({ page }) => {
  await page.getByTestId('file-input').setInputFiles(await makePngs(page, 1, 32, 32));
  const button = settingsButton(page);
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await page.getByLabel('Quality').focus();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('heading', { name: 'WebP settings' })).toBeHidden();
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute('aria-expanded', 'false');
});

const PSD_FILE = {
  name: 'layers.psd',
  mimeType: 'image/vnd.adobe.photoshop',
  buffer: Buffer.from([0x38, 0x42, 0x50, 0x53, 0, 1, 0, 0, 0, 0, 0, 0]),
};

test('asks before sending formats without a local codec to the secure server', async ({ page }) => {
  test.skip(!CLOUD, 'cloud path off');
  await page.getByTestId('file-input').setInputFiles(PSD_FILE);
  await expect(page.getByText('Needs our secure server: waiting for your OK')).toBeVisible();
});

test('v1: formats that need the server are coming soon, and nothing is sent', async ({ page }) => {
  test.skip(CLOUD, 'v1 only');
  const toApi: string[] = [];
  page.on('request', (r) => {
    if (r.url().includes(':4000')) toApi.push(r.url());
  });
  await page.getByTestId('file-input').setInputFiles(PSD_FILE);
  await expect(page.getByText('Converting PSD to WebP is coming soon.')).toBeVisible();
  await expect(page.getByText('All converted')).toHaveCount(0);
  await expect(page.getByRole('region', { name: /secure server/ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /^Convert/ })).toHaveCount(0);
  await expect(page.getByRole('option', { name: 'JPEG XL (coming soon)' })).toBeDisabled();
  expect(toApi).toEqual([]);
});

test('reports a damaged file', async ({ page }) => {
  const [png] = await makePngs(page, 1, 64, 64);
  if (!png) throw new Error('no fixture');
  await page.getByTestId('file-input').setInputFiles({
    ...png,
    name: 'broken.png',
    buffer: png.buffer.subarray(0, 60),
  });
  await expect(page.getByText("This file seems damaged and couldn't be read.")).toBeVisible();
});

test('batch downloads count only successful files and update after removal', async ({ page }) => {
  const files = await makePngs(page, 2, 64, 64);
  const first = files[0];
  if (!first) throw new Error('no fixture');
  await page
    .getByTestId('file-input')
    .setInputFiles([
      ...files,
      { ...first, name: 'broken.png', buffer: first.buffer.subarray(0, 60) },
    ]);
  const group = page.getByRole('group', { name: 'Batch results' });
  await expect(group).toContainText('2 of 3 converted');
  await expect(group.getByRole('button', { name: 'Download 2 files (ZIP)' })).toBeVisible();
  const bytes = files.reduce((total, file) => total + file.buffer.length, 0);
  await expect(group).toContainText('Original ' + formatBytes(bytes, 'en'));
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    group.getByRole('button', { name: 'Download 2 files (ZIP)' }).click(),
  ]);
  const entries = readZip(await readFile(await download.path()));
  expect(entries.map((entry) => entry.name)).toEqual(['photo-1.webp', 'photo-2.webp']);
  await page.getByRole('button', { name: 'Remove broken.png' }).click();
  await expect(group.getByRole('button', { name: 'Download all (ZIP)' })).toBeVisible();
  await page.getByRole('button', { name: 'Remove ' + first.name }).click();
  await expect(group).toHaveCount(0);
});
