'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useId } from 'react';

import { DEFAULT_HIDE, HIDE_MODES, type HideSpec } from '@/lib/areas.ts';
import { readJson, writeJson } from '@/lib/localJson.ts';
import { useQueue } from '@/lib/store.ts';

import { RangeControl } from './SettingsPanel.tsx';

const STORAGE_KEY = 'imgalchemy:blur';

function readChoice(): HideSpec {
  const v = (readJson(STORAGE_KEY) ?? {}) as Record<string, unknown>;
  const strength = typeof v.strength === 'number' ? Math.round(v.strength) : NaN;
  return {
    mode: HIDE_MODES.find((m) => m === v.mode) ?? DEFAULT_HIDE.mode,
    strength: strength >= 1 && strength <= 100 ? strength : DEFAULT_HIDE.strength,
  };
}

/** `/blur`: how areas are hidden; they are chosen on each file (AreaEditor). */
export function BlurControls() {
  const t = useTranslations();
  const setTransform = useQueue((s) => s.setTransform);

  useEffect(() => {
    setTransform({ hide: readChoice() });
  }, [setTransform]);

  return (
    <fieldset className="flex w-full flex-col gap-3 rounded-(--radius-card) border border-zinc-200 p-4 dark:border-zinc-800">
      <legend className="px-1 text-sm font-semibold">{t('tools.blur.title')}</legend>
      <HideSettings />
      <p className="text-xs text-zinc-600 dark:text-zinc-400">{t('tools.blur.hint')}</p>
    </fieldset>
  );
}

/** The way to hide and its strength, for every file: on the page and in the area editor. */
export function HideSettings() {
  const t = useTranslations();
  const id = useId();
  const spec = useQueue((s) => s.transform.hide) ?? DEFAULT_HIDE;
  const setTransform = useQueue((s) => s.setTransform);
  const apply = (patch: Partial<HideSpec>) => {
    const next = { ...spec, ...patch };
    setTransform({ hide: next });
    writeJson(STORAGE_KEY, next);
  };
  return (
    <div className="grid gap-x-6 gap-y-2 sm:grid-cols-2 sm:items-center">
      <div role="radiogroup" aria-label={t('tools.blur.mode')} className="grid grid-cols-3 gap-2">
        {HIDE_MODES.map((mode) => (
          <label
            key={mode}
            className="flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-zinc-300 px-2 text-center text-sm font-medium hover:bg-zinc-100 has-checked:border-accent has-checked:bg-violet-50 has-checked:text-violet-900 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent dark:border-zinc-700 dark:hover:bg-zinc-800 dark:has-checked:bg-violet-950 dark:has-checked:text-violet-100"
          >
            <input
              type="radio"
              name={`${id}-mode`}
              className="sr-only"
              checked={spec.mode === mode}
              onChange={() => apply({ mode })}
            />
            {t(`tools.blur.modes.${mode}`)}
          </label>
        ))}
      </div>
      {spec.mode !== 'cover' && (
        <RangeControl
          id={`${id}-strength`}
          label={t('tools.blur.strength')}
          min={1}
          max={100}
          step={1}
          value={spec.strength}
          onCommit={(strength) => apply({ strength })}
        />
      )}
    </div>
  );
}
