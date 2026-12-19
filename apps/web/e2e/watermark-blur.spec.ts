import AxeBuilder from '@axe-core/playwright';
import { type Page, expect, test } from '@playwright/test';

/** Anything sent by the page: both tools must work without it. */
function watchUploads(page: Page) {
  const sent: string[] = [];
  page.on('request', (r) => {
    if (r.postDataBuffer()) sent.push(r.url());
  });
  return sent;
}

/** A plain blue picture with a fine red and white pattern in its top left quarter. */
async function picture(page: Page, name: string, width = 400, height = 300) {
  const bytes = await page.evaluate(
    async ({ width, height }) => {
      const canvas = new OffscreenCanvas(width, height);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('no 2d context');
      ctx.fillStyle = '#0000ff';
      ctx.fillRect(0, 0, width, height);
      for (let y = 0; y < height / 2; y += 2) {
        for (let x = 0; x < width / 2; x += 2) {
          ctx.fillStyle = ((x + y) / 2) % 2 ? '#ff0000' : '#ffffff';
          ctx.fillRect(x, y, 2, 2);
        }
      }
      const blob = await canvas.convertToBlob({ type: 'image/png' });
      return [...new Uint8Array(await blob.arrayBuffer())];
    },
    { width, height },
  );
  return { name, mimeType: 'image/png', buffer: Buffer.from(bytes) };
}

/** Pixels of each downloadable result, read at fractions of its size. */
const read = (page: Page, points: Array<[number, number]>) =>
  page.locator('a[download]').evaluateAll(
    (links, points) =>
      Promise.all(
        links.map(async (link) => {
          const blob = await (await fetch((link as HTMLAnchorElement).href)).blob();
          const bitmap = await createImageBitmap(blob);
          const { width, height } = bitmap;
          const ctx = new OffscreenCanvas(width, height).getContext('2d');
          if (!ctx) throw new Error('no 2d context');
          ctx.drawImage(bitmap, 0, 0);
          return points.map(([x, y]) => [
            ...ctx.getImageData(Math.floor(x * width), Math.floor(y * height), 1, 1).data,
          ]);
        }),
      ),
    points,
  );

/** Part of the pixels of a region that aren't the blue of the picture. */
const marked = (page: Page, region: [number, number, number, number]) =>
  page.locator('a[download]').evaluateAll(
    (links, [left, top, right, bottom]) =>
      Promise.all(
        links.map(async (link) => {
          const blob = await (await fetch((link as HTMLAnchorElement).href)).blob();
          const bitmap = await createImageBitmap(blob);
          const { width, height } = bitmap;
          const ctx = new OffscreenCanvas(width, height).getContext('2d');
          if (!ctx) throw new Error('no 2d context');
          ctx.drawImage(bitmap, 0, 0);
          const w = Math.round((right - left) * width);
          const h = Math.round((bottom - top) * height);
          const { data } = ctx.getImageData(left * width, top * height, w, h);
          let count = 0;
          for (let i = 0; i < data.length; i += 4) if ((data[i] ?? 0) > 60) count++;
          return count / (w * h);
        }),
      ),
    region,
  );

