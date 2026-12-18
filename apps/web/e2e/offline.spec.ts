import { test, expect } from '@playwright/test';
test('converts a photo again after offline reload', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  for (const offline of [false, true]) {
    if (offline) {
      await context.setOffline(true);
      await page.reload();
    }
    await page.getByTestId('file-input').setInputFiles('e2e/fixtures/photo-gps.jpg');
    await expect(page.locator('a[download]').first()).toBeVisible();
  }
});
