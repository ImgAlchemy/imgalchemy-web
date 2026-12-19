# @imgalchemy/web

Next.js app (App Router), every page under `app/[locale]`. From the repo root: `pnpm dev`, or `pnpm --filter @imgalchemy/web dev` to run it alone on :3000.

## Languages (spec §14)

- `i18n/config.ts`: the 6 locales (code, native name, direction, `Intl` locale). Adding one = an entry here + `messages/<code>.json`.
- The site is a static export (Cloudflare Pages, see `docs/deploy.md`). The language of an unprefixed URL is chosen by a Pages Function (`functions/_middleware.ts` → `i18n/redirect.ts`): crawlers are never redirected, then the `NEXT_LOCALE` cookie, then `Accept-Language` on a first visit (one 307 redirect, `Vary: Accept-Language, Cookie`, `Cache-Control: private, no-store`). Prefixed URLs are never redirected. The rules are in `i18n/detect.ts` with unit tests. `next dev` serves English unprefixed through a rewrite, without the redirect.
- After an automatic redirect, the URL carries `#lang-auto` so `LanguageSuggestion` shows once. A fragment keeps static pages cacheable and needs no extra cookie.
- `LanguageSwitcher` renders plain links (crawlable, works without JavaScript); with JavaScript it also saves the choice in `NEXT_LOCALE`.
- Missing translations fall back to English at runtime (`i18n/messages.ts`); `pnpm i18n:check` catches them in CI.

## Theme

`lib/theme.ts` holds an inline script that applies the saved theme (or the system one) before the first paint, so there is no flash. Tailwind's `dark:` variant follows the `dark` class on `<html>`.

## RTL

Use logical utilities (`ms-*`, `pe-*`, `start-*`, `text-start`…). ESLint rejects `ml-*`, `pr-*`, `left-*` and friends. Wrap file names, sizes and numbers in `<bdi>`.

## Tests

- Unit (Vitest): `i18n/*.test.ts`, `lib/*.test.ts`, run by `pnpm test` at the root.
- E2E (Playwright, `e2e/`): `pnpm build && pnpm test:e2e`, against `out/` served like Cloudflare Pages (`scripts/pages-serve.ts`, also `pnpm start`). Covers language detection, crawlers, the language button, RTL overflow, the theme and axe accessibility checks (WCAG 2.2 AA) in light and dark mode, on desktop and mobile.
- Lighthouse (SEO 100, accessibility and best practices ≥ 95 on the main page types): `NEXT_PUBLIC_ENV=production pnpm build && pnpm lighthouse` (a staging build is noindex, so it cannot score 100). Reports go to `.lighthouseci/`; CI runs it in the `lighthouse` job.

## Converter state

- `lib/store.ts`: Zustand store for the queue (items, rejected files). Every way in (drop, click, paste, folder) calls `addFiles`.
- `lib/inspect.ts`: reads the first bytes of each file and runs `detect()` from `@imgalchemy/formats`; the extension is only a hint.
- Thumbnails are object URLs for formats the browser may show (JPG, PNG, WebP, GIF, AVIF, BMP, SVG, ICO, plus HEIC and TIFF in Safari); they are revoked when files are removed. When the browser can't show one, the card shows the format chip.

## Local codecs

- `lib/engine/local/codecs.ts` (in the worker): browser decoder first, then our decoders, all loaded on first use: jSquash JPEG/PNG/WebP/AVIF, JPEG XL (`@jsquash/jxl`, decoder only), TIFF (`utif2`, first page; the card says when a file has more pages). Encoders: native canvas, jSquash, `gifenc` (static GIF), and small BMP/ICO writers.
- HEIC is decoded by the browser itself (Safari on macOS and iOS), detected once with a 622-byte sample (`lib/engine/probe.ts`). Other browsers, JPEG XL output and animated GIF go to the cloud path.
- PSD (`lib/engine/local/psd.ts`): the flattened image, read by ag-psd. A file saved without it, or in Lab, duotone or multichannel, gets its own message. Embedded color profiles are not applied.
- Camera RAW (`lib/engine/local/raw.ts`): the largest JPEG preview in the file, found through its TIFF directories, CR3 boxes or RAF header, then by scanning for JPEG data when only a thumbnail is documented. Nothing is developed from the sensor data.
- Animated GIF input: only the first frame is converted, and the card says so.

