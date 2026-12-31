import { type FormatId, getFormat, inputFormats, isFormatId, route } from '@imgalchemy/formats';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Converter } from '@/components/Converter.tsx';
import { JsonLd } from '@/components/JsonLd.tsx';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs.tsx';
import { ComingSoon } from '@/components/seo/ComingSoon.tsx';
import { Faq } from '@/components/seo/Faq.tsx';
import { LinkGrid, Section, pillClass } from '@/components/seo/Prose.tsx';
import { getLocaleConfig, isLocale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { LOCAL_ENCODABLE } from '@/lib/engine.ts';
import { formatDate, localesWith, seoContent } from '@/lib/seo/content.ts';
import { breadcrumbs, faqPage, webApplication } from '@/lib/seo/jsonld.ts';
import { CLOUD_ENABLED } from '@/lib/flags.ts';
import { HUB_FORMATS, LIVE_HUBS, LIVE_PAIRS, isLiveHub, whereFor } from '@/lib/seo/pairs.ts';
import { shareMetadata } from '@/lib/seo/share.ts';

/** Hub pages `/convert/[format]`: "Convert anything to WebP" (spec §4). */
/**
 * Every page in every language. A language whose content isn't written yet renders the
 * not-found page (notFound() below). Filtering here instead is not an option: with Next 16, one
 * language returning no params drops the params of all languages.
 */
export function generateStaticParams() {
  return HUB_FORMATS.map((format) => ({ format }));
}

async function resolve(params: Promise<{ locale: string; format: string }>) {
  const { locale, format } = await params;
  if (!isLocale(locale) || !isFormatId(format) || !HUB_FORMATS.includes(format)) return null;
  const content = (await seoContent(locale)).hubs[format];
  return content ? { locale, format, content } : null;
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/convert/[format]'>): Promise<Metadata> {
  const page = await resolve(params);
  if (!page) {
    const { locale } = await params;
    return isLocale(locale) ? { title: (await getTranslations({ locale }))('notFound.title') } : {};
  }
  const path = `/convert/${page.format}`;
  const live = isLiveHub(page.format);
  // v1: a hub only our server can serve is noindex and has no language alternates.
  const locales = live ? await localesWith((c) => c.hubs[page.format]) : [page.locale];
  return {
    title: page.content.title,
    description: page.content.description,
    // A noindex page has no language alternates: canonical only.
    alternates: live
      ? alternatesFor(page.locale, path, locales)
      : { canonical: alternatesFor(page.locale, path, locales)?.canonical ?? path },
    ...(live ? {} : { robots: { index: false, follow: true } }),
    ...shareMetadata({
      locale: page.locale,
      path,
      title: page.content.title,
      description: page.content.description,
    }),
  };
}

/** Formats that can be converted to `to` in this build, other than itself. */
const sourcesOf = (to: FormatId) =>
  inputFormats().filter(
    (f) =>
      f.id !== to && route(f.id, to) !== null && (CLOUD_ENABLED || whereFor(f.id, to) !== 'cloud'),
  );

export default async function HubPage({ params }: PageProps<'/[locale]/convert/[format]'>) {
  const page = await resolve(params);
  if (!page) notFound();
  const { locale, format, content } = page;
  setRequestLocale(locale);
  const t = await getTranslations();
  const all = await seoContent(locale);
  const label = format === 'jpg' ? 'JPG' : getFormat(format).label;
  const path = `/convert/${format}`;
  const crumbs = [
    { name: t('seo.home'), path: '/' },
    { name: t('seo.hubH1', { to: label }), path },
  ];
  const pages = LIVE_PAIRS.filter((p) => p.to === format && all.pairs[p.slug]);
  const withPage = new Set(pages.map((p) => p.from));
  const others = sourcesOf(format).filter((f) => !withPage.has(f.id));

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-6 sm:py-10">
      <JsonLd
        data={[
          ...(isLiveHub(format)
            ? [webApplication(locale, path, t('seo.hubH1', { to: label }), content.description)]
            : []),
          ...(isLiveHub(format) && content.faq ? [faqPage(content.faq, locale)] : []),
          breadcrumbs(locale, crumbs),
        ]}
      />
      <div className="flex flex-col gap-4">
        <Breadcrumbs label={t('seo.home')} items={crumbs} />
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {t('seo.hubH1', { to: label })}
        </h1>
        <p className="text-lg text-pretty text-zinc-700 dark:text-zinc-300">{content.answer}</p>
      </div>
      {!isLiveHub(format) ? (
        <ComingSoon
          title={t('seo.soonTitle')}
          text={t('seo.hubSoonText', { to: label })}
          links={LIVE_HUBS.map((f) => ({
            href: `/convert/${f}`,
            label: t('seo.hubH1', { to: f === 'jpg' ? 'JPG' : getFormat(f).label }),
          }))}
        />
      ) : (
        <>
          <Converter target={format} where={LOCAL_ENCODABLE.has(format) ? 'device' : 'cloud'} />
          <Section id="sources" title={t('seo.hubSources', { to: label })}>
            <LinkGrid>
              {pages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className={pillClass}>
                    {t('seo.pairLink', { from: p.fromLabel, to: p.toLabel })}
                  </Link>
                </li>
              ))}
              {others.map((f) => (
                <li key={f.id} className="inline-flex min-h-11 items-center px-3 text-sm">
                  {t('seo.hubNoPage', { from: f.label, to: label })}
                </li>
              ))}
            </LinkGrid>
            {all.formats[format] && (
              <p>
                <Link
                  href={`/formats/${format}`}
                  className="text-violet-800 underline underline-offset-2 dark:text-violet-300"
                >
                  {t('seo.guideLink', { format: label })}
                </Link>
              </p>
            )}
          </Section>
          {content.faq && <Faq title={t('seo.faq')} items={content.faq} />}
        </>
      )}
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {t('seo.updated', { date: formatDate(content.updated, getLocaleConfig(locale).intl) })}
      </p>
    </article>
  );
}
