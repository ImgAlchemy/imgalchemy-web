/// <reference lib="webworker" />
import { ANIMATED_FORMATS, type FormatId, getFormat } from '@imgalchemy/formats';
import { expose, transfer } from 'comlink';

import { EngineError, type WorkerResponse, type ConvertRequest } from '../types.ts';
import { mayBeAnimated } from './animation/detect.ts';
import type { MetadataChoice } from './metadata/types.ts';
import { MAX_PIXELS, decode, decodeBitmap, encode, mimeOf } from './codecs.ts';
import { colorSteps } from './gif.ts';
import { resizePixels } from './resize.ts';
import { encodeToSize } from './target-size.ts';

/**
 * Web Worker entry: file bytes → pixels → encoded bytes, off the main thread.
 * Pipeline: decode → resize (tool) → edit (watermark and blur tools) → (background for JPG/BMP) → encode, possibly several times to
 * reach a target file size (compress tool).
 *
 * Errors come back as values: Comlink only keeps an Error's message, and the UI needs the code.
 */
/** Lossy outputs whose size the quality controls: the only ones a target size applies to. */
const SIZED_FORMATS = new Set<FormatId>(['jpg', 'webp', 'avif']);

/** Null for a still image, whose code is then never loaded (checked on the file's first bytes). */
async function readAnimation(input: ArrayBuffer, from: FormatId) {
  if (!mayBeAnimated(new Uint8Array(input), from)) return null;
  const { openAnimation } = await import('./animation/index.ts');
  return openAnimation(input, from, async (file, format) => {
    const still = await decode(file.buffer, format, mimeOf(format));
    return still.pixels;
  });
}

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
      // Its code is only loaded by the tools that need it.
      const edit = request.edit && (await import('./edit.ts')).editor(request.edit);
      const animation = !bitmap && ANIMATED_FORMATS.has(from) && (await readAnimation(input, from));
      if (animation && ANIMATED_FORMATS.has(to)) {
        const { encodeAnimation } = await import('./animation/index.ts');
        // The target size is for the whole file, metadata included.
        const before = (await readMetadata(request, animation))?.selected?.byteLength ?? 0;
        const limit = typeof options.maxBytes === 'number' ? options.maxBytes : 0;
        const animated = await encodeAnimation(
          animation,
          to as 'gif' | 'webp' | 'png',
          limit > 0 ? { ...options, maxBytes: Math.max(1, limit - before) } : options,
          MAX_PIXELS,
          from === 'gif' ? input.byteLength : undefined,
          edit,
        );
        const { width, height } = animated;
        const metadata = await readMetadata(request, { width, height });
        const selected = metadata?.selected;
        const tagged = selected
          ? metadata.add(animated.output, to, selected, { width, height })
          : null;
        const output = tagged ?? animated.output;
        const result = {
          output,
          mime: mimeOf(to),
          width,
          height,
          animatedFrames: animated.frames,
          ...(animated.missed ? { targetMissed: true } : {}),
          ...(metadata ? { kept: tagged && selected ? selected.kept : [] } : {}),
        };
        return transfer({ ok: true, result }, [output]);
      }
      const decoded = bitmap
        ? { pixels: decodeBitmap(bitmap), pages: undefined, preview: undefined }
        : await decode(input, from, getFormat(from).mime[0] ?? '');
      const { pages, preview } = decoded;
      const frames = animation ? animation.delays.length : undefined;
      const resized = resizePixels(decoded.pixels, options.resize, MAX_PIXELS);
      const pixels = edit ? edit(resized) : resized;
      const { width, height } = pixels;
      const metadata = await readMetadata(request, { width, height });
      const selected = metadata?.selected;
      // The target size is for the whole file, metadata included.
      const maxBytes =
        typeof options.maxBytes === 'number'
          ? Math.max(1, options.maxBytes - (selected?.byteLength ?? 0))
          : 0;
      let sized =
        maxBytes > 0 && SIZED_FORMATS.has(to)
          ? await encodeToSize(
              (quality) => encode(pixels, to, engine, { ...options, quality, lossless: false }),
              maxBytes,
              typeof options.quality === 'number' ? options.quality : 100,
            )
          : null;
      if (to === 'gif' && maxBytes > 0) {
        // No quality to lower in a GIF: fewer colors instead.
        const start = typeof options.colors === 'number' ? options.colors : 256;
        // Dithering weighs a lot: only tried first.
        const tries = [[start, options.dithering !== false] as const].concat(
          colorSteps(start).map((colors) => [colors, false] as const),
        );
        for (const [colors, dithering] of tries) {
          const output = await encode(pixels, to, engine, { ...options, colors, dithering });
          const missed = output.byteLength > maxBytes;
          if (!sized || output.byteLength < sized.output.byteLength) {
            sized = { output, quality: colors, missed };
          }
          if (!missed) break;
        }
      }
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
