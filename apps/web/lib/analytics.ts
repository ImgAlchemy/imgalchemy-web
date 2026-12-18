/**
 * Audience measurement with Google Analytics 4, configured by NEXT_PUBLIC_GA_ID and off when it is
 * empty. Nothing is loaded and no cookie is set until the visitor accepts in the consent banner;
 * refusing (or withdrawing) removes the cookies. Google signals and ad personalization are off.
 *
 * Page addresses are sent without their fragment and only with `utm_*` campaign parameters.
 * Event properties are formats, counts, timings and error codes only: never a file name, an image
 * or anything that could identify a person.
 */
export type AnalyticsEvent =
  | { name: 'language_changed'; props: { from: string; to: string; method: 'button' | 'auto' } }
  | { name: 'file_added'; props: { from: string; count: number } }
  | { name: 'convert_started'; props: { from: string; to: string; engine: Engine; count: number } }
  | {
      name: 'convert_done';
      props: { from: string; to: string; engine: Engine; ms: number; savedPct: number };
    }
  | { name: 'convert_error'; props: { code: string } }
  | { name: 'image_download'; props: { format: string } }
  | { name: 'zip_download'; props: { count: number } }
  | { name: 'pdf_merge_download'; props: { count: number } }
  | { name: 'cloud_notice'; props: { action: 'continue' | 'skip' } }
  | { name: 'pair_page_view'; props: { pair: string } };

export type Engine = 'device' | 'cloud';

/** Google's script host: its origin also goes into the CSP (lib/security.ts). */
export const GTAG_SRC = 'https://www.googletagmanager.com/gtag/js';

// Read directly (inlined at build, validated by lib/env.ts on the server): importing env.ts here
// would ship Zod to every page.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';

/**
 * Cloudflare Web Analytics: cookieless visit counts (no identifier, no consent needed), from the
 * beacon script, when NEXT_PUBLIC_CF_ANALYTICS_TOKEN is set. Its origins go into the CSP.
 */
export const CF_BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js';
const cfToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN ?? '';
export const CF_BEACON = /^[a-f0-9]{32}$/.test(cfToken) ? cfToken : '';

/** A GA4 measurement ID ("G-XXXXXXX"). */
export const isMeasurementId = (id: string) => /^G-[A-Z0-9]{4,}$/.test(id);

/** Whether Google Analytics is configured: the consent banner only shows then. */
export const analyticsEnabled = (id: string = GA_ID) => isMeasurementId(id);

/** The page address GA receives: no fragment, and only the campaign (utm_*) parameters. */
export function pageLocation(href: string): string {
  const url = new URL(href);
  const campaign = new URLSearchParams();
  for (const [key, value] of url.searchParams) if (key.startsWith('utm_')) campaign.set(key, value);
  const query = campaign.toString();
  return `${url.origin}${url.pathname}${query ? `?${query}` : ''}`;
}

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

let started = false;

/** Loads Google Analytics. Call only once the visitor has accepted. */
export function startAnalytics(id: string = GA_ID) {
  if (typeof window === 'undefined' || !analyticsEnabled(id)) return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = false;
  if (started) {
    // Accepted again after a withdrawal on this page.
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  started = true;
  window.dataLayer = window.dataLayer ?? [];
  // gtag.js reads the `arguments` objects pushed here, not arrays.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    // 13 months at most (CNIL), instead of Google's two years.
    cookie_expires: 13 * 30 * 24 * 60 * 60,
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = `${GTAG_SRC}?id=${encodeURIComponent(id)}`;
  document.head.append(script);
}

/** Stops measurement and removes Google Analytics cookies (the visitor refused or withdrew). */
export function stopAnalytics(id: string = GA_ID) {
  if (typeof window === 'undefined' || !analyticsEnabled(id)) return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = true;
  window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`];
  for (const name of document.cookie.split(';').map((c) => c.split('=')[0]?.trim() ?? '')) {
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ''}`;
    }
  }
}

function send(name: string, params: Record<string, unknown>) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  if (!started || !window.gtag) return;
  window.gtag('event', name, params);
}

export function trackPageview() {
  if (typeof window === 'undefined') return;
  send('page_view', {
    page_location: pageLocation(window.location.href),
    page_referrer: document.referrer ? pageLocation(document.referrer) : '',
    page_title: document.title,
    language: document.documentElement.lang,
  });
}

export const track = (event: AnalyticsEvent) => send(event.name, event.props);
