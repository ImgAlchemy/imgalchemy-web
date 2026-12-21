import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

import { DEFAULT_LOCALE, LOCALE_CODES } from './i18n/config.ts';
import { pageHeaders } from './lib/security.ts';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const dev = process.env.NODE_ENV === 'development';

/**
 * Static export for Cloudflare Pages (step 14): `next build` writes `out/`, then
 * scripts/pages-build.ts adds what the host needs (English at the root, _headers, _redirects,
 * _routes.json, localized 404 pages). The language redirect runs in functions/_middleware.ts.
 */
const nextConfig: NextConfig = {
  // `next dev` stays a regular server (an export validates every dev request against the
  // static params, which breaks the rewrite below).
  ...(dev ? {} : { output: 'export' as const }),
  reactStrictMode: true,
  poweredByHeader: false,
  // `next dev` only (an export has no server): the same headers as _headers, and English pages
  // without prefix like on Pages.
  ...(dev && {
    async headers() {
      return [{ source: '/:path*', headers: pageHeaders() }];
    },
    async rewrites() {
      return {
        beforeFiles: [
          {
            source: `/:path((?!${LOCALE_CODES.join('|')}|_next|og|icon\\.svg|robots\\.txt|sitemap\\.xml|llms\\.txt).*)`,
            destination: `/${DEFAULT_LOCALE}/:path`,
          },
        ],
      };
    },
  }),
};

export default withNextIntl(nextConfig);
