'use client';

import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { LOCALES, type Locale } from '@/i18n/config.ts';
import { Link, usePathname } from '@/i18n/navigation.ts';
import { track } from '@/lib/analytics.ts';
import { saveLocaleChoice } from '@/lib/localeCookie.ts';

import { NavigationDisclosure } from './NavigationDisclosure.tsx';

/**
 * Globe button + list of languages. Each option is a plain link to the same page in that
 * language, so it works without JavaScript and is crawlable; with JavaScript the choice is saved.
 */
export function LanguageSwitcher({
  placement = 'down',
  compact = false,
}: {
  placement?: 'down' | 'up';
  /** Header: on small screens, the globe alone (the name stays in the label), so it fits. */
  compact?: boolean;
}) {
  const t = useTranslations();
  const current = useLocale() as Locale;
  const pathname = usePathname();
  const currentName = LOCALES.find((l) => l.code === current)?.nativeName ?? current;

  return (
    <NavigationDisclosure>
      <summary
        className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent sm:px-3 dark:text-zinc-300 dark:hover:bg-zinc-800 [&::-webkit-details-marker]:hidden"
        aria-label={t('language.label', { language: currentName })}
      >
        <Globe className="size-4" aria-hidden="true" />
        <span className={compact ? 'hidden sm:inline' : undefined}>{currentName}</span>
        <ChevronDown
          className={`size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none ${compact ? 'max-[375px]:hidden' : ''}`}
          aria-hidden="true"
        />
      </summary>
      <ul
        className={`absolute end-0 z-20 max-h-[calc(100dvh-5rem)] w-48 overflow-y-auto rounded-xl border border-zinc-200 bg-white py-1 shadow-lg dark:border-zinc-800 dark:bg-zinc-900 ${placement === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'}`}
      >
        {LOCALES.map((l) => (
          <li key={l.code}>
            <Link
              href={pathname}
              locale={l.code}
              lang={l.code}
              hrefLang={l.code}
              dir={l.dir}
              aria-current={l.code === current ? 'true' : undefined}
              onClick={() => {
                saveLocaleChoice(l.code);
                if (l.code !== current) {
                  track({
                    name: 'language_changed',
                    props: { from: current, to: l.code, method: 'button' },
                  });
                }
              }}
              className="flex min-h-11 items-center justify-between gap-2 px-4 text-sm text-zinc-700 hover:bg-zinc-100 focus-visible:bg-violet-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:bg-violet-950"
            >
              <span>{l.nativeName}</span>
              {l.code === current && <Check className="size-4 text-accent" aria-hidden="true" />}
            </Link>
          </li>
        ))}
      </ul>
    </NavigationDisclosure>
  );
}
