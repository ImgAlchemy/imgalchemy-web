import type { MetadataRoute } from 'next';

// Generated once at build time (static export, Cloudflare Pages).
export const dynamic = 'force-static';

/** Web app manifest: name, colors and the flask icons (any + maskable). */
export default function manifest(): MetadataRoute.Manifest & { share_target: object } {
  return {
    name: 'ImgAlchemy',
    short_name: 'ImgAlchemy',
    description: 'Turn any image into any format. Private, instant, free.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#6d28d9',
    shortcuts: [
      { name: 'Compress', url: '/compress' },
      { name: 'Resize', url: '/resize' },
    ],
    screenshots: [{ src: '/icons/converter.png', sizes: '390x844', type: 'image/png' }],
    share_target: {
      action: '/share',
      method: 'POST',
      enctype: 'multipart/form-data',
      params: { files: [{ name: 'images', accept: ['image/*'] }] },
    },
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
