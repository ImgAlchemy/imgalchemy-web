'use client';

import { Search, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useRef, useState } from 'react';

interface FormatRow {
  id: string;
  terms: string[];
  cells: ReactNode;
}

/** Keep guide links and capability labels server-rendered, and filter locally. */
export function FormatTable({ rows }: { rows: FormatRow[] }) {
  const t = useTranslations();
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const term = query.trim().toLowerCase().replace(/^\./, '');
  const matches = term
    ? rows.filter((row) => row.terms.some((value) => value.toLowerCase().includes(term)))
    : rows;
  function clear() {
    setQuery('');
    input.current?.focus();
  }
  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-3 [@media(scripting:none)]:hidden">
        <label className="relative flex min-w-0 flex-1 items-center">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute start-4 size-5 text-zinc-500"
          />
          <input
            ref={input}
            type="search"
            dir="ltr"
            aria-label={t('formats.search')}
            placeholder={t('formats.search')}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') clear();
            }}
            className="min-h-12 w-full rounded-xl border border-zinc-500 bg-white px-12 text-base placeholder:text-zinc-600 dark:bg-zinc-900 dark:placeholder:text-zinc-400 [&::-webkit-search-cancel-button]:hidden [&:lang(ar)]:text-right"
          />
        </label>
        {query && (
          <button
            type="button"
            aria-label={t('formats.clear')}
            onClick={clear}
            className="grid size-12 place-items-center rounded-xl border border-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        )}
      </div>
      <p aria-live="polite" className="my-3 text-sm text-zinc-700 dark:text-zinc-300">
        {matches.length
          ? t('formats.results', { count: matches.length, total: rows.length })
          : t('formats.empty')}
      </p>
      {matches.length > 0 && (
        <div
          role="region"
          aria-label={t('formats.title')}
          tabIndex={0}
          className="overflow-x-auto rounded-(--radius-card) border border-zinc-200 dark:border-zinc-800"
        >
          <table className="w-full text-start text-sm">
            <thead className="bg-zinc-50 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
              <tr>
                {[
                  t('formats.format'),
                  t('formats.extensions'),
                  t('formats.read'),
                  t('formats.write'),
                ].map((title) => (
                  <th
                    key={title}
                    scope="col"
                    className="px-4 py-3 text-start font-medium first:sticky first:start-0 first:bg-zinc-50 dark:first:bg-zinc-900"
                  >
                    {title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {matches.map((row) => (
                <tr key={row.id}>{row.cells}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
