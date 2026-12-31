/**
 * Facts the legal pages are built from (spec §11): who publishes the site, how to reach us, who
 * hosts it and which services process data for us. One place to update; the pages and their
 * translations read it.
 *
 * Values marked PENDING are not decided yet (publisher details, and the hosts: open decision §23
 * #3). The pages show them as "to be completed"; `pendingFields()` lists them, and filling them in
 * is part of the launch checklist (step 16).
 */
export const PENDING = 'PENDING';

export interface Processor {
  name: string;
  /** What it does for us, as a key of `legal.roles` in the messages. */
  role: 'webHost' | 'apiHost' | 'cdn' | 'analytics' | 'visits' | 'errors';
  country: string;
  url: string;
}

export const LEGAL = {
  /**
   * ImgAlchemy is a personal, non-commercial open-source project (MIT). As a non-professional
   * publisher, it uses the option of LCEN art. 6-III-2: no public identity, the host holds it.
   */
  site: 'https://imgalchemy.com',
  repository: 'https://github.com/ImgAlchemy/imgalchemy-web',
  /** The open-source library made from this site's engine. */
  library: 'https://github.com/ImgAlchemy/imgalchemy',
  /** Privacy requests, legal notices and vulnerability reports (Cloudflare Email Routing). */
  email: 'contact@imgalchemy.com',
  /** Mentions légales: the host of the site, with its address and phone number. */
  host: {
    name: 'Cloudflare, Inc.',
    address: '101 Townsend St, San Francisco, CA 94107, USA',
    phone: '+1 (650) 319-8930',
  },
  processors: [
    {
      name: 'Cloudflare, Inc.',
      role: 'webHost',
      country: 'USA / EU',
      url: 'https://www.cloudflare.com/privacypolicy/',
    },
    // Listed only when configured (NEXT_PUBLIC_GA_ID, lib/analytics.ts).
    {
      name: 'Google Ireland Limited (Google Analytics)',
      role: 'analytics',
      country: 'EU / USA',
      url: 'https://policies.google.com/privacy',
    },
    // Listed only when configured (NEXT_PUBLIC_CF_ANALYTICS_TOKEN, lib/analytics.ts).
    {
      name: 'Cloudflare, Inc. (Web Analytics)',
      role: 'visits',
      country: 'USA / EU',
      url: 'https://www.cloudflare.com/privacypolicy/',
    },
    { name: PENDING, role: 'apiHost', country: PENDING, url: '' },
    {
      name: 'Cloudflare, Inc.',
      role: 'cdn',
      country: 'USA / EU',
      url: 'https://www.cloudflare.com/privacypolicy/',
    },
  ] satisfies Processor[],
  /** Cloud files: inputs deleted right after conversion, outputs after this delay. */
  fileTtlMinutes: 60,
  maxFileMb: 50,
  freeDailyConversions: 20,
  /** Last change to the legal pages, ISO date. */
  updated: '2026-12-19',
} as const;

/** Paths of the values still PENDING ("publisher.name", "host.phone"…), for the production guard. */
export function pendingFields(value: unknown = LEGAL, path = ''): string[] {
  if (value === PENDING) return [path];
  if (Array.isArray(value)) return value.flatMap((v, i) => pendingFields(v, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => pendingFields(v, path ? `${path}.${k}` : k));
  }
  return [];
}
