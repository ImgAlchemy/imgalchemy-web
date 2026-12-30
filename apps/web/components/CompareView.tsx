'use client';

import { type FormatId, getFormat } from '@imgalchemy/formats';
import { ChevronsLeftRight, LoaderCircle, Maximize, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { type KeyboardEvent, type PointerEvent, useEffect, useId, useRef, useState } from 'react';

import {
  type Point,
  type Size,
  type View,
  ZOOM_STEP,
  clampView,
  fitScale,
  pinchView,
  zoomView,
} from '@/lib/compareView.ts';
import { formatBytes, formatDimensions } from '@/lib/format.ts';
import { sizeChange } from '@/lib/naming.ts';
import { optionsFor, visibleOptions } from '@/lib/settings.ts';
import { type QueueItem, settingsOf, useQueue } from '@/lib/store.ts';

import { RangeControl } from './SettingsPanel.tsx';

/** Pixels an arrow key moves the image. */
const PAN_STEP = 60;
const NO_SIZE: Size = { width: 0, height: 0 };

interface Result {
  blob: Blob;
  format: FormatId;
}

/**
 * Full-screen comparison of a file and its converted version: a divider between both, zoom and
 * pan shared by both, and the quality of this file alone. The last result stays on screen while
 * a new one is made.
 */
export function CompareView({ item, onClose }: { item: QueueItem; onClose: () => void }) {
  const t = useTranslations();
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const { conversion } = item;
  const [last, setLast] = useState<Result | null>(null);
  if (conversion.status === 'done' && conversion.blob !== last?.blob) {
    setLast({ blob: conversion.blob, format: conversion.format });
  }

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    element?.querySelector<HTMLElement>('[role="slider"]')?.focus();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-2 border-b border-zinc-200 ps-4 pe-2 dark:border-zinc-800">
          <h2 id={titleId} className="min-w-0 truncate py-3 text-base font-semibold">
            {t('compare.title')} <bdi className="font-normal">{item.file.name}</bdi>
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={t('compare.close')}
            className="flex size-11 shrink-0 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 focus-visible:outline-offset-0 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        {last && <Comparison item={item} result={last} />}
      </div>
    </dialog>
  );
}

function Comparison({ item, result }: { item: QueueItem; result: Result }) {
  const t = useTranslations();
  const before = useImageUrl(item.file, item.format, item.previewUrl !== null, item.page);
  const after = useImageUrl(result.blob, result.format, true);
  const [sizes, setSizes] = useState({ before: NO_SIZE, after: NO_SIZE });
  const { status } = item.conversion;
  const updating = status === 'queued' || status === 'converting';

  return (
    <>
      <Stage
        before={before}
        after={after}
        size={sizes.before}
        onSize={(side, size) => setSizes((s) => ({ ...s, [side]: size }))}
      />
      <div className="grid gap-x-8 gap-y-2 border-t border-zinc-200 px-4 py-3 sm:grid-cols-[auto_auto_minmax(12rem,1fr)] sm:items-center dark:border-zinc-800">
        <Facts
          title={t('compare.original')}
          format={item.format}
          bytes={item.size}
          size={sizes.before}
        />
        <Facts
          title={t('compare.result')}
          format={result.format}
          bytes={result.blob.size}
          size={sizes.after}
          change={sizeChange(item.size, result.blob.size)}
        />
        <Quality item={item} format={result.format} />
        <p
          role="status"
          className="flex min-h-5 items-center gap-1 text-sm text-violet-900 sm:col-span-3 dark:text-violet-200"
        >
          {updating && (
            <>
              <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />
              {t('compare.updating')}
            </>
          )}
          {status === 'error' && t('compare.updateFailed')}
        </p>
      </div>
    </>
  );
}

