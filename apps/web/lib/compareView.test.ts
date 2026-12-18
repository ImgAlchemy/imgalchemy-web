import { describe, expect, it } from 'vitest';

import { MAX_SCALE, clampView, fitScale, pinchView, zoomView } from './compareView.ts';

const image = { width: 4000, height: 2000 };
const stage = { width: 1000, height: 800 };
const center = { x: 0, y: 0 };

describe('comparison view geometry', () => {
  it('fits large images and never enlarges small ones', () => {
    expect(fitScale(image, stage)).toBe(0.25);
    expect(fitScale({ width: 64, height: 48 }, stage)).toBe(1);
    expect(fitScale({ width: 0, height: 0 }, stage)).toBe(1);
  });

  it('keeps the image on the stage', () => {
    expect(clampView({ scale: 0.01, x: 50, y: 50 }, image, stage)).toEqual({
      scale: 0.25,
      x: 0,
      y: 0,
    });
    expect(clampView({ scale: 1, x: 9999, y: -9999 }, image, stage)).toEqual({
      scale: 1,
      x: 1500,
      y: -600,
    });
  });

  it('zooms up to 400 %, around the pointer', () => {
    const fit = { scale: 0.25, ...center };
    expect(zoomView(fit, 100, center, image, stage).scale).toBe(MAX_SCALE);
    const at = { x: 200, y: 0 };
    const zoomed = zoomView(fit, 4, at, image, stage);
    // The image point under the pointer is the same before and after.
    expect((at.x - zoomed.x) / zoomed.scale).toBeCloseTo((at.x - fit.x) / fit.scale);
  });

  it('follows two fingers', () => {
    const start = { scale: 1, ...center };
    const next = pinchView(
      start,
      [
        { x: -50, y: 0 },
        { x: 50, y: 0 },
      ],
      [
        { x: -80, y: 10 },
        { x: 120, y: 10 },
      ],
      image,
      stage,
    );
    expect(next.scale).toBe(2);
    expect(next.x).toBeCloseTo(20);
    expect(next.y).toBeCloseTo(10);
  });
});
