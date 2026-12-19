import type { ConvertOptions, FormatId } from '@imgalchemy/formats';

import type { Area, HideSpec } from '../areas.ts';
import type { MarkLayout } from '../watermark/settings.ts';
import type { KeptKind } from './local/metadata/types.ts';

/** Engines that run on the device. */
export type LocalEngine = 'native' | 'wasm';

/** Quarter turns, then flips, then a box to keep, in pixels of the turned picture. */
export interface Turn {
  angle: number;
  flipX: boolean;
  flipY: boolean;
  box: { x: number; y: number; w: number; h: number };
}

/** Changes to the picture itself, made on the device only (crop, watermark and blur tools). */
export interface Edit {
  turn?: Turn;
  /** Text or logo, already drawn. Transferred to the worker. */
  mark?: { picture: ImageBitmap; layout: MarkLayout };
  hide?: { areas: readonly Area[]; spec: HideSpec };
}

export interface ConvertRequest {
  /** Encoded input. Transferred to the worker (not copied). */
  input: ArrayBuffer;
  from: FormatId;
  to: FormatId;
  engine: LocalEngine;
  options: ConvertOptions;
  /** Pre-decoded image, for inputs only the main thread can decode (SVG). Transferred. */
  bitmap?: ImageBitmap;
  /** The encoded input again, when `bitmap` replaces it and its metadata is to be kept. */
  metadataSource?: ArrayBuffer;
  edit?: Edit;
}

export interface ConvertResult {
  output: ArrayBuffer;
  mime: string;
  width: number;
  height: number;
  /** Pages in the input when it has several (multi-page TIFF): only the first is converted. */
  pages?: number;
  /** Frames in an animated input (GIF, WebP, PNG): only the first is converted… */
  frames?: number;
  /** RAW: size of the camera's built-in JPEG preview, which is what was converted. */
  preview?: { width: number; height: number };
  /** …or the output is animated too: frames it has. */
  animatedFrames?: number;
  /** A target file size was asked for and even the lowest quality is above it. */
  targetMissed?: boolean;
  /** Metadata was to be kept: what the output really has (empty: the input had none). */
  kept?: KeptKind[];
}

/** Error codes shared with the API (section 9), so the UI translates both the same way. */
export type EngineErrorCode =
  | 'CORRUPT_FILE'
  | 'UNSUPPORTED_PAIR'
  | 'TOO_MANY_PIXELS'
  /** Too many frames for their size. */
  | 'ANIMATION_TOO_LARGE'
  | 'INTERNAL'
  /** PSD saved without its flattened image ("Maximize compatibility" off). */
  | 'NO_COMPOSITE'
  /** PSD in a color mode we don't read (Lab, duotone, multichannel). */
  | 'COLOR_MODE'
  /** RAW file without a built-in JPEG preview. */
  | 'NO_PREVIEW'
  /** This device can't read the file, our server can (HEIC the browser refuses). */
  | 'NEEDS_SERVER';

export class EngineError extends Error {
  constructor(
    readonly code: EngineErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'EngineError';
  }
}

export type WorkerResponse =
  { ok: true; result: ConvertResult } | { ok: false; code: EngineErrorCode; message: string };
