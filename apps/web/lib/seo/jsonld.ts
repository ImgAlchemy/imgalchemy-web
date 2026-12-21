import { DEFAULT_LOCALE, type Locale } from '@/i18n/config.ts';

import { localizedPath } from '../alternates.ts';
import { publicEnv } from '../env.ts';
import { LEGAL } from '../legal.ts';

/**
 * Schema.org structured data (spec §12.2, §13.3), built from the same content as the page so
 * the two never disagree. Rendered by `<JsonLd>`.
 */
export type JsonLdObject = Record<string, unknown>;

export const SITE_NAME = 'ImgAlchemy';
export const GITHUB_URL = LEGAL.repository;

/** Absolute URL of a page in a language. */
export const absoluteUrl = (locale: Locale, path: string) =>
  new URL(localizedPath(locale, path), publicEnv.NEXT_PUBLIC_SITE_URL).toString();

const context = { '@context': 'https://schema.org' };

/** Site-wide: who publishes the site (one consistent entity, spec §13.3). */
export function organization(description: string): JsonLdObject {
  return {
    ...context,
    '@type': 'Organization',
    '@id': `${absoluteUrl(DEFAULT_LOCALE, '/')}#organization`,
    name: SITE_NAME,
    url: absoluteUrl(DEFAULT_LOCALE, '/'),
    // A raster logo: search engines want at least 112 px and not SVG.
    logo: new URL('/icons/icon-512.png', publicEnv.NEXT_PUBLIC_SITE_URL).toString(),
    description,
    sameAs: [GITHUB_URL],
  };
}

/** Home and tool pages: a free web application. */
export function webApplication(
  locale: Locale,
  path: string,
  name: string,
  description: string,
): JsonLdObject {
  return {
    ...context,
    '@type': 'WebApplication',
    name,
    description,
    url: absoluteUrl(locale, path),
    inLanguage: locale,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires a modern web browser',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': `${absoluteUrl(DEFAULT_LOCALE, '/')}#organization` },
  };
}

export function howTo(
  name: string,
  steps: readonly string[],
  locale: Locale,
  path: string,
): JsonLdObject {
  return {
    ...context,
    '@type': 'HowTo',
    name,
    inLanguage: locale,
    url: absoluteUrl(locale, path),
    totalTime: 'PT1M',
    estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
    step: steps.map((text, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: text,
      text,
      url: `${absoluteUrl(locale, path)}#step-${i + 1}`,
    })),
  };
}

export function faqPage(
  faq: ReadonlyArray<{ q: string; a: string }>,
  locale: Locale,
): JsonLdObject {
  return {
    ...context,
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function breadcrumbs(
  locale: Locale,
  items: ReadonlyArray<{ name: string; path: string }>,
): JsonLdObject {
  return {
    ...context,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(locale, item.path),
    })),
  };
}

/** JSON for a <script> tag: "<" escaped so content can never close the tag. */
export const serializeJsonLd = (data: JsonLdObject | JsonLdObject[]) =>
  JSON.stringify(data).replace(/</g, '\\u003c');
