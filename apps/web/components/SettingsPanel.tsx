'use client';

import { type FormatId, type OptionDef, getFormat } from '@imgalchemy/formats';
import { RotateCcw, ShieldCheck, TriangleAlert, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState } from 'react';

import { METADATA_OUTPUTS } from '@/lib/engine/capabilities.ts';
import { DEFAULT_RENAME_PATTERN, MAX_PATTERN_LENGTH, renderName } from '@/lib/naming.ts';
import {
  METADATA_CHOICES,
  type OptionValue,
  choiceKey,
  choiceLabel,
  isAnimationOption,
  isDefault,
  valueOf,
  visibleOptions,
} from '@/lib/settings.ts';
import { downloadNames, extensionOf, useQueue } from '@/lib/store.ts';

/** Slider moves are applied once the user pauses, so dragging doesn't restart every file. */
const RANGE_COMMIT_DELAY_MS = 300;

/**
 * Output options of the target format, generated from the registry (spec §6.2, §8.3).
 * Every change applies to the files right away (they convert again). Esc closes the panel.
 */
export function SettingsPanel({
  id,
  format,
  onClose,
}: {
  id: string;
  format: FormatId;
  onClose: () => void;
}) {
  const t = useTranslations();
  const titleId = useId();
  const values = useQueue((s) => s.settings[format]);
  const autoConvert = useQueue((s) => s.autoConvert);
  const setOption = useQueue((s) => s.setOption);
  const resetOptions = useQueue((s) => s.resetOptions);
  const setAutoConvert = useQueue((s) => s.setAutoConvert);
  const animated = useQueue((s) => s.items.some((i) => i.animated));
  const defs = visibleOptions(format).filter((def) => animated || !isAnimationOption(def));

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          onClose();
        }
      }}
      className="mt-2 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 id={titleId} className="text-sm font-semibold">
          {t('settings.title', { format: getFormat(format).label })}
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('settings.close')}
          className="flex size-11 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {defs.map((def) => (
          <OptionControl
            // Remount when the format changes, so drafts never leak between formats.
            key={`${format}:${def.key}`}
            def={def}
            value={valueOf(def, values)}
            onChange={(value) => setOption(format, def.key, value)}
          />
        ))}

        <RenameField format={format} />

        <MetadataField format={format} />

        <div className="border-t border-zinc-200 pt-3 dark:border-zinc-800">
          <Checkbox
            label={t('settings.autoConvert')}
            hint={t('settings.autoConvertHint')}
            checked={autoConvert}
            onChange={setAutoConvert}
          />
        </div>

        <button
          type="button"
          onClick={() => resetOptions(format)}
          disabled={isDefault(format, values)}
          className="flex min-h-11 items-center gap-2 self-start rounded-lg px-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <RotateCcw className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          {t('settings.reset')}
        </button>
      </div>
    </section>
  );
}

/**
 * What to keep of the original's metadata (default: nothing). One choice for every format. The
 * location has its own checkbox and warning, and is never part of "everything".
 */
