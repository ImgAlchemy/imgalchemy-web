import type { FormatId } from '@imgalchemy/formats';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import { Converter } from '@/components/Converter.tsx';
import { JsonLd } from '@/components/JsonLd.tsx';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs.tsx';
import { Faq } from '@/components/seo/Faq.tsx';
import { LinkGrid, Section, pillClass } from '@/components/seo/Prose.tsx';
import { type Locale, getLocaleConfig } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { type ToolId, formatDate, seoContent } from '@/lib/seo/content.ts';
import { breadcrumbs, faqPage, webApplication } from '@/lib/seo/jsonld.ts';

/** Output each tool starts on: the compress tool needs a format with a quality (JPG by default). */
const START_TARGET: Partial<Record<ToolId, FormatId>> = {
  compress: 'jpg',
  'optimize-gif': 'gif',
};

export async function toolMetadata(locale: Locale, tool: ToolId): Promise<Metadata> {
  const content = (await seoContent(locale)).tools[tool];
  const path = `/${tool}`;
  return {
    title: content.title,
    description: content.description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      title: content.title,
      description: content.description,
      type: 'website',
      siteName: 'ImgAlchemy',
      locale: getLocaleConfig(locale).intl.replace('-', '_'),
      url: path,
    },
  };
}

/** The tool pages (`/compress`, `/resize`, `/watermark`…): the converter with the tool's own settings, then the guide. */
export async function ToolPage({ locale, tool }: { locale: Locale; tool: ToolId }) {
  const t = await getTranslations();
  const content = (await seoContent(locale)).tools[tool];
  const path = `/${tool}`;
  const crumbs = [
    { name: t('seo.home'), path: '/' },
    { name: content.h1, path },
  ];
  const others = [
    { href: '/', label: t('header.nav.converter') },
    { href: '/compress', label: t('header.nav.compress') },
    { href: '/resize', label: t('header.nav.resize') },
    { href: '/optimize-gif', label: t('header.nav.optimizeGif') },
    { href: '/watermark', label: t('header.nav.watermark') },
    { href: '/blur', label: t('header.nav.blur') },
  ].filter((link) => link.href !== path);

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-6 sm:py-10">
      <JsonLd
        data={[
          webApplication(locale, path, content.h1, content.description),
          faqPage(content.faq, locale),
          breadcrumbs(locale, crumbs),
        ]}
      />
      <div className="flex flex-col gap-4">
        <Breadcrumbs label={t('seo.home')} items={crumbs} />
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{content.h1}</h1>
        <p className="text-lg text-pretty text-zinc-700 dark:text-zinc-300">{content.answer}</p>
      </div>

      <Converter tool={tool} target={START_TARGET[tool]} />

      <Section id="how-it-works" title={t('seo.howItWorks')}>
        {content.explainer.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </Section>

      <Faq title={t('seo.faq')} items={content.faq} />

      <Section id="tools" title={t('header.nav.tools')}>
        <LinkGrid>
          {others.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={pillClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </LinkGrid>
      </Section>

      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {t('seo.updated', { date: formatDate(content.updated, getLocaleConfig(locale).intl) })}
      </p>
    </article>
  );
}
