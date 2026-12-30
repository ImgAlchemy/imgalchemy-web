import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-11-30';

export const formats: SeoContent['formats'] = {
  jpg: {
    title: 'What is JPG? JPG vs JPEG explained',
    description:
      'What a JPG file is, why JPG and JPEG are the same format, how it compresses photos, and when to choose it over PNG, WebP or AVIF.',
    answer:
      'JPG, or JPEG, is the most widely supported image format, designed in 1992 for photographs. It uses lossy compression to keep files small and opens on every device.',
    body: [
      'JPEG divides the image into small blocks and discards the fine detail the eye notices least. At high quality settings the result is indistinguishable from the original, and the file is many times smaller than an uncompressed image. Push the compression too far and you see blocky artifacts and halos around sharp edges.',
      'Its strength is universality: cameras, phones, browsers, printers and every photo service accept it. Its limits are age-related: no transparency, no animation, 8 bits per channel, and each re-save loses a little more quality.',
      'Use JPG for photos you share, email, print or upload where compatibility matters. For websites, WebP or AVIF give smaller files; for graphics, text and screenshots, PNG stays sharper.',
    ],
    support: 'Every device, browser and app',
    size: 'Small for photos',
    updated: UPDATED,
  },
  png: {
    title: 'PNG: the lossless image format explained',
    description:
      'What PNG is, why it is lossless, how it handles transparency, and when it beats JPG, WebP or AVIF.',
    answer:
      'PNG is a lossless image format created in 1996. It keeps every pixel exactly, supports transparency, and is ideal for screenshots, logos and graphics.',
    body: [
      'PNG compresses images without discarding anything, using the same deflate algorithm as ZIP files. Flat colors, text and sharp edges compress very well, which is why screenshots and illustrations are often smaller as PNG than as JPG. Photos are the opposite: their natural noise is hard to compress without loss, so a photo as PNG is large.',
      'PNG supports full transparency with soft edges, works in every browser and editor, and does not degrade when you save it again, making it the standard working format for design and editing.',
      'Choose PNG for anything with text, lines or transparency, and as a master copy during editing. For photos on the web, WebP or AVIF are much lighter; for sharing photos, JPG is smaller.',
    ],
    support: 'Every device, browser and app',
    size: 'Large for photos, small for graphics',
    updated: UPDATED,
  },
  webp: {
    title: 'WebP: Google’s web image format explained',
    description:
      'WebP explained: lossy and lossless modes, transparency, animation, browser support, and how it compares with JPG and PNG.',
    answer:
      'WebP is an image format released by Google in 2010 for the web. It makes files about 25–35 % smaller than JPG and supports transparency and animation.',
    body: [
      'WebP has two modes. Lossy WebP, based on the VP8 video codec, competes with JPG and gives smaller files at similar quality. Lossless WebP competes with PNG, usually beating it by around a quarter. Both modes support transparency, and WebP can also hold animations, replacing GIF.',
      'Every current browser displays WebP, including Safari since version 14, which makes it a safe choice for websites. Outside browsers, support is good in recent systems but still missing in some older editors, office software and upload forms.',
      'Use WebP to publish images on websites and apps. For maximum compression on modern browsers, compare with AVIF; for files you send to people or print, keep a JPG or PNG copy.',
    ],
    support: 'All current browsers; most recent apps',
    size: 'Smaller than JPG and PNG',
    updated: UPDATED,
  },
  avif: {
    title: 'AVIF: the AV1 image format explained',
    description:
      'What AVIF is, why its files are so small, which browsers support it, and when to choose it over WebP or JPG.',
    answer:
      'AVIF is an image format based on the AV1 video codec, published in 2019. It often makes images about half the size of a JPG at similar quality.',
    body: [
      'AVIF comes from the Alliance for Open Media, whose members include Google, Apple, Microsoft, Mozilla and Netflix, and it is royalty-free. It handles smooth gradients and low bitrates particularly well, supports transparency, HDR and 10-bit color, and can store animations.',
      'Chrome, Edge, Firefox and Safari 16 and later display AVIF. Encoding is slower than JPG or WebP, which is why converters run it in the background, and support in desktop software is still catching up.',
      'Use AVIF for websites and apps where every kilobyte counts, ideally with a WebP or JPG fallback for older browsers. For editing and sharing, keep PNG or JPG versions.',
    ],
    support: 'Current browsers; limited in desktop apps',
    size: 'Very small',
    updated: UPDATED,
  },
  gif: {
    title: 'GIF: the animated image format explained',
    description:
      'GIF explained: 256 colors, simple transparency and animation, why files are heavy, and modern alternatives like WebP.',
    answer:
      'GIF is an image format from 1987 that supports simple animation and transparency but only 256 colors per frame. It is best known for short looping animations.',
    body: [
      'GIF uses a palette of at most 256 colors and lossless LZW compression. That suits logos, icons and simple drawings, but photos lose nuance and show banding. Transparency is all or nothing: a pixel is either fully transparent or fully opaque.',
      'Animated GIFs are everywhere in chat apps and on the web, yet they are inefficient: a few seconds of animation can weigh several megabytes. Animated WebP, AVIF and short videos look better and weigh far less.',
      'Use GIF when a platform requires it. Otherwise, convert still GIFs to PNG or WebP, and prefer modern formats for new animations.',
    ],
    support: 'Every browser and app',
    size: 'Often large',
    updated: UPDATED,
  },
  jxl: {
    title: 'JPEG XL (JXL): the next-generation JPEG',
    description:
      'JPEG XL explained: compression, lossless JPEG recompression, HDR, transparency, current browser support and when to use it.',
    answer:
      'JPEG XL (.jxl) is a modern image format standardized in 2022 as a successor to JPEG. It offers better compression, HDR and transparency.',
    body: [
      'JPEG XL covers both lossy and lossless compression, high bit depths, wide color gamuts, transparency and animation. A unique feature is lossless JPEG recompression: an existing JPEG can be stored about 20 % smaller and restored bit for bit.',
      'Support is uneven. Safari 17 and later display it and some cameras and editors save it, but Chrome and Edge do not display it at the moment, so it is not yet a safe web format on its own.',
      'Use JPEG XL for archives and workflows whose software supports it. For the web today, AVIF or WebP are the practical choices, and JPG remains the universal fallback.',
    ],
    support: 'Safari 17+, some apps',
    size: 'Very small',
    updated: UPDATED,
  },
  heic: {
    title: 'HEIC / HEIF: the iPhone photo format explained',
    description:
      'What HEIC is, why iPhones use it, why Windows struggles to open it, and how to convert HEIC photos to JPG.',
    answer:
      'HEIC is the photo format iPhones and iPads use by default since iOS 11 (2017). It is based on the HEVC codec and makes photos about half the size of JPGs.',
    body: [
      'HEIC is Apple’s name for HEIF images compressed with HEVC (H.265). Besides small files, the container can hold depth maps, Live Photos and image sequences, and it supports 10-bit color.',
      'Apple devices open HEIC natively, but outside that world support is patchy: Windows needs an extension, many websites reject HEIC uploads, and older apps cannot read it. HEVC is also covered by patents, which slows its adoption in browsers; only Safari displays HEIC.',
      'Keep HEIC on your devices to save space, and convert to JPG when you share, upload or archive photos for the long term. You can also set the iPhone camera to “Most Compatible” to shoot JPG directly.',
    ],
    support: 'Apple devices; limited elsewhere',
    size: 'Small',
    updated: UPDATED,
  },
  svg: {
    title: 'SVG: vector graphics for the web explained',
    description:
      'SVG explained: how vector images stay sharp at any size, when to use them, and how to turn SVG into PNG.',
    answer:
      'SVG is a vector image format based on XML. It describes shapes and text instead of pixels, so it stays sharp at any size.',
    body: [
      'An SVG file is text: paths, circles, gradients and fonts described in markup that browsers draw at whatever size is needed. That makes it ideal for logos, icons, charts and illustrations, which stay crisp on every screen and are often tiny.',
      'SVG is not suited to photos, and because it can contain scripts and links to external resources, many platforms refuse SVG uploads for security reasons. Social networks, email clients and office tools usually want a bitmap instead.',
      'Use SVG for interface graphics on the web. When a bitmap is required, convert it to PNG to keep transparency and sharp edges.',
    ],
    support: 'All browsers; limited in apps',
    size: 'Tiny for simple graphics',
    updated: UPDATED,
  },
  bmp: {
    title: 'BMP: the Windows bitmap format explained',
    description:
      'BMP explained: an uncompressed Windows image format, why its files are huge, and which format to convert it to.',
    answer:
      'BMP is the bitmap image format of Windows. It usually stores pixels without compression, so files are very large.',
    body: [
      'BMP appeared with early versions of Windows. A typical BMP stores each pixel as raw color values, which makes reading it trivial but files heavy: a full-HD screenshot is about 6 MB as BMP versus a few hundred kilobytes as PNG.',
      'It is still produced by some older software, industrial equipment and scientific tools, and Windows opens it everywhere, but it is a poor choice for sharing or the web.',
      'Convert BMP to PNG for screenshots and graphics, or to JPG for photos. Both are far smaller and universally supported.',
    ],
    support: 'Windows, most browsers',
    size: 'Very large',
    updated: UPDATED,
  },
  ico: {
    title: 'What is an ICO file? favicon.ico explained',
    description:
      'What an ICO file is, why one favicon.ico holds several sizes, and how to make a favicon from a PNG or JPG for free.',
    answer:
      'ICO is the Windows icon format. One .ico file holds several sizes of the same icon, which is why it is used for website favicons.',
    body: [
      'An ICO file is a small container of images, typically 16, 32, 48 and 256 pixels square. The system or browser picks the size that fits: a tab, a shortcut, the taskbar. Modern ICO files store each size as a PNG, keeping transparency.',
      'Websites have used favicon.ico at their root since the late 1990s, and browsers still request it automatically. Today many sites also declare PNG and SVG icons, but the ICO remains the most universal fallback.',
      'Create an ICO from a square PNG of at least 256×256 with a simple design; fine details vanish at 16 pixels.',
    ],
    support: 'Windows, every browser (favicons)',
    size: 'Small',
    updated: UPDATED,
  },
  tiff: {
    title: 'TIFF: the scanning and print format explained',
    description:
      'TIFF explained: lossless and high-bit-depth images for scanning and print, multi-page files, and how to convert TIFF to JPG.',
    answer:
      'TIFF is an image format from 1986 used for scanning, print and professional photography. It stores images at high quality, often without loss, in large files.',
    body: [
      'TIFF is flexible: it can be uncompressed or compressed with LZW, Deflate or JPEG, store 8 or 16 bits per channel, include several pages and carry rich metadata. That flexibility made it the reference format for scanners, publishers and photo archives.',
      'Browsers and phones generally cannot display TIFF, and files are heavy, which makes them awkward to share.',
      'Keep TIFF for archiving and professional printing, and convert to JPG or PNG to share, email or publish.',
    ],
    support: 'Pro and print software; not browsers',
    size: 'Large',
    updated: UPDATED,
  },
  tga: {
    title: 'TGA (Targa): the graphics format explained',
    description:
      'TGA explained: a simple raster format from the 1980s still used in games and 3D, and how to convert it.',
    answer:
      'TGA, or Targa, is a raster image format created in 1984. It is simple, supports transparency and is still used for game textures and 3D rendering.',
    body: [
      'TGA stores pixels uncompressed or with simple run-length compression, with an optional alpha channel. That simplicity made it popular in early graphics cards, video production and game engines, and some 3D and texture tools still use it.',
      'Browsers and most photo apps cannot open TGA files. Converting to PNG keeps the transparency and makes the image viewable anywhere.',
      'Convert TGA to PNG to share or publish, and keep the TGA when a game engine or tool requires it.',
    ],
    support: 'Game and 3D tools',
    size: 'Large',
    updated: UPDATED,
  },
  psd: {
    title: 'PSD: Photoshop documents explained',
    description:
      'What a PSD file contains, why it needs Photoshop or a compatible editor, and how to get a PNG out of it.',
    answer:
      'PSD is Adobe Photoshop’s native file format. It stores layers, masks, text and effects so the document stays editable.',
    body: [
      'A PSD keeps every element of a Photoshop document separately, which makes files large and specific to image editors. Photoshop also saves a flattened preview of the whole image inside the file when “Maximize compatibility” is enabled.',
      'Viewers and browsers cannot display PSD; editors such as Photopea, GIMP and Affinity Photo can open many PSD files.',
      'To share a design, convert the PSD to PNG, which keeps transparency, or to JPG for photos.',
    ],
    support: 'Photoshop and compatible editors',
    size: 'Large',
    updated: UPDATED,
  },
  raw: {
    title: 'Camera RAW files (NEF, CR2, ARW, DNG) explained',
    description:
      'What camera RAW files are, why photographers shoot RAW, and how to convert NEF, CR2, ARW or DNG to JPG.',
    answer:
      'A RAW file is the unprocessed data from a camera sensor. Each brand has its own RAW format, such as Nikon NEF, Canon CR2 and CR3, Sony ARW and Adobe DNG.',
    body: [
      'RAW files keep everything the sensor recorded, usually at 12 or 14 bits per channel, before white balance, sharpening and compression. That latitude lets photographers recover highlights and shadows and set colors precisely in a RAW editor.',
      'The price is size and compatibility: RAW files are large, the formats are mostly proprietary, and phones, browsers and websites cannot display them. They must be developed into a regular image first.',
      'Keep RAW files as your masters, and convert them to JPG to share, upload or print quickly.',
    ],
    support: 'RAW editors only',
    size: 'Very large',
    updated: UPDATED,
  },
  pdf: {
    title: 'PDF pages as images: what to know',
    description:
      'How PDF documents relate to images, when to turn a PDF page into a JPG or PNG, and what resolution to expect.',
    answer:
      'PDF is a document format created by Adobe in 1993 and standardized as ISO 32000. A page can mix text, vector graphics and images, and it can be rendered as a picture.',
    body: [
      'A PDF describes pages precisely so they look the same everywhere, embedding fonts and images. Text and vector drawings stay sharp at any zoom, unlike an image.',
      'Sometimes a picture of the page is what you need: a social media post, a slide, a thumbnail or a form that only accepts images. Rendering the page at a chosen resolution produces that image.',
      'Convert a PDF page to PNG for text and diagrams, or to JPG when the page is mostly photos.',
    ],
    support: 'Every device (as documents)',
    size: 'Varies',
    updated: UPDATED,
  },
};
