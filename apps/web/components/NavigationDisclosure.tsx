'use client';

import { type ReactNode, useEffect, useRef } from 'react';

/** Keep native summary activation and link navigation available without JavaScript. */
export function NavigationDisclosure({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = ref.current;
    if (!details) return;
    const dismiss = (event: Event) => {
      if (!details.open || !(event.target instanceof Element)) return;
      if (
        !details.contains(event.target) ||
        (event.type === 'click' && event.target.closest('a'))
      ) {
        details.open = false;
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !details.open) return;
      details.open = false;
      details.querySelector('summary')?.focus();
    };
    document.addEventListener('keydown', escape);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('click', dismiss);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('click', dismiss);
    };
  }, []);

  return (
    <details ref={ref} name="site-navigation" className="group relative">
      {children}
    </details>
  );
}
