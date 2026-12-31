import type { Metadata } from 'next';

import { type Locale, getLocaleConfig } from '@/i18n/config.ts';
import { localizedPath } from '@/lib/alternates.ts';

/** The image of the pages without their own one: app/og/imgalchemy/route.tsx. */
const GENERAL_IMAGE = '/og/imgalchemy';

interface Share {
  locale: Locale;
  /** Path of the page without its language, `/` for the home page. */
  path: string;
  title: string;
  description: string;
  image?: string;
}

/** Open Graph and Twitter metadata (spec §12.2): the preview of a shared link. */
export function shareMetadata({
  locale,
  path,
  title,
  description,
  image = GENERAL_IMAGE,
}: Share): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: 'ImgAlchemy',
      locale: getLocaleConfig(locale).intl.replace('-', '_'),
      url: localizedPath(locale, path),
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
