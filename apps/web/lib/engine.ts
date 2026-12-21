import { type ConvertOptions, type FormatId, route } from '@imgalchemy/formats';

/**
 * What the site does on the device and what it leaves to the server. The conversions themselves
 * are made by the `imgalchemy` library (lib/convert.ts), loaded with the first one: this file is
 * in the main bundle and must not import it.
 */

/** Inputs read on the device, in every browser. */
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

/** Outputs written on the device, in the order the target picker shows them. */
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

export const LOCAL_ENCODABLE: ReadonlySet<FormatId> = new Set(LOCAL_TARGETS);

/** Outputs metadata can be written to (the others have no standard place for it). */
export const METADATA_OUTPUTS: ReadonlySet<FormatId> = new Set(['jpg', 'png', 'webp', 'avif']);

/** `cloud`: needs our server. `pending`: planned on the device, but not there yet. */
export type Plan = 'local' | 'cloud' | 'pending' | 'impossible';

/** Where a file is converted. */
export function planConversion(from: FormatId, to: FormatId, options: ConvertOptions): Plan {
  const engine = route(from, to, options);
  if (engine === null) return 'impossible';
  if (engine === 'server') return 'cloud';
  return LOCAL_ENCODABLE.has(to) && LOCAL_DECODABLE.has(from) ? 'local' : 'pending';
}