## Cloud path (secure server)

- When the router says `cloud` (PDF, TGA…), or a HEIC that Safari
  refuses, the file waits for the `CloudNotice` (spec §5.1): Continue / Skip these files,
  remembered for the browser session (`sessionStorage`). Nothing is uploaded before that.
- `lib/cloud/client.ts` (loaded on demand): upload by XHR (real progress), job status over SSE
  with a polling fallback, download of the signed result, `DELETE` for "Delete from our server
  now". API base: `NEXT_PUBLIC_API_URL` (default `http://localhost:4000/v1`).
- Results come back into the queue like local ones (same names, same ZIP). API error codes are
  shown as translated messages; offline uploads retry when the device is back online.
- E2E: Playwright also starts the API (`apps/api/test/e2e-server.ts`: in-process queue, stand-in
  native tools) on :4000.

- Licenses of every codec: [`THIRD_PARTY_LICENSES.md`](../../THIRD_PARTY_LICENSES.md). Test fixtures are generated (see `e2e/fixtures/README.md`).
- `FileQueue` switches to a window virtualizer (`@tanstack/react-virtual`) above 50 files.

## Security headers (spec §11)

- `lib/security.ts` builds the headers that `next.config.ts` sends with every response: CSP, HSTS (staging and production only), `nosniff`, `Referrer-Policy`, `Permissions-Policy`, framing denied.
- The CSP only allows scripts from our origin (plus Google Tag Manager and Cloudflare Insights when analytics are configured). `'unsafe-inline'` stays in `script-src` because the pages are static and Next.js writes its RSC payload in inline scripts (nonces would force dynamic rendering). `'wasm-unsafe-eval'` is for the codecs. `connect-src` lists the API origin from `NEXT_PUBLIC_API_URL`.
- No `eval` in production code: Zod runs `jitless` (`lib/env.ts`). `e2e/security.spec.ts` fails on any CSP violation while converting on the device and on the server.

## Analytics and error reports (spec §15, §19.4)

- `lib/analytics.ts`: Google Analytics 4 when `NEXT_PUBLIC_GA_ID` is set. `gtag.js` is loaded only after the visitor accepts in `components/ConsentBanner.tsx` (answer in `localStorage`, `lib/consent.ts`, asked again after six months or from "Cookie settings" in the footer); refusing removes the `_ga` cookies. Google signals and ad personalization are off; page addresses lose their fragment and keep only `utm_*` parameters. Cloudflare Web Analytics (cookieless) runs when `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` is set. Their origins are added to the CSP only when configured.
- `lib/queueEvents.ts` turns queue changes into the spec §15 events (`file_added`, `convert_started`, `convert_done`, `convert_error`, `cloud_notice`); `image_download`, `zip_download`, `language_changed` and `pair_page_view` are sent where they happen. Properties are formats, counts, timings and codes, never file names.
- `lib/monitoring.ts`: Sentry for browser errors when `NEXT_PUBLIC_SENTRY_DSN` is set. Only a small listener ships with the page; `@sentry/browser` is imported on the first error. No breadcrumbs, no PII, file names scrubbed.
- `components/Telemetry.tsx` wires both in the layout.

## Cloud flag (v1 = device only)

- `NEXT_PUBLIC_CLOUD_ENABLED` (`lib/flags.ts`, default `false`). Off, the conversions that need the API (PDF and TGA input, JPEG XL output) end as "coming soon" on their card, server-only targets are listed disabled, no consent notice is shown, the API is never called and the CSP doesn't allow it.
- SEO with the flag off: pairs and hubs only the server handles (`isLive`, `isLiveHub` in `lib/seo/pairs.ts`) render a noindex "coming soon" page, without hreflang, and stay out of the sitemap, `llms.txt` and internal links. HEIC pages stay live with the `local` wording of `content/seo/<locale>/local.ts`.
- The legal pages use `local` section rewrites (`content/legal/<locale>.ts`) when the flag is off.
- Tests: unit tests cover both modes; the e2e suite reads the same variable (`e2e/flags.ts`), and CI runs it with the flag off (`ci`) and on (`e2e-cloud`).
