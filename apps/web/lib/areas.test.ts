import { describe, expect, it } from 'vitest';

import { MIN_SIDE, areaBetween, moveArea, resizeArea } from './areas.ts';

const AREA = { x: 0.2, y: 0.3, width: 0.4, height: 0.2 };

describe('areas', () => {
  it('draws from any corner and stays in the image', () => {
    expect(areaBetween({ x: 0.75, y: 0.5 }, { x: 0.25, y: 0.25 })).toEqual({
      x: 0.25,
      y: 0.25,
      width: 0.5,
      height: 0.25,
    });
    expect(areaBetween({ x: 0.5, y: 0.5 }, { x: 2, y: -1 })).toEqual({
      x: 0.5,
      y: 0,
      width: 0.5,
      height: 0.5,
    });
  });

  it('ignores a click or a line', () => {
    expect(areaBetween({ x: 0.5, y: 0.5 }, { x: 0.5, y: 0.5 })).toBeNull();
    expect(areaBetween({ x: 0.1, y: 0.5 }, { x: 0.9, y: 0.501 })).toBeNull();
  });

  it('keeps its size when it meets an edge', () => {
    const moved = moveArea(AREA, 1, -1);
    expect(moved).toMatchObject({ y: 0, width: 0.4, height: 0.2 });
    expect(moved.x).toBeCloseTo(0.6);
  });

  it('resizes from a corner, the opposite one in place', () => {
    const se = resizeArea(AREA, 'se', 0.1, 0.1);
    expect([se.x, se.y]).toEqual([0.2, 0.3]);
    expect(se.width).toBeCloseTo(0.5);
    const nw = resizeArea(AREA, 'nw', 5, 5);
    expect(nw.x + nw.width).toBeCloseTo(0.6);
    expect(nw.y + nw.height).toBeCloseTo(0.5);
    expect(nw.width).toBeCloseTo(MIN_SIDE);
    expect(nw.height).toBeCloseTo(MIN_SIDE);
  });
});
