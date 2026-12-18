import { FORMAT_IDS, type FormatId, type OptionDef, getFormat } from '@imgalchemy/formats';
import { describe, expect, it } from 'vitest';

import en from '../messages/en.json' with { type: 'json' };
import { LOCAL_TARGETS } from './engine/capabilities.ts';
import {
  choiceKey,
  choiceLabel,
  isDefault,
  optionsFor,
  sanitizeSettings,
  sanitizeValue,
  summaryParts,
  visibleOptions,
} from './settings.ts';

const def = (format: Parameters<typeof getFormat>[0], key: string): OptionDef => {
  const found = getFormat(format).options.find((d) => d.key === key);
  if (!found) throw new Error(`${format}.${key} missing`);
  return found;
};

describe('visibleOptions', () => {
  it('hides the options the device cannot honour yet', () => {
    expect(visibleOptions('png').map((d) => d.key)).toEqual([
      'optimize',
      'loop',
      'speed',
      'dropFrames',
    ]);
    expect(visibleOptions('avif').map((d) => d.key)).toEqual(['quality', 'effort']);
    expect(visibleOptions('jpg').map((d) => d.key)).toEqual([
      'quality',
      'progressive',
      'background',
    ]);
  });

  it('has a translated label for every option the panel can show', () => {
    const options: Record<string, unknown> = en.options;
    for (const format of LOCAL_TARGETS) {
      for (const option of visibleOptions(format)) {
        const key = option.labelKey.replace(/^options\./, '');
        expect(options[key], `${format}.${option.key}`).toBeTypeOf('string');
        if (option.type !== 'select') continue;
        for (const choice of option.choices) {
          const choiceLabelKey = choiceKey(option, choice);
          if (!choiceLabelKey) continue;
          const [, group, name] = choiceLabelKey.split('.');
          const labels = options[group ?? ''] as Record<string, string> | undefined;
          expect(labels?.[name ?? ''], choiceLabelKey).toBeTypeOf('string');
        }
      }
    }
  });
});

describe('sanitizeValue', () => {
  it('clamps ranges and snaps them to the step', () => {
    const quality = def('jpg', 'quality');
    expect(sanitizeValue(quality, 150)).toBe(100);
    expect(sanitizeValue(quality, -3)).toBe(1);
    expect(sanitizeValue(quality, 81.6)).toBe(82);
    expect(sanitizeValue(quality, Number.NaN)).toBeUndefined();
    expect(sanitizeValue(quality, '90')).toBeUndefined();
  });

  it('checks booleans, choices and colors', () => {
    expect(sanitizeValue(def('jpg', 'progressive'), false)).toBe(false);
    expect(sanitizeValue(def('jpg', 'progressive'), 'yes')).toBeUndefined();
    expect(sanitizeValue(def('ico', 'sizes'), '16,32')).toBe('16,32');
    expect(sanitizeValue(def('ico', 'sizes'), '1,2,3')).toBeUndefined();
    expect(sanitizeValue(def('jpg', 'background'), '#FFAA00')).toBe('#ffaa00');
    expect(sanitizeValue(def('jpg', 'background'), 'red')).toBeUndefined();
    expect(sanitizeValue(def('jpg', 'background'), '#fff')).toBeUndefined();
  });
});

describe('sanitizeSettings', () => {
  it('keeps valid values and drops everything else', () => {
    expect(
      sanitizeSettings({
        jpg: { quality: 70, progressive: 'no', unknown: 1 },
        png: { palette: true, optimize: true },
        nope: { quality: 50 },
        webp: 'not an object',
      }),
    ).toEqual({ jpg: { quality: 70 }, png: { optimize: true } });
  });

  it('survives junk', () => {
    expect(sanitizeSettings(null)).toEqual({});
    expect(sanitizeSettings('x')).toEqual({});
    expect(sanitizeSettings([1, 2])).toEqual({});
  });
});

describe('optionsFor', () => {
  it('starts from the registry defaults and applies the user values', () => {
    expect(optionsFor('jpg', undefined)).toMatchObject({
      quality: 82,
      progressive: true,
      background: '#ffffff',
      keepMetadata: false,
    });
    expect(optionsFor('webp', { quality: 50, lossless: true })).toMatchObject({
      quality: 50,
      lossless: true,
      effort: 4,
    });
  });

  it('never lets an invalid stored value through', () => {
    expect(optionsFor('avif', { quality: 500 }).quality).toBe(100);
  });

  it('gives every format its full set of options', () => {
    for (const format of FORMAT_IDS) {
      const options = optionsFor(format, undefined);
      for (const option of getFormat(format).options) expect(options).toHaveProperty(option.key);
    }
  });
});

describe('summaryParts', () => {
  it('describes the JPG defaults like the spec example', () => {
    expect(summaryParts('jpg', undefined)).toEqual([
      { kind: 'value', labelKey: 'options.quality', value: '82' },
      { kind: 'flag', labelKey: 'options.progressive' },
      { kind: 'background', color: '#ffffff' },
      { kind: 'noMetadata' },
    ]);
  });

  it('follows the user values and leaves switched-off options out', () => {
    expect(summaryParts('webp', { quality: 65, effort: 6 })).toEqual([
      { kind: 'value', labelKey: 'options.quality', value: '65' },
      { kind: 'value', labelKey: 'options.effort', value: '6' },
      { kind: 'noMetadata' },
    ]);
    expect(summaryParts('ico', { sizes: '16,32' })).toEqual([
      { kind: 'value', labelKey: 'options.icoSizes', value: '16, 32 px' },
      { kind: 'noMetadata' },
    ]);
  });

  it('says what is kept, for the formats that can hold it', () => {
    const last = (format: FormatId, keep: 'none' | 'date' | 'all', location = false) =>
      summaryParts(format, undefined, { keep, location }).at(-1)?.kind;
    expect(last('jpg', 'none')).toBe('noMetadata');
    expect(last('png', 'date')).toBe('keepDate');
    expect(last('avif', 'all')).toBe('keepAll');
    expect(last('webp', 'all', true)).toBe('keepLocation');
    expect(last('gif', 'all', true)).toBe('noMetadata');
  });
});

describe('helpers', () => {
  it('tells when a format is at its defaults', () => {
    expect(isDefault('jpg', undefined)).toBe(true);
    expect(isDefault('jpg', { quality: 82 })).toBe(true);
    expect(isDefault('jpg', { quality: 60 })).toBe(false);
  });

  it('labels choices', () => {
    expect(choiceLabel(def('ico', 'sizes'), '16,32,48,256')).toBe('16, 32, 48, 256 px');
    expect(choiceLabel(def('avif', 'bitDepth'), '10')).toBe('10');
  });
});
