import { ChevronDown } from 'lucide-react';
import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation.ts';

import { NavigationDisclosure } from './NavigationDisclosure.tsx';

const itemClass =
  'flex min-h-11 items-center px-4 text-sm text-zinc-700 hover:bg-zinc-100 focus-visible:bg-violet-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus-visible:bg-violet-950';

/** "Tools" disclosure. A <details> element, so it works without JavaScript. */
export async function ToolsMenu() {
  const t = await getTranslations();
  return (
    <NavigationDisclosure>
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-lg px-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent sm:px-3 dark:text-zinc-300 dark:hover:bg-zinc-800 [&::-webkit-details-marker]:hidden">
        {t('header.nav.tools')}
        <ChevronDown
          className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>
      <ul className="absolute start-0 top-full z-20 mt-2 max-h-[calc(100dvh-5rem)] w-56 overflow-y-auto rounded-xl border border-zinc-200 bg-white py-1 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
        <li>
          <Link href="/" className={itemClass}>
            {t('header.nav.converter')}
          </Link>
        </li>
        <li>
          <Link href="/compress" className={itemClass}>
            {t('header.nav.compress')}
          </Link>
        </li>
        <li>
          <Link href="/resize" className={itemClass}>
            {t('header.nav.resize')}
          </Link>
        </li>
        <li>
          <Link href="/optimize-gif" className={itemClass}>
            {t('header.nav.optimizeGif')}
          </Link>
        </li>
        <li>
          <Link href="/crop" className={itemClass}>
            {t('edit.crop')}
          </Link>
        </li>
        <li>
          <Link href="/rotate" className={itemClass}>
            {t('edit.rotate')}
          </Link>
        </li>
        <li>
          <Link href="/watermark" className={itemClass}>
            {t('header.nav.watermark')}
          </Link>
        </li>
        <li>
          <Link href="/blur" className={itemClass}>
            {t('header.nav.blur')}
          </Link>
        </li>
      </ul>
    </NavigationDisclosure>
  );
}
