import { expect, test } from '@playwright/test';

import { CLOUD } from './flags.ts';

const LOCALES = ['', '/fr', '/es', '/de', '/pt', '/ar'];

test('the legal pages exist in every language (spec §4, §11)', async ({ request }) => {
  for (const prefix of LOCALES) {
    for (const page of ['/privacy', '/terms', '/legal']) {
      expect((await request.get(`${prefix}${page}`)).status(), `${prefix}${page}`).toBe(200);
    }
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('<loc>http://localhost:3000/privacy</loc>');
  expect(sitemap).toContain('<loc>http://localhost:3000/ar/terms</loc>');
});

test('the footer links to them, and the privacy policy covers what spec §11 asks', async ({
  page,
}) => {
  await page.goto('/fr');
  await page
    .getByRole('navigation', { name: 'Informations légales' })
    .getByRole('link', {
      name: 'Confidentialité',
    })
    .click();
  await expect(page).toHaveURL(/\/fr\/privacy$/);
  await expect(page).toHaveTitle('Politique de confidentialité | ImgAlchemy');
  await expect(page.getByText(/un cookie fonctionnel, NEXT_LOCALE/)).toBeVisible();
  await expect(page.getByText(/ne sont déposés que si vous les acceptez/)).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Cloudflare, Inc.' }).first()).toBeVisible();
  if (CLOUD) {
    await expect(page.getByText(/supprimé au plus tard au bout de 60 minutes/)).toBeVisible();
    await expect(page.getByText(/20 conversions serveur par jour/)).toBeVisible();
  } else {
    // v1: nothing is uploaded, and the policy says so.
    await expect(page.getByText(/ne nous est jamais envoyé/)).toBeVisible();
    await expect(page.getByText(/60 minutes/)).toHaveCount(0);
    await expect(
      page.getByRole('cell', { name: 'Hébergement du serveur de conversion' }),
    ).toHaveCount(0);
  }
});

test('the legal notice is in French on every language version', async ({ page }) => {
  await page.goto('/de/legal');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Impressum');
  await expect(page.getByText(/französische Recht/)).toBeVisible();
  const notice = page.locator('[lang="fr"]');
  await expect(notice.getByRole('heading', { name: 'Éditeur du site' })).toBeVisible();
  // Non-professional publisher (LCEN art. 6-III-2), contact and host known: nothing left to fill.
  await expect(notice.getByText(/article 6, III, 2/)).toBeVisible();
  await expect(
    notice.getByRole('link', { name: 'contact@imgalchemy.com' }).first(),
  ).toHaveAttribute('href', 'mailto:contact@imgalchemy.com');
  await expect(notice.getByText(/Cloudflare, Inc\., 101 Townsend St/)).toBeVisible();
  const placeholders = page.getByText(/à compléter/);
  if (CLOUD) {
    // Only the v2 conversion server is still undecided (lib/legal.ts), and only its line says so.
    await expect(placeholders).toHaveCount(1);
    await expect(placeholders).toHaveText(/^Le serveur de conversion est hébergé par/);
  } else {
    await expect(placeholders).toHaveCount(0);
  }
  await expect(notice.getByRole('heading', { name: 'Hébergement' })).toBeVisible();
  await expect(notice.getByRole('link', { name: 'politique de confidentialité' })).toHaveAttribute(
    'href',
    '/fr/privacy',
  );
});

test('the contact page exists in every language and points to email and GitHub', async ({
  page,
  request,
}) => {
  for (const prefix of LOCALES) {
    expect((await request.get(`${prefix}/contact`)).status(), `${prefix}/contact`).toBe(200);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('<loc>http://localhost:3000/fr/contact</loc>');

  await page.goto('/fr');
  await page.getByRole('contentinfo').getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/\/fr\/contact$/);
  await expect(page).toHaveTitle('Contact | ImgAlchemy');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contacter ImgAlchemy');
  await expect(page.getByRole('link', { name: 'contact@imgalchemy.com' })).toHaveAttribute(
    'href',
    'mailto:contact@imgalchemy.com',
  );
  await expect(page.getByRole('link', { name: 'Ouvrir un rapport de bug' })).toHaveAttribute(
    'href',
    'https://github.com/ImgAlchemy/imgalchemy-web/issues/new?template=bug.yml',
  );
  await expect(page.getByRole('link', { name: 'Signaler en privé' })).toHaveAttribute(
    'href',
    'https://github.com/ImgAlchemy/imgalchemy-web/security/advisories/new',
  );
});