function MetadataField({ format }: { format: FormatId }) {
  const t = useTranslations();
  const name = useId();
  const { keep, location } = useQueue((s) => s.metadata);
  const setMetadata = useQueue((s) => s.setMetadata);

  if (!METADATA_OUTPUTS.has(format)) {
    return (
      <p className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400">
        <ShieldCheck className="mt-px size-4 shrink-0" aria-hidden="true" />
        {t('settings.metadata.unsupported', { format: getFormat(format).label })}
      </p>
    );
  }
  const choices = {
    none: { label: t('settings.metadata.none'), hint: t('settings.metadata.noneHint') },
    date: { label: t('settings.metadata.date'), hint: t('settings.metadata.dateHint') },
    all: { label: t('settings.metadata.all'), hint: t('settings.metadata.allHint') },
  };
  return (
    <fieldset>
      <legend className="text-sm font-medium">{t('settings.metadata.title')}</legend>
      {METADATA_CHOICES.map((choice) => (
        <div key={choice}>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
            <input
              type="radio"
              name={name}
              value={choice}
              checked={keep === choice}
              aria-describedby={`${name}-${choice}`}
              onChange={() => setMetadata({ keep: choice })}
              className="size-5 cursor-pointer accent-accent"
            />
            {choices[choice].label}
          </label>
          <p
            id={`${name}-${choice}`}
            className="ms-8 -mt-2 text-xs text-zinc-600 dark:text-zinc-400"
          >
            {choices[choice].hint}
          </p>
        </div>
      ))}
      {keep === 'all' && (
        <div className="ms-8 mt-1">
          <Checkbox
            label={t('settings.metadata.location')}
            checked={location}
            onChange={(on) => setMetadata({ location: on })}
          />
          {location && (
            <p
              role="alert"
              className="flex items-start gap-2 text-xs font-medium text-amber-800 dark:text-amber-300"
            >
              <TriangleAlert className="mt-px size-4 shrink-0" aria-hidden="true" />
              {t('settings.metadata.locationWarning')}
            </p>
          )}
        </div>
      )}
    </fieldset>
  );
}

export function OptionControl({
  def,
  value,
  onChange,
}: {
  def: OptionDef;
  value: OptionValue;
  onChange: (value: OptionValue) => void;
}) {
  const t = useTranslations();
  const inputId = useId();
  const label = t(def.labelKey);

  switch (def.type) {
    case 'range':
      return (
        <RangeControl
          id={inputId}
          label={label}
          hint={def.key === 'effort' ? t('settings.effortHint') : undefined}
          min={def.min}
          max={def.max}
          step={def.step}
          value={Number(value)}
          onCommit={onChange}
        />
      );
    case 'boolean':
      return <Checkbox label={label} checked={value === true} onChange={onChange} />;
    case 'select':
      return (
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor={inputId} className="text-sm font-medium">
            {label}
          </label>
          <select
            id={inputId}
            value={String(value)}
            onChange={(e) => onChange(e.target.value)}
            className="min-h-11 rounded-lg border border-zinc-300 bg-white px-3 text-sm focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-700 dark:bg-zinc-900"
          >
            {def.choices.map((choice) => {
              const key = choiceKey(def, choice);
              return (
                <option key={choice} value={choice}>
                  {key ? t(key) : choiceLabel(def, choice)}
                </option>
              );
            })}
          </select>
        </div>
      );
    case 'color':
      return (
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor={inputId} className="text-sm font-medium">
            {label}
          </label>
          <input
            id={inputId}
            type="color"
            value={String(value)}
            onChange={(e) => onChange(e.target.value)}
            className="h-11 w-14 cursor-pointer rounded-lg border border-zinc-300 bg-white p-1 focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-700 dark:bg-zinc-900"
          />
          <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400" dir="ltr">
            {String(value)}
          </span>
        </div>
      );
  }
}

export function RangeControl({
  id,
  label,
  hint,
  min,
  max,
  step,
  value,
  onCommit,
}: {
  id: string;
  label: string;
  hint?: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onCommit: (value: number) => void;
}) {
  // The value being dragged, until it's committed; otherwise the stored value is shown
  // (so "Reset to defaults" moves the slider too).
  const [moving, setMoving] = useState<number | null>(null);
  const draft = moving ?? value;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hintId = useId();

  useEffect(() => () => clearTimeout(timer.current), []);

  const change = (next: number) => {
    setMoving(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      onCommit(next);
      setMoving(null);
    }, RANGE_COMMIT_DELAY_MS);
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-sm tabular-nums">
          {draft}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={draft}
        aria-describedby={hint ? hintId : undefined}
        onChange={(e) => change(Number(e.target.value))}
        className="h-11 w-full cursor-pointer accent-accent"
      />
      {hint && (
        <p id={hintId} className="text-xs text-zinc-600 dark:text-zinc-400">
          {hint}
        </p>
      )}
    </div>
  );
}

