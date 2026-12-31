import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Converter } from '@/components/Converter.tsx';
import { JsonLd } from '@/components/JsonLd.tsx';
import { Faq } from '@/components/seo/Faq.tsx';
import { LinkGrid, Section, pillClass } from '@/components/seo/Prose.tsx';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { seoContent } from '@/lib/seo/content.ts';
import { faqPage, webApplication } from '@/lib/seo/jsonld.ts';
import { LIVE_PAIRS } from '@/lib/seo/pairs.ts';
import { shareMetadata } from '@/lib/seo/share.ts';

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale });
  return {
    alternates: alternatesFor(locale as Locale, '/'),
    ...shareMetadata({
      locale: locale as Locale,
      path: '/',
      title: t('metadata.title'),
      description: t('metadata.description'),
    }),
  };
}

/** The home page is the tool (section 3, rule 1): headline, drop zone, then the queue. */
export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations();
  const { pairs, home } = await seoContent(locale as Locale);
  const popular = LIVE_PAIRS.filter((p) => pairs[p.slug]);

  const links = popular.map((p) => (
    <li key={p.slug}>
      <Link href={`/${p.slug}`} className={pillClass}>
        {t('seo.pairLink', { from: p.fromLabel, to: p.toLabel })}
      </Link>
    </li>
  ));
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-5 px-4 py-6 sm:py-10">
      <JsonLd
        data={[
          webApplication(locale as Locale, '/', 'ImgAlchemy', t('metadata.description')),
          faqPage(home.faq, locale as Locale),
        ]}
      />
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
          {t('home.hero.title')}
        </h1>
        <p className="text-pretty text-zinc-600 dark:text-zinc-400">{t('home.hero.subtitle')}</p>
        <p className="text-sm font-medium text-violet-900 dark:text-violet-200">
          {t('home.hero.free')}
        </p>
      </div>
      <Converter />
      <div className="flex flex-wrap justify-center gap-2">
        <Link className={pillClass} href="/remove-background">
          {t('studio.cut')}
        </Link>
        <Link className={pillClass} href="/upscale">
          {t('studio.up')}
        </Link>
        <Link className={pillClass} href="/watermark">
          {t('header.nav.watermark')}
        </Link>
        <Link className={pillClass} href="/blur">
          {t('header.nav.blur')}
        </Link>
      </div>
      {popular.length > 0 && (
        // Below the tool (spec §3 rule 12): links to the pair pages, crawlable without JavaScript.
        <div className="mt-4 w-full">
          <Section id="popular" title={t('seo.popular')}>
            <LinkGrid>{links.slice(0, 8)}</LinkGrid>
            {popular.length > 8 && (
              <details>
                <summary className="cursor-pointer py-3 text-sm font-semibold text-accent dark:text-violet-300">
                  {t('seo.moreConversions')} (+{popular.length - 8})
                </summary>
                <LinkGrid>{links.slice(8)}</LinkGrid>
              </details>
            )}
          </Section>
        </div>
      )}
      {/* Answer-first text and FAQ below the tool (spec §13.3), plain HTML for crawlers. */}
      <div className="mt-6 flex w-full flex-col gap-10">
        <Section id="how" title={home.howTitle}>
          <p>{home.answer}</p>
        </Section>
        <Faq title={t('seo.faq')} items={home.faq} />
      </div>
    </div>
  );
}
