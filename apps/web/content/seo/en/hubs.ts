import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-12-05';

export const hubs: SeoContent['hubs'] = {
  jpg: {
    title: 'Convert to JPG — Free Online JPG Converter',
    description:
      'Convert HEIC, WebP, PNG, AVIF, RAW, PSD and more to JPG for free. Most conversions run on your device, with no upload.',
    answer:
      'To convert any image to JPG, drop it on ImgAlchemy: HEIC, WebP, PNG, AVIF, TIFF and many more become JPGs that open everywhere, for free and without sign-up.',
    faq: [
      {
        q: 'What JPG quality should I choose?',
        a: 'The default of 82 keeps photos sharp at a reasonable size. Go up to 90 or more for printing, or down to about 70 for images that only need to load fast.',
      },
      {
        q: 'What happens to transparency when converting to JPG?',
        a: 'JPG cannot store transparency, so transparent areas are filled with a background color: white by default, and you can pick another one in the settings.',
      },
      {
        q: 'What is a progressive JPG?',
        a: 'A progressive JPG appears blurry first, then sharpens as it loads, which feels faster on slow connections. ImgAlchemy saves progressive JPGs by default.',
      },
      {
        q: 'Does saving a JPG again lose quality?',
        a: 'Yes, a little each time, because JPG compression throws detail away. Whenever you can, convert from the original file rather than from an earlier JPG.',
      },
    ],
    updated: UPDATED,
  },
  png: {
    title: 'Convert to PNG — Free Online PNG Converter',
    description:
      'Convert JPG, WebP, AVIF, HEIC, SVG and PSD to lossless PNG with transparency, free. Most conversions stay in your browser.',
    answer:
      'To convert an image to PNG, drop it on ImgAlchemy and download a lossless PNG that keeps transparency, for free and in most cases without any upload.',
    faq: [
      {
        q: 'Is converting to PNG lossless?',
        a: 'PNG itself never drops detail, so the file keeps exactly the pixels it was made from. A JPG that was already compressed does not get its lost detail back, though.',
      },
      {
        q: 'Why is my PNG bigger than the original?',
        a: 'PNG compresses without loss, so a photo takes more space than in JPG, WebP or AVIF. For photos, PNG is mostly worth it when you plan to edit them further.',
      },
      {
        q: 'What does Optimize with OxiPNG do?',
        a: 'It runs an extra pass that finds a smaller way to store the same pixels. The image does not change at all, only the file gets lighter, at the cost of a slower conversion.',
      },
      {
        q: 'Does PNG keep transparent backgrounds?',
        a: 'Yes. Transparent and semi-transparent areas of WebP, AVIF, SVG or ICO images stay transparent in the PNG, soft edges included.',
      },
    ],
    updated: UPDATED,
  },
  webp: {
    title: 'Convert to WebP — Free Online WebP Converter',
    description:
      'Convert JPG, PNG and GIF to WebP for faster websites, free and in your browser. Lossy or lossless, with transparency.',
    answer:
      'To convert images to WebP, drop your JPG, PNG or GIF files on ImgAlchemy and download lighter WebP versions, made in your browser, for free.',
    faq: [
      {
        q: 'Should I pick lossy or lossless WebP?',
        a: 'Lossy WebP suits photos and makes much smaller files. Lossless suits logos, screenshots and flat graphics, where every pixel has to stay exactly the same.',
      },
      {
        q: 'What WebP quality is best for a website?',
        a: 'The default of 80 works well for most photos. Between 70 and 85 the difference is rarely visible, while the files get noticeably lighter.',
      },
      {
        q: 'Do all browsers display WebP?',
        a: 'Yes. Every current browser shows WebP, Safari included since 2020, so you can use it on any website without a fallback.',
      },
      {
        q: 'What does the WebP effort setting change?',
        a: 'Effort goes from 0 to 6: higher values take longer but find a smaller file at the same quality. The default of 4 is a good compromise.',
      },
    ],
    updated: UPDATED,
  },
  avif: {
    title: 'Convert to AVIF — Free Online AVIF Converter',
    description:
      'Convert JPG and PNG to AVIF, the very efficient AV1 image format, free and in your browser. Quality and speed settings.',
    answer:
      'To convert images to AVIF, drop your JPG or PNG files on ImgAlchemy and download AVIF versions that are often half the size, encoded on your device for free.',
    faq: [
      {
        q: 'Why does converting to AVIF take longer?',
        a: 'AVIF compression is demanding, and your own device does all the work. Lower the effort setting to speed it up, at the cost of slightly larger files.',
      },
      {
        q: 'What AVIF quality should I use?',
        a: 'AVIF looks good at lower numbers than JPG: the default of 60 often looks as good as a JPG around 80, in a much smaller file.',
      },
      {
        q: 'Can every browser show AVIF images?',
        a: 'All current versions of Chrome, Edge, Firefox and Safari display AVIF. Some older apps and devices still cannot, so keep a JPG copy for them.',
      },
      {
        q: 'Is AVIF better than WebP?',
        a: 'AVIF usually gives smaller files at the same visual quality, while WebP encodes faster and opens in more older software. Both keep transparency.',
      },
    ],
    updated: UPDATED,
  },
  gif: {
    title: 'Convert to GIF — Free Online GIF Converter',
    description:
      'Convert WebP, PNG and JPG images to GIF for apps that require it. Free, in your browser, with color count control.',
    answer:
      'To convert an image to GIF, drop it on ImgAlchemy, choose how many colors to keep and download the GIF, created in your browser for free.',
    faq: [
      {
        q: 'Can I make an animated GIF here?',
        a: 'Yes, from another animation: an animated WebP or PNG becomes an animated GIF with the same frames and timing. Joining separate photos into an animation is not possible yet.',
      },
      {
        q: 'How many colors can a GIF have?',
        a: 'At most 256. You can lower the number in the settings, down to 2, to make the file smaller, which works well for simple graphics.',
      },
      {
        q: 'Why do photos look grainy as GIF?',
        a: 'With only 256 colors, smooth gradients turn into visible bands or grain. For photos, JPG or WebP give a much better result.',
      },
      {
        q: 'Does GIF keep transparency?',
        a: 'Partly. A GIF pixel is either fully transparent or fully opaque, so soft shadows and smooth edges become hard edges.',
      },
    ],
    updated: '2026-12-18',
  },
  jxl: {
    title: 'Convert to JPEG XL — Free JXL Converter',
    description:
      'Convert JPG and PNG to JPEG XL (.jxl) for smaller modern files. Free, encoded on our secure server, deleted within an hour.',
    answer:
      'To convert images to JPEG XL, drop them on ImgAlchemy and agree to use our secure server, which encodes the .jxl files and deletes everything within an hour.',
    updated: UPDATED,
  },
  ico: {
    title: 'Convert to ICO — Free Favicon Maker',
    description:
      'Create ICO favicons with 16, 32, 48 and 256 px sizes from PNG, JPG or SVG, free and in your browser.',
    answer:
      'To make an ICO icon, drop a square image on ImgAlchemy and download an .ico file containing 16, 32, 48 and 256-pixel sizes, created in your browser for free.',
    faq: [
      {
        q: 'Which sizes should a favicon contain?',
        a: '16 and 32 pixels for browser tabs, 48 for Windows shortcuts and 256 for high-resolution screens. ImgAlchemy includes all four by default.',
      },
      {
        q: 'Does my image need to be square?',
        a: 'No. A rectangular image is centered in a transparent square without being stretched, but a square image of at least 256 pixels gives the sharpest icon.',
      },
      {
        q: 'How do I add a favicon to my website?',
        a: 'Name the file favicon.ico and put it at the root of your site, where browsers look for it. You can also point to it from the page head with a link rel="icon" tag.',
      },
      {
        q: 'Does an ICO file keep transparency?',
        a: 'Yes. Every size is stored as a PNG inside the icon, so transparent areas stay transparent and the icon blends into any tab color.',
      },
    ],
    updated: UPDATED,
  },
};
