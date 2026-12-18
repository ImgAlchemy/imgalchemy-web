'use client';

import { inputFormats } from '@imgalchemy/formats';
import { Cloud, FolderOpen, ImagePlus, Lock } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  type DragEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import { filesFromClipboard, filesFromDataTransfer } from '@/lib/collectFiles.ts';
import { CLOUD_ENABLED } from '@/lib/flags.ts';
import { useQueue } from '@/lib/store.ts';

const FORMATS = inputFormats();
/** `image/*` first so phones open the photo library; extensions cover HEIC, RAW, PSD, PDF… */
const ACCEPT = ['image/*', ...FORMATS.flatMap((f) => f.extensions.map((e) => `.${e}`))].join(',');
const ACCEPTED_LABELS = FORMATS.map((f) => f.label).join(', ');

function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  );
}

/** The platform never changes during a visit: nothing to subscribe to. */
const subscribeNever = () => () => {};

/** Drop, click, paste or folder: every way in leads to the same queue (section 5.1). */
/**
 * `where`: what the privacy line promises. A page whose conversion uses our server must never
 * say files stay on the device (spec §21). With the cloud off (v1), nothing is ever uploaded, so
 * every page promises it.
 */
export function DropZone({
  children,
  where: asked = 'device',
}: {
  children: ReactNode;
  where?: 'device' | 'cloud';
}) {
  const where = CLOUD_ENABLED ? asked : 'device';
  const t = useTranslations();
  const compact = useQueue((s) => s.items.length > 0);
  const addFiles = useQueue((s) => s.addFiles);
  const fileInput = useRef<HTMLInputElement>(null);
  const folderInput = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const dragDepth = useRef(0);

  useEffect(() => {
    // Files dropped outside the zone must not make the browser navigate away to them.
    const prevent = (e: globalThis.DragEvent) => {
      if (e.dataTransfer?.types.includes('Files')) e.preventDefault();
    };
    const onPaste = (e: ClipboardEvent) => {
      if (isTyping(e.target)) return;
      const files = filesFromClipboard(e.clipboardData);
      if (files.length === 0) return;
      e.preventDefault();
      void addFiles(files);
    };
    window.addEventListener('dragover', prevent);
    window.addEventListener('drop', prevent);
    document.addEventListener('paste', onPaste);
    return () => {
      window.removeEventListener('dragover', prevent);
      window.removeEventListener('drop', prevent);
      document.removeEventListener('paste', onPaste);
    };
  }, [addFiles]);

  const onDrop = async (e: DragEvent) => {
    e.preventDefault();
    dragDepth.current = 0;
    setDragging(false);
    void addFiles(await filesFromDataTransfer(e.dataTransfer));
  };

  const onPicked = (input: HTMLInputElement | null) => {
    if (!input?.files) return;
    void addFiles([...input.files]);
    input.value = ''; // picking the same file again must fire `change` again
  };

  // The server HTML must not depend on the machine that built it: Ctrl+V there and on the first
  // client render, ⌘V on Apple devices once hydrated (no hydration mismatch).
  const shortcut = useSyncExternalStore(
    subscribeNever,
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘V' : 'Ctrl+V'),
    () => 'Ctrl+V',
  );

  return (
    <section
      aria-label={t('dropzone.title')}
      onDragEnter={(e) => {
        if (!e.dataTransfer.types.includes('Files')) return;
        dragDepth.current++;
        setDragging(true);
      }}
      onDragLeave={() => {
        dragDepth.current = Math.max(0, dragDepth.current - 1);
        if (dragDepth.current === 0) setDragging(false);
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      data-dragging={dragging || undefined}
      data-compact={compact || undefined}
      className="studio relative flex w-full flex-col items-center gap-3 rounded-(--radius-card) border-2 border-dashed border-zinc-300 bg-zinc-50 px-4 py-6 text-center transition-colors data-dragging:border-accent data-dragging:bg-violet-50 motion-reduce:transition-none sm:py-8 dark:border-zinc-700 dark:bg-zinc-900 dark:data-dragging:bg-violet-950"
    >
      {!compact && children}
      <p className="text-xl font-semibold tracking-tight max-sm:sr-only">
        {dragging ? t('dropzone.dropping') : t('dropzone.title')}
      </p>

      <div className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row">
        <button
          type="button"
          onClick={() => fileInput.current?.click()}
          className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-accent to-accent-light px-6 text-base font-semibold text-white shadow-sm hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:min-h-12 sm:w-auto"
        >
          <ImagePlus className="size-5" aria-hidden="true" />
          {t('dropzone.choose')}
        </button>
        <button
          type="button"
          onClick={() => folderInput.current?.click()}
          className="flex min-h-11 items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-700 hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <FolderOpen className="size-4" aria-hidden="true" />
          {t('dropzone.chooseFolder')}
        </button>
      </div>
      <p className="hidden text-xs text-zinc-600 sm:block dark:text-zinc-400">
        {t('dropzone.paste', { shortcut })}
      </p>
      <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-800 dark:text-emerald-300">
        {where === 'cloud' ? (
          <Cloud className="size-4" aria-hidden="true" />
        ) : (
          <Lock className="size-4" aria-hidden="true" />
        )}
        {where === 'cloud' ? t('seo.whereCloud') : t('dropzone.privacy')}
      </p>
      {!compact && (
        <details className="max-w-xl text-sm text-zinc-600 dark:text-zinc-300">
          <summary className="cursor-pointer py-1 font-medium underline underline-offset-4">
            {t('formats.title')} ({FORMATS.length})
          </summary>
          <p className="mt-2">{t('dropzone.accepted', { formats: ACCEPTED_LABELS })}</p>
        </details>
      )}
      <input
        ref={fileInput}
        type="file"
        multiple
        accept={ACCEPT}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        data-testid="file-input"
        onChange={(e) => onPicked(e.currentTarget)}
      />
      <input
        ref={folderInput}
        type="file"
        multiple
        // Non-standard but supported by every current browser.
        {...{ webkitdirectory: '' }}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        data-testid="folder-input"
        onChange={(e) => onPicked(e.currentTarget)}
      />
    </section>
  );
}
