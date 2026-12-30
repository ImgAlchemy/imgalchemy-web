import { describe, expect, it } from 'vitest';

import { analyticsEnabled, pageLocation } from './analytics.ts';
import { CONSENT_MAX_AGE, parseConsent } from './consent.ts';
import { scrubFileNames } from './monitoring.ts';
import { queueEvents } from './queueEvents.ts';
import { originOf } from './security.ts';
import type { QueueItem, QueueState } from './store.ts';

describe('Google Analytics', () => {
  it('is off without a GA4 measurement ID', () => {
    expect(analyticsEnabled('')).toBe(false);
    expect(analyticsEnabled('UA-1234-1')).toBe(false);
    expect(analyticsEnabled('G-ABC123XYZ')).toBe(true);
  });

  it('receives page addresses without fragment and with campaign parameters only', () => {
    expect(
      pageLocation('https://imgalchemy.com/fr/heic-to-jpg?ref=x&utm_source=news#lang-auto'),
    ).toBe('https://imgalchemy.com/fr/heic-to-jpg?utm_source=news');
    expect(pageLocation('https://imgalchemy.com/?q=secret#x')).toBe('https://imgalchemy.com/');
  });
});

describe('consent', () => {
  const now = Date.UTC(2026, 11, 4);
  const stored = (choice: string, at: number) => JSON.stringify({ choice, at });

  it('keeps an answer for six months', () => {
    expect(parseConsent(stored('granted', now - 1000), now)).toBe('granted');
    expect(parseConsent(stored('denied', now - CONSENT_MAX_AGE + 1000), now)).toBe('denied');
    expect(parseConsent(stored('granted', now - CONSENT_MAX_AGE), now)).toBe(null);
  });

  it('never reads a yes from missing or malformed data', () => {
    expect(parseConsent(null, now)).toBe(null);
    expect(parseConsent('yes', now)).toBe(null);
    expect(parseConsent(stored('maybe', now), now)).toBe(null);
    expect(parseConsent(JSON.stringify({ choice: 'granted' }), now)).toBe(null);
    expect(parseConsent(stored('granted', now + 60_000), now)).toBe(null);
  });
});

const item = (id: string, format: string, conversion: QueueItem['conversion'], size = 1000) =>
  ({
    id,
    file: { size, name: `holiday-${id}.${format}` },
    size,
    format,
    where: null,
    conversion,
  }) as unknown as QueueItem;

const snapshot = (
  items: QueueItem[],
  cloudConsent: QueueState['cloudConsent'] = 'ask',
): Pick<QueueState, 'items' | 'target' | 'cloudConsent'> => ({
  items,
  target: 'webp',
  cloudConsent,
});

describe('queue events', () => {
  it('count added and queued files per format, never with names', () => {
    const starts = new Map<string, number>();
    const events = queueEvents(
      snapshot([]),
      snapshot([
        item('a', 'png', { status: 'queued' }),
        item('b', 'png', { status: 'queued' }),
        item('c', 'tga', { status: 'queued' }),
      ]),
      0,
      starts,
    );
    expect(events).toEqual([
      { name: 'file_added', props: { from: 'png', count: 2 } },
      { name: 'file_added', props: { from: 'tga', count: 1 } },
      { name: 'convert_started', props: { from: 'png', to: 'webp', engine: 'device', count: 2 } },
      { name: 'convert_started', props: { from: 'tga', to: 'webp', engine: 'cloud', count: 1 } },
    ]);
    expect(JSON.stringify(events)).not.toContain('holiday');
  });

  it('time finished conversions and report error codes', () => {
    const starts = new Map<string, number>();
    const converting = snapshot([
      item('a', 'png', { status: 'converting' }),
      item('b', 'gif', { status: 'converting' }),
    ]);
    queueEvents(
      snapshot([item('a', 'png', { status: 'queued' }), item('b', 'gif', { status: 'queued' })]),
      converting,
      100,
      starts,
    );
    const done = { status: 'done', format: 'webp', size: 250, blob: new Blob(), url: '' } as const;
    const events = queueEvents(
      converting,
      snapshot([item('a', 'png', done), item('b', 'gif', { status: 'error', problem: 'corrupt' })]),
      450,
      starts,
    );
    expect(events).toEqual([
      {
        name: 'convert_done',
        props: { from: 'png', to: 'webp', engine: 'device', ms: 350, savedPct: 75 },
      },
      { name: 'convert_error', props: { code: 'corrupt' } },
    ]);
    expect(starts.size).toBe(0);
  });

  it('report the answer to the cloud notice', () => {
    const starts = new Map<string, number>();
    expect(queueEvents(snapshot([]), snapshot([], 'granted'), 0, starts)).toEqual([
      { name: 'cloud_notice', props: { action: 'continue' } },
    ]);
    expect(queueEvents(snapshot([]), snapshot([], 'denied'), 0, starts)).toEqual([
      { name: 'cloud_notice', props: { action: 'skip' } },
    ]);
  });
});

describe('error reports (spec §19.4)', () => {
  it('never carry file names', () => {
    expect(scrubFileNames('Cannot decode holiday-photo.heic (12 MB)')).toBe(
      'Cannot decode [file] (12 MB)',
    );
    expect(scrubFileNames('Failed to fetch https://api.example.com/v1/jobs')).toContain(
      'api.example.com',
    );
  });

  it('allow the DSN ingest host, without the key', () => {
    expect(originOf('https://k3y@o123.ingest.sentry.io/456')).toBe('https://o123.ingest.sentry.io');
  });
});