function Checkbox({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  const hintId = useId();
  return (
    <div>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium">
        <input
          type="checkbox"
          checked={checked}
          aria-describedby={hint ? hintId : undefined}
          onChange={(e) => onChange(e.target.checked)}
          className="size-5 cursor-pointer accent-accent"
        />
        {label}
      </label>
      {hint && (
        <p id={hintId} className="ms-8 text-xs text-zinc-600 dark:text-zinc-400">
          {hint}
        </p>
      )}
    </div>
  );
}

/** Output name pattern (spec §8.3). Renaming never converts the files again. */
function RenameField({ format }: { format: FormatId }) {
  const t = useTranslations();
  const inputId = useId();
  const hintId = useId();
  const rename = useQueue((s) => s.rename);
  const setRename = useQueue((s) => s.setRename);
  const items = useQueue((s) => s.items);
  // What the user is typing, until it's saved (on pause, Enter or leaving the field).
  const [typing, setTyping] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const value = typing ?? rename;
  const previews = [...downloadNames(items, value, 3).values()];
  if (!previews.length) {
    previews.push(
      renderName(value, {
        name: items[0]?.file.name ?? 'photo.png',
        ext: extensionOf(format),
        n: 1,
      }),
    );
  }
  const presets = [
    { label: t('settings.originalName'), pattern: DEFAULT_RENAME_PATTERN },
    { label: t('settings.numberedName'), pattern: '{name}-{n}.{ext}' },
    { label: t('settings.numberOnly'), pattern: '{n}.{ext}' },
  ];

  useEffect(() => () => clearTimeout(timer.current), []);

  const commit = (next: string) => {
    clearTimeout(timer.current);
    setRename(next);
    setTyping(null);
  };

  return (
    <div>
      <label htmlFor={inputId} className="text-sm font-medium">
        {t('settings.rename')}
      </label>
      <div className="my-2 flex flex-wrap gap-2">
        {presets.map(({ label, pattern }) => (
          <button
            key={pattern}
            type="button"
            aria-pressed={value === pattern}
            onClick={() => commit(pattern)}
            className="min-h-11 rounded-lg border border-zinc-300 px-3 text-sm font-medium hover:border-accent aria-pressed:border-accent aria-pressed:bg-violet-100 aria-pressed:text-violet-900 dark:border-zinc-600 dark:aria-pressed:border-violet-400 dark:aria-pressed:bg-violet-950 dark:aria-pressed:text-violet-100"
          >
            {label}
          </button>
        ))}
      </div>
      <input
        id={inputId}
        type="text"
        dir="ltr"
        spellCheck={false}
        autoComplete="off"
        maxLength={MAX_PATTERN_LENGTH}
        value={value}
        aria-describedby={hintId}
        onChange={(e) => {
          const next = e.target.value;
          setTyping(next);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => commit(next), RANGE_COMMIT_DELAY_MS);
        }}
        onBlur={() => typing !== null && commit(typing)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && typing !== null) commit(typing);
        }}
        className="mt-1 block min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 font-mono text-sm focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-700 dark:bg-zinc-900"
      />
      <p id={hintId} className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
        {t('settings.renameHint', { name: '{name}', ext: '{ext}', n: '{n}' })}
      </p>
      <div className="mt-3 rounded-lg bg-zinc-100 p-3 text-sm dark:bg-zinc-800">
        <p className="mb-1 font-medium">{t('settings.renamePreview')}</p>
        <ul
          data-testid="rename-preview"
          className="space-y-1 font-mono text-xs text-zinc-700 dark:text-zinc-200"
        >
          {previews.map((name) => (
            <li key={name} className="wrap-anywhere">
              <bdi dir="ltr">{name}</bdi>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
