<div align="center">

<img src="apps/web/app/icon.svg" alt="" width="72" height="72">

# ImgAlchemy

_Turn any image into any format. Private, instant, free._

**[imgalchemy.com](https://imgalchemy.com)**

[![CI](https://github.com/ImgAlchemy/imgalchemy-web/actions/workflows/ci.yml/badge.svg?branch=develop)](https://github.com/ImgAlchemy/imgalchemy-web/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/ImgAlchemy/imgalchemy-web)](https://github.com/ImgAlchemy/imgalchemy-web/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/converter-dark.png">
  <img src="docs/screenshots/converter-light.png" alt="ImgAlchemy converting a PNG, a TIFF, a JPEG and another PNG to WebP in the browser, each 71 to 82% smaller" width="800">
</picture>

</div>

ImgAlchemy converts images between formats right in your browser: HEIC, WebP, AVIF, PNG, JPG,
GIF, TIFF, BMP, SVG, ICO, JPEG XL and more. Files are converted on your device and never
uploaded. There is no account and no ads, and it is available in English, French, Spanish,
German, Portuguese and Arabic.

## Features

- **Private by design**: conversions run in Web Workers with WebAssembly codecs. Your images
  never leave your device.
- **Batch conversion**: drop, pick, paste or add a whole folder. Hundreds of files are converted
  in parallel without freezing the page, as soon as a format is chosen.
- **From a link**: paste the address of an image and the browser downloads it straight from its
  site. Sites that block cross-origin downloads (CORS) can't be read this way: save the image first.
- **Format lookup**: search [supported formats](https://imgalchemy.com/formats) by name or file
  extension to check read and write support.
- **Settings per format**: quality, lossless, effort, colors, background, icon sizes… with a
  summary of what will be applied and the size saved on each file.
- **Tools**: [compress to a target size](https://imgalchemy.com/compress) (such as 100 KB) and
  [resize](https://imgalchemy.com/resize) with a first-image size preview, a width and height swap button and presets for Instagram, Full HD and 4K.
- **Editing**: [crop](https://imgalchemy.com/crop), [rotate](https://imgalchemy.com/rotate),
  [watermark](https://imgalchemy.com/watermark) and [blur](https://imgalchemy.com/blur) a batch,
  with the mouse, a finger or the keyboard.
- **AI on your device**: [remove a background](https://imgalchemy.com/remove-background) or
  [upscale](https://imgalchemy.com/upscale) ×2 and ×4. The models run in the browser.
- **PDF pages to images**: choose the pages, the resolution and the background color.
- **Animations**: GIF, WebP and PNG keep their frames, and [heavy GIFs](https://imgalchemy.com/optimize-gif)
  get smaller.
- **Offline**: install it as an app and convert without a connection.
- **Comparison**: see a converted image next to its original, full screen, with a divider and zoom
  up to 400 %, and change the quality of that file alone.
- **Downloads**: compare total sizes before and after conversion, then download individual
  results or a ZIP of the files that are ready.
- **Batch renaming**: choose original names, numbered names or numbers alone, or type a custom
  pattern. Preview up to three output names, including duplicate suffixes, without reconverting.
- **Clean files**: location, camera details and other metadata are removed by default. You can
  choose to keep the capture date, or everything except the location, which has its own checkbox.
- **Six languages**, right-to-left Arabic included, light and dark themes, keyboard navigation
  and WCAG 2.2 AA checks.
- **Guides**: conversion pages (such as [HEIC to JPG](https://imgalchemy.com/heic-to-jpg)) and
  [format guides](https://imgalchemy.com/formats) in the six languages.

## Formats

| On your device | Formats                                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Read           | JPG, PNG, WebP, AVIF, GIF, BMP, TIFF (first page), ICO, SVG, JPEG XL, HEIC, PDF, PSD (flattened image), camera RAW (built-in preview) |
| Write          | WebP, JPG, PNG, AVIF, GIF, ICO, BMP, PDF                                                                                              |

PSD files need the flattened image Photoshop saves with “Maximize compatibility” (on by default).
Camera RAW files (CR2, CR3, NEF, ARW, DNG, ORF, RAF, RW2) are converted from the largest JPEG
preview stored by the camera, not developed from the sensor data; the file card shows its size.

Formats that need a server (JPEG XL output) are shown as coming soon. The conversion API that handles them is in this repository (`apps/api`) and is
switched off for now (`NEXT_PUBLIC_CLOUD_ENABLED=false`).

## Privacy

Images are processed in the browser only. Audience measurement uses Cloudflare Web Analytics
(no cookies) and, only if you accept it in the consent banner, Google Analytics 4. Details in the
[privacy policy](https://imgalchemy.com/privacy).

## Contact and support

- Found a bug or want a format? [Open an issue](https://github.com/ImgAlchemy/imgalchemy-web/issues/new/choose).
- Security problem? Report it privately, as described in [SECURITY.md](./SECURITY.md).
- Anything else: [contact@imgalchemy.com](mailto:contact@imgalchemy.com) or the
  [contact page](https://imgalchemy.com/contact).

What changed in each version: [CHANGELOG.md](./CHANGELOG.md).

## For developers

### Stack

- **Web**: Next.js 16 (App Router, Turbopack, static export), React 19, Tailwind CSS 4, next-intl,
  the [imgalchemy](https://github.com/ImgAlchemy/imgalchemy) library for the conversions on the device
- **API**: Node.js 24 LTS, Fastify 5, zod 4, sharp
- **Shared**: `@imgalchemy/formats` (format registry, from the library), `packages/types` (API types), `packages/config` (TS, ESLint, Prettier)
- **Tooling**: TypeScript 6 (strict), pnpm 12 workspaces, ESLint 9, Prettier, Vitest, Playwright, Husky + commitlint
- **Hosting**: Cloudflare Pages

### The library

Until the `imgalchemy` packages are on npm, they come from the library's own repository, cloned
next to this one. Pack them once, and again after each change of the library, then run
`pnpm install` here:

```bash
cd ../imgalchemy && pnpm install && pnpm build && pnpm examples:pack
```

### Quick start

```bash
git clone https://github.com/ImgAlchemy/imgalchemy-web.git && cd imgalchemy-web
nvm use && corepack enable && pnpm install
cp .env.example .env
pnpm dev            # web → http://localhost:3000 · api → http://localhost:4000/v1/health
```

### Scripts

| Script                         | What it does                                                                        |
| ------------------------------ | ----------------------------------------------------------------------------------- |
| `pnpm dev`                     | Runs the web app (:3000) and the API (:4000) in watch mode                          |
| `pnpm build`                   | Builds every package (static site in `apps/web/out`, API bundle in `apps/api/dist`) |
| `pnpm lint`                    | ESLint on the whole repo (fails on warnings)                                        |
| `pnpm format` / `format:check` | Prettier write / check                                                              |
| `pnpm typecheck`               | `tsc --noEmit` in every package                                                     |
| `pnpm test`                    | Vitest unit and API integration tests                                               |
| `pnpm test:e2e`                | Playwright end-to-end tests (desktop and mobile Chrome), after a build              |
| `pnpm i18n:check`              | Same keys and arguments in the six languages, no unused key                         |

Deployment (Cloudflare Pages, static export): [`docs/deploy.md`](docs/deploy.md).

### Project structure

```
apps/
  web/        Next.js app
  api/        Fastify API (src/app.ts builds the app, src/server.ts listens)
packages/
  formats/    format registry, route() (local vs cloud) and detect() (magic bytes)
  types/      shared API types and error codes
  config/     tsconfig, ESLint and Prettier presets
docker/       API image (built and smoke-tested in CI)
docs/         deployment guide and screenshots
```

### Contributing

Contributions are welcome: read [CONTRIBUTING.md](./CONTRIBUTING.md) (Git Flow, Conventional
Commits, translations, checks) and the [code of conduct](./CODE_OF_CONDUCT.md).

### On-device image tools

Use /remove-background for transparent cutouts and brush corrections. Use /upscale for 2× and 4× enlargement with photo and illustration models. Pick one or more browser-readable images. Save each result before advancing. Outputs are limited to 8,000 pixels per side and 32 megapixels. Time estimates vary with the hardware.

Development and production builds fetch and verify the assets listed in apps/web/scripts/inference.mjs. Deploy the entire static export, including /inference/. The browser requests the runtime and selected model only after starting a job. WebGPU falls back to WASM. Model storage depends on browser cache availability.

### Offline use

Install from Chrome or use Add to Home Screen in iOS Safari. Open the converter and use each codec online first. Visited pages and loaded codecs remain available while browser storage lasts. Android supports sharing images into the installed app. iOS Safari requires picking the files manually.

## License

[MIT](./LICENSE). Third-party libraries and codecs: [THIRD_PARTY_LICENSES.md](./THIRD_PARTY_LICENSES.md).
