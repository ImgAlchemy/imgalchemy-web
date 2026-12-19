'use client';

import { ArrowLeftRight } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useId, useState } from 'react';

import { DEFAULT_HIDE } from '@/lib/areas.ts';
import { planResize } from '@/lib/engine/local/resize.ts';
import { formatBytes, formatDimensions } from '@/lib/format.ts';
import { NO_TRANSFORM, type ResizeSpec, targetFor, useQueue } from '@/lib/store.ts';
import { DEFAULT_WATERMARK } from '@/lib/watermark/settings.ts';

/** Loaded on its own page only. */
const OptimizeGifControls = dynamic(() =>
  import('./OptimizeGifControls.tsx').then((m) => m.OptimizeGifControls),
);

const WatermarkControls = dynamic(() =>
  import('./WatermarkControls.tsx').then((m) => m.WatermarkControls),
);
const BlurControls = dynamic(() => import('./BlurControls.tsx').then((m) => m.BlurControls));

export type Tool = 'resize' | 'compress' | 'optimize-gif' | 'watermark' | 'blur';

/** Resize presets (spec Phase 2): social formats, screens and the usual shop photo. */
export const RESIZE_PRESETS = [
  { id: 'instagramPost', width: 1080, height: 1080, fit: 'cover' },
  { id: 'instagramStory', width: 1080, height: 1920, fit: 'cover' },
  { id: 'fullHd', width: 1920, height: 1080, fit: 'inside' },
  { id: 'uhd', width: 3840, height: 2160, fit: 'inside' },
  { id: 'product', width: 1000, height: 1000, fit: 'cover' },
] as const;

/** Target sizes offered by the compress tool, in KB (1 KB = 1000 bytes, like the file sizes shown). */
export const SIZE_PRESETS_KB = [50, 100, 200, 500, 1000, 2000] as const;

const DEFAULT_RESIZE: ResizeSpec = {
  width: 1920,
  height: 1080,
  fit: 'inside',
  withoutEnlargement: true,
};
const DEFAULT_KB = 200;
const MAX_KB = 100_000;
const RESIZE_KEY = 'imgalchemy:resize';
const COMPRESS_KEY = 'imgalchemy:compressKb';

const FITS = ['inside', 'cover', 'fill'] as const;
/** Formats a target size works with: quality goes down, or the number of colors (GIF). */
const SIZED = new Set(['jpg', 'webp', 'avif', 'gif']);

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or full storage: the choice just isn't remembered.
  }
}

const clampSide = (value: number) => Math.min(16_384, Math.max(1, Math.round(value)));

function cleanResize(value: unknown): ResizeSpec | null {
  if (!value || typeof value !== 'object') return null;
  const v = value as Partial<ResizeSpec>;
  const width = typeof v.width === 'number' && v.width > 0 ? clampSide(v.width) : undefined;
  const height = typeof v.height === 'number' && v.height > 0 ? clampSide(v.height) : undefined;
  if (!width && !height) return null;
  const fit = FITS.includes(v.fit as (typeof FITS)[number])
    ? (v.fit as ResizeSpec['fit'])
    : 'inside';
  return {
    ...(width ? { width } : {}),
    ...(height ? { height } : {}),
    fit,
    withoutEnlargement: v.withoutEnlargement !== false,
  };
}

const fieldClass =
  'min-h-11 rounded-lg border border-zinc-300 bg-white px-3 text-sm focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-700 dark:bg-zinc-900';
const chipClass =
  'min-h-11 rounded-lg border px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';
const chipOn = 'border-accent bg-violet-50 text-violet-900 dark:bg-violet-950 dark:text-violet-100';
const chipOff =
  'border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800';

