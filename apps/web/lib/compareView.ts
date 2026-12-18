/**
 * Geometry of the comparison view: which part of the image is on screen, and how big. `scale` is
 * CSS pixels per pixel of the original image; `x` and `y` are the image's center, measured from
 * the center of the stage. Both images use the same view, so they always stay in sync.
 */
export interface Size {
  width: number;
  height: number;
}
export interface Point {
  x: number;
  y: number;
}
export interface View extends Point {
  scale: number;
}

export const MAX_SCALE = 4;
export const ZOOM_STEP = 1.5;

/** The scale showing the whole image; small images are not enlarged. */
export function fitScale(image: Size, stage: Size): number {
  if (!image.width || !image.height || !stage.width || !stage.height) return 1;
  return Math.min(1, stage.width / image.width, stage.height / image.height);
}

/** The image can't be pushed off the stage: centered when it fits, edge to edge otherwise. */
export function clampView(view: View, image: Size, stage: Size): View {
  const scale = Math.min(MAX_SCALE, Math.max(fitScale(image, stage), view.scale));
  const limit = (length: number, room: number) => Math.max(0, (length * scale - room) / 2);
  const clamp = (value: number, max: number) => Math.min(max, Math.max(-max, value)) || 0;
  return {
    scale,
    x: clamp(view.x, limit(image.width, stage.width)),
    y: clamp(view.y, limit(image.height, stage.height)),
  };
}

/** Zooms by `factor`, keeping the point under the pointer in place (`at`: from the center). */
export function zoomView(view: View, factor: number, at: Point, image: Size, stage: Size): View {
  const scale = Math.min(MAX_SCALE, Math.max(fitScale(image, stage), view.scale * factor));
  const ratio = scale / view.scale;
  return clampView(
    { scale, x: at.x - (at.x - view.x) * ratio, y: at.y - (at.y - view.y) * ratio },
    image,
    stage,
  );
}

/** Two fingers: zooms by how much they spread and follows their middle. */
export function pinchView(
  view: View,
  before: readonly [Point, Point],
  after: readonly [Point, Point],
  image: Size,
  stage: Size,
): View {
  const spread = ([a, b]: readonly [Point, Point]) => Math.hypot(a.x - b.x, a.y - b.y);
  const middle = ([a, b]: readonly [Point, Point]) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const from = middle(before);
  const to = middle(after);
  const moved = { ...view, x: view.x + to.x - from.x, y: view.y + to.y - from.y };
  return zoomView(moved, spread(after) / (spread(before) || 1), to, image, stage);
}
