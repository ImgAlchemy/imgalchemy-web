# Deploying the web app on Cloudflare Pages

v1 is a static site: every conversion runs in the browser, and the cloud path is off
(`NEXT_PUBLIC_CLOUD_ENABLED=false`). It runs on the free plan of Cloudflare Pages; the only cost
is the domain, `imgalchemy.com`.

## What the build produces

`pnpm --filter @imgalchemy/web build` runs `next build` (static export, `output: 'export'`), then
`scripts/pages-build.ts`, which turns `apps/web/out/` into a Pages site:

| File                       | Role                                                                                                                                                                                                      |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `*.html`, `_next/`, `og/`  | The pages (English at the root, other languages under `/fr`, `/es`…), assets and Open Graph images.                                                                                                       |
| `<locale>/404.html`        | "Page not found" in each language. Pages serves the nearest one.                                                                                                                                          |
| `_headers`                 | Security headers from `lib/security.ts` (CSP, HSTS, `nosniff`, referrer and permissions policies, no framing). Outside production it adds `X-Robots-Tag: noindex, nofollow`. Also sets the OG image type. |
| `_redirects`               | `/en` and `/en/*` → the unprefixed English URLs (301).                                                                                                                                                    |
| `_routes.json`             | Runs the language Function on unprefixed pages only.                                                                                                                                                      |
| `functions/_middleware.ts` | The Pages Function: redirects a first visit to the browser language (or the saved choice) on unprefixed URLs. Crawlers are never redirected (spec §14.3).                                                 |

To check it locally like Pages does: `pnpm --filter @imgalchemy/web start` (serves `out/` with
the same rules and runs the Function). The e2e tests and Lighthouse use the same server.

## 1. Connect the repository

In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, choose
`ImgAlchemy/imgalchemy-web`.

| Setting                | Value                                                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------------------------ |
| Production branch      | `main`                                                                                                 |
| Framework preset       | None                                                                                                   |
| Root directory         | `apps/web`                                                                                             |
| Build command          | `cd ../.. && corepack enable && pnpm install --frozen-lockfile && pnpm --filter @imgalchemy/web build` |
| Build output directory | `out`                                                                                                  |

The root directory makes Pages find `functions/` (the language redirect) next to `out/`.

### Environment variables

Set them under **Settings → Environment variables**, separately for Production and Preview.

| Variable                    | Production                | Preview (staging)        |
| --------------------------- | ------------------------- | ------------------------ |
| `NODE_VERSION`              | `24`                      | `24`                     |
| `NEXT_PUBLIC_ENV`           | `production`              | `staging`                |
| `NEXT_PUBLIC_SITE_URL`      | `https://imgalchemy.com`  | `https://imgalchemy.com` |
| `NEXT_PUBLIC_CLOUD_ENABLED` | `false`                   | `false`                  |
| `NEXT_PUBLIC_RELEASE`       | the release tag, optional | optional                 |

Analytics: see [section 6](#6-audience-measurement). Sentry (`NEXT_PUBLIC_SENTRY_DSN`) stays empty until
it is set up; see `.env.example`.

## 2. Previews are staging

Every branch and pull request gets a preview URL (`<hash>.imgalchemy.pages.dev`). Built with
`NEXT_PUBLIC_ENV=staging`, previews are never indexed:

- `X-Robots-Tag: noindex, nofollow` on every response;
- `<meta name="robots" content="noindex">` on every page;
- `robots.txt` disallows everything.

`develop` can be given a fixed preview alias in **Settings → Builds → Branch deployments**, to
serve as `staging`.

## 3. Domain

1. **Custom domains → Set up a domain**: `imgalchemy.com`. The domain is already on Cloudflare,
   so the DNS record is created automatically.
2. Add `www.imgalchemy.com` the same way, then redirect it to the apex: **Rules → Redirect
   Rules** (zone `imgalchemy.com`), "Redirect from WWW to root" template, 301, keep the query
   string.
3. **SSL/TLS**: mode Full (strict), "Always Use HTTPS" on. HSTS is already sent by `_headers`;
   don't turn on HSTS _preload_ without deciding it first (it can't easily be undone).

## 4. E-mail

`contact@imgalchemy.com` (legal pages, privacy requests, `SECURITY.md`): **Email → Email
Routing**, free, forwards it to a personal address.

## 5. After the first production deploy

