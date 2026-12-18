export type Box = { x: number; y: number; w: number; h: number };
export function center(w: number, h: number, r: number) {
  const width = r ? Math.min(w, h * r) : w;
  const height = r ? Math.min(h, w / r) : h;
  return { x: (w - width) / 2, y: (h - height) / 2, w: width, h: height };
}
export function adjust(
  b: Box,
  W: number,
  H: number,
  x: number,
  y: number,
  resize: boolean,
  r: number,
  rtl = false,
): Box {
  if (resize && rtl) {
    const mirrored = adjust({ ...b, x: W - b.x - b.w }, W, H, -x, y, true, r);
    return { ...mirrored, x: W - mirrored.x - mirrored.w };
  }
  if (!resize)
    return {
      ...b,
      x: Math.max(0, Math.min(W - b.w, b.x + x)),
      y: Math.max(0, Math.min(H - b.h, b.y + y)),
    };
  const w = Math.min(
    W - b.x,
    r ? (H - b.y) * r : Infinity,
    Math.max(1, b.w + (r && Math.abs(y) > Math.abs(x) ? y * r : x)),
  );
  return { ...b, w, h: r ? w / r : Math.min(H - b.y, Math.max(1, b.h + y)) };
}
