# Changelog

All notable changes to ImgAlchemy are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Fixes

- Cropping or rotating an animated GIF, WebP or PNG keeps its animation.
- Upscaled images no longer have darker edges.
- Rendering the pages of a PDF can be canceled.
- The background removal brush draws a continuous line, however fast it moves.
- Opened offline, the installed app starts in the language last used instead of English.

### Watermark and blur

- New `/watermark` page: a text or a logo (PNG, SVG…) on a whole batch, in one of nine places or
  over the whole image, sized relative to each image. The settings and the logo are remembered in
  the browser and never leave the device.
- New `/blur` page: rectangles drawn with the mouse, a finger or the keyboard are blurred,
  pixelated or covered in black. A file without any area is not converted, so it can't be mistaken
  for a finished one.
- Both work with every output format, the ZIP download and animations (every frame).

- Install the converter, reopen it offline and share images on Android.

- Add on-device background removal with mask editing and tiled 2× and 4× upscaling.
- Crop, rotate and flip batches in the browser.

### Animations

- Animated GIF, WebP and PNG (APNG) are converted with all their frames, timing and loop count,
  between these three formats and on the device. Other outputs keep the first frame, and the file
  card says which one happened. The result plays on the card.
- Settings for animated files: number of plays, speed from ×0.5 to ×2, and dropping every other
  frame. Resize and the target size work on animations; a GIF gets fewer colors, then fewer
  frames, until it fits.
- GIF output has optional dithering, and is exact when the image has few enough colors.
- New pages: `/optimize-gif` and `/apng-to-gif`.

### Converter

- Render selected PDF pages locally with PDF.js.
- Compare a converted image with its original, full screen: a divider to drag, zoom up to 400 %, and
  the quality of that file alone, with the new size and look right away.
- Add an image from a link: type or paste its address, and the browser downloads it straight from
  its site, never through a server of ours. When the site doesn't allow it, a message explains
  what to do instead.
- Keep the capture date, or all metadata except the location, in JPG, PNG, WebP and AVIF files.
  Everything is still removed by default, the location needs its own checkbox, and each file card
  lists what was kept.
- Photoshop files (PSD) are read on the device: the flattened image, with its transparency. A file
  saved without it gets a clear message instead of a blank picture.
- Camera RAW files (CR2, CR3, NEF, ARW, DNG, ORF, RAF, RW2) are converted on the device from the
  largest JPEG preview stored by the camera, turned the right way up. The file card says so and
  shows its size.
- The PSD to PNG, RAW, NEF, CR2 and DNG to JPG pages are live in the six languages.

## [1.2.0] - 2026-12-06

### Tools

- Compress to a target size (`/compress`): pick 50 KB to 2 MB, or any size, and each image gets
  the highest JPG, WebP or AVIF quality that fits. The file card says when even the lowest
  quality is too big.
- Resize (`/resize`): presets for Instagram posts and stories, product photos, Full HD and 4K, or
  any width and height, with fit inside, crop to fill or stretch, and no enlarging by default.
- Image to PDF: JPG, PNG and the other formats become a PDF on the device (fit to the image, A4
  or Letter, with a margin), and converted PDFs can be downloaded as one document.

### Formats

- HEIC and HEIF are read in every browser, not only in Safari (libheif, loaded only when needed).

### Pages and search

- Nine new conversion pages: JPG to PDF, PNG to PDF, SVG to JPG, GIF to PNG, ICO to PNG, WebP to
  AVIF, TIFF to PNG, BMP to PNG and JPG to ICO, in the six languages.
- A short answer and a FAQ on the home page and on the format hubs, with FAQ structured data.
- Contact page in the six languages.
- README with screenshots, a contributing guide and a code of conduct.

### Fixes

- The header no longer overflows small phones in German, Spanish and Portuguese.

## [1.1.0] - 2026-12-05

### Analytics and privacy

- Google Analytics 4 replaces Umami. It loads only after consent: a banner in the six languages,
  with Refuse as visible as Accept, an answer kept six months and "Cookie settings" in the
  footer. Refusing or withdrawing removes the `_ga` cookies. Google signals and ad
  personalization are off.
- Cookieless visit counts with Cloudflare Web Analytics.
- Events for conversions, errors, downloads (single image and ZIP) and language changes.
- Content security policy and privacy policy updated in the six languages.

## [1.0.0] - 2026-12-02

First public release, at https://imgalchemy.com.

### Converter

- Convert images in the browser, on your device: files are never uploaded.
- Drop, pick, paste or add a whole folder; hundreds of files at once, converted in parallel
  without freezing the page, with automatic conversion as soon as a format is chosen.
- Read JPG, PNG, WebP, AVIF, GIF (first frame), BMP, TIFF (first page), ICO, SVG, JPEG XL and
  HEIC (in Safari); write WebP, JPG, PNG, AVIF, GIF, ICO and BMP.
- Settings per output format (quality, lossless, effort, colors, background, icon sizes…), with a
  summary of what will be applied.
- Download one file or everything as a ZIP, with a renaming pattern and no duplicate names.
- Location, camera details and other metadata are removed from converted files.
- Formats that need a server (camera RAW, PSD, PDF, HEIC outside Safari, JPEG XL output) are
  shown as coming soon.

### Languages and accessibility

- English, French, Spanish, German, Portuguese and Arabic (right to left), with the browser
  language chosen automatically on a first visit and a language menu everywhere.
- Light and dark themes; keyboard navigation and WCAG 2.2 AA checks on every page type.

### Guides and search

- 20 conversion pages (such as HEIC to JPG), 6 "convert to" pages and 15 format guides, written
  in the 6 languages, with answers, steps, comparisons and FAQs.
- Sitemap, structured data, Open Graph images and `llms.txt`.

### Privacy and security

- Privacy policy, terms of use and legal notice in the 6 languages.
- One functional cookie (the language chosen with the menu), no tracking cookie, no cookie
  banner.
- Optional audience measurement without cookies or personal data (Umami), and optional error
  reports, both off unless configured.
- Strict security headers (content security policy, HSTS) and a security policy for reporting
  vulnerabilities.

### Under the hood

- Static site on Cloudflare Pages; the conversion API (Fastify, sharp, libvips, LibRaw, PDFium,
  ImageMagick) is ready in this repository for v2, behind `NEXT_PUBLIC_CLOUD_ENABLED`.

[1.2.0]: https://github.com/ibrahim-ih/imgalchemy/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/ibrahim-ih/imgalchemy/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/ibrahim-ih/imgalchemy/releases/tag/v1.0.0
