'use client';

import { getFormat } from '@imgalchemy/formats';
import {
  CircleAlert,
  CircleSlash,
  CircleStop,
  Cloud,
  Download,
  Film,
  Info,
  LoaderCircle,
  Lock,
  RotateCcw,
  SquareDashedMousePointer,
  SquareSplitHorizontal,
  Trash2,
  TriangleAlert,
  X,
} from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { memo } from 'react';

import { track } from '@/lib/analytics.ts';
import { LOCAL_DECODABLE } from '@/lib/engine/capabilities.ts';
import type { KeptKind } from '@/lib/engine/local/metadata/types.ts';
import { formatBytes, formatDimensions } from '@/lib/format.ts';
import { sizeChange } from '@/lib/naming.ts';
import { type Conversion, type ConversionProblem, type QueueItem, useQueue } from '@/lib/store.ts';

import { FormatChip } from './FormatChip.tsx';

export const FileCard = memo(function FileCard({
  item,
  downloadName,
  onCompare,
  onEdit,
}: {
  item: QueueItem;
  /** From the rename pattern, unique in the list (null until converted). */
  downloadName: string | null;
  onCompare: (id: string) => void;
  /** Blur tool: choose what to hide in this file. */
  onEdit: (id: string) => void;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const remove = useQueue((s) => s.remove);
  const setDimensions = useQueue((s) => s.setDimensions);
  const dropPreview = useQueue((s) => s.dropPreview);
  const cancelOne = useQueue((s) => s.cancelOne);
  const retry = useQueue((s) => s.retry);
  const markDownloaded = useQueue((s) => s.markDownloaded);
  const deleteFromServer = useQueue((s) => s.deleteFromServer);
  // An animated result plays on the card, with its own speed and frames.
  const result =
    item.conversion.status === 'done' && item.conversion.animatedFrames
      ? item.conversion.url
      : null;
  const choosesAreas = useQueue((s) => s.transform.hide !== null);
  const areaCount = item.areas?.length ?? 0;
  const { status } = item.conversion;
  const canStop = status === 'queued' || status === 'converting';
  // Retrying only helps when the failure wasn't about the file or the format itself.
  const canRetry =
    status === 'cancelled' ||
    (item.conversion.status === 'error' && RETRYABLE.includes(item.conversion.problem));
  const canDeleteFromServer =
    item.conversion.status === 'done' &&
    !!item.conversion.cloudJobId &&
    !item.conversion.cloudDeleted;

  const canCompare =
    item.conversion.status === 'done' &&
    // Decoded on the device when the browser can't show them; a PDF isn't an image to compare.
    item.conversion.format !== 'pdf' &&
    LOCAL_DECODABLE.has(item.conversion.format) &&
    LOCAL_DECODABLE.has(item.format);
  const ownQuality =
    item.conversion.status === 'done'
      ? item.overrides?.[item.conversion.format]?.quality
      : undefined;

  return (
    <div
      id={`card-${item.id}`}
      tabIndex={-1}
      className="flex flex-wrap items-center gap-3 rounded-(--radius-card) border border-zinc-200 bg-white p-3 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800">
        {item.previewUrl ? (
          // Object URLs can't go through next/image.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={result ?? item.previewUrl}
            alt={item.file.name}
            decoding="async"
            loading="lazy"
            className="size-full object-cover"
            onLoad={(e) => {
              // The card shows the size of the original, not of the result.
              if (result) return;
              setDimensions(item.id, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight);
            }}
            onError={() => !result && dropPreview(item.id)}
          />
        ) : (
          <FormatChip format={item.format} />
        )}
      </div>
      {/* On small screens the buttons go below the text when they need the room. */}
      <div className="min-w-0 flex-1 basis-40">
        <p className="truncate text-sm font-medium" title={item.file.name}>
          <bdi>{item.file.name}</bdi>
        </p>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          <FormatChip format={item.format} />
          {/* Proportional font: localized units (Arabic, French "Mo") don't suit a monospace font. */}
          <span className="tabular-nums">
            <bdi>{formatBytes(item.file.size, locale)}</bdi>
          </span>
          {item.width !== null && item.height !== null && (
            // Width × height reads left to right in every language.
            <span className="font-mono" dir="ltr">
              {formatDimensions(item.width, item.height, locale)}
            </span>
          )}
          {item.where && <WhereBadge where={item.where} />}
          {item.claimed && (
            <span className="text-sky-800 dark:text-sky-300">
              {t('card.detectedAs', { format: getFormat(item.format).label })}
            </span>
          )}
        </p>
        {item.large && (
          <p className="mt-1 flex items-center gap-1 text-xs text-amber-800 dark:text-amber-300">
            <TriangleAlert className="size-3.5 shrink-0" aria-hidden="true" />
            {t('card.large')}
          </p>
        )}
        <ConversionStatus
          conversion={item.conversion}
          format={item.format}
          before={item.file.size}
        />
        {choosesAreas && (
          <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
            {areaCount > 0 ? t('areas.count', { count: areaCount }) : t('areas.none')}
          </p>
        )}
        {ownQuality !== undefined && (
          <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
            {t('card.ownQuality', { quality: String(ownQuality) })}
          </p>
        )}
        {item.conversion.status === 'done' && item.conversion.cloudDeleted && (
          <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
            {t('status.deletedFromServer')}
          </p>
        )}
      </div>
      <div className="ms-auto flex shrink-0 items-center gap-2 sm:gap-3">
        {canStop && (
          <button
            type="button"
            onClick={() => cancelOne(item.id)}
            aria-label={t('card.stop', { name: item.file.name })}
            className="flex size-11 shrink-0 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-accent dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <CircleStop className="size-5" aria-hidden="true" />
          </button>
        )}
        {canRetry && (
          <button
            type="button"
            onClick={() => retry(item.id)}
            aria-label={t('card.retry', { name: item.file.name })}
            className="flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-zinc-300 px-3 text-sm font-semibold hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            <RotateCcw className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            <span className="hidden sm:inline">{t('card.retryShort')}</span>
          </button>
        )}
        {canDeleteFromServer && (
          <button
            type="button"
            onClick={() => void deleteFromServer(item.id).catch(() => undefined)}
            aria-label={t('card.deleteFromServer', { name: item.file.name })}
            title={t('card.deleteFromServer', { name: item.file.name })}
            className="flex size-11 shrink-0 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-accent dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <Trash2 className="size-5" aria-hidden="true" />
          </button>
        )}
        {choosesAreas && LOCAL_DECODABLE.has(item.format) && (
          <button
            id={`areas-${item.id}`}
            type="button"
            onClick={() => onEdit(item.id)}
            aria-label={t('areas.open', { name: item.file.name })}
            className={`flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              areaCount > 0
                ? 'border border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800'
                : 'bg-accent text-white hover:bg-violet-800'
            }`}
          >
            <SquareDashedMousePointer className="size-4" aria-hidden="true" />
            <span className={areaCount > 0 ? 'hidden sm:inline' : ''}>
              {areaCount > 0 ? t('areas.editShort') : t('areas.openShort')}
            </span>
          </button>
        )}
        {canCompare && (
          <button
            id={`compare-${item.id}`}
            type="button"
            onClick={() => onCompare(item.id)}
            aria-label={t('card.compare', { name: item.file.name })}
            className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-zinc-300 px-2 text-sm font-semibold hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent sm:px-3 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            <SquareSplitHorizontal className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t('card.compareShort')}</span>
          </button>
        )}
        {item.conversion.status === 'done' && downloadName && (
          <a
            href={item.conversion.url}
            download={downloadName}
            onClick={() => {
              markDownloaded([item.id]);
              if (item.conversion.status === 'done') {
                track({ name: 'image_download', props: { format: item.conversion.format } });
              }
            }}
            aria-label={t('card.download', { name: downloadName })}
            className="flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-accent px-3 text-sm font-semibold text-white hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Download className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t('card.downloadShort')}</span>
          </a>
        )}
        <button
          type="button"
          onClick={() => remove(item.id)}
          aria-label={t('card.remove', { name: item.file.name })}
          className="flex size-11 shrink-0 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-accent dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
});

/** Failures a second try can fix (server unreachable, result expired, slow conversion…). */
const RETRYABLE: readonly ConversionProblem[] = [
  'internal',
  'cloud',
  'offline',
  'expired',
  'timeout',
];

/** Section 5.1: honest "On your device" / "Secure cloud" badge (icon + words, never color only). */
function WhereBadge({ where }: { where: 'device' | 'cloud' }) {
  const t = useTranslations();
  const Icon = where === 'cloud' ? Cloud : Lock;
  return (
    <span
      className={`flex items-center gap-1 ${where === 'cloud' ? 'text-sky-800 dark:text-sky-300' : 'text-emerald-800 dark:text-emerald-300'}`}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      {where === 'cloud' ? t('card.badgeCloud') : t('card.badgeDevice')}
    </span>
  );
}

function ConversionStatus({
  conversion,
  format,
  before,
}: {
  conversion: Conversion;
  format: QueueItem['format'];
  /** Size of the original file, for the % saved. */
  before: number;
}) {
  const t = useTranslations();
  const locale = useLocale();
  switch (conversion.status) {
    case 'idle':
      return null;
    case 'queued':
      return <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{t('status.queued')}</p>;
    case 'converting': {
      const percent = new Intl.NumberFormat(locale, { style: 'percent' }).format(
        (conversion.progress ?? 0) / 100,
      );
      return (
        <p className="mt-1 flex items-center gap-1 text-xs text-violet-900 tabular-nums dark:text-violet-200">
          <LoaderCircle className="size-3.5 shrink-0 animate-spin" aria-hidden="true" />
          {conversion.stage === 'upload'
            ? t('status.uploading', { percent })
            : conversion.stage === 'server'
              ? t('status.serverConverting')
              : t('status.converting')}
        </p>
      );
    }
    case 'awaitingConsent':
      return (
        <p className="mt-1 flex items-center gap-1 text-xs text-sky-800 dark:text-sky-300">
          <Cloud className="size-3.5 shrink-0" aria-hidden="true" />
          {t('status.awaitingConsent')}
        </p>
      );
    case 'skipped':
      return (
        <p className="mt-1 flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-400">
          <CircleSlash className="size-3.5 shrink-0" aria-hidden="true" />
          {t('status.skipped')}
        </p>
      );
    case 'cancelled':
      return (
        <p className="mt-1 flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-400">
          <CircleSlash className="size-3.5 shrink-0" aria-hidden="true" />
          {t('status.cancelled')}
        </p>
      );
    case 'done': {
      const change = sizeChange(before, conversion.size);
      const percent = new Intl.NumberFormat(locale, { style: 'percent' }).format(
        Math.abs(change) / 100,
      );
      return (
        <>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-emerald-800 dark:text-emerald-300">
            <span>{t('status.done', { format: getFormat(conversion.format).label })}</span>
            <span className="tabular-nums">
              <bdi>{formatBytes(conversion.size, locale)}</bdi>
            </span>
            {conversion.width && conversion.height && (
              <span className="tabular-nums" dir="ltr">
                {formatDimensions(conversion.width, conversion.height, locale)}
              </span>
            )}
            {change < 0 && (
              <span className="font-semibold tabular-nums">{t('status.smaller', { percent })}</span>
            )}
            {change > 0 && (
              // Status is never shown by color only (section 6.4): icon + words.
              <span className="flex items-center gap-1 font-semibold text-amber-800 tabular-nums dark:text-amber-300">
                <TriangleAlert className="size-3.5 shrink-0" aria-hidden="true" />
                {t('status.larger', { percent })}
              </span>
            )}
          </p>
          {change > 0 && !conversion.targetMissed && (
            <p className="mt-0.5 text-xs text-amber-800 dark:text-amber-300">
              {t('status.largerTip')}
            </p>
          )}
          {conversion.targetMissed && (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-amber-800 dark:text-amber-300">
              <TriangleAlert className="size-3.5 shrink-0" aria-hidden="true" />
              {t('status.targetMissed')}
            </p>
          )}
          {conversion.kept && <KeptMetadata kept={conversion.kept} />}
          {conversion.frames && (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-sky-800 dark:text-sky-300">
              <Info className="size-3.5 shrink-0" aria-hidden="true" />
              {t('status.firstFrame')}
            </p>
          )}
          {conversion.preview && (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-sky-800 dark:text-sky-300">
              <Info className="size-3.5 shrink-0" aria-hidden="true" />
              <span>
                {t.rich('status.rawPreview', {
                  // Width × height reads left to right in every language.
                  size: () => (
                    <bdi dir="ltr">
                      {formatDimensions(
                        conversion.preview?.width ?? 0,
                        conversion.preview?.height ?? 0,
                        locale,
                      )}
                    </bdi>
                  ),
                })}
              </span>
            </p>
          )}
          {conversion.animatedFrames && (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-sky-800 dark:text-sky-300">
              <Film className="size-3.5 shrink-0" aria-hidden="true" />
              {t('status.animated', { frames: conversion.animatedFrames })}
            </p>
          )}
          {conversion.pages && (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-sky-800 dark:text-sky-300">
              <Info className="size-3.5 shrink-0" aria-hidden="true" />
              {t('status.firstPage', { pages: conversion.pages })}
            </p>
          )}
        </>
      );
    }
    case 'error':
      return (
        <p className="mt-1 flex items-center gap-1 text-xs text-red-800 dark:text-red-300">
          <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
          {problemMessage(
            t,
            conversion.problem,
            getFormat(format).label,
            conversion.to ? getFormat(conversion.to).label : '',
            // The API counts in binary megabytes (MAX_FILE_SIZE_MB × 1024²): "50 MB".
            new Intl.NumberFormat(locale, {
              style: 'unit',
              unit: 'megabyte',
              maximumFractionDigits: 0,
            }).format((conversion.limit ?? 50 * 1024 * 1024) / (1024 * 1024)),
          )}
        </p>
      );
  }
}

/** "Kept: capture date, camera details", with a warning icon when the location is in the file. */
function KeptMetadata({ kept }: { kept: readonly KeptKind[] }) {
  const t = useTranslations();
  const locale = useLocale();
  const names = {
    date: t('status.kept.date'),
    camera: t('status.kept.camera'),
    text: t('status.kept.text'),
    location: t('status.kept.location'),
  };
  const withLocation = kept.includes('location');
  const Icon = withLocation ? TriangleAlert : Info;
  return (
    <p
      className={`mt-0.5 flex items-center gap-1 text-xs ${withLocation ? 'text-amber-800 dark:text-amber-300' : 'text-sky-800 dark:text-sky-300'}`}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      {kept.length > 0
        ? t('status.kept.list', {
            details: new Intl.ListFormat(locale, { type: 'unit' }).format(
              kept.map((k) => names[k]),
            ),
          })
        : t('status.kept.nothing')}
    </p>
  );
}

function problemMessage(
  t: ReturnType<typeof useTranslations>,
  problem: ConversionProblem,
  format: string,
  to: string,
  max: string,
): string {
  switch (problem) {
    case 'corrupt':
      return t('status.problem.corrupt');
    case 'tooLarge':
      return t('status.problem.tooLarge');
    case 'animationTooLarge':
      return t('status.problem.animationTooLarge');
    case 'unsupported':
      return t('status.problem.unsupported');
    case 'internal':
      return t('status.problem.internal');
    case 'noComposite':
      return t('status.problem.noComposite');
    case 'colorMode':
      return t('status.problem.colorMode');
    case 'noPreview':
      return t('status.problem.noPreview');
    case 'cloud':
      return t('status.problem.cloud');
    case 'pending':
      return t('status.problem.pending', { format });
    case 'quota':
      return t('status.problem.quota');
    case 'cloudTooLarge':
      return t('status.problem.cloudTooLarge', { max });
    case 'offline':
      return t('status.problem.offline');
    case 'expired':
      return t('status.problem.expired');
    case 'timeout':
      return t('status.problem.timeout');
    case 'soon':
      return t('status.problem.soon', { from: format, to });
  }
}
