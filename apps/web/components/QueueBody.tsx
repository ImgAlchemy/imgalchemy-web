'use client';

import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { Download, FileText, LoaderCircle } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useMemo, useRef, useState } from 'react';

import { track } from '@/lib/analytics.ts';
import { formatBytes } from '@/lib/format.ts';
import { sizeChange, zipName } from '@/lib/naming.ts';
import { type QueueItem, downloadNames, hasUnsavedWork, useQueue } from '@/lib/store.ts';

import { CloudNotice } from './CloudNotice.tsx';
import { ConvertBar } from './ConvertBar.tsx';
import { FileCard } from './FileCard.tsx';

const CompareView = dynamic(() => import('./CompareView.tsx').then((m) => m.CompareView), {
  ssr: false,
});

const AreaEditor = dynamic(() => import('./AreaEditor.tsx').then((m) => m.AreaEditor), {
  ssr: false,
});

/** Above this many files the list is virtualized (section 6.2). */
const VIRTUALIZE_ABOVE = 50;
/** Soft warning above this many files in one batch (section 10). */
const MANY_FILES = 500;
/** Before a row is measured: cards grow with their messages and on small screens. */
const ROW_HEIGHT = 80;
const ROW_GAP = 8;

/** The queue itself: loaded once there are files (see FileQueue). */
export function QueueBody() {
  const t = useTranslations();
  const items = useQueue((s) => s.items);
  const rename = useQueue((s) => s.rename);
  const clear = useQueue((s) => s.clear);
  const names = useMemo(() => downloadNames(items, rename), [items, rename]);
  const unsaved = hasUnsavedWork(items);
  const [comparing, setComparing] = useState<string | null>(null);
  const compared = items.find((i) => i.id === comparing);
  const [editing, setEditing] = useState<string | null>(null);
  const edited = items.find((i) => i.id === editing);
  const closeEditor = () => {
    setEditing(null);
    document.getElementById(`areas-${editing}`)?.focus();
  };
  const closeComparison = () => {
    setComparing(null);
    // Back to where it was opened; the button is gone while the file converts again.
    const target =
      document.getElementById(`compare-${comparing}`) ??
      document.getElementById(`card-${comparing}`);
    target?.focus();
  };

  // Spec §5.2: warn before leaving with files converting or results not downloaded.
  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [unsaved]);

  return (
    <section aria-labelledby="queue-title" className="w-full">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 id="queue-title" className="text-base font-semibold whitespace-nowrap">
          {t('queue.title', { count: items.length })}
        </h2>
        <button
          type="button"
          onClick={clear}
          className="min-h-11 rounded-lg px-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-accent dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {t('queue.clear')}
        </button>
      </div>
      <ConvertBar />
      <CloudNotice />
      {names.size >= 2 && <BatchDownloads items={items} names={names} />}
      {items.length > MANY_FILES && (
        <p className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-100">
          {t('queue.manyFiles', { count: items.length })}
        </p>
      )}
      {items.length > VIRTUALIZE_ABOVE ? (
        <VirtualList items={items} names={names} onCompare={setComparing} onEdit={setEditing} />
      ) : (
        <PlainList items={items} names={names} onCompare={setComparing} onEdit={setEditing} />
      )}
      {edited && <AreaEditor item={edited} onClose={closeEditor} />}
      {compared && <CompareView item={compared} onClose={closeComparison} />}
    </section>
  );
}

type ListProps = { items: QueueItem[]; names: ReadonlyMap<string, string> };
type CardListProps = ListProps & {
  onCompare: (id: string) => void;
  onEdit: (id: string) => void;
};

/** Compare only the files available for download, before ZIP or PDF packaging. */
function BatchDownloads({ items, names }: ListProps) {
  const t = useTranslations();
  const locale = useLocale();
  let before = 0;
  let after = 0;
  for (const item of items) {
    if (item.conversion.status !== 'done' || !names.has(item.id)) continue;
    before += item.file.size;
    after += item.conversion.size;
  }
  const change = sizeChange(before, after);
  const percent = new Intl.NumberFormat(locale, { style: 'percent' }).format(
    Math.abs(change) / 100,
  );
  return (
    <div
      role="group"
      aria-label={t('queue.results')}
      className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-(--radius-card) border border-violet-200 bg-violet-50 p-3 dark:border-violet-900 dark:bg-violet-950/40"
    >
      <div className="text-sm tabular-nums">
        <p className="font-semibold">
          {names.size === items.length ? (
            <span role="status" className="text-emerald-800 dark:text-emerald-300">
              {t('convert.allDone')}
            </span>
          ) : (
            t('convert.progress', { done: names.size, total: items.length })
          )}
        </p>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-zinc-700 dark:text-zinc-300">
          <span>
            {t('queue.original')} <bdi>{formatBytes(before, locale)}</bdi>
          </span>
          <span>
            {t('queue.output')} <bdi>{formatBytes(after, locale)}</bdi>
          </span>
          {change !== 0 && (
            <span
              className={
                change < 0
                  ? 'font-semibold text-emerald-800 dark:text-emerald-300'
                  : 'font-semibold text-amber-900 dark:text-amber-200'
              }
            >
              {change < 0 ? t('status.smaller', { percent }) : t('status.larger', { percent })}
            </span>
          )}
        </p>
      </div>
      <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap">
        <DownloadAll items={items} names={names} />
        {allPdf(items) && <DownloadOnePdf items={items} names={names} />}
      </div>
    </div>
  );
}

