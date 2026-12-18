import { DEFAULT_LOCALE, LOCALE_CODES, type Locale } from '@/i18n/config.ts';

import { localizedPath } from '../alternates.ts';
import { publicEnv } from '../env.ts';
import { LEGAL } from '../legal.ts';
import { TOOL_IDS, seoContent } from './content.ts';
import { GUIDE_FORMATS, LIVE_HUBS, LIVE_PAIRS } from './pairs.ts';

export interface SitemapPage {
  /** Path without the locale prefix: "/", "/heic-to-jpg"… */
  path: string;
  /** Languages the page exists in. */
  locales: Locale[];
  lastModified: string;
}

/** Date of the app pages (home, formats list): the latest content update. */
const SITE_UPDATED = '2026-11-30';
/** Date of the home page text (answer and FAQ). */
const HOME_UPDATED = '2026-12-05';
/** Date of the contact page. */
const CONTACT_UPDATED = '2026-12-05';

/** Every indexable page and the languages it exists in (SEO pages only where written). */
export async function sitemapPages(): Promise<SitemapPage[]> {
  const contents = await Promise.all(
    LOCALE_CODES.map(async (l) => [l, await seoContent(l)] as const),
  );
  const where = (pick: (c: (typeof contents)[number][1]) => { updated: string } | undefined) => {
    const found = contents.filter(([, c]) => pick(c));
    const dates = found.map(([, c]) => pick(c)?.updated ?? SITE_UPDATED).sort();
    return { locales: found.map(([l]) => l), lastModified: dates.at(-1) ?? SITE_UPDATED };
  };
  const pages: SitemapPage[] = [
    { path: '/', locales: [...LOCALE_CODES], lastModified: HOME_UPDATED },
    ...['/remove-background', '/upscale', '/crop', '/rotate'].map((path) => ({
      path,
      locales: [...LOCALE_CODES],
      lastModified: '2026-12-18',
    })),
    { path: '/formats', locales: [...LOCALE_CODES], lastModified: SITE_UPDATED },
    // v1: pages of conversions that need the server are noindex and stay out (lib/flags.ts).
    ...LIVE_PAIRS.map((p) => ({ path: `/${p.slug}`, ...where((c) => c.pairs[p.slug]) })),
    ...LIVE_HUBS.map((f) => ({ path: `/convert/${f}`, ...where((c) => c.hubs[f]) })),
    ...GUIDE_FORMATS.map((f) => ({ path: `/formats/${f}`, ...where((c) => c.formats[f]) })),
    ...['/privacy', '/terms', '/legal'].map((path) => ({
      path,
      locales: [...LOCALE_CODES],
      lastModified: LEGAL.updated,
    })),
    { path: '/contact', locales: [...LOCALE_CODES], lastModified: CONTACT_UPDATED },
    ...TOOL_IDS.map((tool) => ({
      path: `/${tool}`,
      ...where((c) => c.tools[tool]),
    })),
  ];
  return pages.filter((p) => p.locales.length > 0);
}

export const absolute = (locale: Locale, path: string) =>
  new URL(localizedPath(locale, path), publicEnv.NEXT_PUBLIC_SITE_URL).toString();

/** One sitemap entry per language version, each listing all versions (hreflang alternates). */
export function sitemapEntries(pages: readonly SitemapPage[]) {
  return pages.flatMap((page) =>
    page.locales.map((locale) => ({
      url: absolute(locale, page.path),
      lastModified: page.lastModified,
      alternates: {
        languages: Object.fromEntries([
          ...page.locales.map((l) => [l, absolute(l, page.path)]),
          ...(page.locales.includes(DEFAULT_LOCALE)
            ? [['x-default', absolute(DEFAULT_LOCALE, page.path)]]
            : []),
        ]),
      },
    })),
  );
}
