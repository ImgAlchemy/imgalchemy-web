import { it, expect } from 'vitest';
import { brushPoint, estimateSeconds } from './imageTools.ts';
it('maps display points to the full mask', () => {
  expect(
    brushPoint(110, 80, 400, 200, { left: 10, top: 30, width: 200, height: 100 } as DOMRect),
  ).toEqual({ x: 200, y: 100 });
});
it('accounts for partial tiles and model cost', () => {
  expect(estimateSeconds(225, 224, 'photo')).toBe(8);
  expect(estimateSeconds(225, 224, 'anime')).toBe(4);
});