/** The tool's own settings, above the drop zone: they apply to every file of the page. */
export function ToolControls({ tool }: { tool: Tool }) {
  const setTransform = useQueue((s) => s.setTransform);
  // Leaving the page: the converter elsewhere converts without resizing or size target.
  useEffect(() => {
    // From the start, before the settings are loaded: no file is converted untouched meanwhile.
    const { watermark, hide } = useQueue.getState().transform;
    if (tool === 'watermark' && !watermark) setTransform({ watermark: DEFAULT_WATERMARK });
    if (tool === 'blur' && !hide) setTransform({ hide: DEFAULT_HIDE });
    return () => setTransform(NO_TRANSFORM);
  }, [setTransform, tool]);
  if (tool === 'optimize-gif') return <OptimizeGifControls />;
  if (tool === 'watermark') return <WatermarkControls />;
  if (tool === 'blur') return <BlurControls />;
  return tool === 'resize' ? <ResizeControls /> : <CompressControls />;
}

function ResizeControls() {
  const t = useTranslations();
  const id = useId();
  const setTransform = useQueue((s) => s.setTransform);
  // The store holds the spec while the page is open; the last one is remembered on the device.
  const spec = useQueue((s) => s.transform.resize) ?? DEFAULT_RESIZE;

  useEffect(() => {
    setTransform({ resize: cleanResize(readJson(RESIZE_KEY)) ?? DEFAULT_RESIZE });
  }, [setTransform]);

  const apply = (next: ResizeSpec) => {
    setTransform({ resize: next });
    const clean = cleanResize(next);
    if (clean) writeJson(RESIZE_KEY, clean);
  };

  const locale = useLocale();
  const first = useQueue((s) => s.items[0]);
  const dimensions =
    first?.width && first.height
      ? (planResize(first.width, first.height, spec) ?? {
          width: first.width,
          height: first.height,
        })
      : null;
  const preset = RESIZE_PRESETS.find(
    (p) => p.width === spec.width && p.height === spec.height && p.fit === spec.fit,
  );
  const side = (key: 'width' | 'height', raw: string) => {
    const value = Number(raw);
    const { [key]: _old, ...rest } = spec;
    apply(raw !== '' && value > 0 ? { ...rest, [key]: clampSide(value) } : rest);
  };

  return (
    <fieldset className="flex w-full flex-col gap-4 rounded-(--radius-card) border border-zinc-200 p-4 dark:border-zinc-800">
      <legend className="px-1 text-sm font-semibold">{t('tools.resize.title')}</legend>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t('tools.resize.presets')}>
        {RESIZE_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={preset?.id === p.id}
            onClick={() => apply({ ...spec, width: p.width, height: p.height, fit: p.fit })}
            className={`${chipClass} ${preset?.id === p.id ? chipOn : chipOff}`}
          >
            {t(`tools.resize.preset.${p.id}`)}{' '}
            <span className="text-xs tabular-nums opacity-75" dir="ltr">
              {p.width}×{p.height}
            </span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-2 sm:grid-cols-[1fr_auto_1fr_1.5fr]">
        {(['width', 'height'] as const).map((key) => (
          <div
            key={key}
            className={`flex min-w-0 flex-col gap-1 ${key === 'height' ? 'col-start-3 row-start-1' : ''}`}
          >
            <label htmlFor={`${id}-${key}`} className="text-sm font-medium">
              {key === 'width' ? t('tools.resize.width') : t('tools.resize.height')}
            </label>
            <input
              id={`${id}-${key}`}
              type="number"
              inputMode="numeric"
              min={1}
              max={16384}
              value={spec[key] ?? ''}
              placeholder={t('tools.resize.auto')}
              onChange={(e) => side(key, e.target.value)}
              className={`${fieldClass} w-full min-w-0 px-2 tabular-nums`}
            />
          </div>
        ))}
        <button
          type="button"
          className="col-start-2 row-start-1 grid size-11 place-items-center rounded-lg border border-zinc-300 hover:bg-violet-100 dark:border-zinc-600 dark:hover:bg-violet-950"
          aria-label={t('tools.resize.swap')}
          title={t('tools.resize.swap')}
          onClick={() => {
            const { width, height, ...rest } = spec;
            apply({
              ...rest,
              ...(height ? { width: height } : {}),
              ...(width ? { height: width } : {}),
            });
          }}
        >
          <ArrowLeftRight aria-hidden="true" className="size-4" />
        </button>
        <div className="col-span-full flex min-w-0 flex-col gap-1 sm:col-span-1 sm:col-start-4 sm:row-start-1">
          <label htmlFor={`${id}-fit`} className="text-sm font-medium">
            {t('tools.resize.fit')}
          </label>
          <select
            id={`${id}-fit`}
            value={spec.fit}
            onChange={(e) => apply({ ...spec, fit: e.target.value as ResizeSpec['fit'] })}
            className={fieldClass}
          >
            {FITS.map((fit) => (
              <option key={fit} value={fit}>
                {t(`tools.resize.fits.${fit}`)}
              </option>
            ))}
          </select>
        </div>
      </div>
      {dimensions && (
        <p className="text-sm font-medium" aria-live="polite">
          {t('tools.resize.preview')}{' '}
          <bdi dir="ltr">{formatDimensions(dimensions.width, dimensions.height, locale)} px</bdi>
        </p>
      )}
      <label className="flex min-h-11 items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={spec.withoutEnlargement}
          onChange={(e) => apply({ ...spec, withoutEnlargement: e.target.checked })}
          className="size-4 accent-violet-700"
        />
        {t('tools.resize.noEnlarge')}
      </label>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">{t('tools.resize.hint')}</p>
    </fieldset>
  );
}

