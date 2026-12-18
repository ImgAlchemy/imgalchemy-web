import { JsonLd } from '@/components/JsonLd.tsx';
import { faqPage } from '@/lib/seo/jsonld.ts';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CropEditor } from '@/components/CropEditor.tsx';
import type { Locale } from '@/i18n/config.ts';
import { alternatesFor } from '@/lib/alternates.ts';

export async function generateMetadata({ params }: PageProps<'/[locale]/rotate'>) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return {
    title: t('edit.rotate'),
    description: t('edit.a'),
    alternates: alternatesFor(locale as Locale, '/rotate'),
  };
}
export default async function StudioPage({ params }: PageProps<'/[locale]/rotate'>) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <article className="mx-auto w-full max-w-3xl space-y-5 px-4 py-10">
      <h1 className="text-3xl font-bold">{t('edit.rotate')}</h1>
      <p>{t('edit.a')}</p>
      <CropEditor />
      <details>
        <summary>{t('edit.q')}</summary>
        <p>{t('edit.a')}</p>
      </details>
      <JsonLd data={faqPage([{ q: t('edit.q'), a: t('edit.a') }], locale as Locale)} />
    </article>
  );
}