/** Format, size and dimensions of one side. */
function Facts({
  title,
  format,
  bytes,
  size,
  change = 0,
}: {
  title: string;
  format: FormatId;
  bytes: number;
  size: Size;
  change?: number;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const percent = new Intl.NumberFormat(locale, { style: 'percent' }).format(
    Math.abs(change) / 100,
  );
  return (
    <div className="text-sm tabular-nums">
      <p className="font-semibold">{title}</p>
      <p className="flex flex-wrap gap-x-2 text-zinc-700 dark:text-zinc-300">
        <span>{getFormat(format).label}</span>
        <bdi>{formatBytes(bytes, locale)}</bdi>
        {size.width > 0 && (
          <span dir="ltr">{formatDimensions(size.width, size.height, locale)}</span>
        )}
        {change !== 0 && (
          <span
            className={`font-semibold ${change < 0 ? 'text-emerald-800 dark:text-emerald-300' : 'text-amber-800 dark:text-amber-300'}`}
          >
            {change < 0 ? t('status.smaller', { percent }) : t('status.larger', { percent })}
          </span>
        )}
      </p>
    </div>
  );
}

/** Quality of this file only; the other files keep the settings of the format. */
function Quality({ item, format }: { item: QueueItem; format: FormatId }) {
  const t = useTranslations();
  const id = useId();
  const settings = useQueue((s) => s.settings);
  const setItemOption = useQueue((s) => s.setItemOption);
  const def = visibleOptions(format).find((d) => d.key === 'quality');
  const options = optionsFor(format, settingsOf(item, format, settings));
  if (def?.type !== 'range' || options.lossless === true) return null;
  return (
    <RangeControl
      id={id}
      label={t('options.quality')}
      hint={t('compare.qualityHint')}
      min={def.min}
      max={def.max}
      step={def.step}
      value={Number(options.quality)}
      onCommit={(value) => setItemOption(item.id, 'quality', value)}
    />
  );
}

export interface ImageUrl {
  url: string | null;
  failed: boolean;
  /** The browser can't show this file after all. */
  onError: () => void;
}

/**
 * An object URL the browser can show, revoked when it is replaced or the view closes. Formats it
 * can't show (HEIC, TIFF…) are decoded by the engine first.
 */
export function useImageUrl(
  blob: Blob,
  format: FormatId,
  displayable: boolean,
  /** From 1, when the file has several. */
  page?: number,
): ImageUrl {
  const [shown, setShown] = useState<{ url: string | null; failed: boolean }>({
    url: null,
    failed: false,
  });
  const [refused, setRefused] = useState<Blob | null>(null);
  const decode = !displayable || refused === blob;

  useEffect(() => {
    const controller = new AbortController();
    let url: string | null = null;
    const show = async () => {
      let source = blob;
      if (decode) {
        const { convertLocally } = await import('@/lib/convert.ts');
        const decoded = await convertLocally(
          blob,
          format,
          'png',
          {},
          page ? { page } : {},
          controller.signal,
        );
        source = decoded.blob;
      }
      if (controller.signal.aborted) return;
      url = URL.createObjectURL(source);
      setShown({ url, failed: false });
    };
    show().catch(() => {
      if (!controller.signal.aborted) setShown({ url: null, failed: true });
    });
    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [blob, format, decode, page]);

  return {
    ...shown,
    onError: () => {
      if (decode) setShown({ url: null, failed: true });
      else setRefused(blob);
    },
  };
}

function Stage({
  before,
  after,
  size,
  onSize,
}: {
  before: ImageUrl;
  after: ImageUrl;
  /** Dimensions of the original: both images are drawn in its box. */
  size: Size;
  onSize: (side: 'before' | 'after', size: Size) => void;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const element = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Size>(NO_SIZE);
  /** Null until the user zooms or moves: the whole image, whatever the window size. */
  const [moved, setMoved] = useState<View | null>(null);
  const [split, setSplit] = useState(50);
  const pointers = useRef(new Map<number, Point>());
  const percent = (value: number) =>
    new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 }).format(value);

  const fit = fitScale(size, stage);
  const view = clampView(moved ?? { scale: fit, x: 0, y: 0 }, size, stage);
  const zoom = (factor: number, at: Point = { x: 0, y: 0 }) =>
    setMoved(zoomView(view, factor, at, size, stage));
  const pan = (x: number, y: number) =>
    setMoved(clampView({ ...view, x: view.x + x, y: view.y + y }, size, stage));

  useEffect(() => {
    const target = element.current;
    if (!target) return;
    const observer = new ResizeObserver(() =>
      setStage({ width: target.clientWidth, height: target.clientHeight }),
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const fromCenter = (event: { clientX: number; clientY: number }): Point => {
    const box = element.current?.getBoundingClientRect();
    if (!box) return { x: 0, y: 0 };
    return {
      x: event.clientX - box.left - box.width / 2,
      y: event.clientY - box.top - box.height / 2,
    };
  };

  // React listens to wheel events passively, where the page can't be kept from zooming.
  const onWheel = useRef<(event: WheelEvent) => void>(undefined);
  useEffect(() => {
    onWheel.current = (event) => {
      event.preventDefault();
      // Lines or pages on some mice: about the same as pixels times 16.
      const delta = event.deltaMode === 0 ? event.deltaY : event.deltaY * 16;
      zoom(Math.exp(-Math.max(-200, Math.min(200, delta)) / 300), fromCenter(event));
    };
  });
  useEffect(() => {
    const target = element.current;
    const listen = (event: WheelEvent) => onWheel.current?.(event);
    target?.addEventListener('wheel', listen, { passive: false });
    return () => target?.removeEventListener('wheel', listen);
  }, []);

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, fromCenter(event));
  };
  const onPointerMove = (event: PointerEvent) => {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const now = fromCenter(event);
    const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1];
    pointers.current.set(event.pointerId, now);
    if (other) setMoved(pinchView(view, [previous, other], [now, other], size, stage));
    else pan(now.x - previous.x, now.y - previous.y);
  };
  const onPointerEnd = (event: PointerEvent) => pointers.current.delete(event.pointerId);

  const onStageKey = (event: KeyboardEvent) => {
    const actions: Record<string, () => void> = {
      ArrowLeft: () => pan(PAN_STEP, 0),
      ArrowRight: () => pan(-PAN_STEP, 0),
      ArrowUp: () => pan(0, PAN_STEP),
      ArrowDown: () => pan(0, -PAN_STEP),
      '+': () => zoom(ZOOM_STEP),
      '=': () => zoom(ZOOM_STEP),
      '-': () => zoom(1 / ZOOM_STEP),
      '0': () => setMoved(null),
    };
    const action = event.ctrlKey || event.metaKey ? undefined : actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  const moveSplit = (value: number) => setSplit(Math.min(100, Math.max(0, value)));
  const onSplitKey = (event: KeyboardEvent) => {
    const targets: Record<string, number> = {
      ArrowLeft: split - 2,
      ArrowDown: split - 2,
      ArrowRight: split + 2,
      ArrowUp: split + 2,
      PageDown: split - 10,
      PageUp: split + 10,
      Home: 0,
      End: 100,
    };
    const value = targets[event.key];
    if (value === undefined) return;
    event.preventDefault();
    moveSplit(value);
  };

  const imageStyle = {
    width: size.width * view.scale,
    height: size.height * view.scale,
    left: (stage.width - size.width * view.scale) / 2 + view.x,
    top: (stage.height - size.height * view.scale) / 2 + view.y,
    // From 200 %, show the real pixels instead of smoothing the artifacts away.
    imageRendering: view.scale >= 2 ? ('pixelated' as const) : undefined,
    visibility: size.width > 0 ? undefined : ('hidden' as const),
  };
  const failed = before.failed || after.failed;
  const loading = !failed && (!before.url || !after.url);
  const buttonClass =
    'flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2 text-sm font-medium hover:bg-zinc-100 focus-visible:outline-offset-0 disabled:opacity-50 dark:hover:bg-zinc-800';
  const labelClass =
    'pointer-events-none absolute top-3 rounded-md bg-zinc-900/80 px-2 py-1 text-xs font-semibold text-white';

  const layer = (side: 'before' | 'after', image: ImageUrl) => (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        clipPath: side === 'before' ? `inset(0 ${100 - split}% 0 0)` : `inset(0 0 0 ${split}%)`,
      }}
    >
      {image.url && (
        // Object URLs can't go through next/image.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image.url}
          alt={side === 'before' ? t('compare.original') : t('compare.result')}
          draggable={false}
          onLoad={(e) =>
            onSize(side, {
              width: e.currentTarget.naturalWidth,
              height: e.currentTarget.naturalHeight,
            })
          }
          onError={image.onError}
          // A centered crop (resize tool) stays aligned with the original.
          className="absolute max-w-none object-contain select-none"
          style={imageStyle}
        />
      )}
    </div>
  );

  return (
    <>
      <div
        ref={element}
        // Left and right are sides of a picture here: the same in every language.
        dir="ltr"
        className="checkerboard relative min-h-0 flex-1 overflow-hidden"
      >
        <div
          role="group"
          aria-label={t('compare.stage')}
          tabIndex={0}
          onKeyDown={onStageKey}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          data-testid="compare-stage"
          className="absolute inset-0 cursor-grab touch-none focus-visible:-outline-offset-4 active:cursor-grabbing"
        >
          {layer('before', before)}
          {layer('after', after)}
        </div>
        {failed || loading ? (
          <p
            role={failed ? 'alert' : undefined}
            className="absolute inset-x-4 top-1/2 mx-auto w-fit -translate-y-1/2 rounded-lg bg-white px-4 py-3 text-sm dark:bg-zinc-900"
          >
            {failed ? t('compare.failed') : t('compare.loading')}
          </p>
        ) : (
          <>
            <span className={`${labelClass} start-3`}>{t('compare.original')}</span>
            <span className={`${labelClass} end-3`}>{t('compare.result')}</span>
          </>
        )}
        <div
          role="slider"
          tabIndex={0}
          aria-label={t('compare.divider')}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(split)}
          aria-valuetext={t('compare.dividerValue', { percent: percent(split / 100) })}
          onKeyDown={onSplitKey}
          onPointerDown={(event) => {
            if (event.button === 0) event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (!event.currentTarget.hasPointerCapture(event.pointerId) || !stage.width) return;
            moveSplit((fromCenter(event).x / stage.width + 0.5) * 100);
          }}
          className="group absolute inset-y-0 w-11 -translate-x-1/2 cursor-ew-resize touch-none outline-none"
          style={{ left: `${split}%` }}
        >
          <span className="absolute inset-y-0 start-1/2 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_#18181b99]" />
          <span className="absolute start-1/2 top-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-full border-2 border-white bg-accent text-white shadow-md group-focus-visible:outline-3 group-focus-visible:outline-offset-2 group-focus-visible:outline-accent dark:group-focus-visible:outline-violet-300">
            <ChevronsLeftRight className="size-5" aria-hidden="true" />
          </span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1 border-t border-zinc-200 p-1 dark:border-zinc-800">
        <button
          type="button"
          onClick={() => zoom(1 / ZOOM_STEP)}
          aria-label={t('compare.zoomOut')}
          className={buttonClass}
        >
          <ZoomOut className="size-5" aria-hidden="true" />
        </button>
        <output aria-label={t('compare.zoom')} className="w-14 text-center text-sm tabular-nums">
          {percent(view.scale)}
        </output>
        <button
          type="button"
          onClick={() => zoom(ZOOM_STEP)}
          aria-label={t('compare.zoomIn')}
          className={buttonClass}
        >
          <ZoomIn className="size-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => setMoved(null)} className={`${buttonClass} gap-2`}>
          <Maximize className="size-4" aria-hidden="true" />
          {t('compare.fit')}
        </button>
        <button type="button" onClick={() => zoom(1 / view.scale)} className={buttonClass}>
          {percent(1)}
        </button>
      </div>
    </>
  );
}
