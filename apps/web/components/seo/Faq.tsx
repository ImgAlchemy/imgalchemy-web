/** FAQ as plain HTML (readable without JavaScript, spec §13.3), matching the FAQPage JSON-LD. */
export function Faq({
  title,
  items,
}: {
  title: string;
  items: ReadonlyArray<{ q: string; a: string }>;
}) {
  return (
    <section aria-labelledby="faq-title">
      <h2 id="faq-title" className="text-xl font-semibold">
        {title}
      </h2>
      <div className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-700">
        {items.map(({ q, a }) => (
          <details key={q}>
            <summary className="cursor-pointer py-4 font-semibold">{q}</summary>
            <p className="pb-5 leading-relaxed text-zinc-700 dark:text-zinc-300">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