const violations = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`);
};

test('writes the same watermark on a batch, in another format, as a ZIP', async ({ page }) => {
  const sent = watchUploads(page);
  await page.goto('/watermark');
  await page
    .getByTestId('file-input')
    .setInputFiles([await picture(page, 'a.png'), await picture(page, 'b.png', 200, 150)]);
  // Nothing to write yet: nothing to download by mistake.
  await expect(page.getByText(/^Type a text/)).toBeVisible();
  await expect(page.locator('a[download]')).toHaveCount(0);

  await page.getByLabel('Convert to').selectOption('png');
  await page.getByLabel('Watermark text').fill('© Studio');
  await expect(page.getByText('Converted to PNG')).toHaveCount(2);
  const corner = await marked(page, [0.67, 0.8, 0.98, 0.98]);
  for (const part of corner) expect(part).toBeGreaterThan(0.1);
  expect(Math.abs((corner[0] ?? 0) - (corner[1] ?? 0))).toBeLessThan(0.08);
  expect(await marked(page, [0.55, 0.05, 0.98, 0.7])).toEqual([0, 0]);

  await page.getByLabel('Top right').check({ force: true });
  await expect.poll(() => marked(page, [0.67, 0.8, 0.98, 0.98])).toEqual([0, 0]);
  expect((await marked(page, [0.67, 0.02, 0.98, 0.2]))[0]).toBeGreaterThan(0.1);

  const [zip] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: /^Download .*ZIP/ }).click(),
  ]);
  expect(zip.suggestedFilename()).toMatch(/\.zip$/);
  expect(sent).toEqual([]);

  await page.reload();
  await expect(page.getByLabel('Watermark text')).toHaveValue('© Studio');
  await expect(page.getByLabel('Top right')).toBeChecked();
});

test('a logo keeps its transparency and is remembered, without leaving the device', async ({
  page,
}) => {
  const sent = watchUploads(page);
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="50" height="100" fill="#ffff00"/></svg>';
  await page.goto('/watermark');
  await page.getByText('Logo', { exact: true }).click();
  await page
    .getByTestId('logo-input')
    .setInputFiles({ name: 'brand.svg', mimeType: 'image/svg+xml', buffer: Buffer.from(svg) });
  await expect(page.getByText('brand.svg')).toBeVisible();
  await page.getByLabel('Center', { exact: true }).check({ force: true });
  await page.getByLabel('Opacity (%)').fill('100');
  await page.getByTestId('file-input').setInputFiles(await picture(page, 'a.png'));
  await page.getByLabel('Convert to').selectOption('png');
  await expect(page.getByText('Converted to PNG')).toBeVisible();
  // Yellow on the left half of the logo, the picture behind its empty right half.
  await expect
    .poll(() =>
      read(
        page,
        [
          [0.42, 0.6],
          [0.58, 0.6],
        ].map(([x, y]) => [x, y] as [number, number]),
      ),
    )
    .toEqual([
      [
        [255, 255, 0, 255],
        [0, 0, 255, 255],
      ],
    ]);

  await page.reload();
  await expect(page.getByText('brand.svg')).toBeVisible();
  expect(sent).toEqual([]);

  await page.getByTestId('logo-input').setInputFiles({
    name: 'broken.png',
    mimeType: 'image/png',
    buffer: Buffer.from('not an image'),
  });
  await expect(page.getByText(/^This logo can’t be read/)).toBeVisible();
  await expect(page.getByText('brand.svg')).toBeVisible();
});

test('hides an area drawn with the mouse, only once there is one', async ({ page }) => {
  const sent = watchUploads(page);
  await page.goto('/blur');
  await page.getByTestId('file-input').setInputFiles(await picture(page, 'a.png'));
  await page.getByLabel('Convert to').selectOption('png');
  await expect(page.getByText(/^Nothing hidden yet/)).toBeVisible();
  await page.getByRole('button', { name: 'Choose areas: a.png' }).click();

  const box = await page.getByTestId('area-stage').boundingBox();
  if (!box) throw new Error('no stage');
  await page.mouse.move(box.x + 1, box.y + 1);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.3);
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
  await page.mouse.up();
  await expect(page.getByRole('button', { name: /^Area 1: (49|50)% × (49|50)%/ })).toBeVisible();
  // The same way for the three effects, the last one leaving nothing at all.
  await page.getByRole('button', { name: 'Apply', exact: true }).click();
  await expect(page.getByText('1 hidden area')).toBeVisible();
  await expect(page.getByText('Converted to PNG')).toBeVisible();
  const [[inside = [], next = [], outside = []] = []] = await read(page, [
    [0.25, 0.25],
    [0.255, 0.25],
    [0.75, 0.75],
  ]);
  // Red and white mixed, without a trace of the pattern.
  expect(inside[0]).toBeGreaterThan(240);
  expect(Math.abs((inside[1] ?? 0) - 127)).toBeLessThan(25);
  expect(Math.abs((inside[1] ?? 0) - (next[1] ?? 0))).toBeLessThan(6);
  expect(outside).toEqual([0, 0, 255, 255]);

  await page.getByText('Black box', { exact: true }).click();
  await expect.poll(() => read(page, [[0.25, 0.25]])).toEqual([[[0, 0, 0, 255]]]);
  expect(sent).toEqual([]);
});

test('areas can be added, moved and removed with the keyboard, for every image', async ({
  page,
}) => {
  await page.goto('/blur');
  await page.getByText('Black box', { exact: true }).click();
  await page
    .getByTestId('file-input')
    .setInputFiles([await picture(page, 'a.png'), await picture(page, 'b.png')]);
  await page.getByLabel('Convert to').selectOption('png');
  const open = page.getByRole('button', { name: 'Choose areas: a.png' });
  await open.press('Enter');
  const add = page.getByRole('button', { name: 'Add an area' });
  await add.press('Enter');
  await add.press('Enter');
  const second = page.getByRole('button', { name: /^Area 2/ });
  await second.press('Delete');
  await expect(second).toHaveCount(0);
  await expect(add).toBeFocused();

  const area = page.getByRole('button', { name: /^Area 1/ });
  for (let i = 0; i < 10; i++) await area.press('ArrowRight');
  for (let i = 0; i < 10; i++) await area.press('Shift+ArrowDown');
  await expect(area).toHaveAccessibleName('Area 1: 30% × 40%, 45% from the left, 35% from the top');
  expect(await violations(page)).toEqual([]);

  await page.getByLabel('Same areas on all images').check();
  await page.getByRole('button', { name: 'Apply', exact: true }).press('Enter');
  await expect(open).toBeFocused();
  await expect(page.getByText('1 hidden area')).toHaveCount(2);
  await expect(page.locator('a[download]')).toHaveCount(2);
  const black = [0, 0, 0, 255];
  const blue = [0, 0, 255, 255];
  expect(
    await read(page, [
      [0.46, 0.6],
      [0.74, 0.74],
      [0.77, 0.6],
      [0.6, 0.77],
    ]),
  ).toEqual([
    [black, black, blue, blue],
    [black, black, blue, blue],
  ]);

  // Closing without applying changes nothing.
  await open.click();
  await add.click();
  await page.keyboard.press('Escape');
  await expect(page.getByText('1 hidden area')).toHaveCount(2);
});

for (const path of ['/watermark', '/blur', '/ar/watermark', '/ar/blur']) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} is accessible with a file (${colorScheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      await page.getByTestId('file-input').setInputFiles(await picture(page, 'a.png'));
      await expect(page.getByText('a.png').first()).toBeVisible();
      await expect(page.getByRole('radiogroup').first()).toBeVisible();
      expect(await violations(page)).toEqual([]);
    });
  }
}
