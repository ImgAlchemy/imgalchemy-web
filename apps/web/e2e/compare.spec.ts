import { readFileSync } from 'node:fs';

import AxeBuilder from '@axe-core/playwright';
import { type Page, expect, test } from '@playwright/test';

/** A 1200×900 picture with a transparent corner, encoded by the browser. */
async function picture(page: Page) {
  const bytes = await page.evaluate(async () => {
    const canvas = new OffscreenCanvas(1200, 900);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('no 2d context');
    for (let i = 0; i < 400; i++) {
      ctx.fillStyle = `hsl(${(i * 47) % 360} 70% 55%)`;
      ctx.beginPath();
      ctx.arc(200 + ((i * 97) % 1000), 100 + ((i * 61) % 800), 60, 0, 7);
      ctx.fill();
    }
    const blob = await canvas.convertToBlob({ type: 'image/png' });
    return [...new Uint8Array(await blob.arrayBuffer())];
  });
  return { name: 'picture.png', mimeType: 'image/png', buffer: Buffer.from(bytes) };
}

const dialog = (page: Page) => page.getByRole('dialog', { name: /^Compare/ });
const result = (page: Page) => dialog(page).getByRole('img', { name: 'Converted' });
const divider = (page: Page) => page.getByRole('slider', { name: /^Divider/ });
const zoomed = (page: Page) => page.getByLabel('Zoom', { exact: true });

async function openComparison(page: Page) {
  await page.goto('/');
  await page.getByTestId('file-input').setInputFiles(await picture(page));
  await page.getByLabel('Convert to').selectOption('webp');
  await page.getByRole('button', { name: 'Compare picture.png' }).click({ timeout: 30_000 });
  await expect(result(page)).toBeVisible();
}

test('compares with the keyboard, then goes back to the card', async ({ page }) => {
  await openComparison(page);
  await expect(dialog(page).getByText('1,200 × 900')).toHaveCount(2);
  await expect(dialog(page).getByText(/% smaller/)).toBeVisible();

  await expect(divider(page)).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(divider(page)).toHaveAttribute('aria-valuenow', '52');
  await page.keyboard.press('Home');
  await expect(divider(page)).toHaveAttribute('aria-valuetext', '0% original');

  const stage = page.getByTestId('compare-stage');
  await stage.focus();
  for (let i = 0; i < 12; i++) await page.keyboard.press('+');
  await expect(zoomed(page)).toHaveText('400%');
  // Both images stay in sync.
  const boxes = () =>
    dialog(page)
      .getByRole('img')
      .evaluateAll((images) =>
        images.map((image) => {
          const { x, y, width, height } = image.getBoundingClientRect();
          return [x, y, width, height].map(Math.round);
        }),
      );
  const start = await boxes();
  expect(start[0]).toEqual(start[1]);
  expect(start[0]?.slice(2)).toEqual([4800, 3600]);
  await page.keyboard.press('ArrowRight');
  const panned = await boxes();
  expect(panned[0]).toEqual(panned[1]);
  expect(panned[0]?.[0]).toBe((start[0]?.[0] ?? 0) - 60);

  await page.keyboard.press('Escape');
  await expect(dialog(page)).toBeHidden();
  await expect(page.getByRole('button', { name: 'Compare picture.png' })).toBeFocused();
});

test('drags the divider and the image, and zooms with the wheel', async ({ page, isMobile }) => {
  await openComparison(page);
  const stage = await page.getByTestId('compare-stage').boundingBox();
  if (!stage) throw new Error('no stage');
  const center = { x: stage.x + stage.width / 2, y: stage.y + stage.height / 2 };
  await page.mouse.move(center.x, center.y);
  await page.mouse.down();
  await page.mouse.move(stage.x + stage.width / 4, center.y, { steps: 4 });
  await page.mouse.up();
  await expect(divider(page)).toHaveAttribute('aria-valuenow', /^2[45]$/);

  await page.getByRole('button', { name: '100%' }).click();
  await expect(zoomed(page)).toHaveText('100%');
  const top = () => result(page).evaluate((image) => image.getBoundingClientRect().top);
  const before = await top();
  await page.mouse.move(center.x, center.y);
  await page.mouse.down();
  await page.mouse.move(center.x, center.y - 30, { steps: 3 });
  await page.mouse.up();
  expect(await top()).toBeCloseTo(before - 30, 0);

  if (!isMobile) {
    await page.mouse.wheel(0, -300);
    await expect(zoomed(page)).not.toHaveText('100%');
  }
  await page.getByRole('button', { name: 'Fit' }).click();
  expect(Number.parseInt((await zoomed(page).textContent()) ?? '', 10)).toBeLessThan(100);
});

test('changes the quality of this file without closing, and frees the images', async ({ page }) => {
  await page.addInitScript(() => {
    const live = new Set<string>();
    Object.assign(window, { liveUrls: live });
    const create = URL.createObjectURL.bind(URL);
    const revoke = URL.revokeObjectURL.bind(URL);
    URL.createObjectURL = (object) => {
      const url = create(object);
      live.add(url);
      return url;
    };
    URL.revokeObjectURL = (url) => {
      live.delete(url);
      revoke(url);
    };
  });
  const liveUrls = () =>
    page.evaluate(() => (window as unknown as { liveUrls: Set<string> }).liveUrls.size);
  await openComparison(page);
  const source = await result(page).getAttribute('src');
  const size = () =>
    dialog(page)
      .getByText(/% smaller/)
      .textContent();
  const before = await size();

  const quality = dialog(page).getByRole('slider', { name: 'Quality' });
  await quality.focus();
  await page.keyboard.press('Home');
  await expect(result(page)).not.toHaveAttribute('src', source ?? '', { timeout: 30_000 });
  await expect.poll(size).not.toBe(before);
  await expect(dialog(page)).toBeVisible();
  // Thumbnail and download of the card, plus the two images of the view.
  await expect.poll(liveUrls).toBe(4);

  await page.getByRole('button', { name: 'Close the comparison' }).click();
  await expect(page.getByText('Quality 1, for this file only.')).toBeVisible();
  await expect.poll(liveUrls).toBe(2);
});

test('shows originals the browser cannot display', async ({ page }) => {
  for (const name of ['sunset.heic', 'sunset.tif']) {
    await page.goto('/');
    await page.getByTestId('file-input').setInputFiles({
      name,
      mimeType: 'application/octet-stream',
      buffer: readFileSync(new URL(`./fixtures/${name}`, import.meta.url)),
    });
    await page.getByLabel('Convert to').selectOption('jpg');
    await page.getByRole('button', { name: `Compare ${name}` }).click({ timeout: 30_000 });
    await expect(dialog(page).getByText('64 × 48')).toHaveCount(2, { timeout: 30_000 });
    await expect(dialog(page).getByRole('img', { name: 'Original' })).toBeVisible();
  }
});

test('has nothing to compare for a PDF', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('file-input').setInputFiles(await picture(page));
  await page.getByLabel('Convert to').selectOption('pdf');
  await expect(page.getByText('Converted to PDF')).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole('button', { name: /^Compare/ })).toBeHidden();
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the comparison is accessible in Arabic (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/ar');
    await page.getByTestId('file-input').setInputFiles(await picture(page));
    await page.getByLabel('التحويل إلى').selectOption('jpg');
    await page.getByRole('button', { name: /^مقارنة/ }).click({ timeout: 30_000 });
    await expect(page.getByRole('img', { name: 'بعد التحويل' })).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`),
    ).toEqual([]);
    await page.screenshot({ path: test.info().outputPath('compare.png') });
  });
}
