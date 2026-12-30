import type { ConvertOptions, FormatId } from '@imgalchemy/formats';
import {
  type ConvertResult,
  type ConvertOptions as LibraryOptions,
  createConverter,
} from 'imgalchemy';

/**
 * Conversions on the device, by the `imgalchemy` library. Only ever imported on demand, so that
 * the landing page loads none of it.
 */

/**
 * What only the device does: changes to the picture itself (crop, watermark and blur tools), and
 * the choice of a page.
 */
export type Edit = Pick<LibraryOptions, 'transform' | 'hide' | 'watermark' | 'page'>;

/** One worker per core but one, left to the page, and four at most (spec §7.2). */
export const WORKERS = Math.max(
  1,
  Math.min((globalThis.navigator?.hardwareConcurrency ?? 2) - 1, 4),
);

const converter = createConverter({ workers: WORKERS });

/** `options` are those of the format registry, as the settings panel edits them. */
export function convertLocally(
  file: Blob,
  from: FormatId,
  to: FormatId,
  { sizes, ...options }: ConvertOptions = {},
  edit: Edit = {},
  signal?: AbortSignal,
): Promise<ConvertResult> {
  return converter.convert(file, to, {
    ...(options as LibraryOptions),
    ...(typeof sizes === 'string' ? { sizes: sizes.split(',').map(Number) } : {}),
    ...edit,
    from,
    signal,
  });
}
