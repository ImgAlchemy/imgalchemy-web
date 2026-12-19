import type { SeoContent } from '@/lib/seo/content.ts';

/** Home page: answer-first paragraph and FAQ, under the converter. Device-only wording (v1). */
export const home: SeoContent['home'] = {
  howTitle: 'How to convert an image',
  answer:
    'To convert an image, drop it on the box above, pick the format you want and download the result. ImgAlchemy converts it in your browser for free, with no sign-up and no upload.',
  faq: [
    {
      q: 'Is ImgAlchemy really free?',
      a: 'Yes. There is no account, no watermark, no ads and no paid plan: you can convert as many images as your device can handle.',
    },
    {
      q: 'Are my images uploaded anywhere?',
      a: 'No. Every conversion offered here runs in your browser, on your own device, so your images are never sent to anyone.',
    },
    {
      q: 'Which image formats can I convert?',
      a: 'You can open JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, SVG, JPEG XL and HEIC files, and save them as JPG, PNG, WebP, AVIF, GIF, ICO or BMP.',
    },
    {
      q: 'Can I convert many images at once?',
      a: 'Yes. Drop a whole selection or even a folder, then download each file on its own or everything in a single ZIP.',
    },
    {
      q: 'Does it work on a phone?',
      a: 'Yes. ImgAlchemy works in any recent browser on iPhone, Android, Windows, Mac and Linux, with nothing to install.',
    },
    {
      q: 'What happens to the location and camera details of my photos?',
      a: 'They are removed by default, so converted files are safer to share. In Settings you can keep the capture date, or every detail except the location, which has its own separate checkbox.',
    },
  ],
};
