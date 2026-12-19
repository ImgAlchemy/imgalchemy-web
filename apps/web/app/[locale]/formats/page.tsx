import { type Engine, listFormats } from '@imgalchemy/formats';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { CSSProperties } from 'react';

import { FormatTable } from '@/components/FormatTable.tsx';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { CLOUD_ENABLED } from '@/lib/flags.ts';
import { seoContent } from '@/lib/seo/content.ts';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/formats'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return {
    title: t('formats.title'),
    description: CLOUD_ENABLED ? t('formats.intro') : t('formats.introLocal'),
    alternates: alternatesFor(locale as Locale, '/formats'),
  };
}

/** Where a conversion end can run, for the badge: on the device when any local engine exists. */
function where(engines: Engine[]): 'local' | 'cloud' | 'none' {
  if (engines.length === 0) return 'none';
  return engines.some((e) => e !== 'server') ? 'local' : 'cloud';
}

export default async function FormatsPage({ params }: PageProps<'/[locale]/formats'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations();
  const label = {
    local: t('formats.local'),
    // v1: formats only our server handles are announced, not offered (lib/flags.ts).
    cloud: CLOUD_ENABLED ? t('formats.cloud') : t('formats.soon'),
    none: t('formats.none'),
  };
  const guides = (await seoContent(locale as Locale)).formats;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight">{t('formats.title')}</h1>
      <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
        {CLOUD_ENABLED ? t('formats.intro') : t('formats.introLocal')}
      </p>
      <FormatTable
        rows={listFormats().map((f) => ({
          id: f.id,
          terms: [f.label, ...f.extensions],
          cells: (
            <>
              <th
                scope="row"
                className="sticky start-0 bg-white px-4 py-3 text-start font-medium dark:bg-zinc-950"
              >
                <span
                  className="format-chip rounded-md px-2 py-0.5 font-mono text-xs font-semibold whitespace-nowrap"
                  style={{ '--chip': f.color } as CSSProperties}
                >
                  {guides[f.id] ? (
                    <Link href={`/formats/${f.id}`} className="underline underline-offset-2">
                      {f.label}
                    </Link>
                  ) : (
                    f.label
                  )}
                </span>
              </th>
              <td className="px-4 py-3 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                <bdi dir="ltr">{f.extensions.map((e) => `.${e}`).join(' ')}</bdi>
              </td>
              <td className="px-4 py-3 whitespace-nowrap">{label[where(f.decode)]}</td>
              <td className="px-4 py-3 whitespace-nowrap">{label[where(f.encode)]}</td>
            </>
          ),
        }))}
      />
    </div>
  );
}
