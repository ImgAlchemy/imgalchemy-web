import { FORMAT_IDS } from '@imgalchemy/formats';
import { canConvert } from 'imgalchemy';
import { describe, expect, it } from 'vitest';

import { planConversion } from './engine.ts';

describe('planConversion', () => {
  it('converts common pairs on the device', () => {
    expect(planConversion('png', 'webp', {})).toBe('local');
    expect(planConversion('heic', 'jpg', {})).toBe('local');
    expect(planConversion('raw', 'jpg', {})).toBe('local');
    expect(planConversion('gif', 'gif', { animated: true })).toBe('local');
    expect(planConversion('pdf', 'jpg', {})).toBe('local');
  });

  it('sends the others to the cloud', () => {
    expect(planConversion('png', 'jxl', {})).toBe('cloud');
    expect(planConversion('tga', 'png', {})).toBe('cloud');
  });

  it('agrees with the library on every pair', () => {
    for (const from of FORMAT_IDS) {
      // Drawn by the browser: the library says no in Node.
      if (from === 'svg') continue;
      for (const to of FORMAT_IDS) {
        expect(planConversion(from, to, {}) === 'local', `${from} to ${to}`).toBe(
          canConvert(from, to) === true,
        );
      }
    }
  });
});
