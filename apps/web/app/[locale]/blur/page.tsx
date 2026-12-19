import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { ToolPage, toolMetadata } from '@/components/seo/ToolPage.tsx';
import type { Locale } from '@/i18n/config.ts';

export async function generateMetadata({ params }: PageProps<'/[locale]/blur'>): Promise<Metadata> {
  return toolMetadata((await params).locale as Locale, 'blur');
}

export default async function BlurPage({ params }: PageProps<'/[locale]/blur'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  return <ToolPage locale={locale} tool="blur" />;
}
