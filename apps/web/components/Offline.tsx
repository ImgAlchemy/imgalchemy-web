'use client';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
export function Offline() {
  const t = useTranslations();
  const [waiting, setWaiting] = useState<ServiceWorker>();
  useEffect(() => {
    if (!('serviceWorker' in navigator) || process.env.NODE_ENV !== 'production') return;
    const sw = navigator.serviceWorker;
    const receive = (event: MessageEvent) => {
      if (event.source !== sw.controller || !Array.isArray(event.data)) return;
      void import('@/lib/store.ts').then(({ useQueue }) =>
        useQueue.getState().addFiles(event.data),
      );
    };
    sw.addEventListener('message', receive);
    if (location.hash.startsWith('#share=') && sw.controller) {
      sw.controller.postMessage(location.hash.slice(7));
      history.replaceState(null, '', location.pathname);
    }
    void sw
      .register('/sw.js')
      .then(async (registration) => {
        if (registration.waiting) setWaiting(registration.waiting);
        registration.onupdatefound = () => {
          const next = registration.installing;
          next?.addEventListener('statechange', () => {
            if (next.state === 'installed' && sw.controller) setWaiting(next);
          });
        };
        const ready = await sw.ready;
        if (!navigator.onLine) return;
        ready.active?.postMessage({ page: location.pathname });
        const cacheUrls = performance
          .getEntriesByType('resource')
          .map((e) => new URL(e.name))
          .filter((u) => u.origin === location.origin && u.pathname.startsWith('/_next/static/'));
        if (navigator.onLine)
          await Promise.all(cacheUrls.map((url) => fetch(url).then((r) => r.body?.cancel())));
      })
      .catch(() => {});
    return () => sw.removeEventListener('message', receive);
  }, []);
  return waiting ? (
    <button
      className="fixed end-4 bottom-4 z-50 rounded-xl bg-accent p-4 text-white"
      onClick={() => {
        navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), {
          once: true,
        });
        waiting.postMessage('update');
      }}
    >
      {t('updateApp')}
    </button>
  ) : null;
}
