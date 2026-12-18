import { readFile } from 'node:fs/promises';

import AxeBuilder from '@axe-core/playwright';
import { type Page, expect, test } from '@playwright/test';

interface Output {
  name: string;
  size: number;
  width: number;
  frames: number;
  /** Repeats after the first play, as the browser reports them. */
  repeats: number;
  /** ms */
  delays: number[];
  /** Color of the pixel in the middle of each frame. */
  centers: number[][];
  buffer: number[];
}

/** The converted file as the browser's own decoder reads it: an independent check of our files. */
const output = (page: Page) =>
  page.evaluate(async (): Promise<Output> => {
    const link = document.querySelector<HTMLAnchorElement>('a[download]');
    if (!link) throw new Error('no download link');
    const blob = await (await fetch(link.href)).blob();
    const data = await blob.arrayBuffer();
    const decoder = new ImageDecoder({ data, type: blob.type });
    await Promise.all([decoder.completed, decoder.tracks.ready]);
    const track = decoder.tracks.selectedTrack;
    if (!track) throw new Error('no track');
    const delays: number[] = [];
    const centers: number[][] = [];
    let width = 0;
    for (let frameIndex = 0; frameIndex < track.frameCount; frameIndex++) {
      const { image } = await decoder.decode({ frameIndex });
      delays.push(Math.round((image.duration ?? 0) / 1000));
      width = image.displayWidth;
      const canvas = new OffscreenCanvas(image.displayWidth, image.displayHeight);
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(image, 0, 0);
      const at = [canvas.width >> 1, canvas.height >> 1, 1, 1] as const;
      centers.push([...(ctx?.getImageData(...at).data ?? [])]);
      image.close();
    }
    return {
      name: link.download,
      size: blob.size,
      width,
      frames: track.frameCount,
      repeats: track.repetitionCount,
      delays,
      centers,
      buffer: [...new Uint8Array(data)],
    };
  });

const animated = async () => ({
  name: 'animated.gif',
  mimeType: 'image/gif',
  buffer: await readFile(new URL('./fixtures/animated.gif', import.meta.url)),
});

const close = (a: number[][], b: number[][], by: number) =>
  a.every((color, i) => color.every((v, c) => Math.abs(v - (b[i]?.[c] ?? -999)) <= by));

test('keeps every frame from GIF to WebP, PNG and back', async ({ page }) => {
  await page.goto('/');
  // Everything is lossless here, so the colors at the end are those of the start.
  await page.evaluate(() =>
    localStorage.setItem(
      'imgalchemy:settings',
      JSON.stringify({ formats: { webp: { lossless: true } } }),
    ),
  );
  let file = await animated();
  const chain = [
    ['png', 'PNG', 'image/png'],
    ['gif', 'GIF', 'image/gif'],
    ['webp', 'WebP', 'image/webp'],
    ['gif', 'GIF', 'image/gif'],
  ] as const;
  let first: Output | null = null;
  for (const [format, label, mimeType] of chain) {
    await page.evaluate((f) => localStorage.setItem('imgalchemy:target', f), format);
    await page.reload();
    await page.getByTestId('file-input').setInputFiles(file);
    await expect(page.getByText(`Converted to ${label}`)).toBeVisible();
    await expect(page.getByText('Animation kept: 2 frames.')).toBeVisible();
    const result = await output(page);
    first ??= result;
    expect(result.frames).toBe(2);
    expect(result.width).toBe(32);
    expect(result.delays).toEqual(first.delays);
    expect(result.repeats).toBe(first.repeats);
    expect(close(result.centers, first.centers, 1), label).toBe(true);
    // The result plays on the card.
    const thumbnail = page.getByRole('img', { name: file.name });
    await expect(thumbnail).toHaveAttribute('src', /^blob:/);
    expect(await thumbnail.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(32);
    file = { name: `animated.${format}`, mimeType, buffer: Buffer.from(result.buffer) };
  }
});

test('says when only the first frame is kept', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('imgalchemy:target', 'jpg'));
  await page.reload();
  await page.getByTestId('file-input').setInputFiles(await animated());
  await expect(page.getByText('Converted to JPEG')).toBeVisible();
  await expect(page.getByText('Animated image: only the first frame was kept.')).toBeVisible();
});

test('changes speed and plays, and offers them to animated files only', async ({ page }) => {
  await page.goto('/gif-to-webp');
  const still = await page.evaluate(async () => {
    const canvas = new OffscreenCanvas(8, 8);
    canvas.getContext('2d')?.fillRect(0, 0, 4, 8);
    const blob = await canvas.convertToBlob({ type: 'image/png' });
    return [...new Uint8Array(await blob.arrayBuffer())];
  });
  const input = page.getByTestId('file-input');
  await input.setInputFiles({ name: 'a.png', mimeType: 'image/png', buffer: Buffer.from(still) });
  await page.getByRole('button', { name: /^Settings/ }).click();
  await expect(page.getByLabel('Effort')).toBeVisible();
  await expect(page.getByLabel('Speed')).toHaveCount(0);
  await page.getByRole('button', { name: 'Remove a.png' }).click();

  await input.setInputFiles(await animated());
  await expect(page.getByText('Animation kept: 2 frames.')).toBeVisible();
  const before = await output(page);
  if (!(await page.getByLabel('Speed').isVisible())) {
    await page.getByRole('button', { name: /^Settings/ }).click();
  }
  await page.getByLabel('Speed').selectOption('0.5');
  await page.getByLabel('Plays').selectOption('3');
  await expect
    .poll(async () => (await output(page).catch(() => null))?.repeats, { timeout: 15_000 })
    .toBe(2);
  expect((await output(page)).delays).toEqual(before.delays.map((d) => d * 2));
  await expect(page.getByTestId('settings-summary')).toContainText('Speed ×0.5');
});

test('optimizes a GIF to a width, in every theme and direction', async ({ page }) => {
  await page.goto('/optimize-gif');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Optimize animated GIFs');
  const controls = page.getByRole('group', { name: 'GIF settings' });
  await controls.getByLabel('Maximum size').selectOption('256000');
  await controls.getByLabel('Width').selectOption('240');
  await controls.getByLabel('Drop every other frame').check();
  await page.getByTestId('file-input').setInputFiles(await animated());
  await expect(page.getByText('Converted to GIF')).toBeVisible();
  // Never enlarged; one frame out of two.
  expect(await output(page)).toMatchObject({ name: 'animated.gif', width: 32, frames: 1 });

  // Remembered on the device.
  await page.reload();
  await expect(controls.getByLabel('Width')).toHaveValue('240');
  await expect(controls.getByLabel('Maximum size')).toHaveValue('256000');

  for (const path of ['/optimize-gif', '/ar/optimize-gif']) {
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      await expect(page.locator('fieldset').first()).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations, `${path} ${colorScheme}`).toEqual([]);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    }
  }
});
