import { type FormatId, formatFromSlug, getFormat, listFormats, route } from '@imgalchemy/formats';

import { LOCAL_DECODABLE, LOCAL_ENCODABLE } from '../engine/capabilities.ts';
import { CLOUD_ENABLED } from '../flags.ts';

/**
 * Priority pair pages (spec §12.1), in the spec's order, then the image → PDF pairs (Phase 2).
 */
export const PAIR_SLUGS = [
  'heic-to-jpg',
  'heic-to-png',
  'webp-to-jpg',
  'webp-to-png',
  'png-to-jpg',
  'jpg-to-png',
  'png-to-webp',
  'jpg-to-webp',
  'avif-to-jpg',
  'avif-to-png',
  'jpg-to-avif',
  'png-to-avif',
  'png-to-ico',
  'svg-to-png',
  'gif-to-webp',
  'webp-to-gif',
  'apng-to-gif',
  'jfif-to-jpg',
  'tiff-to-jpg',
  'bmp-to-jpg',
  'raw-to-jpg',
  'nef-to-jpg',
  'cr2-to-jpg',
  'dng-to-jpg',
  'psd-to-png',
  'pdf-to-jpg',
  'pdf-to-png',
  'jxl-to-jpg',
  'jpg-to-jxl',
  'jpg-to-pdf',
  'png-to-pdf',
  'svg-to-jpg',
  'gif-to-png',
  'ico-to-png',
  'webp-to-avif',
  'tiff-to-png',
  'bmp-to-png',
  'jpg-to-ico',
] as const;

export type PairSlug = (typeof PAIR_SLUGS)[number];

/** Where a pair is converted: on the device or on our server. */
export type PairWhere = 'device' | 'cloud';

export interface Pair {
  slug: PairSlug;
  from: FormatId;
  to: FormatId;
  /** As written in the slug and the page: "NEF", "JFIF", otherwise the format label. */
  fromLabel: string;
  toLabel: string;
  where: PairWhere;
}

/** "jpg" reads "JPG" (what people search), "nef" reads "NEF"; other ids keep their label. */
const labelOf = (slugPart: string, id: FormatId) =>
  slugPart === id && id !== 'jpg' ? getFormat(id).label : slugPart.toUpperCase();

export function whereFor(from: FormatId, to: FormatId): PairWhere {
  const engine = route(from, to);
  if (engine === null || engine === 'server' || !LOCAL_ENCODABLE.has(to)) return 'cloud';
  return LOCAL_DECODABLE.has(from) ? 'device' : 'cloud';
}

function parse(slug: PairSlug): Pair {
  const [fromPart = '', toPart = ''] = slug.split('-to-');
  const from = formatFromSlug(fromPart);
  const to = formatFromSlug(toPart);
  if (!from || !to) throw new Error(`Unknown formats in ${slug}`);
  return {
    slug,
    from,
    to,
    fromLabel: labelOf(fromPart, from),
    toLabel: labelOf(toPart, to),
    where: whereFor(from, to),
  };
}

export const PAIRS: readonly Pair[] = PAIR_SLUGS.map(parse);

export function findPair(slug: string): Pair | null {
  return PAIRS.find((p) => p.slug === slug) ?? null;
}

/**
 * A pair is live when this build can convert it: always with the cloud on; without it (v1),
 * only pairs the browser converts. HEIC is live: every browser converts it on the device.
 */
export const isLive = (pair: Pair, cloud = CLOUD_ENABLED) => cloud || pair.where !== 'cloud';

/** Indexable pairs: in the sitemap, hreflang, llms.txt and internal links. */
export const LIVE_PAIRS: readonly Pair[] = PAIRS.filter((p) => isLive(p));

/** Other live pairs with the same input or output, for "Related conversions". */
export function relatedPairs(pair: Pair, limit = 6): Pair[] {
  const same = (p: Pair) => p.slug !== pair.slug && (p.to === pair.to || p.from === pair.from);
  return LIVE_PAIRS.filter(same).slice(0, limit);
}

/** Hub pages `/convert/[format]`: popular outputs we can really write. */
export const HUB_FORMATS: readonly FormatId[] = listFormats()
  .filter((f) => f.seo.popularAsTarget && f.encode.length > 0 && f.id !== 'pdf')
  .map((f) => f.id);

/** A hub is live when the browser writes its format, or when the cloud is on. */
export const isLiveHub = (format: FormatId, cloud = CLOUD_ENABLED) =>
  cloud || LOCAL_ENCODABLE.has(format);

export const LIVE_HUBS: readonly FormatId[] = HUB_FORMATS.filter((f) => isLiveHub(f));

/** Format guides `/formats/[format]`: every format. */
export const GUIDE_FORMATS: readonly FormatId[] = listFormats().map((f) => f.id);
