'use client';

import { Link2, LoaderCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type FormEvent, useCallback, useEffect, useId, useRef, useState } from 'react';

import { isTyping } from '@/lib/collectFiles.ts';
import type { FetchImageProblem } from '@/lib/fetchImage.ts';
import { parseImageUrl } from '@/lib/imageUrl.ts';
import { useQueue } from '@/lib/store.ts';

type Status = 'idle' | 'loading' | 'invalid' | FetchImageProblem;

/**
 * Adds an image from its link: the browser downloads it from its site (never through a server of
 * ours), then it joins the queue like a local file. A link pasted anywhere on the page works too.
 */
export function UrlField() {
  const t = useTranslations();
  const addFiles = useQueue((s) => s.addFiles);
  const [text, setText] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const download = useRef<AbortController | null>(null);
  const id = useId();

  const add = useCallback(
    async (value: string) => {
      const url = parseImageUrl(value);
      if (!url) {
        setStatus('invalid');
        return;
      }
      download.current?.abort();
      const controller = new AbortController();
      download.current = controller;
      setStatus('loading');
      let next: Status = 'idle';
      try {
        const { fetchImage } = await import('@/lib/fetchImage.ts');
        const file = await fetchImage(url, controller.signal);
        if (controller.signal.aborted) return;
        await addFiles([file]);
        if (controller.signal.aborted) return;
        setText('');
      } catch (error) {
        if (controller.signal.aborted) return;
        next =
          error instanceof Error && 'problem' in error
            ? (error.problem as FetchImageProblem)
            : 'blocked';
      }
      setStatus(next);
    },
    [addFiles],
  );

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      // Copied images win over the link some browsers put next to them.
      if (isTyping(e.target) || !e.clipboardData || e.clipboardData.files.length > 0) return;
      const pasted = e.clipboardData.getData('text/plain').trim();
      if (!parseImageUrl(pasted)) return;
      e.preventDefault();
      setText(pasted);
      void add(pasted);
    };
    document.addEventListener('paste', onPaste);
    return () => document.removeEventListener('paste', onPaste);
  }, [add]);

  useEffect(() => () => download.current?.abort(), []);

  const cancel = () => {
    download.current?.abort();
    setStatus('idle');
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (status === 'loading') cancel();
    else void add(text);
  };

  const problem = {
    invalid: t('url.invalid'),
    blocked: t('url.blocked'),
    notFound: t('url.notFound'),
    notImage: t('url.notImage'),
    tooLarge: t('url.tooLarge', { max: 100 }),
    offline: t('url.offline'),
    timeout: t('url.timeout'),
  };
  const message = status === 'idle' || status === 'loading' ? null : problem[status];

  return (
    <form onSubmit={onSubmit} noValidate className="w-full max-w-md text-start">
      <label htmlFor={id} className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
        {t('url.label')}
      </label>
      <div className="mt-1 flex gap-2">
        <div dir="ltr" className="relative min-w-0 flex-1">
          <Link2
            className="pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500"
            aria-hidden="true"
          />
          <input
            id={id}
            type="url"
            inputMode="url"
            dir="ltr"
            autoComplete="off"
            spellCheck={false}
            placeholder="https://"
            value={text}
            readOnly={status === 'loading'}
            onChange={(e) => {
              setText(e.target.value);
              if (message) setStatus('idle');
            }}
            aria-invalid={message ? true : undefined}
            aria-describedby={message ? `${id}-hint ${id}-error` : `${id}-hint`}
            className="min-h-11 w-full rounded-xl border border-zinc-300 bg-white ps-9 pe-3 text-base focus-visible:outline-2 focus-visible:outline-accent sm:text-sm dark:border-zinc-600 dark:bg-zinc-900"
          />
        </div>
        <button
          type="submit"
          className="flex min-h-11 items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-700 hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {status === 'loading' && (
            <LoaderCircle
              className="size-4 animate-spin motion-reduce:animate-none"
              aria-hidden="true"
            />
          )}
          {status === 'loading' ? t('url.cancel') : t('url.add')}
        </button>
      </div>
      <p id={`${id}-hint`} className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
        {t('url.hint')}
      </p>
      <p aria-live="polite" className="sr-only">
        {status === 'loading' ? t('url.loading') : ''}
      </p>
      <p
        id={`${id}-error`}
        role="alert"
        className="text-sm font-medium text-red-800 empty:hidden dark:text-red-300"
      >
        {message}
      </p>
    </form>
  );
}
