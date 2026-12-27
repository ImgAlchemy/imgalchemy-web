/** Small byte helpers to write test files. */

export type Bytes = Uint8Array<ArrayBuffer>;

const viewOf = (b: Uint8Array) => new DataView(b.buffer, b.byteOffset, b.byteLength);

export const fromAscii = (text: string): Bytes =>
  Uint8Array.from(text, (c) => c.charCodeAt(0) & 0xff);

export function concat(...parts: Uint8Array[]): Bytes {
  const out = new Uint8Array(parts.reduce((sum, p) => sum + p.length, 0));
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}

export function u16(value: number, little = false): Bytes {
  const out = new Uint8Array(2);
  viewOf(out).setUint16(0, value, little);
  return out;
}

export function u32(value: number, little = false): Bytes {
  const out = new Uint8Array(4);
  viewOf(out).setUint32(0, value, little);
  return out;
}
