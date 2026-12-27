import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pdfOf } from './pdf.ts';
test('loads PDF worker on demand and exports selected pages in order', async ({ page }) => {
  const urls: string[] = [];
  page.on('request', (r) => urls.push(r.url()));
  await page.goto('/pdf-to-jpg');
  expect(urls.some((u) => u.includes('pdf.worker'))).toBe(false);
  await page.getByTestId('file-input').setInputFiles({
    name: 'notes.pdf',
    mimeType: 'application/pdf',
    buffer: await pdfOf(3),
  });
  await page.getByPlaceholder('1-3,5').fill('3,1');
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.getByRole('button', { name: 'Render pages' }).click();
  await expect(page.locator('a[download]')).toHaveCount(2);
  expect(
    await page
      .locator('a[download]')
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('download'))),
  ).toEqual(['notes-p01.jpg', 'notes-p03.jpg']);
  expect(urls.some((u) => u.includes('pdf.worker'))).toBe(true);
});

test('keeps 101 pages in document order in the PNG archive', async ({ page }) => {
  test.slow();
  const { readZip } = await import('./zip.ts');
  await page.goto('/pdf-to-png');
  const pages = 101;
  await page.getByTestId('file-input').setInputFiles({
    name: 'book.pdf',
    mimeType: 'application/pdf',
    buffer: await pdfOf(pages),
  });
  const button = page.getByRole('button', { name: 'Render pages' });
  await button.click();
  await expect(button).toBeHidden({ timeout: 60000 });
  await expect(page.getByRole('status').filter({ hasText: 'All converted' })).toBeVisible({
    timeout: 60000,
  });
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download all (ZIP)' }).click(),
  ]);
  const files = readZip(await readFile(await download.path()));
  expect(files.map((f) => f.name)).toEqual(
    Array.from({ length: pages }, (_, i) => 'book-p' + String(i + 1).padStart(2, '0') + '.png'),
  );
});
test('reports broken documents on their card', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('file-input').setInputFiles({
    name: 'broken.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.6\ninvalid'),
  });
  await page.getByRole('button', { name: 'Render pages' }).click();
  await expect(page.getByText(/Cannot read this PDF/)).toBeVisible();
});

test('a long PDF can be canceled, without disturbing another one', async ({ page }) => {
  await page.goto('/pdf-to-jpg');
  const pdf = async (name: string, pages: number) => ({
    name,
    mimeType: 'application/pdf',
    buffer: await pdfOf(pages, { width: 600, height: 800 }),
  });
  await page
    .getByTestId('file-input')
    .setInputFiles([await pdf('long.pdf', 300), await pdf('short.pdf', 12)]);
  const card = (name: string) => page.locator('fieldset').filter({ hasText: name });
  await card('long.pdf').getByRole('button', { name: 'Render pages' }).click();
  await card('short.pdf').getByRole('button', { name: 'Render pages' }).click();
  await expect(card('long.pdf').getByRole('status')).toContainText('/ 300');
  await card('long.pdf').getByRole('button', { name: 'Cancel' }).click();
  await expect(card('long.pdf')).toHaveCount(0);
  // The other PDF goes on to its last page.
  await expect(card('short.pdf')).toHaveCount(0, { timeout: 20_000 });
  await expect(page.getByText('short-p12.png')).toBeAttached();
  await expect(page.getByText('long-p300.png')).toHaveCount(0);
});
