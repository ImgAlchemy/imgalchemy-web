import {
  ANIMATED_FORMATS,
  DETECT_BYTES,
  type FormatId,
  detect,
  formatFromExtension,
} from '@imgalchemy/formats';

import { mayBeAnimated } from './engine/local/animation/detect.ts';

/**
 * Formats a browser may show in an <img> (SVG in <img> never runs scripts). HEIC and TIFF only
 * show in Safari; elsewhere the <img> fails and the card falls back to the format chip.
 */
const DISPLAYABLE: ReadonlySet<FormatId> = new Set([
  'jpg',
  'png',
  'webp',
  'gif',
  'avif',
  'bmp',
  'svg',
  'ico',
  'heic',
  'tiff',
]);

/** Above this size, local conversion still works but may be slow on small devices (section 10). */
export const LARGE_FILE_BYTES = 200 * 1024 * 1024;

export type Inspection =
  | {
      ok: true;
      format: FormatId;
      /** Format the extension claims, when it differs from the real one ("Detected as PNG"). */
      claimed: FormatId | null;
      displayable: boolean;
      large: boolean;
      /** GIF, WebP or PNG with several frames. */
      animated: boolean;
    }
  | { ok: false; reason: 'unsupported' | 'empty' | 'unreadable' };

/**
 * WebP and PNG say so in their first bytes; in a GIF the second frame can be anywhere, so its
 * blocks are walked (no pixel is decoded).
 */
async function isAnimated(file: Blob, head: Uint8Array, format: FormatId): Promise<boolean> {
  if (format !== 'gif' || file.size <= head.length) return mayBeAnimated(head, format);
  if (file.size > LARGE_FILE_BYTES) return false;
  return file.arrayBuffer().then(
    (all) => mayBeAnimated(new Uint8Array(all), format),
    () => false,
  );
}

/** Reads the first bytes of a file and finds its real format (never trusts the extension). */
export async function inspectFile(file: Blob & { name: string }): Promise<Inspection> {
  if (file.size === 0) return { ok: false, reason: 'empty' };
  let head: Uint8Array;
  try {
    head = new Uint8Array(await file.slice(0, DETECT_BYTES).arrayBuffer());
  } catch {
    return { ok: false, reason: 'unreadable' };
  }
  const format = detect(head, file.name);
  if (!format) return { ok: false, reason: 'unsupported' };
  const fromName = formatFromExtension(file.name);
  return {
    ok: true,
    format,
    claimed: fromName && fromName !== format ? fromName : null,
    displayable: DISPLAYABLE.has(format),
    large: file.size > LARGE_FILE_BYTES,
    animated: ANIMATED_FORMATS.has(format) && (await isAnimated(file, head, format)),
  };
}
