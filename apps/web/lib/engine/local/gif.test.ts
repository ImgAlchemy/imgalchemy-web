import { describe, expect, it } from 'vitest';

import { gifFrameCount } from './animation/detect.ts';
import { encodeGif } from './gif.ts';

const pixels = (w: number, h: number, alphaAt = -1) => {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    data.set([(i * 37) % 256, (i * 11) % 256, 200, i === alphaAt ? 0 : 255], i * 4);
  }
  return { data, width: w, height: h };
};

/** Byte at `i` (0 past the end), so assertions stay simple without non-null assertions. */
const at = (bytes: Uint8Array, i: number) => bytes[i] ?? 0;

describe('encodeGif', () => {
  it('writes a single-frame GIF89a with the right size', async () => {
    const gif = new Uint8Array(await encodeGif(pixels(10, 6), 256));
    expect(String.fromCharCode(...gif.subarray(0, 6))).toBe('GIF89a');
    expect(at(gif, 6) | (at(gif, 7) << 8)).toBe(10);
    expect(at(gif, 8) | (at(gif, 9) << 8)).toBe(6);
    expect(gif.at(-1)).toBe(0x3b);
    expect(gifFrameCount(gif)).toBe(1);
  });

  it('limits the palette to the chosen number of colors', async () => {
    const gif = new Uint8Array(await encodeGif(pixels(16, 16), 4));
    // Global color table size: 2^(n+1) entries, at most 4 here.
    expect(2 ** ((at(gif, 10) & 0x07) + 1)).toBeLessThanOrEqual(4);
  });

  it('keeps 1-bit transparency', async () => {
    const gif = new Uint8Array(await encodeGif(pixels(4, 4, 0), 16));
    const gce = gif.indexOf(0xf9); // graphic control extension
    expect(gce).toBeGreaterThan(0);
    expect(at(gif, gce + 2) & 0x01).toBe(1); // transparent color flag
  });
});

describe('gifFrameCount', () => {
  /** Minimal GIF: header, 1×1 screen without color table, `frames` image blocks, trailer. */
  const gif = (frames: number) => {
    const head = [...'GIF89a'].map((c) => c.charCodeAt(0));
    const screen = [1, 0, 1, 0, 0, 0, 0];
    const gce = [0x21, 0xf9, 4, 0, 10, 0, 0, 0];
    const image = [0x2c, 0, 0, 0, 0, 1, 0, 1, 0, 0, 2, 2, 0x44, 0x01, 0];
    return Uint8Array.from([
      ...head,
      ...screen,
      ...Array.from({ length: frames }, () => [...gce, ...image]).flat(),
      0x3b,
    ]);
  };

  it('counts frames, up to the limit', () => {
    expect(gifFrameCount(gif(1))).toBe(1);
    expect(gifFrameCount(gif(3))).toBe(2);
    expect(gifFrameCount(gif(3), 10)).toBe(3);
  });

  it('ignores what is not a GIF', () => {
    expect(gifFrameCount(Uint8Array.from([0x89, 0x50, 0x4e, 0x47]))).toBe(0);
    // Cut in the middle of the second frame: the first one still counts.
    expect(gifFrameCount(gif(2).subarray(0, 40))).toBe(1);
  });
});
