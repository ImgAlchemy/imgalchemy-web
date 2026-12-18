import {
  type ConvertOptions,
  FORMAT_IDS,
  type FormatId,
  type OptionDef,
  defaultOptions,
  getFormat,
} from '@imgalchemy/formats';

import { METADATA_OUTPUTS } from './engine/capabilities.ts';
import type { MetadataChoice } from './engine/local/metadata/types.ts';

/**
 * Output settings (spec §8.3) as the settings panel edits them: one set of values per output
 * format, built from the registry's OptionDefs and remembered on the device.
 */

export type OptionValue = number | boolean | string;
export type FormatSettings = Partial<Record<string, OptionValue>>;
export type Settings = Partial<Record<FormatId, FormatSettings>>;

/**
 * Registry options this build can't honour on the device yet, so the panel doesn't offer
 * them: PNG palette quantization and compression level (no local encoder for them) and
 * 10-bit AVIF (server only, roadmap step 9).
 */
const NOT_LOCAL: Partial<Record<FormatId, readonly string[]>> = {
  png: ['compressionLevel', 'palette'],
  avif: ['bitDepth'],
};

/** What happens to the metadata of the source files (spec §8.3): one choice for every format. */
export interface MetadataSetting {
  keep: 'none' | MetadataChoice['keep'];
  /** Keep the GPS position and place names too: only ever with `all`. */
  location: boolean;
}

export const NO_METADATA: MetadataSetting = { keep: 'none', location: false };
export const METADATA_CHOICES = ['none', 'date', 'all'] as const;

/** Anything unexpected means "remove everything", and location needs `all`. */
export function sanitizeMetadata(raw: unknown): MetadataSetting {
  if (!raw || typeof raw !== 'object') return NO_METADATA;
  const { keep, location } = raw as Record<string, unknown>;
  if (keep !== 'date' && keep !== 'all') return NO_METADATA;
  return { keep, location: keep === 'all' && location === true };
}

/** The options the panel shows for this output format, in registry order. */
export function visibleOptions(format: FormatId): OptionDef[] {
  const hidden = NOT_LOCAL[format] ?? [];
  return getFormat(format).options.filter((def) => !hidden.includes(def.key));
}

/** Loop count, speed, dropped frames: only offered when a file of the list is animated. */
export const isAnimationOption = (def: OptionDef): boolean =>
  'animationOnly' in def && def.animationOnly === true;

const HEX_COLOR = /^#[0-9a-f]{6}$/i;

/** A valid value for this option, or undefined (wrong type, out of the choices…). */
export function sanitizeValue(def: OptionDef, value: unknown): OptionValue | undefined {
  switch (def.type) {
    case 'range': {
      if (typeof value !== 'number' || !Number.isFinite(value)) return undefined;
      const stepped = def.min + Math.round((value - def.min) / def.step) * def.step;
      return Math.min(def.max, Math.max(def.min, stepped));
    }
    case 'boolean':
      return typeof value === 'boolean' ? value : undefined;
    case 'select':
      return typeof value === 'string' && def.choices.includes(value) ? value : undefined;
    case 'color':
      return typeof value === 'string' && HEX_COLOR.test(value) ? value.toLowerCase() : undefined;
  }
}

/**
 * Settings read back from storage: unknown formats, unknown options and invalid values are
 * dropped, so an old or edited value can never reach the encoders.
 */
export function sanitizeSettings(raw: unknown): Settings {
  const settings: Settings = {};
  if (!raw || typeof raw !== 'object') return settings;
  for (const format of FORMAT_IDS) {
    const stored: unknown = (raw as Record<string, unknown>)[format];
    if (!stored || typeof stored !== 'object') continue;
    const values: FormatSettings = {};
    for (const def of visibleOptions(format)) {
      const value = sanitizeValue(def, (stored as Record<string, unknown>)[def.key]);
      if (value !== undefined) values[def.key] = value;
    }
    if (Object.keys(values).length > 0) settings[format] = values;
  }
  return settings;
}

/** The value in effect for one option: the user's, else the registry default. */
export function valueOf(def: OptionDef, values: FormatSettings | undefined): OptionValue {
  return sanitizeValue(def, values?.[def.key]) ?? def.default;
}

/** Options sent to the engine: registry defaults, then the user's values. */
export function optionsFor(format: FormatId, values: FormatSettings | undefined): ConvertOptions {
  const options = defaultOptions(format);
  for (const def of visibleOptions(format)) options[def.key] = valueOf(def, values);
  return options;
}

/** True when every visible option of this format is at its registry default. */
export function isDefault(format: FormatId, values: FormatSettings | undefined): boolean {
  return visibleOptions(format).every((def) => valueOf(def, values) === def.default);
}

/** One piece of the collapsed summary line ("Quality 82 · No metadata · White background"). */
export type SummaryPart =
  | { kind: 'value'; labelKey: string; value: string; valueKey?: string }
  | { kind: 'flag'; labelKey: string }
  | { kind: 'background'; color: string }
  | { kind: 'noMetadata' | 'keepDate' | 'keepAll' | 'keepLocation' };

/**
 * The summary line, in registry order: numbers and choices as "Label value", switches only
 * when on, the background color, and always what happens to the metadata.
 */
export function summaryParts(
  format: FormatId,
  values: FormatSettings | undefined,
  metadata: MetadataSetting = NO_METADATA,
): SummaryPart[] {
  const parts: SummaryPart[] = [];
  for (const def of visibleOptions(format)) {
    const value = valueOf(def, values);
    // Animation settings only matter to animated files: shown once changed.
    if (isAnimationOption(def) && value === def.default) continue;
    if (def.type === 'boolean') {
      if (value === true) parts.push({ kind: 'flag', labelKey: def.labelKey });
    } else if (def.type === 'color') {
      parts.push({ kind: 'background', color: String(value) });
    } else {
      const valueKey = choiceKey(def, value);
      parts.push({
        kind: 'value',
        labelKey: def.labelKey,
        value: choiceLabel(def, value),
        ...(valueKey ? { valueKey } : {}),
      });
    }
  }
  const { keep, location } = METADATA_OUTPUTS.has(format) ? metadata : NO_METADATA;
  parts.push({
    kind:
      keep === 'none'
        ? 'noMetadata'
        : keep === 'date'
          ? 'keepDate'
          : location
            ? 'keepLocation'
            : 'keepAll',
  });
  return parts;
}

/** How a choice reads in the UI: ICO sizes "16,32,48,256" → "16, 32, 48, 256 px". */
export function choiceLabel(def: OptionDef, value: OptionValue): string {
  if (def.key === 'sizes') return `${String(value).split(',').join(', ')} px`;
  if (def.key === 'speed') return `×${String(value)}`;
  return String(value);
}

/** Choices that are words, not numbers, read from the messages: PDF page sizes, loops. */
export function choiceKey(def: OptionDef, value: OptionValue): string | undefined {
  if (def.key === 'pageSize') return `options.pageSizes.${String(value)}`;
  if (def.key === 'loop' && !/^\d+$/.test(String(value))) return `options.loops.${String(value)}`;
  return undefined;
}
