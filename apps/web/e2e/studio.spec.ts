import { expect, test } from '@playwright/test';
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
