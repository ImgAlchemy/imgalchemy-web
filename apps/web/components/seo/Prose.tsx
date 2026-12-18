import type { ReactNode } from 'react';

/** Page section with an H2 (phrased as a question where it can be, spec §13.3). */
export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-xl font-semibold">
        {title}
      </h2>
      <div className="mt-3 flex flex-col gap-3 text-zinc-700 dark:text-zinc-300">{children}</div>
    </section>
  );
}

/** Pills linking to other SEO pages. */
export function LinkGrid({ children }: { children: ReactNode }) {
  return <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">{children}</ul>;
}

export const pillClass =
  'flex h-full min-h-11 justify-center text-center bg-white dark:bg-zinc-900 dark:hover:text-violet-300 items-center rounded-lg border border-zinc-200 px-3 text-sm font-medium hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-800';
