import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readGif } from '../lib/engine/local/animation/gif.ts';
test('edits a crop with the keyboard and rotates before export', async ({ page }) => {
  await page.goto('/crop');
  await page.locator('input[type=file]').setInputFiles('e2e/fixtures/photo-gps.jpg');
  await page.getByRole('button', { name: 'Rotate right' }).click();
  await page.getByRole('combobox', { name: 'Ratio' }).selectOption('1:1');
  await page.getByRole('button', { name: /Move with/ }).press('Shift+ArrowLeft');
  await page.getByRole('button', { name: 'Export' }).click();
  await expect(page.locator('a[download]')).toHaveAttribute('download', 'photo-gps.jpg');
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('keeps an animated GIF moving, turned and cropped', async ({ page }) => {
  const file = new URL('./fixtures/animated.gif', import.meta.url);
  const frames = async (bytes: Uint8Array) => {
    const animation = readGif(new Uint8Array(bytes));
    if (!animation) throw new Error('not a GIF');
    const pictures = [];
    for await (const frame of animation.frames()) pictures.push(frame);
    return { pictures, delays: animation.delays };
  };
  const before = await frames(await readFile(file));
  await page.goto('/crop');
  await page.locator('input[type=file]').setInputFiles(fileURLToPath(file));
  await page.getByRole('button', { name: 'Rotate right' }).click();
  await page.getByRole('combobox', { name: 'Ratio' }).selectOption('1:1');
  await page.getByRole('button', { name: 'Export' }).click();
  const link = page.locator('a[download]');
  await expect(link).toHaveAttribute('download', 'animated.gif');
  const after = await frames(
    Uint8Array.from(
      await link.evaluate(async (a) => [
        ...new Uint8Array(await (await fetch((a as HTMLAnchorElement).href)).arrayBuffer()),
      ]),
    ),
  );
  expect(after.delays).toEqual(before.delays);
  expect(after.pictures.length).toBeGreaterThan(1);
  for (const [i, { width, height, data }] of after.pictures.entries()) {
    const source = before.pictures[i];
    if (!source) throw new Error('extra frame');
    const side = Math.min(source.width, source.height);
    expect([width, height]).toEqual([side, side]);
    // Turned right, a row reads the source's columns from the bottom up. The box is centered.
    const offset = (source.width - side) / 2;
    let wrong = 0;
    for (let y = 0; y < side; y++) {
      for (let x = 0; x < side; x++) {
        const from = ((source.height - 1 - x) * source.width + offset + y) * 4;
        // GIF colors may move a little when they are chosen again.
        const far = [0, 1, 2].some(
          (c) => Math.abs((data[(y * side + x) * 4 + c] ?? 0) - (source.data[from + c] ?? 0)) > 24,
        );
        if (far) wrong++;
      }
    }
    // Dithering: a few pixels may differ.
    expect(wrong / side ** 2).toBeLessThan(0.02);
  }
});
