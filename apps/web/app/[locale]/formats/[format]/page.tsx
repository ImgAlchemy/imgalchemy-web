import { type Engine, getFormat, isFormatId } from '@imgalchemy/formats';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { JsonLd } from '@/components/JsonLd.tsx';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs.tsx';
import { LinkGrid, Section, pillClass } from '@/components/seo/Prose.tsx';
import { getLocaleConfig, isLocale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { formatDate, localesWith, seoContent } from '@/lib/seo/content.ts';
import { absoluteUrl, breadcrumbs } from '@/lib/seo/jsonld.ts';
import { GUIDE_FORMATS, LIVE_HUBS, LIVE_PAIRS } from '@/lib/seo/pairs.ts';
import { shareMetadata } from '@/lib/seo/share.ts';

/** Format guides `/formats/[format]` (spec §4): what it is, pros and cons, compatibility. */
/**
 * Every page in every language. A language whose content isn't written yet renders the
 * not-found page (notFound() below). Filtering here instead is not an option: with Next 16, one
 * language returning no params drops the params of all languages.
 */
export function generateStaticParams() {
  return GUIDE_FORMATS.map((format) => ({ format }));
}

async function resolve(params: Promise<{ locale: string; format: string }>) {
  const { locale, format } = await params;
  if (!isLocale(locale) || !isFormatId(format)) return null;
  const content = (await seoContent(locale)).formats[format];
  return content ? { locale, format, content } : null;
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/formats/[format]'>): Promise<Metadata> {
  const page = await resolve(params);
  if (!page) {
    const { locale } = await params;
    return isLocale(locale) ? { title: (await getTranslations({ locale }))('notFound.title') } : {};
  }
  const path = `/formats/${page.format}`;
  const locales = await localesWith((c) => c.formats[page.format]);
  return {
    title: page.content.title,
    description: page.content.description,
    alternates: alternatesFor(page.locale, path, locales),
    ...shareMetadata({
      locale: page.locale,
      path,
      title: page.content.title,
      description: page.content.description,
    }),
  };
}

/** Where ImgAlchemy runs this end of a conversion: on the device when any local engine exists. */
const whereKey = (engines: Engine[]) =>
  engines.length === 0 ? 'none' : engines.some((e) => e !== 'server') ? 'local' : 'cloud';

export default async function FormatGuidePage({ params }: PageProps<'/[locale]/formats/[format]'>) {
  const page = await resolve(params);
  if (!page) notFound();
  const { locale, format, content } = page;
  setRequestLocale(locale);
  const t = await getTranslations();
  const all = await seoContent(locale);
  const def = getFormat(format);
  const path = `/formats/${format}`;
  const crumbs = [
    { name: t('seo.home'), path: '/' },
    { name: t('header.nav.formats'), path: '/formats' },
    { name: def.label, path },
  ];
  const from = LIVE_PAIRS.filter((p) => p.from === format && all.pairs[p.slug]);
  const to = LIVE_PAIRS.filter((p) => p.to === format && all.pairs[p.slug]);
  const yesNo = (value: boolean) => (value ? t('seo.yes') : t('seo.no'));
  const compression =
    def.features.lossy && def.features.lossless
      ? t('seo.both')
      : def.features.lossy
        ? t('seo.lossy')
        : t('seo.lossless');
  const where = { local: t('formats.local'), cloud: t('formats.cloud'), none: t('formats.none') };
  const facts: Array<[string, string]> = [
    [t('seo.extensions'), def.extensions.map((e) => `.${e}`).join(' ')],
    [t('seo.compression'), compression],
    [t('seo.transparency'), yesNo(def.features.transparency)],
    [t('seo.animation'), yesNo(def.features.animation)],
    [t('seo.support'), content.support],
    [t('seo.size'), content.size],
    [t('seo.reads'), where[whereKey(def.decode)]],
    [t('seo.writes'), where[whereKey(def.encode)]],
  ];

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-6 sm:py-10">
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: content.title,
            description: content.description,
            inLanguage: locale,
            dateModified: content.updated,
            url: absoluteUrl(locale, path),
            publisher: { '@id': `${absoluteUrl('en', '/')}#organization` },
          },
          breadcrumbs(locale, crumbs),
        ]}
      />
      <div className="flex flex-col gap-4">
        <Breadcrumbs label={t('seo.home')} items={crumbs} />
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {content.title}
        </h1>
        <p className="text-lg text-pretty text-zinc-700 dark:text-zinc-300">{content.answer}</p>
      </div>
      <Section id="guide" title={t('seo.guideLink', { format: def.label })}>
        {content.body.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </Section>
      <Section id="facts" title={t('seo.glance', { format: def.label })}>
        <div
          role="region"
          aria-label={t('seo.glance', { format: def.label })}
          tabIndex={0}
          className="overflow-x-auto rounded-(--radius-card) border border-zinc-200 dark:border-zinc-800"
        >
          <table className="w-full text-sm">
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {facts.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row" className="w-1/2 px-4 py-3 text-start font-medium">
                    {label}
                  </th>
                  <td className="px-4 py-3">
                    <bdi>{value}</bdi>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      {from.length > 0 && (
        <Section id="from" title={t('seo.convertFrom', { format: def.label })}>
          <LinkGrid>
            {from.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className={pillClass}>
                  {t('seo.pairLink', { from: p.fromLabel, to: p.toLabel })}
                </Link>
              </li>
            ))}
          </LinkGrid>
        </Section>
      )}
      {(to.length > 0 || LIVE_HUBS.includes(format)) && (
        <Section id="to" title={t('seo.convertTo', { format: def.label })}>
          <LinkGrid>
            {to.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className={pillClass}>
                  {t('seo.pairLink', { from: p.fromLabel, to: p.toLabel })}
                </Link>
              </li>
            ))}
            {LIVE_HUBS.includes(format) && all.hubs[format] && (
              <li>
                <Link href={`/convert/${format}`} className={pillClass}>
                  {t('seo.hubH1', { to: def.label })}
                </Link>
              </li>
            )}
          </LinkGrid>
        </Section>
      )}
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {t('seo.updated', { date: formatDate(content.updated, getLocaleConfig(locale).intl) })}
      </p>
    </article>
  );
}
