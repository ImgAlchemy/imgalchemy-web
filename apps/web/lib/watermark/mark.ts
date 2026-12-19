import { currentLogo, loadLogo } from './logo.ts';
import type { WatermarkSpec } from './settings.ts';

/** Long side of the drawn mark: sharp on a large photo, light enough for a whole batch. */
const MAX_SIDE = 2048;
const MAX_FONT_PX = 320;
/** An SVG has no pixels of its own. */
const SVG_SIDE = 1600;

const RTL = /^[^A-Za-z\u00C0-\u024F]*[\u0590-\u08FF]/;

/** The site's own fonts (lib/fonts.ts), by their CSS variables: nothing else is downloaded. */
function fontFor(font: WatermarkSpec['font'], px: number): string {
  const style = getComputedStyle(document.documentElement);
  const family = (name: string) => style.getPropertyValue(name).trim();
  const families = [
    family(font === 'mono' ? '--font-jetbrains-mono' : '--font-inter'),
    family('--font-noto-arabic'),
    font === 'mono' ? 'monospace' : 'sans-serif',
  ].filter(Boolean);
  return `${font === 'bold' ? 700 : 500} ${px}px ${families.join(', ')}`;
}

async function drawText(spec: WatermarkSpec): Promise<ImageBitmap> {
  const text = spec.text.trim();
  await document.fonts.load(fontFor(spec.font, 100), text).catch(() => undefined);
  const measure = new OffscreenCanvas(1, 1).getContext('2d');
  if (!measure) throw new Error('No 2D canvas context available.');
  const prepare = (ctx: OffscreenCanvasRenderingContext2D, px: number) => {
    ctx.font = fontFor(spec.font, px);
    ctx.textAlign = 'left';
    ctx.direction = RTL.test(text) ? 'rtl' : 'ltr';
    return ctx.measureText(text);
  };
  const probe = prepare(measure, 100);
  const wide = probe.actualBoundingBoxLeft + probe.actualBoundingBoxRight;
  const px = Math.min(MAX_FONT_PX, (100 * (MAX_SIDE - 8)) / Math.max(1, wide));
  const box = prepare(measure, px);
  // The ink only, so that margins are the same for every text.
  const width = Math.ceil(box.actualBoundingBoxLeft + box.actualBoundingBoxRight) + 4;
  const height = Math.ceil(box.actualBoundingBoxAscent + box.actualBoundingBoxDescent) + 4;
  const canvas = new OffscreenCanvas(Math.max(1, width), Math.max(1, height));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No 2D canvas context available.');
  prepare(ctx, px);
  ctx.fillStyle = spec.color;
  ctx.fillText(text, box.actualBoundingBoxLeft + 2, box.actualBoundingBoxAscent + 2);
  return canvas.transferToImageBitmap();
}

/** Decoded through an <img>, where the scripts and links of an SVG never run. */
export async function drawLogo(blob: Blob): Promise<ImageBitmap> {
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const width = img.naturalWidth || SVG_SIDE;
    const height = img.naturalHeight || width;
    const long = Math.max(width, height);
    const scale = blob.type === 'image/svg+xml' ? SVG_SIDE / long : Math.min(1, MAX_SIDE / long);
    const canvas = new OffscreenCanvas(
      Math.max(1, Math.round(width * scale)),
      Math.max(1, Math.round(height * scale)),
    );
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('No 2D canvas context available.');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.transferToImageBitmap();
  } finally {
    URL.revokeObjectURL(url);
  }
}

let last: { key: string; picture: Promise<ImageBitmap> } | null = null;

/** The mark as a picture, drawn once for a whole batch. */
export function markFor(spec: WatermarkSpec): Promise<ImageBitmap> {
  const key =
    spec.kind === 'text'
      ? JSON.stringify([spec.text, spec.font, spec.color])
      : `logo:${spec.logo ?? ''}`;
  if (last?.key !== key) {
    const picture =
      spec.kind === 'text'
        ? drawText(spec)
        : loadLogo().then(() => {
            const logo = currentLogo();
            if (!logo) throw new Error('No logo.');
            return drawLogo(logo.blob);
          });
    last = { key, picture };
    // A failure isn't remembered.
    picture.catch(() => {
      if (last?.picture === picture) last = null;
    });
  }
  return last.picture;
}
