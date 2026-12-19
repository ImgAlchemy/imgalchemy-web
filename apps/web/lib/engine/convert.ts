import type { ConvertOptions, FormatId } from '@imgalchemy/formats';

import { WorkerPool } from './pool.ts';
import type { ConvertResult, Edit, LocalEngine } from './types.ts';

let pool: WorkerPool | null = null;

/** The shared pool, created on the first conversion so the landing page loads no worker. */
export function getPool(): WorkerPool {
  pool ??= new WorkerPool();
  return pool;
}

/**
 * SVG can only be rasterized on the main thread (no DOM in workers). It is drawn through an
 * <img>, where scripts never run and external resources are never loaded.
 */
async function rasterizeSvg(file: Blob): Promise<ImageBitmap> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    await img.decode();
    // SVGs without intrinsic size get a sensible default width.
    const width = img.naturalWidth || 1024;
    const height = img.naturalHeight || Math.round(width * 0.75);
    return await createImageBitmap(img, { resizeWidth: width, resizeHeight: height });
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function convertLocally(
  file: Blob,
  from: FormatId,
  to: FormatId,
  engine: LocalEngine,
  options: ConvertOptions,
  signal?: AbortSignal,
  edit?: Edit,
): Promise<ConvertResult> {
  const bitmap =
    from === 'svg'
      ? await rasterizeSvg(file)
      : // HEIC: Safari decodes it on the page (fast, rotation applied); everywhere else the
        // worker decodes the bytes with libheif (lib/engine/local/heic.ts).
        from === 'heic'
        ? await createImageBitmap(file).catch(() => undefined)
        : undefined;
  const input = bitmap ? new ArrayBuffer(0) : await file.arrayBuffer();
  // The decoded bitmap has no metadata: send the file too when some is kept (HEIC in Safari).
  const metadataSource =
    bitmap && options.metadata && from !== 'svg' ? await file.arrayBuffer() : undefined;
  return getPool().run({ input, from, to, engine, options, bitmap, metadataSource, edit }, signal);
}
