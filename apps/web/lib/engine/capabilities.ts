import type { FormatId } from '@imgalchemy/formats';

/**
 * What this build of the local engine can do. Kept apart from the codecs so the main bundle
 * can read it without pulling any codec code.
 */

/**
 * Inputs the local engine reads in every browser (TIFF: utif2, JPEG XL: jSquash decoder, HEIC:
 * the browser in Safari, libheif elsewhere, PSD: the flattened image with ag-psd, RAW: the JPEG
 * preview the camera stores in the file).
 */
export const LOCAL_DECODABLE: ReadonlySet<FormatId> = new Set([
  'jpg',
  'png',
  'webp',
  'avif',
  'gif',
  'bmp',
  'ico',
  'svg',
  'tiff',
  'jxl',
  'heic',
  'psd',
  'raw',
  'pdf',
]);

/** Outputs the local engine writes today, in the order the target picker shows them. */
export const LOCAL_TARGETS = [
  'webp',
  'jpg',
  'png',
  'avif',
  'gif',
  'ico',
  'bmp',
  'pdf',
] as const satisfies readonly FormatId[];

/** Outputs metadata can be written to (the others have no standard place for it). */
export const METADATA_OUTPUTS: ReadonlySet<FormatId> = new Set(['jpg', 'png', 'webp', 'avif']);

export const LOCAL_ENCODABLE: ReadonlySet<FormatId> = new Set(LOCAL_TARGETS);
