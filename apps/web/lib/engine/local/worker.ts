/// <reference lib="webworker" />
import { type FormatId, getFormat } from '@imgalchemy/formats';
import { expose, transfer } from 'comlink';

import { EngineError, type WorkerResponse, type ConvertRequest } from '../types.ts';
import type { MetadataChoice } from './metadata/types.ts';
import { MAX_PIXELS, decode, decodeBitmap, encode, mimeOf } from './codecs.ts';
import { resizePixels } from './resize.ts';
import { encodeToSize } from './target-size.ts';

/**
 * Web Worker entry: file bytes → pixels → encoded bytes, off the main thread.
 * Pipeline: decode → resize (tool) → (background for JPG/BMP) → encode, possibly several times to
 * reach a target file size (compress tool).
 *
 * Errors come back as values: Comlink only keeps an Error's message, and the UI needs the code.
 */
/** Lossy outputs whose size the quality controls: the only ones a target size applies to. */
const SIZED_FORMATS = new Set<FormatId>(['jpg', 'webp', 'avif']);

/** Metadata code is only loaded by those who keep some. */
async function readMetadata(request: ConvertRequest, output: { width: number; height: number }) {
  const { options, from, input, metadataSource } = request;
  if (!options.metadata) return null;
  const metadata = await import('./metadata/index.ts');
  const selected = metadata.selectMetadata(
    metadataSource ?? input,
    from,
    options.metadata as MetadataChoice,
    output,
  );
  return { selected, add: metadata.addMetadata };
}

const api = {
  async convert(request: ConvertRequest): Promise<WorkerResponse> {
    try {
      const { input, from, to, engine, options, bitmap } = request;
      const decoded = bitmap
        ? { pixels: decodeBitmap(bitmap), pages: undefined, frames: undefined, preview: undefined }
        : await decode(input, from, getFormat(from).mime[0] ?? '');
      const { pages, frames, preview } = decoded;
      const pixels = resizePixels(decoded.pixels, options.resize, MAX_PIXELS);
      const { width, height } = pixels;
      const metadata = await readMetadata(request, { width, height });
      const selected = metadata?.selected;
      // The target size is for the whole file, metadata included.
      const maxBytes =
        typeof options.maxBytes === 'number'
          ? Math.max(1, options.maxBytes - (selected?.byteLength ?? 0))
          : 0;
      const sized =
        maxBytes > 0 && SIZED_FORMATS.has(to)
          ? await encodeToSize(
              (quality) => encode(pixels, to, engine, { ...options, quality, lossless: false }),
              maxBytes,
              typeof options.quality === 'number' ? options.quality : 100,
            )
          : null;
      const encoded = sized ? sized.output : await encode(pixels, to, engine, options);
      const tagged = selected ? metadata.add(encoded, to, selected, { width, height }) : null;
      const output = tagged ?? encoded;
      const result = {
        output,
        mime: mimeOf(to),
        width,
        height,
        pages,
        frames,
        preview,
        ...(sized?.missed ? { targetMissed: true } : {}),
        ...(metadata ? { kept: tagged && selected ? selected.kept : [] } : {}),
      };
      return transfer({ ok: true, result }, [output]);
    } catch (error) {
      if (error instanceof EngineError)
        return { ok: false, code: error.code, message: error.message };
      return {
        ok: false,
        code: 'INTERNAL',
        message: error instanceof Error ? error.message : String(error),
      };
    }
  },
};

export type WorkerApi = typeof api;

expose(api);
