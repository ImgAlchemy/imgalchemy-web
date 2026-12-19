'use client';

import { ImageUp, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState } from 'react';

import { drawMark } from '@/lib/engine/local/watermark.ts';
import { readJson, writeJson } from '@/lib/localJson.ts';
import { useQueue } from '@/lib/store.ts';
import { type Logo, loadLogo, removeLogo, saveLogo } from '@/lib/watermark/logo.ts';
import { drawLogo, markFor } from '@/lib/watermark/mark.ts';
import {
  DEFAULT_WATERMARK,
  MARK_FONTS,
  MARK_LIMITS,
  MAX_TEXT,
  PLACES,
  type Place,
  type WatermarkSpec,
  cleanWatermark,
  isEmptyMark,
} from '@/lib/watermark/settings.ts';

import { RangeControl } from './SettingsPanel.tsx';

const STORAGE_KEY = 'imgalchemy:watermark';
/** Typing pauses this long before the files are converted again. */
const TYPING_DELAY_MS = 400;
const MAX_LOGO_BYTES = 10_000_000;
const PREVIEW_SIDE = 640;

const fieldClass =
  'min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-700 dark:bg-zinc-900';
const choiceClass =
  'flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-zinc-300 px-3 text-sm font-medium hover:bg-zinc-100 has-checked:border-accent has-checked:bg-violet-50 has-checked:text-violet-900 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent dark:border-zinc-700 dark:hover:bg-zinc-800 dark:has-checked:bg-violet-950 dark:has-checked:text-violet-100';

