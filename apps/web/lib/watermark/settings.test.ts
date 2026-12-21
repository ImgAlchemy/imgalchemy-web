import { describe, expect, it } from 'vitest';

import { DEFAULT_WATERMARK, cleanWatermark, isEmptyMark } from './settings.ts';

describe('watermark settings', () => {
  it('reads back what was saved', () => {
    const saved = { ...DEFAULT_WATERMARK, text: '© Léa', place: 'tiled', rotation: -45 } as const;
    expect(cleanWatermark(JSON.parse(JSON.stringify(saved)))).toEqual(saved);
  });

  it('falls back on anything unexpected', () => {
    expect(cleanWatermark(null)).toEqual(DEFAULT_WATERMARK);
    expect(
      cleanWatermark({ size: 900, opacity: 'x', color: 'url(x)', place: 'moon', text: 5 }),
    ).toEqual({ ...DEFAULT_WATERMARK, size: 100 });
  });

  it('knows when there is nothing to draw', () => {
    expect(isEmptyMark(DEFAULT_WATERMARK)).toBe(true);
    expect(isEmptyMark({ ...DEFAULT_WATERMARK, text: '  ' })).toBe(true);
    expect(isEmptyMark({ ...DEFAULT_WATERMARK, text: 'a' })).toBe(false);
    expect(isEmptyMark({ ...DEFAULT_WATERMARK, kind: 'logo', text: 'a' })).toBe(true);
    expect(isEmptyMark({ ...DEFAULT_WATERMARK, kind: 'logo', logo: 'id' })).toBe(false);
  });
});
