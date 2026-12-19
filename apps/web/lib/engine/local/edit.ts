import type { Edit } from '../types.ts';
import { hideAreas } from './hide.ts';
import type { Pixels } from './pixels.ts';
import { turnPixels } from './turn.ts';
import { markPixels } from './watermark.ts';

/** What the crop, watermark and blur tools do to a picture (to every frame of an animation). */
export const editor =
  ({ turn, mark, hide }: Edit) =>
  (img: Pixels): Pixels => {
    // Hidden first: a mark over a hidden area stays sharp.
    const turned = turn ? turnPixels(img, turn) : img;
    const hidden = hide ? hideAreas(turned, hide.areas, hide.spec) : turned;
    return mark ? markPixels(hidden, mark.picture, mark.layout) : hidden;
  };
