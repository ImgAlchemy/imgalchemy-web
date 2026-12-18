import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { ToolPage, toolMetadata } from '@/components/seo/ToolPage.tsx';
import type { Locale } from '@/i18n/config.ts';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/optimize-gif'>): Promise<Metadata> {
  return toolMetadata((await params).locale as Locale, 'optimize-gif');
}

export default async function OptimizeGifPage({ params }: PageProps<'/[locale]/optimize-gif'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  return <ToolPage locale={locale} tool="optimize-gif" />;
}
