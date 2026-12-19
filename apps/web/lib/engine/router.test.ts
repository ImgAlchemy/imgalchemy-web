import { describe, expect, it } from 'vitest';

import { poolSize } from './pool.ts';
import { planConversion } from './router.ts';

describe('planConversion', () => {
  it('runs common pairs locally', () => {
    expect(planConversion('png', 'webp', {})).toEqual({ kind: 'local', engine: 'native' });
    expect(planConversion('jpg', 'avif', {})).toEqual({ kind: 'local', engine: 'wasm' });
    expect(planConversion('png', 'jpg', { progressive: true })).toEqual({
      kind: 'local',
      engine: 'wasm',
    });
  });

  it('decodes JPEG XL and writes static GIF on the device, the rest goes to the server', () => {
    expect(planConversion('jxl', 'jpg', {})).toEqual({ kind: 'local', engine: 'wasm' });
    expect(planConversion('png', 'gif', {})).toEqual({ kind: 'local', engine: 'wasm' });
    expect(planConversion('png', 'jxl', {})).toEqual({ kind: 'cloud' });
    expect(planConversion('gif', 'gif', { animated: true })).toEqual({
      kind: 'local',
      engine: 'wasm',
    });
    expect(planConversion('psd', 'png', {})).toEqual({ kind: 'local', engine: 'wasm' });
    expect(planConversion('raw', 'jpg', {})).toEqual({ kind: 'local', engine: 'wasm' });
  });

  it('reads TIFF and HEIC in every browser', () => {
    expect(planConversion('tiff', 'png', {})).toEqual({ kind: 'local', engine: 'wasm' });
    expect(planConversion('heic', 'jpg', {})).toEqual({ kind: 'local', engine: 'native' });
    expect(planConversion('heic', 'webp', { lossless: true })).toEqual({
      kind: 'local',
      engine: 'wasm',
    });
  });

  it('writes PDF on the device from any image the browser reads', () => {
    expect(planConversion('jpg', 'pdf', {})).toEqual({ kind: 'local', engine: 'wasm' });
    expect(planConversion('svg', 'pdf', {})).toEqual({ kind: 'local', engine: 'wasm' });
    expect(planConversion('pdf', 'jpg', {})).toEqual({ kind: 'local', engine: 'wasm' });
  });

  it('sends server-only pairs to the cloud', () => {
    expect(planConversion('tga', 'png', {})).toEqual({ kind: 'cloud' });
  });
});

describe('poolSize', () => {
  it('leaves a core for the UI and caps at 4', () => {
    expect(poolSize(1)).toBe(1);
    expect(poolSize(2)).toBe(1);
    expect(poolSize(4)).toBe(3);
    expect(poolSize(16)).toBe(4);
  });
});
