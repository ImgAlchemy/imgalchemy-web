import { describe, expect, it } from 'vitest';

import { LARGE_FILE_BYTES, inspectFile } from './inspect.ts';

const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0x0d];
const file = (bytes: number[], name: string) => new File([Uint8Array.from(bytes)], name);

describe('inspectFile', () => {
  it('finds the real format and whether the browser can show it', async () => {
    expect(await inspectFile(file(PNG, 'a.png'))).toEqual({
      ok: true,
      format: 'png',
      claimed: null,
      displayable: true,
      large: false,
      animated: false,
    });
  });

  it('tells animated files from still ones', async () => {
    const ascii = (text: string) => [...text].map((c) => c.charCodeAt(0));
    const image = [0x2c, 0, 0, 0, 0, 1, 0, 1, 0, 0, 2, 2, 0x44, 1, 0];
    // A long comment pushes the second frame past the bytes read for detection.
    const comment = [
      0x21,
      0xfe,
      ...Array.from({ length: 80 }, () => [255, ...ascii('x'.repeat(255))]).flat(),
      0,
    ];
    const gif = (...frames: number[][]) =>
      file([...ascii('GIF89a'), 1, 0, 1, 0, 0, 0, 0, ...frames.flat(), 0x3b], 'a.gif');
    expect(await inspectFile(gif(image, comment, image))).toMatchObject({ animated: true });
    expect(await inspectFile(gif(image, comment))).toMatchObject({ animated: false });
  });

  it('reports a lying extension', async () => {
    expect(await inspectFile(file(PNG, 'photo.jpg'))).toMatchObject({
      format: 'png',
      claimed: 'jpg',
    });
  });

  it('lets Safari try to show HEIC (other browsers fall back to the chip)', async () => {
    const heic = [0, 0, 0, 0x18, ...'ftypheic'.split('').map((c) => c.charCodeAt(0)), 0, 0, 0, 0];
    expect(await inspectFile(file(heic, 'IMG_0001.HEIC'))).toMatchObject({
      format: 'heic',
      displayable: true,
    });
  });

  it('rejects empty and unsupported files', async () => {
    expect(await inspectFile(file([], 'a.png'))).toEqual({ ok: false, reason: 'empty' });
    expect(await inspectFile(file([0x50, 0x4b, 3, 4, 0, 0], 'doc.docx'))).toEqual({
      ok: false,
      reason: 'unsupported',
    });
  });

  it('flags files above the local warning size', async () => {
    const big = {
      name: 'big.png',
      size: LARGE_FILE_BYTES + 1,
      slice: () => new Blob([Uint8Array.from(PNG)]),
    };
    expect(await inspectFile(big as unknown as File)).toMatchObject({ ok: true, large: true });
  });
});
