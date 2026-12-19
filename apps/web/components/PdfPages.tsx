'use client';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import { pageNumbers } from '@/lib/pdfRange.ts';
import { useQueue } from '@/lib/store.ts';

GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.mjs';
export function PdfPages({ file }: { file: File }) {
  const t = useTranslations();
  const [range, setRange] = useState('');
  const [dpi, resolution] = useState(150);
  const [color, background] = useState('#ffffff');
  const [status, report] = useState('');
  const [busy, work] = useState(false);
  const remove = () =>
    useQueue.setState((s) => ({ documents: s.documents.filter((f) => f !== file) }));
  const running = useRef<ReturnType<typeof getDocument> | null>(null);
  // Canceled, or the page was left: even a slow page stops at once.
  useEffect(() => () => void running.current?.destroy(), []);
  async function render() {
    work(true);
    let task: ReturnType<typeof getDocument> | undefined;
    try {
      task = getDocument({
        data: await file.arrayBuffer(),
        isOffscreenCanvasSupported: typeof OffscreenCanvas !== 'undefined',
        standardFontDataUrl: '/pdfjs/standard_fonts/',
        cMapUrl: '/pdfjs/cmaps/',
        cMapPacked: true,
        wasmUrl: '/pdfjs/wasm/',
      });
      running.current = task;
      const pdf = await task.promise;
      let pages;
      try {
        pages = pageNumbers(range, pdf.numPages);
      } catch {
        report(t('pages.invalid'));
        return;
      }
      const state = useQueue.getState();
      if (!state.target || !['jpg', 'png', 'webp', 'avif'].includes(state.target))
        state.setTarget('jpg');
      for (const n of pages) {
        report(n + ' / ' + pdf.numPages);
        if (!useQueue.getState().documents.includes(file)) return;
        const page = await pdf.getPage(n);
        const viewport = page.getViewport({ scale: dpi / 72 });
        if (viewport.width * viewport.height > 64000000) throw new Error('Page too large');
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        try {
          await page.render({ canvas, viewport, background: color }).promise;
          const blob = await new Promise<Blob>((resolve, reject) =>
            canvas.toBlob((result) => (result ? resolve(result) : reject())),
          );
          const name =
            file.name.replace(/\.pdf$/i, '') + '-p' + String(n).padStart(2, '0') + '.png';
          if (!useQueue.getState().documents.includes(file)) return;
          await state.addFiles([new File([blob], name, { type: 'image/png' })]);
        } finally {
          page.cleanup();
          canvas.width = 0;
        }
      }
      remove();
    } catch (error) {
      report(
        error instanceof Error && error.name === 'PasswordException'
          ? t('pages.locked')
          : t('pages.failed'),
      );
    } finally {
      work(false);
      running.current = null;
      await task?.destroy();
    }
  }
  return (
    <fieldset className="flex min-w-0 flex-wrap items-center gap-3 rounded-xl border p-4 [&_input]:border [&_select]:bg-inherit">
      <legend className="break-all">{file.name}</legend>
      <label>
        {t('pages.range')}{' '}
        <input
          dir="ltr"
          disabled={busy}
          value={range}
          onChange={(e) => setRange(e.target.value)}
          placeholder="1-3,5"
          className="w-28 p-2"
        />
      </label>
      <label>
        DPI{' '}
        <select disabled={busy} value={dpi} onChange={(e) => resolution(+e.target.value)}>
          {[72, 150, 300].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label>
        {t('pages.color')}{' '}
        <input
          type="color"
          disabled={busy}
          value={color}
          onChange={(e) => background(e.target.value)}
        />
      </label>
      <button disabled={busy} onClick={render} className="rounded-lg bg-accent p-3 text-white">
        {t('pages.render')}
      </button>
      {busy ? (
        <button onClick={remove} className="rounded-lg border p-3">
          {t('convert.cancel')}
        </button>
      ) : (
        <button onClick={remove} aria-label={t('pages.remove')}>
          ×
        </button>
      )}
      <p role="status">{status}</p>
    </fieldset>
  );
}
