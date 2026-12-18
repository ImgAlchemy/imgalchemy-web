import { readFileSync } from 'node:fs';

import AxeBuilder from '@axe-core/playwright';
import { type Page, expect, test } from '@playwright/test';

/** Made-up values of `photo-gps.*` (see fixtures/README.md). */
const DATE = '2024:07:14 18:30:05';
const CAMERA = 'TestPhone 7';
const CITY = 'Lisbon';

const photo = (name: 'photo-gps.jpg' | 'photo-gps.heic') => ({
  name,
  mimeType: name.endsWith('heic') ? 'image/heic' : 'image/jpeg',
  buffer: readFileSync(new URL(`./fixtures/${name}`, import.meta.url)),
});

/** The converted file as text, after checking that the browser can still decode it. */
async function output(page: Page) {
  const bytes = await page.evaluate(async () => {
    const link = document.querySelector<HTMLAnchorElement>('a[download]');
    if (!link) throw new Error('no download link');
    const blob = await (await fetch(link.href)).blob();
    const bitmap = await createImageBitmap(blob);
    if (bitmap.width !== 64 || bitmap.height !== 48) throw new Error('wrong size');
    return [...new Uint8Array(await blob.arrayBuffer())];
  });
  return Buffer.from(bytes).toString('latin1');
}

const openSettings = (page: Page) => page.getByRole('button', { name: /^Settings/ }).click();

test('removes all metadata by default', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('file-input').setInputFiles(photo('photo-gps.jpg'));
  await page.getByLabel('Convert to').selectOption('webp');
  await expect(page.getByText('Converted to WebP')).toBeVisible({ timeout: 30_000 });
  await expect(page.getByText(/^Kept:/)).toBeHidden();
  const file = await output(page);
  for (const value of [DATE, CAMERA, CITY]) expect(file).not.toContain(value);
});

for (const [target, label] of [
  ['jpg', 'JPEG'],
  ['png', 'PNG'],
  ['webp', 'WebP'],
  ['avif', 'AVIF'],
] as const) {
  test(`keeps the date, then all but the location, in ${label}`, async ({ page }) => {
    test.slow();
    await page.goto('/');
    await page.getByTestId('file-input').setInputFiles(photo('photo-gps.heic'));
    await page.getByLabel('Convert to').selectOption(target);
    await openSettings(page);
    await page.getByRole('radio', { name: 'Keep the date and orientation' }).check();
    await expect(page.getByText('Kept: capture date', { exact: true })).toBeVisible({
      timeout: 60_000,
    });
    let file = await output(page);
    expect(file).toContain(DATE);
    expect(file).not.toContain(CAMERA);

    await page.getByRole('radio', { name: 'Keep everything except the location' }).check();
    const kept = page.getByText(/^Kept: .*camera details/);
    await expect(kept).toBeVisible({ timeout: 60_000 });
    await expect(kept).not.toContainText('location');
    file = await output(page);
    expect(file).toContain(CAMERA);
    expect(file).not.toContain(CITY);
  });
}

test('keeps the location only after its own checkbox, with a warning', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('file-input').setInputFiles(photo('photo-gps.jpg'));
  await page.getByLabel('Convert to').selectOption('jpg');
  await openSettings(page);
  const location = page.getByRole('checkbox', { name: 'Keep the location too' });
  await expect(location).toBeHidden();

  // With the keyboard only.
  await page.getByRole('radio', { name: 'Remove everything' }).focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(
    page.getByRole('radio', { name: 'Keep everything except the location' }),
  ).toBeChecked();
  await expect(location).not.toBeChecked();
  await page.keyboard.press('Tab');
  await expect(location).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.getByText(/can see where the photo was taken/)).toBeVisible();
  await expect(page.getByText(/^Kept: .*location/)).toBeVisible({ timeout: 30_000 });
  expect(await output(page)).toContain(CITY);

  // The choice survives a reload; leaving "everything" forgets the location.
  await page.reload();
  await page.getByTestId('file-input').setInputFiles(photo('photo-gps.jpg'));
  await page.getByLabel('Convert to').selectOption('jpg');
  await openSettings(page);
  await expect(location).toBeChecked();
  await page.getByRole('radio', { name: 'Remove everything' }).check();
  await page.getByRole('radio', { name: 'Keep everything except the location' }).check();
  await expect(location).not.toBeChecked();
});

test('says when there is nothing to keep, and which formats cannot hold metadata', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByTestId('file-input').setInputFiles({
    name: 'animated.gif',
    mimeType: 'image/gif',
    buffer: readFileSync(new URL('./fixtures/animated.gif', import.meta.url)),
  });
  await page.getByLabel('Convert to').selectOption('png');
  await openSettings(page);
  await page.getByRole('radio', { name: 'Keep the date and orientation' }).check();
  await expect(page.getByText('The original has no such details to keep.')).toBeVisible({
    timeout: 30_000,
  });
  await page.getByLabel('Convert to').selectOption('bmp');
  await expect(page.getByText(/files have no standard place for metadata/)).toBeVisible();
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the metadata settings are accessible in Arabic (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/ar');
    await page.getByTestId('file-input').setInputFiles(photo('photo-gps.jpg'));
    await page.getByLabel('التحويل إلى').selectOption('jpg');
    await page.getByRole('button', { name: /^الإعدادات/ }).click();
    await page.getByRole('radio', { name: 'الاحتفاظ بكل شيء ما عدا الموقع' }).check();
    await page.getByRole('checkbox', { name: 'الاحتفاظ بالموقع أيضًا' }).check();
    await expect(page.getByText(/^تم الاحتفاظ بـ: .*الموقع/)).toBeVisible({ timeout: 30_000 });
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`),
    ).toEqual([]);
  });
}
