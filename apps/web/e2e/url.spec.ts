import AxeBuilder from '@axe-core/playwright';
import { type Page, expect, test } from '@playwright/test';

const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
);
const CORS = { 'access-control-allow-origin': '*' };

/** A stand-in for other people's sites: nothing leaves the test. */
async function fakeSite(page: Page) {
  const requests: Array<Record<string, string>> = [];
  await page.route('https://images.example/**', async (route) => {
    requests.push(await route.request().allHeaders());
    const { pathname } = new URL(route.request().url());
    if (pathname === '/missing.png') return route.fulfill({ status: 404, headers: CORS });
    if (pathname === '/page') {
      return route.fulfill({ contentType: 'text/html', headers: CORS, body: '<p>Hi</p>' });
    }
    if (pathname === '/no-cors.png') return route.abort('failed');
    return route.fulfill({ contentType: 'image/png', headers: CORS, body: PNG });
  });
  return requests;
}

const field = (page: Page) => page.getByLabel('Or add an image from a link');
const queue = (page: Page) => page.locator('section[aria-labelledby="queue-title"]');

const pasteText = (page: Page, text: string) =>
  page.evaluate((value) => {
    const data = new DataTransfer();
    data.setData('text/plain', value);
    document.body.dispatchEvent(
      new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }),
    );
  }, text);

test('adds an image from a link with the keyboard, and converts it on the device', async ({
  page,
}) => {
  const requests = await fakeSite(page);
  await page.goto('/');
  await field(page).fill('http://images.example/My%20photo.png?w=1');
  await page.keyboard.press('Enter');
  await expect(queue(page).getByText('My photo.png')).toBeVisible();
  await expect(page.getByText(/^Converted to/)).toBeVisible({ timeout: 30_000 });
  await expect(field(page)).toHaveValue('');
  // Straight from the site, with no trace of where the user comes from.
  expect(requests[0]?.referer).toBeUndefined();
  expect(requests[0]?.cookie).toBeUndefined();
});

test('adds an image from a link pasted anywhere on the page', async ({ page }) => {
  const requests = await fakeSite(page);
  await page.goto('/');
  await pasteText(page, 'just some text');
  await pasteText(page, 'https://images.example/pasted.png');
  await expect(queue(page).getByText('pasted.png')).toBeVisible();
  expect(requests).toHaveLength(1);
});

test('explains why a link could not be added', async ({ page }) => {
  await fakeSite(page);
  await page.goto('/');
  const add = page.getByRole('button', { name: 'Add', exact: true });
  for (const [link, message] of [
    ['photo.png', 'Enter a link that starts with https://'],
    ['https://images.example/no-cors.png', 'Save the image on your device, then add it here.'],
    ['https://images.example/missing.png', "The site didn't return the image."],
    ['https://images.example/page', 'This link opens a page or another kind of file'],
  ] as const) {
    await field(page).fill(link);
    await add.click();
    await expect(page.getByRole('alert').filter({ hasText: message })).toBeVisible();
    await expect(field(page)).toHaveAttribute('aria-invalid', 'true');
  }
  await expect(queue(page)).toHaveCount(0);
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the link field and its error are accessible in Arabic (${colorScheme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/ar');
    await page.getByLabel('أو أضف صورة من رابط').fill('nope');
    await page.keyboard.press('Enter');
    await expect(page.getByText('أدخل رابطًا يبدأ بـ')).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`),
    ).toEqual([]);
  });
}
