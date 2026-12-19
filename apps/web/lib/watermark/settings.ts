/** The nine places, row by row, then the whole image. Left and right are the image's own. */
export const PLACES = [
  'topLeft',
  'top',
  'topRight',
  'left',
  'center',
  'right',
  'bottomLeft',
  'bottom',
  'bottomRight',
] as const;
export type Place = (typeof PLACES)[number] | 'tiled';

/** Where the mark goes and how it looks, relative to the image: the same on a whole batch. */
export interface MarkLayout {
  place: Place;
  /** Width of the mark before it is turned, in % of the image's width. */
  size: number;
  /** Distance to the edges, or between tiles, in % of the image's short side. */
  margin: number;
  /** 1–100. */
  opacity: number;
  /** Degrees, clockwise. */
  rotation: number;
}

export const MARK_FONTS = ['sans', 'bold', 'mono'] as const;
export type MarkFont = (typeof MARK_FONTS)[number];

/** The watermark tool's settings. Plain data: compared and remembered as JSON. */
export interface WatermarkSpec extends MarkLayout {
  kind: 'text' | 'logo';
  text: string;
  font: MarkFont;
  /** "#rrggbb" */
  color: string;
  /** Identifies the logo in use (the file itself is in lib/watermark/logo.ts). */
  logo: string | null;
}

export const DEFAULT_WATERMARK: WatermarkSpec = {
  kind: 'text',
  text: '',
  font: 'bold',
  color: '#ffffff',
  logo: null,
  place: 'bottomRight',
  size: 30,
  margin: 3,
  opacity: 60,
  rotation: 0,
};

/** Slider limits, also applied to what storage holds. */
export const MARK_LIMITS = {
  size: [5, 100],
  margin: [0, 25],
  opacity: [5, 100],
  rotation: [-180, 180],
} as const;

export const MAX_TEXT = 100;

/** Nothing to draw yet: no text typed, or no logo chosen. */
export const isEmptyMark = (spec: WatermarkSpec) =>
  spec.kind === 'text' ? spec.text.trim() === '' : spec.logo === null;

/** Settings read back from storage: anything unexpected falls back to the default. */
export function cleanWatermark(value: unknown): WatermarkSpec {
  const v = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>;
  const number = (key: keyof typeof MARK_LIMITS) => {
    const [min, max] = MARK_LIMITS[key];
    const n = v[key];
    return typeof n === 'number' && Number.isFinite(n)
      ? Math.min(max, Math.max(min, Math.round(n)))
      : DEFAULT_WATERMARK[key];
  };
  const places: readonly Place[] = [...PLACES, 'tiled'];
  return {
    kind: v.kind === 'logo' ? 'logo' : 'text',
    text: typeof v.text === 'string' ? v.text.slice(0, MAX_TEXT) : '',
    font: MARK_FONTS.find((f) => f === v.font) ?? DEFAULT_WATERMARK.font,
    color:
      typeof v.color === 'string' && /^#[0-9a-f]{6}$/i.test(v.color)
        ? v.color
        : DEFAULT_WATERMARK.color,
    logo: typeof v.logo === 'string' ? v.logo : null,
    place: places.find((p) => p === v.place) ?? DEFAULT_WATERMARK.place,
    size: number('size'),
    margin: number('margin'),
    opacity: number('opacity'),
    rotation: number('rotation'),
  };
}
