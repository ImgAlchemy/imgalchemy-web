import type { ConvertOptions, FormatId } from '@imgalchemy/formats';

import { EngineError, type LocalEngine } from '../types.ts';
import { encodeBmp } from './bmp.ts';
import { encodeGif, gifFrameCount } from './gif.ts';
import { buildIco, parseIcoSizes } from './ico.ts';
import { type Pixels, flattenAlpha } from './pixels.ts';
import { decodeTiff } from './tiff.ts';

/**
 * Codec wrappers used inside the worker (spec §7.2). jSquash codecs are imported
 * on first use only, so a JPG → PNG conversion never downloads the AVIF encoder.
 */

/** Formats our worker can decode without the browser (wasm fallbacks). */
const WASM_DECODERS = {
  jpg: async (buf: ArrayBuffer) => (await import('@jsquash/jpeg/decode')).default(buf),
  png: async (buf: ArrayBuffer) => (await import('@jsquash/png/decode')).default(buf),
  webp: async (buf: ArrayBuffer) => (await import('@jsquash/webp/decode')).default(buf),
  avif: async (buf: ArrayBuffer) => (await import('@jsquash/avif/decode')).default(buf),
  // Decoder only (~307 KB gz, single-threaded), fetched the first time a .jxl is converted.
  jxl: async (buf: ArrayBuffer) => (await import('@jsquash/jxl/decode')).default(buf),
  // libheif + libde265 (~1.4 MB wasm), fetched the first time a HEIC file is converted outside
  // Safari, which decodes HEIC itself.
  heic: async (buf: ArrayBuffer) => (await import('./heic.ts')).decodeHeic(buf, MAX_PIXELS),
} satisfies Partial<Record<FormatId, (buf: ArrayBuffer) => Promise<ImageData | null>>>;

/** Above this, decoding could exhaust the device's memory (section 10: 100 MP warning). */
export const MAX_PIXELS = 268_435_456; // 16384²: canvas limit in most browsers

function canvasFor(width: number, height: number) {
  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new EngineError('INTERNAL', 'No 2D canvas context available.');
  return { canvas, ctx };
}

function bitmapToPixels(bitmap: ImageBitmap): Pixels {
  if (bitmap.width * bitmap.height > MAX_PIXELS) {
    throw new EngineError('TOO_MANY_PIXELS', `Image too large: ${bitmap.width}×${bitmap.height}.`);
  }
  const { ctx } = canvasFor(bitmap.width, bitmap.height);
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();
  return ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
}

export interface Decoded {
  pixels: Pixels;
  /** RAW: size of the camera's JPEG preview the pixels come from. */
  preview?: { width: number; height: number };
  /** Number of pages in the file, when the decoder knows (multi-page TIFF). */
  pages?: number;
  /** More than one frame (animated GIF): only the first one is kept. */
  frames?: number;
}

/**
 * Browser decoder first (fast, applies EXIF orientation), then our wasm decoder. TIFF goes the
 * other way round: utif2 gives the same result in every browser and counts the pages.
 */
export async function decode(input: ArrayBuffer, from: FormatId, mime: string): Promise<Decoded> {
  if (from === 'tiff') {
    try {
      return await decodeTiff(input, MAX_PIXELS);
    } catch (error) {
      if (error instanceof EngineError && error.code === 'TOO_MANY_PIXELS') throw error;
      // e.g. a compression utif2 doesn't know: Safari may still read it.
      return { pixels: await decodeNative(input, from, mime) };
    }
  }
  if (from === 'psd') {
    const { decodePsd } = await import('./psd.ts');
    return { pixels: await decodePsd(input, MAX_PIXELS) };
  }
  if (from === 'raw') {
    const { findPreview, orient } = await import('./raw.ts');
    const found = findPreview(new Uint8Array(input));
    if (!found) throw new EngineError('NO_PREVIEW', 'No JPEG preview in this RAW file.');
    const jpeg = await decode(found.jpeg.slice().buffer, 'jpg', mimeOf('jpg'));
    const pixels = orient(jpeg.pixels, found.orientation);
    return { pixels, preview: { width: pixels.width, height: pixels.height } };
  }
  try {
    const pixels = await decodeNative(input, from, mime);
    if (from === 'gif') {
      const frames = gifFrameCount(new Uint8Array(input));
      return frames > 1 ? { pixels, frames } : { pixels };
    }
    return { pixels };
  } catch (error) {
    if (error instanceof EngineError && error.code === 'TOO_MANY_PIXELS') throw error;
    const wasm = (
      WASM_DECODERS as Partial<Record<FormatId, (b: ArrayBuffer) => Promise<ImageData | null>>>
    )[from];
    if (!wasm)
      throw new EngineError('CORRUPT_FILE', `The browser could not decode this ${from} file.`);
    const pixels = await wasm(input).catch((wasmError: unknown) => {
      if (wasmError instanceof EngineError && wasmError.code === 'TOO_MANY_PIXELS') throw wasmError;
      return null;
    });
    if (!pixels) throw new EngineError('CORRUPT_FILE', `Could not decode this ${from} file.`);
    return { pixels };
  }
}

async function decodeNative(input: ArrayBuffer, from: FormatId, mime: string): Promise<Pixels> {
  try {
    const bitmap = await createImageBitmap(new Blob([input], { type: mime }), {
      premultiplyAlpha: 'none',
      colorSpaceConversion: 'default',
    });
    return bitmapToPixels(bitmap);
  } catch (error) {
    if (error instanceof EngineError) throw error;
    throw new EngineError('CORRUPT_FILE', `The browser could not decode this ${from} file.`);
  }
}