/** "Download all (ZIP)", shown from 2 converted files (spec §5.1.7). */
function DownloadAll({ items, names }: ListProps) {
  const t = useTranslations();
  const markDownloaded = useQueue((s) => s.markDownloaded);
  const [state, setState] = useState<'idle' | 'zipping' | 'error'>('idle');

  const download = async () => {
    setState('zipping');
    try {
      const entries = items.flatMap((item) => {
        const name = names.get(item.id);
        return item.conversion.status === 'done' && name
          ? [{ id: item.id, name, blob: item.conversion.blob }]
          : [];
      });
      const { makeZipBlob, saveBlob } = await import('@/lib/zip.ts');
      saveBlob(await makeZipBlob(entries), zipName());
      track({ name: 'zip_download', props: { count: entries.length } });
      markDownloaded(entries.map((e) => e.id));
      setState('idle');
    } catch {
      setState('error');
    }
  };

  return (
    <>
      <p
        role="status"
        className={state === 'error' ? 'text-sm text-red-800 dark:text-red-300' : 'sr-only'}
      >
        {state === 'zipping' ? t('queue.zipping') : state === 'error' ? t('queue.zipError') : ''}
      </p>
      <button
        type="button"
        onClick={() => void download()}
        disabled={state === 'zipping'}
        className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-3 text-sm font-semibold text-white hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-70"
      >
        {state === 'zipping' ? (
          <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />
        ) : (
          <Download className="size-4" aria-hidden="true" />
        )}
        {state === 'zipping'
          ? t('queue.zipping')
          : names.size === items.length
            ? t('queue.downloadAll')
            : t('queue.downloadReady', { count: names.size })}
      </button>
    </>
  );
}

/** True when every converted file is a PDF: they can then be joined into one document. */
const allPdf = (items: readonly QueueItem[]) => {
  const done = items.filter((item) => item.conversion.status === 'done');
  return (
    done.length >= 2 &&
    done.every(
      (item) =>
        item.conversion.status === 'done' && item.conversion.blob.type === 'application/pdf',
    )
  );
};

/** "Download as one PDF": the converted PDFs joined in list order, without encoding again. */
function DownloadOnePdf({ items, names }: ListProps) {
  const t = useTranslations();
  const markDownloaded = useQueue((s) => s.markDownloaded);
  const [state, setState] = useState<'idle' | 'merging' | 'error'>('idle');

  const download = async () => {
    setState('merging');
    try {
      const entries = items.flatMap((item) =>
        item.conversion.status === 'done' && names.has(item.id)
          ? [{ id: item.id, blob: item.conversion.blob }]
          : [],
      );
      const files = await Promise.all(
        entries.map(async (e) => new Uint8Array(await e.blob.arrayBuffer())),
      );
      const [{ mergePdfs }, { saveBlob }] = await Promise.all([
        import('@/lib/engine/local/pdf.ts'),
        import('@/lib/zip.ts'),
      ]);
      const merged = mergePdfs(files);
      if (!merged) throw new Error('not our PDF');
      saveBlob(
        new Blob([merged as BlobPart], { type: 'application/pdf' }),
        zipName(new Date(), 'pdf'),
      );
      track({ name: 'pdf_merge_download', props: { count: entries.length } });
      markDownloaded(entries.map((e) => e.id));
      setState('idle');
    } catch {
      setState('error');
    }
  };

  return (
    <>
      <p
        role="status"
        className={state === 'error' ? 'text-sm text-red-800 dark:text-red-300' : 'sr-only'}
      >
        {state === 'merging' ? t('queue.merging') : state === 'error' ? t('queue.mergeError') : ''}
      </p>
      <button
        type="button"
        onClick={() => void download()}
        disabled={state === 'merging'}
        className="flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold text-violet-800 ring-1 ring-violet-300 ring-inset hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-70 dark:text-violet-200 dark:ring-violet-700 dark:hover:bg-violet-950"
      >
        {state === 'merging' ? (
          <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />
        ) : (
          <FileText className="size-4" aria-hidden="true" />
        )}
        {state === 'merging' ? t('queue.merging') : t('queue.downloadOnePdf')}
      </button>
    </>
  );
}

function PlainList({ items, names, onCompare, onEdit }: CardListProps) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item.id}>
          <FileCard
            item={item}
            downloadName={names.get(item.id) ?? null}
            onCompare={onCompare}
            onEdit={onEdit}
          />
        </li>
      ))}
    </ul>
  );
}

function VirtualList({ items, names, onCompare, onEdit }: CardListProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const update = () =>
      setOffset((listRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const virtualizer = useWindowVirtualizer({
    count: items.length,
    estimateSize: () => ROW_HEIGHT,
    gap: ROW_GAP,
    overscan: 8,
    scrollMargin: offset,
  });

  return (
    <ul ref={listRef} className="relative" style={{ height: virtualizer.getTotalSize() }}>
      {virtualizer.getVirtualItems().map((row) => {
        const item = items[row.index];
        if (!item) return null;
        return (
          <li
            key={item.id}
            ref={virtualizer.measureElement}
            data-index={row.index}
            // Only visible rows are in the DOM: tell assistive tech the real list size.
            aria-setsize={items.length}
            aria-posinset={row.index + 1}
            className="absolute inset-x-0 top-0"
            style={{ transform: `translateY(${row.start - virtualizer.options.scrollMargin}px)` }}
          >
            <FileCard
              item={item}
              downloadName={names.get(item.id) ?? null}
              onCompare={onCompare}
              onEdit={onEdit}
            />
          </li>
        );
      })}
    </ul>
  );
}
