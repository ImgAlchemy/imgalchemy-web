import { constants } from 'node:fs';
import { access } from 'node:fs/promises';
import path from 'node:path';

import { type FormatId } from '@imgalchemy/formats';
import sharp from 'sharp';

import { MAGICK_INPUTS, MAGICK_OUTPUTS, type QuantizedOutput } from './external.ts';
import { type RunTool, hasTool } from './tools.ts';

/**
 * What this server's sharp/libvips build can really read and write. The prebuilt sharp binaries
 * have AVIF but no HEVC (HEIC) and no JPEG XL; the Docker image (roadmap step 10) uses a global
 * libvips with libheif + libjxl, and these checks pick that up without code changes.
 */
export interface Capabilities {
  decode: ReadonlySet<FormatId>;
  encode: ReadonlySet<FormatId>;
  /** Quantized outputs sharp can't do in this build, done by ImageMagick instead. */
  quantizeWithMagick: ReadonlySet<QuantizedOutput>;
}

/** A 64×48 HEIC (apps/web/e2e/fixtures/sunset.heic). */
const HEIC_SAMPLE = Buffer.from(
  'AAAAJGZ0eXBoZWljAAAAAG1pZjFNaVBybWlhZk1pSEJoZWljAAABhm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAHBpY3QAAAAAAAAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAAADnBpdG0AAAAAAAEAAAAjaWluZgAAAAAAAQAAABVpbmZlAgAAAAABAABodmMxAAAAAOZpcHJwAAAAxWlwY28AAAATY29scm5jbHgAAgACAAaAAAAADGNsbGkAywBAAAAAFGlzcGUAAAAAAAAAQAAAADAAAAAJaXJvdAAAAAAQcGl4aQAAAAADCAgIAAAAcWh2Y0MBA3AAAACwAAAAAAAe8AD8/fj4AAALA6AAAQAXQAEMAf//A3AAAAMAsAAAAwAAAwAecCShAAEAI0IBAQNwAAADALAAAAMAAAMAHqAUIEHBjE4h7kWVTcCAgYAgogABAAlEAcBhcshAUyQAAAAZaXBtYQAAAAAAAAABAAEGgQIDBYaEAAAAHmlsb2MAAAAARAAAAQABAAAAAQAAAboAAAC0AAAAAW1kYXQAAAAAAAAAxAAAALAoAa+j2IBGfgsqXiqnMcdTdgwD8FzIKwRUHn46hU52bgaKTKMyOrbdddHBcNu2SwClqlFduhzT+fzkGvrjOo9nrV+rpGcnWEUliThdm6+U7y+v76v/+8L//4UIQUC/0EUvB/Pf79RfDeHvdqqDrOCiTIgt3JF094A14uvp+iNCjpPC7ga+3o7zvaK01Yt2RzHwDyvd+bGe0ppg3RpgsoQmkupbscWAV6JSY/9oHHn/wA==',
  'base64',
);

const reads = (input: Buffer) =>
  sharp(input)
    .raw()
    .toBuffer()
    .then(
      () => true,
      () => false,
    );

/** sharp formats behind our ids. */
const SHARP_FORMAT: Partial<Record<FormatId, keyof typeof sharp.format>> = {
  jpg: 'jpeg',
  png: 'png',
  webp: 'webp',
  gif: 'gif',
  tiff: 'tiff',
  avif: 'heif',
  jxl: 'jxl',
  // Read with PDFium inside libvips (decision for step 10: no poppler). Never written.
  pdf: 'pdf',
};

/** True when an executable with this name is on the PATH (tools that have no --version). */
export async function onPath(name: string): Promise<boolean> {
  for (const dir of (process.env.PATH ?? '').split(path.delimiter).filter(Boolean)) {
    try {
      await access(path.join(dir, name), constants.X_OK);
      return true;
    } catch {
      // keep looking
    }
  }
  return false;
}

export async function detectCapabilities(
  run: RunTool,
  which: (name: string) => Promise<boolean> = onPath,
): Promise<Capabilities> {
  const decode = new Set<FormatId>();
  const encode = new Set<FormatId>();
  for (const [id, name] of Object.entries(SHARP_FORMAT) as Array<
    [FormatId, keyof typeof sharp.format]
  >) {
    const format = sharp.format[name];
    if (format?.input.buffer) decode.add(id);
    if (format?.output.buffer) encode.add(id);
  }
  // "heif" support can mean AV1 only: check that AVIF really round-trips.
  if (decode.has('avif') || encode.has('avif')) {
    const avif = await sharp({ create: { width: 2, height: 2, channels: 3, background: '#fff' } })
      .avif()
      .toBuffer()
      .catch(() => null);
    if (!avif) encode.delete('avif');
    if (!avif || !(await reads(avif))) decode.delete('avif');
  }
  if (await reads(HEIC_SAMPLE)) decode.add('heic');
  // Native tools (Docker image, step 10): ImageMagick 7 for PSD/BMP/ICO/TGA, LibRaw for RAW.
  const magick = await hasTool(run, 'magick', ['-version']);
  if (magick) {
    for (const f of MAGICK_INPUTS) decode.add(f);
    for (const f of MAGICK_OUTPUTS) encode.add(f);
  }
  // GIF and palette PNG need a quantizer in libvips (libimagequant, left out of the image).
  const quantizeWithMagick = new Set<QuantizedOutput>();
  const tiny = () => sharp({ create: { width: 2, height: 2, channels: 3, background: '#f00' } });
  const sharpGif = await tiny()
    .gif()
    .toBuffer()
    .then(
      () => true,
      () => false,
    );
  const sharpPalette = await tiny()
    .png({ palette: true })
    .toBuffer()
    .then(
      () => true,
      () => false,
    );
  if (!sharpGif) {
    encode.delete('gif');
    if (magick) {
      encode.add('gif');
      quantizeWithMagick.add('gif');
    }
  }
  if (!sharpPalette && magick) quantizeWithMagick.add('png-palette');
  if ((await which('dcraw_emu')) && (await which('raw-identify'))) decode.add('raw');
  // Never here: SVG input until it is sanitized (spec §11); HEIC output (no HEVC encoder in the
  // image, decision for step 10); PDF output (images → PDF comes later).
  encode.delete('pdf');
  return { decode, encode, quantizeWithMagick };
}