- Check the headers on https://securityheaders.com (expected: A).
- Submit `https://imgalchemy.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- Ping IndexNow on each release (spec §12.2, launch checklist).

## 6. Audience measurement

Two services, both switched on by Cloudflare Pages variables in **Settings → Variables and
secrets → Production** (not Preview, so staging visits don't count), then a production redeploy
(the variables are read at build time). Each one is added to the CSP and to the privacy
policy's table of providers only when its variable is set.

| Variable                         | Value                                     |
| -------------------------------- | ----------------------------------------- |
| `NEXT_PUBLIC_GA_ID`              | the GA4 measurement ID (`G-…`)            |
| `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` | the Cloudflare Web Analytics beacon token |

### Cloudflare Web Analytics (every visit, no cookie)

**Analytics & Logs → Web Analytics → Add a site** → `imgalchemy.com`, **manual setup** (not
automatic injection, which would load the beacon twice). Copy the `token` from the snippet.
It counts visits, pages, referrers, countries and Core Web Vitals without cookies, so it needs
no consent and also counts visitors who refuse Google Analytics.

### Google Analytics 4 (with consent)

1. **analytics.google.com → Admin → Create → Property** "ImgAlchemy", time zone Paris, then a
   **Web** data stream for `https://imgalchemy.com`. Copy the **Measurement ID**.
2. In the data stream, **Enhanced measurement**: keep it on, but open its settings and turn off
   **Page changes based on browser history events** (the site sends its own page views) and
   **Form interactions**.
3. **Admin → Data collection and modification → Data collection**: leave **Google signals** and
   ad personalization off. **Data retention**: 14 months.
4. **Admin → Product links → Search Console links**: link the Search Console property (section 7).

Nothing is loaded before the visitor accepts in the banner. Refusing (or "Cookie settings" in the
footer, then refusing) removes the `_ga` cookies. The answer is stored in `localStorage` for six
months. Cookies last 13 months at most.

Events (in GA4: **Reports → Engagement → Events**; register the properties as custom dimensions
in **Admin → Custom definitions** to break them down):

| Event              | Properties                                                  | When                                                    |
| ------------------ | ----------------------------------------------------------- | ------------------------------------------------------- |
| `page_view`        | page without `#…` and with `utm_*` only, referrer, language | every page                                              |
| `file_added`       | `from` (format), `count`                                    | files dropped or picked                                 |
| `convert_started`  | `from`, `to`, `engine` (`device` / `cloud`), `count`        | a batch starts                                          |
| `convert_done`     | `from`, `to`, `engine`, `ms`, `savedPct`                    | each converted image                                    |
| `convert_error`    | `code`                                                      | a conversion fails or is not available yet              |
| `image_download`   | `format`                                                    | one converted image is downloaded                       |
| `zip_download`     | `count`                                                     | "Download all"                                          |
| `language_changed` | `from`, `to`, `method` (`button` / `auto`)                  | language menu, or the automatic redirect on first visit |
| `pair_page_view`   | `pair` (e.g. `heic-to-jpg`)                                 | a conversion page is opened                             |
| `cloud_notice`     | `action` (`continue` / `skip`)                              | v2 only (cloud path)                                    |

Mark `convert_done`, `image_download` and `zip_download` as **key events** (Admin → Events) once
they appear. Add your own events to the `AnalyticsEvent` type in `apps/web/lib/analytics.ts`:
formats, counts and codes only, never file names.

## 7. Search engines

1. **Google Search Console** → Add property → **Domain** `imgalchemy.com` → verify with the DNS
   TXT record in Cloudflare. Then **Sitemaps** → `https://imgalchemy.com/sitemap.xml`, and
   **URL inspection → Request indexing** for the home page in each language and the main pages.
2. **Bing Webmaster Tools** → add `https://imgalchemy.com` → verify with the **CNAME** record
   Bing gives (DNS only, in Cloudflare) → **Sitemaps** → submit the same sitemap. Bing also feeds
   DuckDuckGo, Yahoo and Ecosia.
3. **Cloudflare → Caching → Configuration → Crawler Hints**: on. Cloudflare then tells IndexNow
   search engines (Bing, Yandex, Seznam, Naver) when pages change.

## Limits of the free plan (as of December 2026)

- 500 builds a month; 20,000 files and 25 MiB per file per deployment (the site has about
  3,100 files, the largest about 22 MB).
- Static requests are unlimited. The language Function counts toward the Workers free quota
  (100,000 requests a day): `_routes.json` keeps it off assets and prefixed pages, and the
  English pages redirect only on a first visit.

## Cloud path (v2)

The conversion API (`apps/api`, Docker image) isn't deployed in v1. To turn the cloud path on
later: deploy the API, set `NEXT_PUBLIC_CLOUD_ENABLED=true` and `NEXT_PUBLIC_API_URL`, and add
the API host to `apps/web/lib/legal.ts`.
