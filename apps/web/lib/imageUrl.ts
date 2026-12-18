/**
 * The link to an image, from what the user typed or pasted; null when it isn't an http(s) URL.
 * Kept apart from fetchImage.ts, which is only loaded once a link is used.
 *
 * Links become https: the site is served over HTTPS, where browsers block http: downloads, and
 * the content security policy only allows https:.
 */
export function parseImageUrl(text: string): URL | null {
  const value = text.trim();
  if (!/^https?:\/\/\S+$/i.test(value)) return null;
  try {
    const url = new URL(value);
    // "https://user:password@host": fetch() refuses those.
    if (url.username || url.password) return null;
    if (url.protocol === 'http:') url.protocol = 'https:';
    return url;
  } catch {
    return null;
  }
}