/** `/watermark`: what to write over the images, and where. Applies to every file of the page. */
export function WatermarkControls() {
  const t = useTranslations();
  const id = useId();
  const setTransform = useQueue((s) => s.setTransform);
  const spec = useQueue((s) => s.transform.watermark) ?? DEFAULT_WATERMARK;
  const [logo, setLogo] = useState<Logo | null>(null);
  const [logoFailed, setLogoFailed] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const picker = useRef<HTMLInputElement>(null);

  const apply = (patch: Partial<WatermarkSpec>) => {
    // Always from the latest settings: a delayed change must not undo a newer one.
    const next = { ...(useQueue.getState().transform.watermark ?? spec), ...patch };
    setTransform({ watermark: next });
    writeJson(STORAGE_KEY, next);
  };

  useEffect(() => {
    let left = false;
    void loadLogo().then((stored) => {
      if (left) return;
      setLogo(stored);
      const saved = cleanWatermark(readJson(STORAGE_KEY));
      setTransform({ watermark: { ...saved, logo: stored?.id ?? null } });
    });
    return () => {
      left = true;
      clearTimeout(timer.current);
    };
  }, [setTransform]);

  const type = (text: string) => {
    setDraft(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      apply({ text });
      setDraft(null);
    }, TYPING_DELAY_MS);
  };

  const pick = async (file: File | undefined) => {
    if (!file) return;
    try {
      if (file.size > MAX_LOGO_BYTES) throw new Error('Too large.');
      (await drawLogo(file)).close();
      const saved = await saveLogo(file);
      setLogoFailed(false);
      setLogo(saved);
      apply({ kind: 'logo', logo: saved.id });
    } catch {
      setLogoFailed(true);
    }
  };

  const places: readonly Place[] = PLACES;
  return (
    <fieldset className="flex w-full flex-col gap-4 rounded-(--radius-card) border border-zinc-200 p-4 dark:border-zinc-800">
      <legend className="px-1 text-sm font-semibold">{t('tools.watermark.title')}</legend>
      <div
        role="radiogroup"
        aria-label={t('tools.watermark.kind')}
        className="grid grid-cols-2 gap-2"
      >
        {(['text', 'logo'] as const).map((kind) => (
          <label key={kind} className={choiceClass}>
            <input
              type="radio"
              name={`${id}-kind`}
              className="sr-only"
              checked={spec.kind === kind}
              onChange={() => apply({ kind })}
            />
            {t(`tools.watermark.kinds.${kind}`)}
          </label>
        ))}
      </div>

      {spec.kind === 'text' ? (
        <div className="grid gap-3 sm:grid-cols-[1fr_10rem_auto] sm:items-end">
          <div className="flex flex-col gap-1">
            <label htmlFor={`${id}-text`} className="text-sm font-medium">
              {t('tools.watermark.text')}
            </label>
            <input
              id={`${id}-text`}
              dir="auto"
              maxLength={MAX_TEXT}
              value={draft ?? spec.text}
              placeholder={t('tools.watermark.example')}
              onChange={(e) => type(e.target.value)}
              className={fieldClass}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor={`${id}-font`} className="text-sm font-medium">
              {t('tools.watermark.font')}
            </label>
            <select
              id={`${id}-font`}
              value={spec.font}
              onChange={(e) => apply({ font: e.target.value as WatermarkSpec['font'] })}
              className={fieldClass}
            >
              {MARK_FONTS.map((font) => (
                <option key={font} value={font}>
                  {t(`tools.watermark.fonts.${font}`)}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor={`${id}-color`} className="text-sm font-medium">
              {t('tools.watermark.color')}
            </label>
            <input
              id={`${id}-color`}
              type="color"
              value={spec.color}
              onChange={(e) => apply({ color: e.target.value })}
              className="h-11 w-full min-w-16 cursor-pointer rounded-lg border border-zinc-300 bg-white p-1 dark:border-zinc-700 dark:bg-zinc-900"
            />
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={picker}
            type="file"
            accept="image/png,image/svg+xml,image/webp,image/jpeg,.png,.svg,.webp,.jpg,.jpeg"
            tabIndex={-1}
            aria-hidden="true"
            data-testid="logo-input"
            className="sr-only"
            onChange={(e) => {
              void pick(e.target.files?.[0]);
              // The same file can be picked again after it was removed.
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => picker.current?.click()}
            className="flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 px-4 text-sm font-semibold hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            <ImageUp className="size-4" aria-hidden="true" />
            {logo ? t('tools.watermark.changeLogo') : t('tools.watermark.chooseLogo')}
          </button>
          {logo && (
            <>
              <bdi className="min-w-0 truncate text-sm">{logo.name}</bdi>
              <button
                type="button"
                aria-label={t('tools.watermark.removeLogo')}
                title={t('tools.watermark.removeLogo')}
                onClick={() => {
                  void removeLogo();
                  setLogo(null);
                  apply({ logo: null });
                }}
                className="flex size-11 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent dark:text-zinc-400 dark:hover:bg-zinc-800"
              >
                <Trash2 className="size-5" aria-hidden="true" />
              </button>
            </>
          )}
          <p className="w-full text-xs text-zinc-600 dark:text-zinc-400">
            {t('tools.watermark.logoHint')}
          </p>
        </div>
      )}
      {logoFailed && (
        <p role="alert" className="text-sm text-red-800 dark:text-red-300">
          {t('tools.watermark.logoFailed')}
        </p>
      )}

      <div className="grid gap-x-6 gap-y-4 sm:grid-cols-[auto_1fr]">
        <div className="flex flex-col gap-2">
          <p id={`${id}-place`} className="text-sm font-medium">
            {t('tools.watermark.place')}
          </p>
          <div
            role="radiogroup"
            aria-labelledby={`${id}-place`}
            className="flex w-fit flex-col gap-2"
          >
            {/* The image's own left and right, in every language. */}
            <div dir="ltr" className="grid w-fit grid-cols-3 gap-1">
              {places.map((place) => (
                <label
                  key={place}
                  title={t(`tools.watermark.places.${place}`)}
                  className={`${choiceClass} w-11`}
                >
                  <input
                    type="radio"
                    name={`${id}-place`}
                    className="sr-only"
                    aria-label={t(`tools.watermark.places.${place}`)}
                    checked={spec.place === place}
                    onChange={() => apply({ place })}
                  />
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-current" />
                </label>
              ))}
            </div>
            <label className={choiceClass}>
              <input
                type="radio"
                name={`${id}-place`}
                className="sr-only"
                checked={spec.place === 'tiled'}
                onChange={() => apply({ place: 'tiled' })}
              />
              {t('tools.watermark.places.tiled')}
            </label>
          </div>
        </div>
        <Preview spec={spec} />
      </div>

      <div className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {(['size', 'margin', 'opacity', 'rotation'] as const).map((key) => (
          <RangeControl
            key={key}
            id={`${id}-${key}`}
            label={
              key === 'margin' && spec.place === 'tiled'
                ? t('tools.watermark.spacing')
                : t(`tools.watermark.${key}`)
            }
            min={MARK_LIMITS[key][0]}
            max={MARK_LIMITS[key][1]}
            step={1}
            value={spec[key]}
            onCommit={(value) => apply({ [key]: value })}
          />
        ))}
      </div>
      <p role="status" className="text-sm text-amber-900 empty:hidden dark:text-amber-200">
        {isEmptyMark(spec) &&
          (spec.kind === 'text' ? t('tools.watermark.needText') : t('tools.watermark.needLogo'))}
      </p>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">{t('tools.watermark.hint')}</p>
    </fieldset>
  );
}

/** The first image with its watermark (or a plain picture before there is one). */
function Preview({ spec }: { spec: WatermarkSpec }) {
  const t = useTranslations();
  const canvas = useRef<HTMLCanvasElement>(null);
  const url = useQueue((s) => s.items.find((i) => i.previewUrl)?.previewUrl ?? null);

  useEffect(() => {
    let outdated = false;
    const draw = async () => {
      let img: HTMLImageElement | null = null;
      if (url) {
        img = new Image();
        img.src = url;
        await img.decode().catch(() => {
          img = null;
        });
      }
      const mark = isEmptyMark(spec) ? null : await markFor(spec).catch(() => null);
      const target = canvas.current;
      const ctx = target?.getContext('2d');
      if (outdated || !target || !ctx) return;
      const size = img?.naturalWidth
        ? { width: img.naturalWidth, height: img.naturalHeight }
        : { width: 4, height: 3 };
      const scale = PREVIEW_SIDE / Math.max(size.width, size.height);
      target.width = Math.max(1, Math.round(size.width * scale));
      target.height = Math.max(1, Math.round(size.height * scale));
      if (img?.naturalWidth) {
        ctx.drawImage(img, 0, 0, target.width, target.height);
      } else {
        const sky = ctx.createLinearGradient(0, 0, target.width, target.height);
        sky.addColorStop(0, '#4c1d95');
        sky.addColorStop(1, '#f59e0b');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, target.width, target.height);
      }
      if (mark) drawMark(ctx, target.width, target.height, mark, spec);
    };
    void draw();
    return () => {
      outdated = true;
    };
  }, [url, spec]);

  return (
    <div className="flex min-w-0 items-center justify-center rounded-lg bg-zinc-100 p-2 dark:bg-zinc-800">
      <canvas
        ref={canvas}
        role="img"
        aria-label={t('tools.watermark.preview')}
        className="max-h-56 max-w-full rounded"
      />
    </div>
  );
}
