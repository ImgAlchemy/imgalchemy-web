/** One page of a TIFF file: its number, from 1, and the size of its picture in the file. */
export interface TiffPage {
  number: number;
  bytes: number;
}

const NEW_SUBFILE_TYPE = 254;
/** Sizes of the strips, or of the tiles, that make the picture. */
const BYTE_COUNTS = [279, 325];
/** Bits of the subfile type: a smaller copy of another page, a transparency mask. */
const REDUCED = 1;
const MASK = 4;

/**
 * The pages of a TIFF file, without decoding them: only their directories are read, so a large
 * file is not loaded in memory. Smaller copies and masks are left out. A page that the file no
 * longer has is counted: converting it says that the file is damaged.
 */
export async function tiffPages(file: Blob): Promise<TiffPage[]> {
  const read = async (at: number, length: number) =>
    new DataView(await file.slice(at, at + length).arrayBuffer());
  const header = await read(0, 8);
  if (header.byteLength < 8) return [];
  const little = header.getUint16(0) === 0x4949;
  /** Whole numbers of a tag, written in its entry or elsewhere in the file. */
  const values = async (entry: DataView) => {
    const size = entry.getUint16(2, little) === 3 ? 2 : 4;
    const length = entry.getUint32(4, little) * size;
    const view =
      length <= 4
        ? new DataView(entry.buffer, entry.byteOffset + 8, length)
        : await read(entry.getUint32(8, little), length);
    return Array.from({ length: Math.floor(view.byteLength / size) }, (_, i) =>
      size === 2 ? view.getUint16(i * size, little) : view.getUint32(i * size, little),
    );
  };

  const pages: TiffPage[] = [];
  const seen = new Set<number>();
  let number = 0;
  // Each directory gives the place of the next one. Damaged files can go round in circles.
  for (let at = header.getUint32(4, little); at !== 0 && !seen.has(at);) {
    seen.add(at);
    number++;
    const start = await read(at, 2);
    const count = start.byteLength === 2 ? start.getUint16(0, little) : 0;
    const directory = await read(at + 2, count * 12 + 4);
    if (count === 0 || directory.byteLength < count * 12 + 4) {
      pages.push({ number, bytes: 0 });
      break;
    }
    let kind = 0;
    let bytes = 0;
    for (let i = 0; i < count; i++) {
      const entry = new DataView(directory.buffer, i * 12, 12);
      const tag = entry.getUint16(0, little);
      if (tag === NEW_SUBFILE_TYPE) kind = entry.getUint32(8, little);
      if (BYTE_COUNTS.includes(tag)) bytes = (await values(entry)).reduce((sum, n) => sum + n, 0);
    }
    if (!(kind & (REDUCED | MASK))) pages.push({ number, bytes: Math.min(bytes, file.size) });
    at = directory.getUint32(count * 12, little);
  }
  return pages;
}
