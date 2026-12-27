import type { Area, HideMode } from 'imgalchemy/tools';

export { type Area, DEFAULT_HIDE, type HideSpec } from 'imgalchemy/tools';

export interface AreaPoint {
  x: number;
  y: number;
}

/** Smallest side: anything thinner can't be seen or grabbed. */
export const MIN_SIDE = 0.01;
/** What "Add an area" creates, for those who don't draw it. */
export const NEW_AREA: Area = { x: 0.35, y: 0.35, width: 0.3, height: 0.3 };

export type Corner = 'nw' | 'ne' | 'sw' | 'se';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** The area between two points, kept in the image; null when too small to be meant. */
export function areaBetween(a: AreaPoint, b: AreaPoint): Area | null {
  const x1 = clamp(Math.min(a.x, b.x), 0, 1);
  const x2 = clamp(Math.max(a.x, b.x), 0, 1);
  const y1 = clamp(Math.min(a.y, b.y), 0, 1);
  const y2 = clamp(Math.max(a.y, b.y), 0, 1);
  if (x2 - x1 < MIN_SIDE || y2 - y1 < MIN_SIDE) return null;
  return { x: x1, y: y1, width: x2 - x1, height: y2 - y1 };
}

/** Moves an area without changing its size; it stops at the edges. */
export const moveArea = (area: Area, dx: number, dy: number): Area => ({
  ...area,
  x: clamp(area.x + dx, 0, 1 - area.width),
  y: clamp(area.y + dy, 0, 1 - area.height),
});

/** Drags one corner; the opposite one stays in place. */
export function resizeArea(area: Area, corner: Corner, dx: number, dy: number): Area {
  let { x, y } = area;
  let right = x + area.width;
  let bottom = y + area.height;
  if (corner === 'nw' || corner === 'sw') x = clamp(x + dx, 0, right - MIN_SIDE);
  else right = clamp(right + dx, x + MIN_SIDE, 1);
  if (corner === 'nw' || corner === 'ne') y = clamp(y + dy, 0, bottom - MIN_SIDE);
  else bottom = clamp(bottom + dy, y + MIN_SIDE, 1);
  return { x, y, width: right - x, height: bottom - y };
}

export const HIDE_MODES = ['blur', 'pixelate', 'cover'] as const satisfies readonly HideMode[];
