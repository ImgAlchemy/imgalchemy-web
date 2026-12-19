import { type Page, expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
for (const path of ['upscale', 'remove-background']) {
  test(path + ' runs only on demand', async ({ page }) => {
    test.setTimeout(120000);
    const requests: string[] = [];
    page.on('request', (req) => {
      if (req.url().includes('/inference/')) requests.push(req.url());
    });
    await page.goto('/' + path);
    await page.locator('input[type=file]').setInputFiles('public/icons/icon-192.png');
    await expect(page.getByText(/Estimated time/)).toBeVisible();
    expect(requests).toEqual([]);
    if (path === 'upscale') await page.getByRole('combobox').selectOption('anime');
    await page
      .locator('main section button')
      .filter({ hasText: path === 'upscale' ? 'Upscale image' : 'Remove background' })
      .click();
    await expect(page.locator('canvas')).toBeVisible({ timeout: 90000 });
    const errors = await new AxeBuilder({ page })
      .include('main')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(errors.violations.map((v) => v.id)).toEqual([]);
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Download PNG' }).click(),
    ]);
    expect(download.suggestedFilename()).toMatch(/\.png$/);
  });
}

/** A picture drawn in the page, as a file. */
async function draw(page: Page, kind: 'plain' | 'disc') {
  const size = kind === 'plain' ? 200 : 300;
  const bytes = await page.evaluate(
    async ({ kind, size }) => {
      const canvas = new OffscreenCanvas(size, size);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('no 2d context');
      ctx.fillStyle = kind === 'plain' ? '#cccccc' : '#3399ff';
      ctx.fillRect(0, 0, size, size);
      if (kind === 'disc') {
        ctx.fillStyle = '#ee3333';
        ctx.beginPath();
        ctx.arc(150, 150, 100, 0, 7);
        ctx.fill();
      }
      return [...new Uint8Array(await (await canvas.convertToBlob()).arrayBuffer())];
    },
    { kind, size },
  );
  return { name: 'test.png', mimeType: 'image/png', buffer: Buffer.from(bytes) };
}

const pixel = (page: Page, x: number, y: number) =>
  page
    .locator('canvas')
    .evaluate(
      (canvas, [x = 0, y = 0]) => [
        ...((canvas as HTMLCanvasElement).getContext('2d')?.getImageData(x, y, 1, 1).data ?? []),
      ],
      [x, y],
    );

test('an upscaled picture is as light at its edges as inside (runs only on demand)', async ({
  page,
}) => {
  test.setTimeout(120_000);
  await page.goto('/upscale');
  await page.locator('input[type=file]').setInputFiles(await draw(page, 'plain'));
  await page.locator('main section button').filter({ hasText: 'Upscale image' }).click();
  await expect(page.locator('canvas')).toBeVisible({ timeout: 90_000 });
  await page.getByRole('slider').fill('0');
  const [middle = 0] = await pixel(page, 200, 200);
  for (const [x, y] of [
    [0, 0],
    [399, 0],
    [0, 399],
    [399, 399],
    [0, 200],
    [200, 0],
    [399, 200],
    [200, 399],
  ] as const) {
    const [edge = 0] = await pixel(page, x, y);
    expect(Math.abs(edge - middle), `${x},${y}`).toBeLessThan(6);
  }
});

test('a fast brush stroke leaves no gap (runs only on demand)', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/remove-background');
  await page.locator('input[type=file]').setInputFiles(await draw(page, 'disc'));
  await page.locator('main section button').filter({ hasText: 'Remove background' }).click();
  const canvas = page.locator('canvas');
  await expect(canvas).toBeVisible({ timeout: 90_000 });
  expect((await pixel(page, 150, 150))[3]).toBeGreaterThan(200);
  await canvas.scrollIntoViewIfNeeded();
  const box = await canvas.boundingBox();
  if (!box) throw new Error('no canvas');
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2);
  await page.mouse.up();
  expect((await pixel(page, 150, 150))[3]).toBe(0);
});
