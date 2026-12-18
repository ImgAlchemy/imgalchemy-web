import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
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
