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

test('opens offline in the language last used', async ({ page, context }) => {
  await page.goto('/fr/compress');
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  // The page tells the service worker where it is once everything is ready.
  await expect
    .poll(() => page.evaluate(async () => (await caches.match('/fr')) !== undefined))
    .toBe(true);
  await context.setOffline(true);
  const app = await context.newPage();
  await app.goto('/');
  await expect(app).toHaveURL(/\/fr$/);
  await expect(app.locator('html')).toHaveAttribute('lang', 'fr');
});
