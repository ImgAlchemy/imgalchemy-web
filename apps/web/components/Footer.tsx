import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation.ts';
import { analyticsEnabled } from '@/lib/analytics.ts';
import { LEGAL } from '@/lib/legal.ts';

import { ConsentSettings } from './ConsentSettings.tsx';

import { LanguageSwitcher } from './LanguageSwitcher.tsx';

const linkClass =
  'inline-flex min-h-11 items-center rounded-lg hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-accent dark:hover:text-zinc-100';

export async function Footer() {
  const t = await getTranslations();
  return (
    <footer className="mt-auto border-t border-zinc-200 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 sm:flex-row sm:flex-wrap sm:items-center">
        <p className="sm:basis-full">{t('footer.tagline')}</p>
        <nav aria-label={t('footer.legalNav')} className="sm:me-auto">
          <ul className="flex flex-wrap gap-x-4">
            {[
              { href: '/privacy', label: t('footer.privacy') },
              { href: '/terms', label: t('footer.terms') },
              { href: '/legal', label: t('footer.legal') },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
            {analyticsEnabled() && (
              <li>
                <ConsentSettings label={t('footer.cookies')} className={linkClass} />
              </li>
            )}
          </ul>
        </nav>
        <Link href="/contact" className={linkClass}>
          {t('footer.contact')}
        </Link>
        <a href={LEGAL.repository} className={linkClass}>
          {t('footer.github')}
        </a>
        <a href={LEGAL.library} className={linkClass}>
          {t('footer.library')}
        </a>
        <LanguageSwitcher placement="up" />
      </div>
    </footer>
  );
}
