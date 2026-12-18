import { expect, test } from '@playwright/test';

test('filters formats by extension and restores all rows with keyboard or button', async ({
  page,
}) => {
  await page.goto('/formats');
  const search = page.getByRole('searchbox');
  const rows = page.locator('tbody tr');
  const total = await rows.count();
  expect(total).toBeGreaterThan(1);
  await search.fill(' .JFIF ');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('.jpg');
  await search.fill('no-such-format');
  await expect(page.locator('main [aria-live]')).toContainText('No matches');
  await search.press('Escape');
  await expect(rows).toHaveCount(total);
  await search.fill('WebP');
  await expect(rows).toHaveCount(1);
  await page.getByRole('button', { name: 'Clear search' }).click();
  await expect(search).toBeFocused();
  await expect(rows).toHaveCount(total);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('keeps the format guides accessible without an inactive search box', async ({ page }) => {
    await page.goto('/formats');
    await expect(page.locator('input[type="search"]')).toBeHidden();
    await expect(page.locator('tbody a[href$="/formats/heic"]')).toBeVisible();
  });
});
