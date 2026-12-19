import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { ToolPage, toolMetadata } from '@/components/seo/ToolPage.tsx';
import type { Locale } from '@/i18n/config.ts';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/watermark'>): Promise<Metadata> {
  return toolMetadata((await params).locale as Locale, 'watermark');
}

export default async function WatermarkPage({ params }: PageProps<'/[locale]/watermark'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  return <ToolPage locale={locale} tool="watermark" />;
}
