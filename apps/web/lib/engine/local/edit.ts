import type { Edit } from '../types.ts';
import { hideAreas } from './hide.ts';
import type { Pixels } from './pixels.ts';
import { markPixels } from './watermark.ts';

/** What the watermark and blur tools do to a picture (to every frame of an animation). */
export const editor =
  ({ mark, hide }: Edit) =>
  (img: Pixels): Pixels => {
    // Hidden first: a mark over a hidden area stays sharp.
    const hidden = hide ? hideAreas(img, hide.areas, hide.spec) : img;
    return mark ? markPixels(hidden, mark.picture, mark.layout) : hidden;
  };
