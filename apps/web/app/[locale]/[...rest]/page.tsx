import { type FormatId, getFormat } from '@imgalchemy/formats';
import { Cloud, Lock } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Converter } from '@/components/Converter.tsx';
import { JsonLd } from '@/components/JsonLd.tsx';
import { TrackPairView } from '@/components/Telemetry.tsx';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs.tsx';
import { ComingSoon } from '@/components/seo/ComingSoon.tsx';
import { Faq } from '@/components/seo/Faq.tsx';
import { LinkGrid, Section, pillClass } from '@/components/seo/Prose.tsx';
import { getLocaleConfig, isLocale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { formatDate, localesWith, seoContent } from '@/lib/seo/content.ts';
import { breadcrumbs, faqPage, howTo, webApplication } from '@/lib/seo/jsonld.ts';
import { CLOUD_ENABLED } from '@/lib/flags.ts';
import {
  PAIR_SLUGS,
  type Pair,
  type PairWhere,
  findPair,
  isLive,
  relatedPairs,
} from '@/lib/seo/pairs.ts';

/**
 * Pair pages `/[from]-to-[to]` (spec §12.1), static for every language that has their content.
 * Any other path inside a locale renders that locale's not-found page.
 */
/**
 * Every page in every language. A language whose content isn't written yet renders the
 * not-found page (notFound() below). Filtering here instead is not an option: with Next 16, one
 * language returning no params drops the params of all languages.
 */
export function generateStaticParams() {
  return PAIR_SLUGS.map((slug) => ({ rest: [slug] }));
}

async function resolve(params: Promise<{ locale: string; rest: string[] }>) {
  const { locale, rest } = await params;
  if (!isLocale(locale) || rest.length !== 1 || !rest[0]) return null;
  const pair = findPair(rest[0]);
  const content = pair ? (await seoContent(locale)).pairs[pair.slug] : undefined;
  return pair && content ? { locale, pair, content } : null;
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/[...rest]'>): Promise<Metadata> {
  const page = await resolve(params);
  if (!page) {
    // Unknown path: the locale's not-found page still needs a title.
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const t = await getTranslations({ locale });
    return { title: t('notFound.title') };
  }
  const { locale, pair, content } = page;
  const path = `/${pair.slug}`;
  const live = isLive(pair);
  // v1: a pair only our server converts is noindex and has no language alternates.
  const locales = live ? await localesWith((c) => c.pairs[pair.slug]) : [locale];
  const image = { url: `/og/${pair.slug}`, width: 1200, height: 630, alt: content.title };
  return {
    title: content.title,
    description: content.description,
    // A noindex page has no language alternates: canonical only.
    alternates: live
      ? alternatesFor(locale, path, locales)
      : { canonical: alternatesFor(locale, path, locales)?.canonical ?? path },
    ...(live ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      title: content.title,
      description: content.description,
      type: 'website',
      siteName: 'ImgAlchemy',
      locale: getLocaleConfig(locale).intl.replace('-', '_'),
      url: path,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: content.title, images: [image.url] },
  };
}

/** "Lossy", "Lossless" or both, from the registry features. */
function compressionKey(format: FormatId): 'lossy' | 'lossless' | 'both' {
  const { lossy, lossless } = getFormat(format).features;
  if (lossy && lossless) return 'both';
  return lossy ? 'lossy' : 'lossless';
}

function WhereBadge({ where, text }: { where: PairWhere; text: string }) {
  const Icon = where === 'cloud' ? Cloud : Lock;
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${
        where === 'cloud'
          ? 'bg-sky-50 text-sky-900 dark:bg-sky-950 dark:text-sky-100'
          : 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100'
      }`}
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      {text}
    </p>
  );
}

export default async function PairPage({ params }: PageProps<'/[locale]/[...rest]'>) {
  const page = await resolve(params);
  if (!page) notFound();
  const { locale, pair, content } = page;
  setRequestLocale(locale);
  const t = await getTranslations();
  const all = await seoContent(locale);
  const names = { from: pair.fromLabel, to: pair.toLabel };
  const path = `/${pair.slug}`;

  const steps = [
    t('seo.step1', names),
    pair.where === 'device' || !CLOUD_ENABLED
      ? t('seo.step2Device', names)
      : t('seo.step2Cloud', names),
    t('seo.step3', names),
  ];
  const where = {
    device: t('seo.whereDevice'),
    cloud: t('seo.whereCloud'),
  }[pair.where];
  const crumbs = [
    { name: t('seo.home'), path: '/' },
    { name: t('seo.h1', names), path },
  ];
  const related = relatedPairs(pair).filter((p) => all.pairs[p.slug]);
  const formatOf = (id: FormatId) => all.formats[id];
  const yesNo = (value: boolean) => (value ? t('seo.yes') : t('seo.no'));
  const rows: Array<[string, (id: FormatId) => string]> = [
    [t('seo.compression'), (id) => t(`seo.${compressionKey(id)}`)],
    [t('seo.transparency'), (id) => yesNo(getFormat(id).features.transparency)],
    [t('seo.animation'), (id) => yesNo(getFormat(id).features.animation)],
    [t('seo.support'), (id) => formatOf(id)?.support ?? '—'],
    [t('seo.size'), (id) => formatOf(id)?.size ?? '—'],
  ];

  const table = (
    <Section id="compare" title={t('seo.compare', names)}>
      <CompareTable
        label={t('seo.compare', names)}
        pair={pair}
        rows={rows}
        feature={t('seo.feature')}
      />
    </Section>
  );

  // v1 (cloud off): the page stays reachable but promises nothing, and isn't indexed.
  if (!isLive(pair)) {
    const alternatives = relatedPairs(pair).filter((p) => all.pairs[p.slug]);
    return (
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-6 sm:py-10">
        <JsonLd data={[breadcrumbs(locale, crumbs)]} />
        <div className="flex flex-col gap-4">
          <Breadcrumbs label={t('seo.home')} items={crumbs} />
          <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {t('seo.h1', names)}
          </h1>
        </div>
        <ComingSoon
          title={t('seo.soonTitle')}
          text={t('seo.soonText', names)}
          links={alternatives.map((p) => ({
            href: `/${p.slug}`,
            label: t('seo.pairLink', { from: p.fromLabel, to: p.toLabel }),
          }))}
        />
        {table}
      </article>
    );
  }

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-6 sm:py-10">
      <JsonLd
        data={[
          webApplication(locale, path, t('seo.h1', names), content.description),
          howTo(t('seo.howTo', names), steps, locale, path),
          faqPage(content.faq, locale),
          breadcrumbs(locale, crumbs),
        ]}
      />
      <div className="flex flex-col gap-4">
        <Breadcrumbs label={t('seo.home')} items={crumbs} />
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {t('seo.h1', names)}
        </h1>
        <p className="text-lg text-pretty text-zinc-700 dark:text-zinc-300">{content.answer}</p>
        <WhereBadge where={pair.where} text={where} />
      </div>

      <Converter target={pair.to} where={pair.where} />
      <TrackPairView pair={pair.slug} />

      <Section id="how-to" title={t('seo.howTo', names)}>
        <ol className="flex list-decimal flex-col gap-2 ps-5">
          {steps.map((step, i) => (
            <li key={step} id={`step-${i + 1}`}>
              {step}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="why" title={t('seo.why', names)}>
        {content.explainer.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </Section>

      {table}

      <Faq title={t('seo.faq')} items={content.faq} />

      {related.length > 0 && (
        <Section id="related" title={t('seo.related')}>
          <PairLinks
            pairs={related}
            label={(p) => t('seo.pairLink', { from: p.fromLabel, to: p.toLabel })}
          />
        </Section>
      )}

      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {t('seo.updated', { date: formatDate(content.updated, getLocaleConfig(locale).intl) })}
      </p>
    </article>
  );
}

function PairLinks({ pairs, label }: { pairs: readonly Pair[]; label: (p: Pair) => string }) {
  return (
    <LinkGrid>
      {pairs.map((p) => (
        <li key={p.slug}>
          <Link href={`/${p.slug}`} className={pillClass}>
            {label(p)}
          </Link>
        </li>
      ))}
    </LinkGrid>
  );
}

function CompareTable({
  label,
  feature,
  pair,
  rows,
}: {
  label: string;
  feature: string;
  pair: Pair;
  rows: Array<[string, (id: FormatId) => string]>;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      tabIndex={0}
      className="overflow-x-auto rounded-(--radius-card) border border-zinc-200 dark:border-zinc-800"
    >
      <table className="w-full text-sm">
        <thead className="bg-zinc-50 dark:bg-zinc-900">
          <tr>
            <th scope="col" className="px-4 py-3 text-start font-medium">
              {feature}
            </th>
            <th scope="col" className="px-4 py-3 text-start font-medium">
              {pair.fromLabel}
            </th>
            <th scope="col" className="px-4 py-3 text-start font-medium">
              {pair.toLabel}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row" className="px-4 py-3 text-start font-medium">
                {label}
              </th>
              <td className="px-4 py-3">{value(pair.from)}</td>
              <td className="px-4 py-3">{value(pair.to)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
