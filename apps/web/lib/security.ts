/**
 * HTTP security headers for every response of the web app (spec §11), set in next.config.ts.
 *
 * The pages are static (spec §12.2), so per-request nonces are not an option, and Next.js writes
 * its RSC payload into inline <script> tags: script-src keeps 'unsafe-inline' for those. Everything
 * else is locked down: scripts only from our origin (plus the analytics scripts when configured), no
 * plugins, no <base> injection, no framing and forms only to ourselves. 'wasm-unsafe-eval' is
 * required by the codecs (WebAssembly), 'unsafe-eval' only by the development server.
 *
 * connect-src allows any https: origin, because images can be added from a link to any site
 * (lib/fetchImage.ts). Such a download is only ever data: what may run stays limited to our own
 * scripts, and plain http: stays blocked.
 */
export interface SecurityOptions {
  /** NEXT_PUBLIC_ENV: HSTS and upgrade-insecure-requests only make sense on the HTTPS deploys. */
  env: 'development' | 'staging' | 'production';
  /** `next dev` (NODE_ENV=development) needs 'unsafe-eval' for React's debugging tools. */
  dev: boolean;
  /** Extra origins the browser may call: the conversion API, analytics, error reporting. */
  connect: readonly string[];
  /** Third-party scripts allowed: only analytics, and only when configured. */
  scripts?: readonly string[];
  /** Extra image origins (analytics pixels). */
  images?: readonly string[];
}

// Google Analytics 4, as Google documents for a CSP (loaded only after consent, lib/analytics.ts).
const GTAG_ORIGIN = 'https://www.googletagmanager.com';
const GA_CONNECT = [
  'https://*.google-analytics.com',
  'https://*.analytics.google.com',
  'https://*.googletagmanager.com',
];
const GA_IMAGES = ['https://*.google-analytics.com', 'https://*.googletagmanager.com'];
// Cloudflare Web Analytics: the beacon script and where it reports.
const CF_SCRIPT = 'https://static.cloudflareinsights.com';
const CF_INSIGHTS = 'https://cloudflareinsights.com';

/** Origin of a URL ("https://api.example.com"), or null for an empty or invalid value. */
export function originOf(url: string | undefined): string | null {
  if (!url) return null;
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

export function contentSecurityPolicy({
  env,
  dev,
  connect,
  scripts = [],
  images = [],
}: SecurityOptions): string {
  const https = env !== 'development';
  const directives: Record<string, string[]> = {
    'default-src': ["'self'"],
    'script-src': [
      "'self'",
      "'unsafe-inline'",
      "'wasm-unsafe-eval'",
      ...(dev ? ["'unsafe-eval'"] : []),
      ...scripts,
    ],
    'style-src': ["'self'", "'unsafe-inline'"],
    // Previews and results are blob: URLs; next/og and tiny icons may be data: URLs.
    'img-src': ["'self'", 'blob:', 'data:', ...images],
    'font-src': ["'self'"],
    'connect-src': ["'self'", 'blob:', 'data:', 'https:', ...new Set(connect)],
    // The codec workers are bundled files on our origin.
    'worker-src': ["'self'", 'blob:'],
    'manifest-src': ["'self'"],
    'media-src': ["'self'", 'blob:'],
    'object-src': ["'none'"],
    'frame-src': ["'none'"],
    'base-uri': ["'none'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'none'"],
  };
  const policy = Object.entries(directives).map(([name, values]) => `${name} ${values.join(' ')}`);
  if (https) policy.push('upgrade-insecure-requests');
  return policy.join('; ');
}

/** The headers sent with every page and asset. */
export function securityHeaders(options: SecurityOptions): Array<{ key: string; value: string }> {
  const headers = [
    { key: 'Content-Security-Policy', value: contentSecurityPolicy(options) },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
    {
      key: 'Permissions-Policy',
      value: [
        'accelerometer=()',
        'autoplay=()',
        'camera=()',
        'display-capture=()',
        'geolocation=()',
        'gyroscope=()',
        'magnetometer=()',
        'microphone=()',
        'payment=()',
        'usb=()',
        'browsing-topics=()',
      ].join(', '),
    },
  ];
  // Only over HTTPS: browsers ignore it on plain HTTP, and it must never pin localhost.
  if (options.env !== 'development') {
    headers.push({
      key: 'Strict-Transport-Security',
      value: 'max-age=63072000; includeSubDomains',
    });
  }
  return headers;
}

/**
 * Every header of a page, from the build environment: the security headers, the origins the
 * browser may call, and noindex outside production (spec §12.2). Written to _headers for
 * Cloudflare Pages (scripts/pages-build.ts) and sent by `next dev`.
 */
export function pageHeaders(
  vars: Record<string, string | undefined> = process.env,
): Array<{ key: string; value: string }> {
  const env = (vars.NEXT_PUBLIC_ENV ?? 'development') as SecurityOptions['env'];
  const ga = /^G-[A-Z0-9]{4,}$/.test(vars.NEXT_PUBLIC_GA_ID ?? '');
  const cf = /^[a-f0-9]{32}$/.test(vars.NEXT_PUBLIC_CF_ANALYTICS_TOKEN ?? '');
  const headers = securityHeaders({
    env,
    dev: vars.NODE_ENV === 'development',
    connect: [
      // v1 (cloud off): the browser never talks to the conversion API.
      vars.NEXT_PUBLIC_CLOUD_ENABLED === 'true'
        ? originOf(vars.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/v1')
        : null,
      // Spec §15: Google Analytics and Cloudflare Web Analytics, only when configured.
      ...(ga ? GA_CONNECT : []),
      ...(cf ? [CF_INSIGHTS] : []),
      // Spec §19.4: error reports, when configured.
      // A DSN's origin is its ingest host (the key before @ is not part of it).
      originOf(vars.NEXT_PUBLIC_SENTRY_DSN),
    ].filter((origin): origin is string => origin !== null),
    scripts: [...(ga ? [GTAG_ORIGIN] : []), ...(cf ? [CF_SCRIPT] : [])],
    images: ga ? GA_IMAGES : [],
  });
  if (env !== 'production') headers.push({ key: 'X-Robots-Tag', value: 'noindex, nofollow' });
  return headers;
}
