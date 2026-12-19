import { getTranslations } from 'next-intl/server';

import { Link } from '@/i18n/navigation.ts';

import { LanguageSwitcher } from './LanguageSwitcher.tsx';
import { Logo } from './Logo.tsx';
import { ThemeToggle } from './ThemeToggle.tsx';
import { ToolsMenu } from './ToolsMenu.tsx';

/** Minimal header (section 3, rule 12): logo, Tools, Formats, language button, theme toggle. */
export async function Header() {
  const t = await getTranslations();
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl items-center gap-1 px-4 py-2 max-[375px]:gap-0 max-[375px]:px-2 sm:gap-2">
        <Link
          href="/"
          className="me-auto flex min-h-11 items-center gap-2 rounded-lg pe-2 font-semibold focus-visible:outline-2 focus-visible:outline-accent max-[375px]:pe-0"
          aria-label={t('header.home')}
        >
          <Logo className="size-8" />
          <span className="hidden text-lg tracking-tight sm:inline">ImgAlchemy</span>
        </Link>
        <nav aria-label={t('header.nav.label')} className="flex items-center">
          <div className="lg:hidden">
            <ToolsMenu />
          </div>
          <div className="hidden lg:flex">
            {(
              [
                ['/', t('header.actions.converter')],
                ['/compress', t('header.actions.compress')],
                ['/resize', t('header.actions.resize')],
                ['/optimize-gif', t('header.actions.optimizeGif')],
              ] as const
            ).map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium hover:bg-violet-100 dark:hover:bg-violet-950"
              >
                {label}
              </Link>
            ))}
          </div>
          <Link
            href="/formats"
            className="flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent sm:px-3 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {t('header.nav.formats')}
          </Link>
        </nav>
        <LanguageSwitcher compact />
        <ThemeToggle />
      </div>
    </header>
  );
}
