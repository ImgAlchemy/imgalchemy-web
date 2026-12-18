import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pdfPage, writePdf } from '../lib/engine/local/pdf.ts';
test('loads PDF worker on demand and exports selected pages in order', async ({ page }) => {
  const urls: string[] = [];
  page.on('request', (r) => urls.push(r.url()));
  await page.goto('/pdf-to-jpg');
  expect(urls.some((u) => u.includes('pdf.worker'))).toBe(false);
  const image = pdfPage(await readFile('e2e/fixtures/photo-gps.jpg'), 64, 48);
  await page.getByTestId('file-input').setInputFiles({
    name: 'notes.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from(writePdf([image, image, image])),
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
  const image = pdfPage(await readFile('e2e/fixtures/photo-gps.jpg'), 64, 48);
  const pages = Array.from({ length: 101 }, () => image);
  await page.getByTestId('file-input').setInputFiles({
    name: 'book.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from(writePdf(pages)),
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
    pages.map((_, i) => 'book-p' + String(i + 1).padStart(2, '0') + '.png'),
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