function CompressControls() {
  const t = useTranslations();
  const locale = useLocale();
  const id = useId();
  const setTransform = useQueue((s) => s.setTransform);
  const target = useQueue(targetFor);
  const maxBytes = useQueue((s) => s.transform.maxBytes);
  // Keep incomplete edits out of the conversion queue and local storage.
  const [draft, setDraft] = useState<string | null>(null);
  const kb = maxBytes ? Math.round(maxBytes / 1000) : DEFAULT_KB;

  useEffect(() => {
    const stored = readJson<number>(COMPRESS_KEY);
    const value =
      typeof stored === 'number' && Number.isInteger(stored) && stored >= 1 && stored <= MAX_KB
        ? stored
        : DEFAULT_KB;
    setTransform({ maxBytes: value * 1000 });
  }, [setTransform]);

  const apply = (value: number) => {
    setDraft(null);
    setTransform({ maxBytes: value * 1000 });
    writeJson(COMPRESS_KEY, value);
  };

  return (
    <fieldset className="flex w-full flex-col gap-4 rounded-(--radius-card) border border-zinc-200 p-4 dark:border-zinc-800">
      <legend className="px-1 text-sm font-semibold">{t('tools.compress.title')}</legend>
      <div className="flex flex-wrap items-end gap-2">
        {SIZE_PRESETS_KB.map((size) => (
          <button
            key={size}
            type="button"
            aria-pressed={kb === size}
            onClick={() => apply(size)}
            className={`${chipClass} tabular-nums ${kb === size ? chipOn : chipOff}`}
          >
            {formatBytes(size * 1000, locale)}
          </button>
        ))}
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-kb`} className="text-sm font-medium">
            {t('tools.compress.custom')}
          </label>
          <input
            id={`${id}-kb`}
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_KB}
            required
            value={draft ?? kb}
            aria-invalid={draft !== null}
            aria-describedby={draft !== null ? `${id}-error` : undefined}
            onChange={({ currentTarget }) => {
              if (currentTarget.validity.valid) apply(currentTarget.valueAsNumber);
              else setDraft(currentTarget.value);
            }}
            onBlur={() => setDraft(null)}
            onKeyDown={(event) => {
              if (event.key === 'Escape' || event.key === 'Enter') setDraft(null);
            }}
            className={`${fieldClass} w-28 tabular-nums`}
          />
        </div>
      </div>
      {draft !== null && (
        <p id={`${id}-error`} role="status" className="text-sm text-amber-900 dark:text-amber-200">
          {t('tools.compress.invalid', { max: MAX_KB, current: formatBytes(kb * 1000, locale) })}
        </p>
      )}
      <p className="text-xs text-zinc-600 dark:text-zinc-400">
        {SIZED.has(target) ? t('tools.compress.hint') : t('tools.compress.notLossy')}
      </p>
    </fieldset>
  );
}
