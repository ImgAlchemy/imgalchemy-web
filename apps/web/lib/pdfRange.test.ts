import { it, expect } from 'vitest';
import { pageNumbers } from './pdfRange.ts';
it('orders selected pages and rejects invalid intervals', () => {
  expect(pageNumbers('5, 1-3,2', 5)).toEqual([1, 2, 3, 5]);
  expect(pageNumbers('', 105)).toHaveLength(105);
  for (const text of ['3-1', '1,0', '2-99999999', 'abc'])
    expect(() => pageNumbers(text, 3)).toThrow();
});
