import { readFile } from 'node:fs/promises';

import { describe, expect, it } from 'vitest';

import { tiffPages } from './tiffPages.ts';

/** Directories one after the other, from the values of their tags. `loop`: the last leads back. */
function tiff(directories: Array<Record<number, number[]>>, { little = true, loop = false } = {}) {
  const view = new DataView(new ArrayBuffer(4096));
  view.setUint16(0, little ? 0x4949 : 0x4d4d);
  view.setUint16(2, 42, little);
  view.setUint32(4, 8, little);
  let at = 8;
  let free = 2048;
  directories.forEach((tags, n) => {
    const entries = Object.entries(tags);
    view.setUint16(at, entries.length, little);
    entries.forEach(([tag, values], i) => {
      const entry = at + 2 + i * 12;
      view.setUint16(entry, Number(tag), little);
      view.setUint16(entry + 2, 4, little);
      view.setUint32(entry + 4, values.length, little);
      const inside = values.length === 1;
      if (!inside) view.setUint32(entry + 8, free, little);
      for (const value of values) {
        view.setUint32(inside ? entry + 8 : free, value, little);
        if (!inside) free += 4;
      }
    });
    at += 2 + entries.length * 12;
    const last = n === directories.length - 1;
    view.setUint32(at, last ? (loop ? 8 : 0) : at + 4, little);
    at += 4;
  });
  return new Blob([view.buffer]);
}

describe('tiffPages', () => {
  it.each([true, false])('counts the pages and their bytes (little endian: %s)', async (little) => {
    const file = tiff([{ 279: [100, 200] }, { 325: [50] }], { little });
    expect(await tiffPages(file)).toEqual([
      { number: 1, bytes: 300 },
      { number: 2, bytes: 50 },
    ]);
  });

  it('reads a real file', async () => {
    const bytes = await readFile(new URL('../e2e/fixtures/two-pages.tif', import.meta.url));
    const pages = await tiffPages(new Blob([new Uint8Array(bytes)]));
    expect(pages.map((page) => page.number)).toEqual([1, 2]);
    expect(pages.every((page) => page.bytes > 0)).toBe(true);
  });

  it('leaves out smaller copies and masks, and keeps the numbers of the others', async () => {
    const file = tiff([{ 254: [2] }, { 254: [1] }, { 254: [4] }, { 254: [2] }]);
    expect((await tiffPages(file)).map((page) => page.number)).toEqual([1, 4]);
  });

  it('counts the page that a file cut short no longer has', async () => {
    const file = tiff([{ 279: [10] }, { 279: [20] }]);
    expect(await tiffPages(file.slice(0, 30))).toEqual([
      { number: 1, bytes: 10 },
      { number: 2, bytes: 0 },
    ]);
    expect(await tiffPages(file.slice(0, 5))).toEqual([]);
  });

  it('stops when the pages lead back to each other', async () => {
    expect(await tiffPages(tiff([{ 279: [1] }, { 279: [1] }], { loop: true }))).toHaveLength(2);
  });
});