export function decodeBitmap(bitmap: ImageBitmap): Pixels {
  return bitmapToPixels(bitmap);
}

const MIME: Partial<Record<FormatId, string>> = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  avif: 'image/avif',
  bmp: 'image/bmp',
  ico: 'image/x-icon',
  gif: 'image/gif',
  pdf: 'application/pdf',
};

export function mimeOf(format: FormatId): string {
  return MIME[format] ?? 'application/octet-stream';
}

/**
 * The browser's own encoder. Returns null when it can't write this type (Safari silently
 * writes PNG instead of WebP, for instance), so the caller falls back to our wasm encoder.
 */
async function nativeEncode(
  img: Pixels,
  type: string,
  quality?: number,
): Promise<ArrayBuffer | null> {
  const { canvas, ctx } = canvasFor(img.width, img.height);
  ctx.putImageData(new ImageData(img.data, img.width, img.height), 0, 0);
  const blob = await canvas.convertToBlob(
    quality === undefined ? { type } : { type, quality: quality / 100 },
  );
  return blob.type === type ? blob.arrayBuffer() : null;
}

/** JPEG quality inside PDFs: documents are read and printed, so detail matters more than size. */
const PDF_JPEG_QUALITY = 92;

const num = (value: unknown, fallback: number) =>
  typeof value === 'number' && Number.isFinite(value) ? value : fallback;

async function encodeIco(img: Pixels, options: ConvertOptions): Promise<ArrayBuffer> {
  const source = canvasFor(img.width, img.height);
  source.ctx.putImageData(new ImageData(img.data, img.width, img.height), 0, 0);
  const entries = await Promise.all(
    parseIcoSizes(options.sizes).map(async (size) => {
      // Fit the image in a transparent square, keeping its aspect ratio.
      const { canvas, ctx } = canvasFor(size, size);
      const scale = Math.min(size / img.width, size / img.height);
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(source.canvas, Math.floor((size - w) / 2), Math.floor((size - h) / 2), w, h);
      const png = new Uint8Array(
        await (await canvas.convertToBlob({ type: 'image/png' })).arrayBuffer(),
      );
      return { size, png };
    }),
  );
  return buildIco(entries).buffer;
}

export async function encode(
  img: Pixels,
  to: FormatId,
  engine: LocalEngine,
  options: ConvertOptions,
): Promise<ArrayBuffer> {
  switch (to) {
    case 'jpg': {
      flattenAlpha(img, options.background);
      const quality = num(options.quality, 82);
      const native = engine === 'native' ? await nativeEncode(img, 'image/jpeg', quality) : null;
      if (native) return native;
      const { default: mozjpeg } = await import('@jsquash/jpeg/encode');
      return mozjpeg(img as ImageData, { quality, progressive: options.progressive !== false });
    }
    case 'png': {
      if (options.palette === true) {
        throw new EngineError('UNSUPPORTED_PAIR', 'PNG palette quantization is not available yet.');
      }
      const png =
        (engine === 'native' ? await nativeEncode(img, 'image/png') : null) ??
        (await (await import('@jsquash/png/encode')).default(img as ImageData));
      if (options.optimize !== true) return png;
      const { default: optimise } = await import('./oxipng.ts');
      return optimise(png, { level: 2, interlace: false, optimiseAlpha: true });
    }
    case 'webp': {
      const quality = num(options.quality, 80);
      const native = engine === 'native' ? await nativeEncode(img, 'image/webp', quality) : null;
      if (native) return native;
      const { default: webp } = await import('@jsquash/webp/encode');
      return webp(img as ImageData, {
        quality,
        lossless: options.lossless === true ? 1 : 0,
        method: Math.min(6, Math.max(0, num(options.effort, 4))),
      });
    }
    case 'avif': {
      const { default: avif } = await import('./avif-encode.ts');
      return avif(img as ImageData, {
        quality: num(options.quality, 60),
        // libavif speed: 0 = slowest/best, 10 = fastest. Our "effort" goes the other way.
        speed: 10 - Math.min(9, Math.max(0, num(options.effort, 4))),
      });
    }
    case 'gif':
      return encodeGif(img, num(options.colors, 256));
    case 'bmp':
      flattenAlpha(img, options.background);
      return encodeBmp(img).buffer;
    case 'ico':
      return encodeIco(img, options);
    case 'pdf': {
      // A PDF page holds the image as a JPEG, so transparency goes on a white page.
      flattenAlpha(img, options.background);
      const jpeg =
        (await nativeEncode(img, 'image/jpeg', PDF_JPEG_QUALITY)) ??
        (await (
          await import('@jsquash/jpeg/encode')
        ).default(img as ImageData, {
          quality: PDF_JPEG_QUALITY,
        }));
      const { buildPdf } = await import('./pdf.ts');
      const size =
        options.pageSize === 'a4' || options.pageSize === 'letter' ? options.pageSize : 'fit';
      return buildPdf(new Uint8Array(jpeg), img.width, img.height, size, num(options.margin, 0))
        .buffer as ArrayBuffer;
    }
    default:
      throw new EngineError('UNSUPPORTED_PAIR', `No local encoder for ${to}.`);
  }
}
