import { Offline } from '@/components/Offline.tsx';
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Footer } from '@/components/Footer.tsx';
import { Header } from '@/components/Header.tsx';
import { JsonLd } from '@/components/JsonLd.tsx';
import { LanguageSuggestion } from '@/components/LanguageSuggestion.tsx';
import { Telemetry } from '@/components/Telemetry.tsx';
import { DEFAULT_LOCALE, LOCALE_CODES, getLocaleConfig, isLocale } from '@/i18n/config.ts';
import { CF_BEACON, CF_BEACON_SRC } from '@/lib/analytics.ts';
import { isIndexable, publicEnv } from '@/lib/env.ts';
import { inter, jetbrainsMono, notoSansArabic } from '@/lib/fonts.ts';
import { organization } from '@/lib/seo/jsonld.ts';
import { THEME_INIT_SCRIPT } from '@/lib/theme.ts';

/**
 * No `dynamicParams = false` here: it would also apply to the SEO pages below, so their unknown
 * paths would fall to the global (English, untitled) not-found page. Unknown locales call
 * notFound() in the layout instead.
 */
export function generateStaticParams() {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
};

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return {
    metadataBase: new URL(publicEnv.NEXT_PUBLIC_SITE_URL),
    title: { default: t('metadata.title'), template: `%s | ImgAlchemy` },
    description: t('metadata.description'),
    applicationName: 'ImgAlchemy',
    robots: isIndexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const { dir, nativeName, englishName } = getLocaleConfig(locale);
  const t = await getTranslations({ locale });
  const tEn = await getTranslations({ locale: DEFAULT_LOCALE });
  const english = getLocaleConfig(DEFAULT_LOCALE).nativeName;

  const fontClasses = [inter.variable, jetbrainsMono.variable];
  if (locale === 'ar') fontClasses.push(notoSansArabic.variable);

  return (
    <html lang={locale} dir={dir} className={fontClasses.join(' ')} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <JsonLd data={organization(tEn('metadata.description'))} />
        {CF_BEACON && (
          // Cloudflare Web Analytics: cookieless visit counts, no consent needed.
          <script
            defer
            src={CF_BEACON_SRC}
            data-cf-beacon={JSON.stringify({ token: CF_BEACON, spa: true })}
          />
        )}
      </head>
      <body className="flex min-h-dvh flex-col bg-white font-sans text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100">
        <NextIntlClientProvider>
          <a
            href="#main"
            className="sr-only z-50 rounded-lg bg-accent px-4 py-2 text-white focus:not-sr-only focus:absolute focus:start-4 focus:top-4"
          >
            {t('a11y.skipToContent')}
          </a>
          <LanguageSuggestion
            text={{
              showing: t('language.suggestion.showing', { language: nativeName }),
              switchBack: t('language.suggestion.switchBack', { language: english }),
              showingEn: tEn('language.suggestion.showing', { language: englishName }),
              switchBackEn: tEn('language.suggestion.switchBack', { language: english }),
              dismiss: t('language.suggestion.dismiss'),
            }}
          />
          <Header />
          <main id="main" className="flex flex-1 flex-col">
            {children}
          </main>
          <Footer />
          <Offline />
          <Telemetry
            consentText={{
              message: t('consent.message'),
              accept: t('consent.accept'),
              refuse: t('consent.refuse'),
              more: t('consent.more'),
              label: t('consent.label'),
            }}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
