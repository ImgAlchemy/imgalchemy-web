import { Inter, JetBrains_Mono, Noto_Sans_Arabic } from 'next/font/google';

// Self-hosted by next/font at build time: no request to Google from the visitor's browser.
export const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
});

export const jetbrainsMono = JetBrains_Mono({
  preload: false,
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

/** Applied on /ar only; not preloaded, so other languages never download it. */
export const notoSansArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  variable: '--font-noto-arabic',
  display: 'swap',
  preload: false,
});
