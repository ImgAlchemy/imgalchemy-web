import { type BrowserContext, expect, test } from '@playwright/test';

import { LOCALES } from '../i18n/config.ts';

const CHROME_UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';

async function localeCookie(context: BrowserContext) {
  return (await context.cookies()).find((c) => c.name === 'NEXT_LOCALE')?.value;
}

test.describe('automatic language detection (section 14.3)', () => {
  test.use({ locale: 'fr-FR', extraHTTPHeaders: { 'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.8' } });

  test('redirects once to the visitor language and shows the suggestion bar', async ({
    page,
    context,
  }) => {
    await page.goto('/formats');
    await expect(page).toHaveURL(/\/fr\/formats$/); // hash removed after reading it
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    const bar = page.getByRole('status');
    await expect(bar).toContainText('Affiché en Français');
    await expect(bar).toContainText('Showing in French');
    expect(await localeCookie(context)).toBe('fr');

    // Next visit to an unprefixed URL: saved choice, no suggestion bar this time.
    await page.goto('/');
    await expect(page).toHaveURL(/\/fr$/);
    await expect(page.getByRole('status')).toHaveCount(0);
  });

  test('"Switch back to English" goes to the same page in English and saves it', async ({
    page,
    context,
  }) => {
    await page.goto('/formats');
    await page.getByRole('status').getByRole('link', { name: 'Switch back to English' }).click();
    await expect(page).toHaveURL(/\/formats$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    expect(await localeCookie(context)).toBe('en');
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('never redirects a prefixed URL', async ({ page }) => {
    await page.goto('/es/formats');
    await expect(page).toHaveURL(/\/es\/formats$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  });
});

test('never redirects crawlers', async ({ request }) => {
  for (const ua of [
    'Mozilla/5.0 (compatible; Googlebot/2.1)',
    'Mozilla/5.0 (compatible; OAI-SearchBot/1.0)',
  ]) {
    const res = await request.get('/formats', {
      headers: { 'User-Agent': ua, 'Accept-Language': 'fr' },
      maxRedirects: 0,
    });
    expect(res.status(), ua).toBe(200);
  }
});

test('redirect responses are never cached by a CDN', async ({ request }) => {
  const res = await request.get('/', {
    headers: { 'User-Agent': CHROME_UA, 'Accept-Language': 'de' },
    maxRedirects: 0,
  });
  expect(res.status()).toBe(307);
  expect(res.headers()['location']).toBe('/de#lang-auto');
  expect(res.headers()['vary']).toContain('Accept-Language');
  expect(res.headers()['cache-control']).toBe('private, no-store');
});

test('the language button keeps the same page and saves the choice', async ({ page, context }) => {
  await page.goto('/formats');
  const header = page.getByRole('banner');
  await header.getByLabel(/Language: English/).click();
  await header.getByRole('link', { name: 'Deutsch' }).click();
  await expect(page).toHaveURL(/\/de\/formats$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Unterstützte Formate');
  expect(await localeCookie(context)).toBe('de');
  await page.goto('/');
  await expect(page).toHaveURL(/\/de$/);
});

test('Arabic is right-to-left without horizontal overflow', async ({ page }) => {
  for (const path of ['/ar', '/ar/formats']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

for (const { code, dir } of LOCALES) {
  test(`home page renders in ${code}`, async ({ page }) => {
    await page.goto(code === 'en' ? '/' : `/${code}`);
    await expect(page.locator('html')).toHaveAttribute('lang', code);
    await expect(page.locator('html')).toHaveAttribute('dir', dir);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // Language links are plain links in the HTML (crawlable, work without JavaScript).
    await expect(page.locator('header a[hreflang]')).toHaveCount(LOCALES.length);
  });
}

test.describe('on a small phone', () => {
  test.use({ viewport: { width: 375, height: 700 } });
  for (const { code } of LOCALES) {
    test(`the header fits the screen in ${code}`, async ({ page }) => {
      await page.goto(code === 'en' ? '/' : `/${code}`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
      await expect(page.locator('header').getByRole('button').last()).toBeInViewport({ ratio: 1 });
    });
  }
});

test.describe('compact navigation', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  for (const { code } of LOCALES) {
    test(`open menus fit a 320px viewport in ${code}`, async ({ page }) => {
      await page.goto(code === 'en' ? '/' : '/' + code);
      const header = page.getByRole('banner');
      const tools = header.locator('nav summary');
      await tools.click();
      await expect(header.locator('nav ul')).toBeInViewport({ ratio: 1 });
      await header.locator('summary').last().click();
      await expect(header.locator('nav ul')).toBeHidden();
      await expect(header.locator('ul:visible')).toBeInViewport({ ratio: 1 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    });
  }

  test('Tools closes on Escape, tabbing away, outside clicks and navigation', async ({ page }) => {
    await page.goto('/');
    const header = page.getByRole('banner');
    const tools = header.locator('nav summary');
    const links = header.locator('nav ul');
    await tools.press('Enter');
    await page.keyboard.press('Tab');
    await expect(links.getByRole('link').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(links).toBeHidden();
    await expect(tools).toBeFocused();
    await tools.press('Enter');
    await links.getByRole('link').last().press('Tab');
    await expect(header.getByRole('link', { name: 'Formats' })).toBeFocused();
    await expect(links).toBeHidden();
    await tools.click();
    await page.getByRole('main').click({ position: { x: 8, y: 12 } });
    await expect(links).toBeHidden();
    await tools.click();
    await links.getByRole('link', { name: 'Resize images' }).click();
    await expect(page).toHaveURL(/\/resize$/);
    await expect(links).toBeHidden();
  });
});

test.describe('native navigation without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 640 } });

  test('Tools links still navigate to the selected tool', async ({ page }) => {
    await page.goto('/');
    const nav = page.locator('header nav');
    await nav.locator('summary').click();
    await nav.getByRole('link', { name: 'Resize images' }).click();
    await expect(page).toHaveURL(/\/resize$/);
  });
});
