import type { Page } from '@playwright/test';

export interface Frames {
  pictures: { width: number; height: number; data: number[] }[];
  /** Microseconds. */
  delays: (number | null)[];
}

/** The frames of an animated GIF, as the browser itself reads them. */
export function readFrames(page: Page, file: Uint8Array): Promise<Frames> {
  return page.evaluate(
    async (bytes) => {
      const decoder = new ImageDecoder({ data: Uint8Array.from(bytes), type: 'image/gif' });
      await Promise.all([decoder.tracks.ready, decoder.completed]);
      const frames: Frames = { pictures: [], delays: [] };
      for (let i = 0; i < (decoder.tracks.selectedTrack?.frameCount ?? 0); i++) {
        const { image } = await decoder.decode({ frameIndex: i });
        const { displayWidth: width, displayHeight: height, duration } = image;
        const ctx = new OffscreenCanvas(width, height).getContext('2d');
        if (!ctx) throw new Error('No canvas.');
        ctx.drawImage(image, 0, 0);
        image.close();
        frames.pictures.push({
          width,
          height,
          data: [...ctx.getImageData(0, 0, width, height).data],
        });
        frames.delays.push(duration);
      }
      return frames;
    },
    [...file],
  );
}
