import { it, expect } from 'vitest';
import { center, adjust } from './crop.ts';
it('centers a square and keeps constrained edits inside the image', () => {
  const b = center(100, 50, 1);
  expect(b.x).toBe(25);
  expect(adjust(b, 100, 50, -40, 5, false, 1).x).toBe(0);
  expect(adjust(b, 100, 50, 0, -10, true, 1).w).toBe(40);
});
