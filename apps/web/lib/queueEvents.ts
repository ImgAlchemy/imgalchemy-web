import type { FormatId } from '@imgalchemy/formats';

import type { AnalyticsEvent } from './analytics.ts';
import { planConversion } from './engine.ts';
import { type QueueItem, type QueueState, targetFor } from './store.ts';

type Snapshot = Pick<QueueState, 'items' | 'target' | 'cloudConsent'>;

/** Groups items by a key and counts them, preserving the first-seen order. */
function countBy<T>(items: readonly T[], key: (item: T) => string) {
  const counts = new Map<string, { item: T; count: number }>();
  for (const item of items) {
    const k = key(item);
    const entry = counts.get(k);
    if (entry) entry.count += 1;
    else counts.set(k, { item, count: 1 });
  }
  return [...counts.values()];
}

const engineOf = (item: QueueItem, to: FormatId): 'device' | 'cloud' =>
  item.where ?? (planConversion(item.format, to, {}) === 'local' ? 'device' : 'cloud');

/**
 * The spec §15 events implied by one change of the queue: files added, conversions queued,
 * finished or failed, the answer to the cloud notice. `starts` keeps when each file began
 * converting, for the duration. Pure apart from `starts`, so it is unit-tested.
 */
export function queueEvents(
  prev: Snapshot,
  next: Snapshot,
  now: number,
  starts: Map<string, number>,
): AnalyticsEvent[] {
  const events: AnalyticsEvent[] = [];
  const before = new Map(prev.items.map((i) => [i.id, i]));
  const to = targetFor(next);

  const added = next.items.filter((i) => !before.has(i.id));
  for (const { item, count } of countBy(added, (i) => i.format)) {
    events.push({ name: 'file_added', props: { from: item.format, count } });
  }

  const status = (i: QueueItem | undefined) => i?.conversion.status;
  const changed = (s: string) =>
    next.items.filter((i) => status(i) === s && status(before.get(i.id)) !== s);

  for (const { item, count } of countBy(changed('queued'), (i) => i.format)) {
    events.push({
      name: 'convert_started',
      props: { from: item.format, to, engine: engineOf(item, to), count },
    });
  }
  for (const item of changed('converting')) starts.set(item.id, now);
  for (const item of changed('done')) {
    if (item.conversion.status !== 'done') continue;
    const started = starts.get(item.id);
    starts.delete(item.id);
    events.push({
      name: 'convert_done',
      props: {
        from: item.format,
        to: item.conversion.format,
        engine: item.where ?? 'device',
        ms: started === undefined ? 0 : Math.round(now - started),
        savedPct:
          item.file.size > 0 ? Math.round((1 - item.conversion.size / item.file.size) * 100) : 0,
      },
    });
  }
  for (const item of changed('error')) {
    if (item.conversion.status !== 'error') continue;
    starts.delete(item.id);
    events.push({ name: 'convert_error', props: { code: item.conversion.problem } });
  }

  if (prev.cloudConsent !== next.cloudConsent && next.cloudConsent !== 'ask') {
    events.push({
      name: 'cloud_notice',
      props: { action: next.cloudConsent === 'granted' ? 'continue' : 'skip' },
    });
  }
  return events;
}
