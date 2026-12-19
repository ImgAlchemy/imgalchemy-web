'use client';

import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

import { useQueue } from '@/lib/store.ts';

const PdfPages = dynamic(() => import('./PdfPages.tsx').then((m) => m.PdfPages), { ssr: false });
const loadBody = () => import('./QueueBody.tsx').then((m) => m.QueueBody);

/**
 * The queue only shows once files are added, so its code (cards, settings, virtualized list)
 * stays out of the landing page bundle (section 19.3). It is prefetched when the page is idle,
 * so it's ready before the first drop.
 */
const QueueBody = dynamic(loadBody, { ssr: false });

/** One key per file, even added twice: removing a PDF must not restart the others. */
const keys = new WeakMap<File, number>();
let lastKey = 0;
function keyOf(file: File): number {
  const key = keys.get(file) ?? ++lastKey;
  keys.set(file, key);
  return key;
}

export function FileQueue() {
  const t = useTranslations();
  const documents = useQueue((s) => s.documents);
  const count = useQueue((s) => s.items.length);
  const [announcement, setAnnouncement] = useState('');
  const previousCount = useRef(0);

  useEffect(() => {
    const added = count - previousCount.current;
    previousCount.current = count;
    if (added > 0) setAnnouncement(t('queue.added', { count: added }));
  }, [count, t]);

  useEffect(() => {
    const prefetch = () => void loadBody();
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(prefetch, { timeout: 3000 });
      return () => cancelIdleCallback(id);
    }
    const timer = setTimeout(prefetch, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
      {documents.map((file) => (
        <PdfPages key={keyOf(file)} file={file} />
      ))}
      {count > 0 && <QueueBody />}
    </>
  );
}
