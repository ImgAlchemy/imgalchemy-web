'use client';

import { type FormatId, getFormat, isFormatId, listFormats } from '@imgalchemy/formats';
import { ArrowRight, ChevronDown, LoaderCircle, SlidersHorizontal } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState } from 'react';

import { LOCAL_ENCODABLE, LOCAL_TARGETS } from '@/lib/engine/capabilities.ts';
import { CLOUD_ENABLED } from '@/lib/flags.ts';
import { type SummaryPart, summaryParts } from '@/lib/settings.ts';
import { COMING_SOON, isWaiting, targetFor, useQueue } from '@/lib/store.ts';

/** The panel is only downloaded when opened: it isn't part of the landing page budget. */
const SettingsPanel = dynamic(() => import('./SettingsPanel.tsx').then((m) => m.SettingsPanel), {
  ssr: false,
});

/** Outputs only our server writes (JPEG XL, TIFF…): listed as "coming soon" while it's closed. */
const SERVER_TARGETS = CLOUD_ENABLED
  ? []
  : listFormats()
      .filter((f) => f.encode.includes('server') && !LOCAL_ENCODABLE.has(f.id))
      .map((f) => f.id);

/** Files dropped together arrive in a few batches: wait a moment before starting. */
const AUTO_CONVERT_DELAY_MS = 150;

/** Target format, settings, progress and the Convert / Cancel button for the whole queue. */
export function ConvertBar() {
  const t = useTranslations();
  const selectId = useId();
  const panelId = useId();
  const settingsButton = useRef<HTMLButtonElement>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const items = useQueue((s) => s.items);
  const transform = useQueue((s) => s.transform);
  const target = useQueue(targetFor);
  const values = useQueue((s) => s.settings[targetFor(s)]);
  const metadata = useQueue((s) => s.metadata);
  const autoConvert = useQueue((s) => s.autoConvert);
  const converting = useQueue((s) => s.converting);
  const setTarget = useQueue((s) => s.setTarget);
  const convertAll = useQueue((s) => s.convertAll);
  const convertNew = useQueue((s) => s.convertNew);
  const cancel = useQueue((s) => s.cancel);

  // A file the tool has nothing to do to yet isn't ready to be converted.
  const ready = items.filter((i) => !isWaiting(i, transform));
  const count = (status: string) => ready.filter((i) => i.conversion.status === status).length;
  const idle = count('idle');
  // Files whose conversion isn't available yet don't count: no button can fix them.
  const stopped =
    ready.filter(
      (i) => i.conversion.status === 'error' && !COMING_SOON.includes(i.conversion.problem),
    ).length + count('cancelled');
  const done = count('done');
  const todo = idle + stopped;

  // Section 3, rule 4: conversion starts as soon as files and a target exist.
  useEffect(() => {
    if (!autoConvert || idle === 0) return;
    const timer = setTimeout(convertNew, AUTO_CONVERT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [autoConvert, idle, convertNew]);

  const closeSettings = () => {
    setSettingsOpen(false);
    settingsButton.current?.focus();
  };

  return (
    <div className="mb-3 rounded-(--radius-card) border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor={selectId} className="text-sm font-medium">
          {t('convert.target')}
        </label>
        <select
          id={selectId}
          value={target}
          onChange={(e) => {
            if (isFormatId(e.target.value)) setTarget(e.target.value);
          }}
          className="min-h-11 rounded-lg border border-zinc-300 bg-white px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-700 dark:bg-zinc-900"
        >
          {/* A pair page can preset an output only our server writes (JPEG XL): list it too. */}
          {[
            ...LOCAL_TARGETS,
            ...((LOCAL_TARGETS as readonly FormatId[]).includes(target) ? [] : [target]),
          ].map((id) => (
            <option key={id} value={id}>
              {getFormat(id).label}
            </option>
          ))}
          {SERVER_TARGETS.filter((id) => id !== target).map((id) => (
            <option key={id} value={id} disabled>
              {t('convert.soonOption', { format: getFormat(id).label })}
            </option>
          ))}
        </select>
        <div className="ms-auto flex items-center gap-3">
          {converting && (
            <p className="text-sm text-zinc-600 tabular-nums dark:text-zinc-400" aria-live="polite">
              {t('convert.progress', { done, total: items.length })}
            </p>
          )}
          {converting ? (
            <button
              type="button"
              onClick={cancel}
              className="flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 px-4 text-sm font-semibold hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />
              {t('convert.cancel')}
            </button>
          ) : todo > 0 && (!autoConvert || stopped > 0) ? (
            <button
              type="button"
              onClick={convertAll}
              className="flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-white hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {t('convert.button', { count: todo })}
              <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          ) : items.length === 1 && done === 1 ? (
            <p
              role="status"
              className="text-sm font-semibold text-emerald-800 dark:text-emerald-300"
            >
              {t('convert.allDone')}
            </p>
          ) : null}
        </div>
      </div>

      {converting && (
        <progress
          value={done}
          max={items.length}
          aria-label={t('convert.progressLabel')}
          className="progress mt-3 block h-1.5 w-full"
        />
      )}

      <button
        ref={settingsButton}
        type="button"
        aria-expanded={settingsOpen}
        aria-controls={panelId}
        onClick={() => setSettingsOpen((open) => !open)}
        className="mt-3 flex min-h-11 w-full items-center gap-2 rounded-lg px-2 text-start text-sm hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent dark:hover:bg-zinc-800"
      >
        <SlidersHorizontal className="size-4 shrink-0" aria-hidden="true" />
        <span className="font-medium">{t('convert.settings')}</span>
        <span className="min-w-0 flex-1 truncate text-zinc-600 dark:text-zinc-400">
          <Summary format={target} parts={summaryParts(target, values, metadata)} />
        </span>
        <ChevronDown
          className={`size-4 shrink-0 transition-transform motion-reduce:transition-none ${settingsOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {settingsOpen && <SettingsPanel id={panelId} format={target} onClose={closeSettings} />}
    </div>
  );
}

/** "Quality 82 · No metadata · White background" (section 3, rule 5). */
function Summary({ format, parts }: { format: FormatId; parts: SummaryPart[] }) {
  const t = useTranslations();
  const text = parts.map((part) => {
    switch (part.kind) {
      case 'value':
        return t('settings.summary.value', {
          label: t(part.labelKey),
          value: part.valueKey ? t(part.valueKey) : part.value,
        });
      case 'flag':
        return t(part.labelKey);
      case 'background':
        if (part.color === '#ffffff') return t('settings.summary.whiteBackground');
        if (part.color === '#000000') return t('settings.summary.blackBackground');
        return t('settings.summary.background', { color: part.color });
      case 'noMetadata':
        return t('settings.summary.noMetadata');
      case 'keepDate':
        return t('settings.summary.keepDate');
      case 'keepAll':
        return t('settings.summary.keepAll');
      case 'keepLocation':
        return t('settings.summary.keepLocation');
    }
  });
  return (
    <span data-testid="settings-summary" data-format={format}>
      {text.join(' · ')}
    </span>
  );
}
