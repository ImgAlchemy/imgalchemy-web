'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useId } from 'react';

import { formatBytes } from '@/lib/format.ts';
import { valueOf, visibleOptions } from '@/lib/settings.ts';
import { useQueue } from '@/lib/store.ts';

import { OptionControl } from './SettingsPanel.tsx';

const WIDTHS = [240, 320, 480, 640, 800] as const;
/** In bytes: the limits of chat apps, forums and emails. */
const SIZES = [256_000, 512_000, 1_000_000, 2_000_000, 5_000_000, 10_000_000] as const;
const STORAGE_KEY = 'imgalchemy:optimizeGif';

/** Width and size chosen last time; anything else in storage is ignored. */
function readChoice(): { width: number; maxBytes: number } {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Record<string, unknown>;
    return {
      width: WIDTHS.find((w) => w === raw.width) ?? 0,
      maxBytes: SIZES.find((s) => s === raw.maxBytes) ?? 0,
    };
  } catch {
    return { width: 0, maxBytes: 0 };
  }
}

const selectClass =
  'min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-700 dark:bg-zinc-900';

/** `/optimize-gif`: the GIF settings in view, plus a width and a size to stay under. */
export function OptimizeGifControls() {
  const t = useTranslations();
  const locale = useLocale();
  const id = useId();
  const setTransform = useQueue((s) => s.setTransform);
  const setOption = useQueue((s) => s.setOption);
  const values = useQueue((s) => s.settings.gif);
  const width = useQueue((s) => s.transform.resize?.width) ?? 0;
  const maxBytes = useQueue((s) => s.transform.maxBytes) ?? 0;

  const apply = (next: { width: number; maxBytes: number }) => {
    setTransform({
      resize: next.width ? { width: next.width, fit: 'inside', withoutEnlargement: true } : null,
      maxBytes: next.maxBytes || null,
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Private mode or full storage: the choice just isn't remembered.
    }
  };

  useEffect(() => {
    const stored = readChoice();
    setTransform({
      resize: stored.width
        ? { width: stored.width, fit: 'inside', withoutEnlargement: true }
        : null,
      maxBytes: stored.maxBytes || null,
    });
  }, [setTransform]);

  return (
    <fieldset className="flex w-full flex-col gap-4 rounded-(--radius-card) border border-zinc-200 p-4 dark:border-zinc-800">
      <legend className="px-1 text-sm font-semibold">{t('tools.optimizeGif.title')}</legend>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-width`} className="text-sm font-medium">
            {t('tools.optimizeGif.width')}
          </label>
          <select
            id={`${id}-width`}
            value={width}
            onChange={(e) => apply({ width: Number(e.target.value), maxBytes })}
            className={selectClass}
          >
            <option value={0}>{t('tools.optimizeGif.original')}</option>
            {WIDTHS.map((w) => (
              <option key={w} value={w}>
                {w} px
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-size`} className="text-sm font-medium">
            {t('tools.optimizeGif.size')}
          </label>
          <select
            id={`${id}-size`}
            value={maxBytes}
            onChange={(e) => apply({ width, maxBytes: Number(e.target.value) })}
            className={selectClass}
          >
            <option value={0}>{t('tools.optimizeGif.noLimit')}</option>
            {SIZES.map((size) => (
              <option key={size} value={size}>
                {formatBytes(size, locale)}
              </option>
            ))}
          </select>
        </div>
      </div>
      {visibleOptions('gif').map((def) => (
        <OptionControl
          key={def.key}
          def={def}
          value={valueOf(def, values)}
          onChange={(value) => setOption('gif', def.key, value)}
        />
      ))}
      <p className="text-xs text-zinc-600 dark:text-zinc-400">{t('tools.optimizeGif.hint')}</p>
    </fieldset>
  );
}
