import { type FormatId, getFormat, isFormatId } from '@imgalchemy/formats';
import type { ConvertInfo, ResizeOptions } from 'imgalchemy';
import { create } from 'zustand';

import type { Area, HideSpec } from './areas.ts';
import type * as Cloud from './cloud/client.ts';
import type * as Engine from './convert.ts';
import { LOCAL_ENCODABLE, METADATA_OUTPUTS, planConversion } from './engine.ts';
import { CLOUD_ENABLED } from './flags.ts';
import { inspectFile } from './inspect.ts';
import { cleanPattern, renderName, uniqueNames } from './naming.ts';
import {
  type MetadataSetting,
  type OptionValue,
  type Settings,
  optionsFor,
  sanitizeMetadata,
  sanitizeSettings,
  sanitizeValue,
  valueOf,
  visibleOptions,
} from './settings.ts';

import { tiffPages } from './tiffPages.ts';
import { type WatermarkSpec, isEmptyMark } from './watermark/settings.ts';

/** Why a file couldn't be converted, as shown on its card. */
export type ConversionProblem =
  | 'corrupt'
  | 'tooLarge'
  /** Too many frames for their size. */
  | 'animationTooLarge'
  | 'unsupported'
  | 'internal'
  /** PSD without its flattened image, or in a color mode we don't read. */
  | 'noComposite'
  | 'colorMode'
  /** RAW file without a built-in JPEG preview. */
  | 'noPreview'
  /** Our secure server can't be reached (but the device is online). */
  | 'cloud'
  /** The local codec for this format isn't shipped yet. */
  | 'pending'
  /** Free daily cloud quota or rate limit reached (spec §10). */
  | 'quota'
  /** Over the cloud file size limit (spec §10: 50 MB). */
  | 'cloudTooLarge'
  /** No network: retried automatically when the device is back online (spec §5.2). */
  | 'offline'
  /** The result was deleted from the server before it could be downloaded. */
  | 'expired'
  | 'timeout'
  /** Needs our server, which isn't open yet (v1, lib/flags.ts). */
  | 'soon';

/** Problems no retry can fix in this version: the conversion itself isn't available yet. */
export const COMING_SOON: readonly ConversionProblem[] = ['soon'];

export type Conversion =
  | { status: 'idle' }
  | { status: 'queued' }
  | {
      status: 'converting';
      /** Cloud path only: sending the file, then converting on the server. */
      stage?: 'upload' | 'server';
      /** 0–100, when known. */
      progress?: number;
    }
  /** Needs the secure server; waits for the user's answer to the cloud notice (spec §5.1). */
  | { status: 'awaitingConsent' }
  /** Needs the secure server and the user chose "Skip these files". */
  | { status: 'skipped' }
  /** Stopped by the user: auto-convert leaves it alone until Retry or Convert. */
  | { status: 'cancelled' }
  /** The name isn't stored: it follows the rename pattern (see `downloadNames`). */
  | {
      status: 'done';
      blob: Blob;
      url: string;
      size: number;
      format: FormatId;
      /** Frames in an animated input: only the first one was kept… */
      frames?: number;
      /** RAW: size of the camera's built-in JPEG preview that was converted. */
      preview?: { width: number; height: number };
      /** …or the result is animated: frames it has. */
      animatedFrames?: number;
      /** Output size in pixels, when a tool resized the image. */
      width?: number;
      height?: number;
      /** Compress tool: even the lowest quality is above the target size. */
      targetMissed?: boolean;
      /** Metadata was to be kept: what this file kept (empty: the original had none). */
      kept?: ConvertInfo['kept'];
      /** Converted by our server: its job, for "Delete from our server now". */
      cloudJobId?: string;
      cloudDeleted?: boolean;
    }
  | {
      status: 'error';
      problem: ConversionProblem;
      /** Target of a `soon` conversion, for "PSD to PNG is coming soon". */
      to?: FormatId;
      /** Limit in bytes for `cloudTooLarge`. */
      limit?: number;
    };

export interface QueueItem {
  id: string;
  file: File;
  /** The page to convert, from 1, when the file has several (TIFF): each has its own item. */
  page?: number;
  /** Size of the original in bytes: the file's, or the page's part of it. */
  size: number;
  /** Real format from the magic bytes. */
  format: FormatId;
  /** Format the extension claims, when it differs. */
  claimed: FormatId | null;
  large: boolean;
  /** Several frames (GIF, WebP, PNG). */
  animated?: boolean;
  /** Blur tool: what to hide in this file. */
  areas?: readonly Area[];
  /** Object URL for the thumbnail, when the browser can show the format. */
  previewUrl: string | null;
  width: number | null;
  height: number | null;
  conversion: Conversion;
  /** The current result was downloaded (alone or in a ZIP): no leave-page warning for it. */
  downloaded: boolean;
  /** Settings changed for this file alone (comparison view), over those of its output format. */
  overrides?: Settings;
  /** Where it is converted, once known (badge "On your device" / "Secure cloud"). */
  where: 'device' | 'cloud' | null;
}

/** Answer to the cloud notice, remembered for the browser session (spec §5.1). */
export type CloudConsent = 'ask' | 'granted' | 'denied';

export interface RejectedFile {
  id: string;
  name: string;
  reason: 'unsupported' | 'empty' | 'unreadable';
}

export type ResizeSpec = ResizeOptions &
  Required<Pick<ResizeOptions, 'fit' | 'withoutEnlargement'>>;

/** What the tool pages add to every conversion (spec Phase 2). */
export interface Transform {
  resize: ResizeSpec | null;
  /** Target file size in bytes (JPEG, WebP, AVIF). */
  maxBytes: number | null;
  /** Watermark tool. */
  watermark: WatermarkSpec | null;
  /** Blur tool: how the areas chosen on each file are hidden. */
  hide: HideSpec | null;
}

export const NO_TRANSFORM: Transform = {
  resize: null,
  maxBytes: null,
  watermark: null,
  hide: null,
};

/**
 * The tool of the page has nothing to do to this file yet: no watermark written, or no area to
 * hide chosen. It waits, so that nobody downloads it believing it was done.
 */
export const isWaiting = (
  item: Pick<QueueItem, 'areas'>,
  { watermark, hide }: Pick<Transform, 'watermark' | 'hide'>,
): boolean =>
  (watermark !== null && isEmptyMark(watermark)) || (hide !== null && !item.areas?.length);

export interface QueueState {
  items: QueueItem[];
  documents: File[];
  rejected: RejectedFile[];
  /** The format the user picked; null = smart default (see `targetFor`). */
  target: FormatId | null;
  /** Output settings per format (spec §8.3), remembered on the device. */
  settings: Settings;
  /** What to keep of the originals' metadata, for every format; remembered on the device. */
  metadata: MetadataSetting;
  /** Resize / compress tools: applied to every conversion on their page, never remembered. */
  transform: Transform;
  /** Section 3, rule 4: convert as soon as files and a target exist (default on). */
  autoConvert: boolean;
  /** Output name pattern (spec §8.3), e.g. "{name}.{ext}". Naming only: nothing re-runs. */
  rename: string;
  /** True while files are being converted. */
  converting: boolean;
  cloudConsent: CloudConsent;
  /** "Continue" / "Skip these files" on the cloud notice. */
  setCloudConsent: (consent: 'granted' | 'denied') => void;
  /** "Delete from our server now" on a cloud result. */
  deleteFromServer: (id: string) => Promise<void>;
  setTarget: (format: FormatId) => void;
  /** Pair/hub pages: start on their format without saving it as the last choice (null: undo). */
  presetTarget: (format: FormatId | null) => void;
  /** Tool pages: change the resize box or the target size (re-converts what was done). */
  setTransform: (transform: Partial<Transform>) => void;
  setOption: (format: FormatId, key: string, value: OptionValue) => void;
  resetOptions: (format: FormatId) => void;
  /** Changes one option of the current output format for one file, and converts it again. */
  setItemOption: (id: string, key: string, value: OptionValue) => void;
  /** Blur tool: the areas to hide in these files, which are then converted again. */
  setAreas: (ids: readonly string[], areas: readonly Area[]) => void;
  setMetadata: (patch: Partial<MetadataSetting>) => void;
  setAutoConvert: (on: boolean) => void;
  setRename: (pattern: string) => void;
  markDownloaded: (ids: readonly string[]) => void;
  /** Converts every file that has no result yet (Convert button). */
  convertAll: () => void;
  /** Converts the new files only (what auto-convert runs): failed and cancelled files wait. */
  convertNew: () => void;
  /** Converts one file again (Retry). */
  retry: (id: string) => void;
  /** Stops everything: queued and running files become "cancelled". */
  cancel: () => void;
  /** Stops one file. */
  cancelOne: (id: string) => void;
  addFiles: (files: Iterable<File>) => Promise<void>;
  setDimensions: (id: string, width: number, height: number) => void;
  /** The browser could not show the thumbnail after all (e.g. AVIF on an old browser). */
  dropPreview: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  dismissRejected: () => void;
}

const revoke = (url: string | null) => {
  if (url) URL.revokeObjectURL(url);
};

const outputUrl = (item: QueueItem) =>
  item.conversion.status === 'done' ? item.conversion.url : null;

/** The settings of a format as they apply to this file. */
export const settingsOf = (item: QueueItem, format: FormatId, settings: Settings) => ({
  ...settings[format],
  ...item.overrides?.[format],
});

/** The file without its own value for this option (or for the whole format). */
function withoutOverride(item: QueueItem, format: FormatId, key?: string): QueueItem {
  if (!item.overrides?.[format]) return item;
  const own = Object.entries(item.overrides[format]).filter(([k]) => key && k !== key);
  return { ...item, overrides: { ...item.overrides, [format]: Object.fromEntries(own) } };
}

const LAST_TARGET_KEY = 'imgalchemy:target';
const SETTINGS_KEY = 'imgalchemy:settings';

function readStorage(key: string): string | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
  } catch {
    return null; // Private mode or blocked storage: the defaults are good enough.
  }
}

function writeStorage(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Same as above: nothing to remember, nothing breaks.
  }
}

const CLOUD_CONSENT_KEY = 'imgalchemy:cloud-consent';

function readConsent(): CloudConsent {
  try {
    const value =
      typeof sessionStorage === 'undefined' ? null : sessionStorage.getItem(CLOUD_CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : 'ask';
  } catch {
    return 'ask';
  }
}

function saveConsent(consent: CloudConsent) {
  try {
    sessionStorage.setItem(CLOUD_CONSENT_KEY, consent);
  } catch {
    // Not remembered: the notice will simply ask again.
  }
}

function readLastTarget(): FormatId | null {
  const value = readStorage(LAST_TARGET_KEY);
  return isFormatId(value) && LOCAL_ENCODABLE.has(value) ? value : null;
}

interface StoredSettings {
  settings: Settings;
  autoConvert: boolean;
  rename: string;
  metadata: MetadataSetting;
}

export function parseStoredSettings(json: string | null): StoredSettings {
  try {
    const raw: unknown = json ? JSON.parse(json) : null;
    const record = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
    return {
      settings: sanitizeSettings(record.formats),
      autoConvert: record.autoConvert !== false,
      rename: cleanPattern(record.rename),
      metadata: sanitizeMetadata(record.metadata),
    };
  } catch {
    return {
      settings: {},
      autoConvert: true,
      rename: cleanPattern(null),
      metadata: sanitizeMetadata(null),
    };
  }
}

function saveSettings({ settings, autoConvert, rename, metadata }: StoredSettings) {
  writeStorage(SETTINGS_KEY, JSON.stringify({ formats: settings, autoConvert, rename, metadata }));
}

/**
 * Smart default target (section 3, rule 3): the last format used, otherwise JPG for
 * HEIC/AVIF/WebP inputs (the "make it open everywhere" case) and WebP for the rest.
 */
export function defaultTarget(first: FormatId | undefined, last: FormatId | null): FormatId {
  if (last) return last;
  return first === 'heic' || first === 'avif' || first === 'webp' ? 'jpg' : 'webp';
}

/** Extension written for an output format: "jpg", "webp"… */
export const extensionOf = (format: FormatId) => getFormat(format).extensions[0] ?? format;

/**
 * Download names of the converted files, in list order: the rename pattern ({n} = position in
 * the list), then made unique (-1, -2…), so the links and the ZIP use the same names.
 */
export function downloadNames(
  items: readonly QueueItem[],
  pattern: string,
  // Preview only the first results without rendering the entire batch on every keystroke.
  limit = Infinity,
): ReadonlyMap<string, string> {
  const done: Array<{ id: string; name: string }> = [];
  for (const [index, item] of items.entries()) {
    if (done.length >= limit) break;
    if (item.conversion.status !== 'done') continue;
    const name = renderName(pattern, {
      name: item.file.name,
      ext: extensionOf(item.conversion.format),
      n: index + 1,
    });
    done.push({ id: item.id, name });
  }
  const unique = uniqueNames(done.map((d) => d.name));
  return new Map(done.map((d, i) => [d.id, unique[i] ?? d.name]));
}

const PROBLEM_BY_CODE: Record<string, ConversionProblem> = {
  CORRUPT_FILE: 'corrupt',
  TOO_MANY_PIXELS: 'tooLarge',
  ANIMATION_TOO_LARGE: 'animationTooLarge',
  UNSUPPORTED_PAIR: 'unsupported',
  NO_COMPOSITE: 'noComposite',
  COLOR_MODE: 'colorMode',
  NO_PREVIEW: 'noPreview',
};

/** Files this device can't read and our server can. */
const SERVER_CAN_HELP = new Set([
  'NEEDS_SERVER',
  ...(CLOUD_ENABLED ? ['COLOR_MODE', 'NO_PREVIEW'] : []),
]);

/** API error codes (spec §9) → what the card says. NETWORK: see `cloudProblem`. */
const CLOUD_PROBLEM: Record<string, ConversionProblem> = {
  QUOTA_EXCEEDED: 'quota',
  RATE_LIMITED: 'quota',
  FILE_TOO_LARGE: 'cloudTooLarge',
  TOO_MANY_PIXELS: 'tooLarge',
  CORRUPT_FILE: 'corrupt',
  UNSUPPORTED_INPUT: 'unsupported',
  UNSUPPORTED_OUTPUT: 'unsupported',
  UNSUPPORTED_PAIR: 'unsupported',
  MISMATCHED_TYPE: 'unsupported',
  JOB_EXPIRED: 'expired',
  JOB_NOT_FOUND: 'expired',
  TIMEOUT: 'timeout',
};

export function cloudProblem(code: string, online: boolean): ConversionProblem {
  if (code === 'NETWORK') return online ? 'cloud' : 'offline';
  return CLOUD_PROBLEM[code] ?? 'internal';
}

const isOnline = () => typeof navigator === 'undefined' || navigator.onLine !== false;

/** One controller per running file; aborting it kills that file's worker job or upload. */
const running = new Map<string, AbortController>();
/** Server jobs of the files being converted in the cloud, deleted if the user cancels. */
const cloudJobs = new Map<string, string>();

/** The tool's changes to one file. Drawing a watermark is only loaded by those who use it. */
async function editFor(
  item: QueueItem,
  watermark: WatermarkSpec | null,
  hide: HideSpec | null,
): Promise<Engine.Edit> {
  const edit: Engine.Edit = {};
  if (watermark) {
    const { markFor } = await import('./watermark/mark.ts');
    const { place, size, margin, opacity, rotation } = watermark;
    const image = await markFor(watermark);
    edit.watermark = { image, place, size, margin, opacity, rotation };
  }
  if (hide) edit.hide = { areas: item.areas ?? [], ...hide };
  if (item.page) edit.page = item.page;
  return edit;
}

/** Aborts the running conversions (all, or the given ids) without touching their status. */
function abortRunning(ids?: readonly string[]) {
  for (const [id, controller] of running) {
    if (!ids || ids.includes(id)) {
      controller.abort();
      running.delete(id);
    }
  }
  // Don't leave abandoned files on the server for an hour: delete them now (best effort).
  for (const [id, jobId] of cloudJobs) {
    if (!ids || ids.includes(id)) {
      cloudJobs.delete(id);
      void import('./cloud/client.ts').then((c) => c.deleteJob(jobId)).catch(() => undefined);
    }
  }
}

const stored = parseStoredSettings(readStorage(SETTINGS_KEY));

export const useQueue = create<QueueState>()((set, get) => {
  const update = (id: string, conversion: Conversion) =>
    set((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, conversion } : i)) }));

  /**
   * Results made with the old target or settings no longer match what the user asked for:
   * finished and failed files go back to "idle" (auto-convert picks them up again), running
   * ones restart. Cancelled files stay cancelled.
   */
  const invalidate = () => {
    abortRunning();
    for (const item of get().items) revoke(outputUrl(item));
    const wasConverting = get().converting;
    set((s) => ({
      items: s.items.map((i) => {
        switch (i.conversion.status) {
          case 'done':
          case 'error':
          case 'awaitingConsent':
          case 'skipped':
            return { ...i, conversion: { status: 'idle' }, where: null };
          case 'converting':
            return { ...i, conversion: { status: 'queued' } };
          default:
            return i;
        }
      }),
    }));
    // Restart the files that were running, with the new target/settings.
    if (wasConverting) void run();
  };

  const convertOne = async (item: QueueItem, engineModule: typeof Engine) => {
    const to = targetFor(get());
    const { resize, maxBytes, watermark, hide } = get().transform;
    if (isWaiting(item, get().transform)) {
      update(item.id, { status: 'idle' });
      return;
    }
    const { metadata } = get();
    const options = {
      ...optionsFor(to, settingsOf(item, to, get().settings)),
      ...(resize ? { resize } : {}),
      ...(maxBytes ? { maxBytes } : {}),
      ...(metadata.keep !== 'none' && METADATA_OUTPUTS.has(to) ? { metadata } : {}),
    };
    const plan = planConversion(item.format, to, options);
    // The server would return the picture without the watermark, or with what was to be hidden, and
    // always the first page.
    const localOnly = watermark !== null || hide !== null || item.page !== undefined;
    if (plan === 'cloud' && localOnly) {
      update(item.id, { status: 'error', problem: 'unsupported' });
      return;
    }
    if (plan === 'cloud') {
      await viaCloud(item, to, options);
      return;
    }
    if (plan !== 'local') {
      const problem = plan === 'impossible' ? 'unsupported' : plan;
      update(item.id, { status: 'error', problem });
      return;
    }
    const controller = new AbortController();
    running.set(item.id, controller);
    set((s) => ({
      items: s.items.map((i) =>
        i.id === item.id ? { ...i, where: 'device', conversion: { status: 'converting' } } : i,
      ),
    }));
    try {
      const edit = localOnly ? await editFor(item, watermark, hide) : undefined;
      if (controller.signal.aborted) return;
      const { blob, width, height, info } = await engineModule.convertLocally(
        item.file,
        item.format,
        to,
        options,
        edit,
        controller.signal,
      );
      // Cancelled, removed, or restarted with new settings meanwhile: drop this result.
      if (controller.signal.aborted) return;
      set((s) => ({
        items: s.items.map((i) =>
          i.id === item.id
            ? {
                ...i,
                downloaded: false,
                conversion: {
                  status: 'done',
                  blob,
                  url: URL.createObjectURL(blob),
                  size: blob.size,
                  format: to,
                  ...(info.frames && info.frames > 1 ? { frames: info.frames } : {}),
                  ...(info.preview ? { preview: info.preview } : {}),
                  ...(info.animatedFrames ? { animatedFrames: info.animatedFrames } : {}),
                  ...(resize ? { width, height } : {}),
                  ...(info.targetMissed ? { targetMissed: true } : {}),
                  ...(info.kept ? { kept: info.kept } : {}),
                },
              }
            : i,
        ),
      }));
    } catch (error) {
      if (controller.signal.aborted) return;
      const code = error instanceof Error && 'code' in error ? String(error.code) : '';
      if (running.get(item.id) === controller) running.delete(item.id);
      // e.g. a file the local decoders refuse: our server can still read it.
      if (SERVER_CAN_HELP.has(code) && !localOnly) {
        await viaCloud(item, to, options);
        return;
      }
      update(item.id, { status: 'error', problem: PROBLEM_BY_CODE[code] ?? 'internal' });
    } finally {
      if (running.get(item.id) === controller) running.delete(item.id);
    }
  };

  const setItem = (id: string, patch: Partial<QueueItem>) =>
    set((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, ...patch } : i)) }));

  /**
   * The cloud path (spec §5.1, §7.3): only with the user's consent; upload with progress, server
   * progress over SSE, then the result comes back into the queue like a local one.
   */
  const viaCloud = async (
    item: QueueItem,
    to: FormatId,
    options: ReturnType<typeof optionsFor>,
  ) => {
    // v1: the server isn't open, nothing is ever uploaded (lib/flags.ts).
    if (!CLOUD_ENABLED) {
      setItem(item.id, {
        where: null,
        conversion: { status: 'error', problem: 'soon', to },
      });
      return;
    }
    const consent = get().cloudConsent;
    if (consent !== 'granted') {
      setItem(item.id, {
        where: 'cloud',
        conversion: { status: consent === 'denied' ? 'skipped' : 'awaitingConsent' },
      });
      return;
    }
    const controller = new AbortController();
    running.set(item.id, controller);
    const progress = (stage: 'upload' | 'server', percent: number) =>
      setItem(item.id, {
        where: 'cloud',
        conversion: { status: 'converting', stage, progress: Math.round(percent) },
      });
    progress('upload', 0);
    let client: typeof Cloud | null = null;
    try {
      client = await import('./cloud/client.ts');
      const { jobId } = await client.upload(
        item.file,
        to,
        options,
        (fraction) => progress('upload', fraction * 100),
        controller.signal,
      );
      cloudJobs.set(item.id, jobId);
      progress('server', 0);
      const job = await client.follow(jobId, controller.signal, (j) =>
        progress('server', j.progress),
      );
      if (job.status !== 'done' || !job.result) {
        throw new client.CloudError(
          job.status === 'expired' ? 'JOB_EXPIRED' : (job.error?.code ?? 'INTERNAL'),
          job.error?.message ?? 'The conversion failed.',
        );
      }
      const blob = await client.fetchResult(job.result.url, controller.signal);
      if (controller.signal.aborted) return;
      cloudJobs.delete(item.id);
      setItem(item.id, {
        downloaded: false,
        conversion: {
          status: 'done',
          blob,
          url: URL.createObjectURL(blob),
          size: blob.size,
          format: to,
          cloudJobId: jobId,
        },
      });
    } catch (error) {
      if (controller.signal.aborted) return;
      cloudJobs.delete(item.id);
      const code = error instanceof Error && 'code' in error ? String(error.code) : 'INTERNAL';
      const details =
        error instanceof Error && 'details' in error
          ? (error.details as { limit?: unknown } | undefined)
          : undefined;
      // Offline, every failure (upload, stream, even loading this code) is "offline".
      const problem = isOnline() ? cloudProblem(code, true) : 'offline';
      setItem(item.id, {
        conversion: {
          status: 'error',
          problem,
          ...(problem === 'cloudTooLarge' && typeof details?.limit === 'number'
            ? { limit: details.limit }
            : {}),
        },
      });
    } finally {
      if (running.get(item.id) === controller) running.delete(item.id);
    }
  };

  let runner: Promise<void> | null = null;

  /**
   * Converts the queued files, a few at a time (one lane per worker, plus one reading the next
   * file), so 500 files are never all read into memory at once. Files queued while it runs
   * (new drops, retries) are picked up by the same run.
   */
  const run = () => {
    runner ??= (async () => {
      set({ converting: true });
      // The engine (workers, codecs) is only downloaded once the user converts something.
      let engineModule: typeof Engine;
      try {
        engineModule = await import('./convert.ts');
      } catch {
        // Its code couldn't be downloaded (offline before the first conversion): say so on every
        // waiting file; they go again when the device is back online.
        const problem: ConversionProblem = isOnline() ? 'internal' : 'offline';
        set((s) => ({
          converting: false,
          items: s.items.map((i) =>
            i.conversion.status === 'queued'
              ? { ...i, conversion: { status: 'error', problem } }
              : i,
          ),
        }));
        runner = null;
        return;
      }
      const claimed = new Set<string>();
      const next = () =>
        get().items.find((i) => i.conversion.status === 'queued' && !claimed.has(i.id));
      const lane = async () => {
        for (let item = next(); item; item = next()) {
          claimed.add(item.id);
          await convertOne(item, engineModule);
          claimed.delete(item.id);
        }
      };
      do {
        await Promise.all(Array.from({ length: engineModule.WORKERS + 1 }, lane));
      } while (next());
      runner = null;
      set({ converting: false });
    })();
    return runner;
  };

  /** Queues the files matching `pick` and makes sure the runner is going. */
  const enqueue = (pick: (item: QueueItem) => boolean) => {
    const { transform } = get();
    const ids = get()
      .items.filter((i) => pick(i) && !isWaiting(i, transform))
      .map((i) => i.id);
    if (ids.length === 0) return;
    set((s) => ({
      items: s.items.map((i) =>
        ids.includes(i.id) ? { ...i, conversion: { status: 'queued' } } : i,
      ),
    }));
    void run();
  };

  const stopped = (status: Conversion['status']) => status === 'queued' || status === 'converting';

  // Spec §5.2: files that failed because the device was offline go again once it's back.
  if (typeof window !== 'undefined') {
    window.addEventListener('online', () =>
      enqueue((i) => i.conversion.status === 'error' && i.conversion.problem === 'offline'),
    );
  }

  return {
    items: [],
    documents: [],
    rejected: [],
    target: null,
    settings: stored.settings,
    metadata: stored.metadata,
    transform: NO_TRANSFORM,
    autoConvert: stored.autoConvert,
    rename: stored.rename,
    converting: false,
    cloudConsent: readConsent(),

    setCloudConsent: (consent) => {
      saveConsent(consent);
      set({ cloudConsent: consent });
      if (consent === 'granted') {
        enqueue((i) => i.conversion.status === 'awaitingConsent');
      } else {
        set((s) => ({
          items: s.items.map((i) =>
            i.conversion.status === 'awaitingConsent'
              ? { ...i, conversion: { status: 'skipped' } }
              : i,
          ),
        }));
      }
    },

    deleteFromServer: async (id) => {
      const item = get().items.find((i) => i.id === id);
      if (item?.conversion.status !== 'done' || !item.conversion.cloudJobId) return;
      const client = await import('./cloud/client.ts');
      await client.deleteJob(item.conversion.cloudJobId);
      set((s) => ({
        items: s.items.map((i) =>
          i.id === id && i.conversion.status === 'done'
            ? { ...i, conversion: { ...i.conversion, cloudDeleted: true } }
            : i,
        ),
      }));
    },

    setTarget: (format) => {
      // Compare first: the smart default reads the stored last target.
      const changed = format !== targetFor(get());
      writeStorage(LAST_TARGET_KEY, format);
      set({ target: format });
      if (changed) invalidate();
    },

    presetTarget: (format) => {
      const changed = (format ?? null) !== get().target;
      if (!changed) return;
      const before = targetFor(get());
      set({ target: format });
      if (targetFor(get()) !== before) invalidate();
    },

    setTransform: (patch) => {
      const next = { ...get().transform, ...patch };
      if (JSON.stringify(next) === JSON.stringify(get().transform)) return;
      set({ transform: next });
      invalidate();
    },

    setOption: (format, key, value) => {
      const def = visibleOptions(format).find((d) => d.key === key);
      const clean = def ? sanitizeValue(def, value) : undefined;
      if (clean === undefined || get().settings[format]?.[key] === clean) return;
      set((s) => ({
        // A choice for every file replaces the ones made file by file.
        items: s.items.map((i) => withoutOverride(i, format, key)),
        settings: { ...s.settings, [format]: { ...s.settings[format], [key]: clean } },
      }));
      saveSettings(get());
      if (format === targetFor(get())) invalidate();
    },

    resetOptions: (format) => {
      if (!get().settings[format]) return;
      set((s) => ({
        items: s.items.map((i) => withoutOverride(i, format)),
        settings: Object.fromEntries(
          Object.entries(s.settings).filter(([id]) => id !== format),
        ) as Settings,
      }));
      saveSettings(get());
      if (format === targetFor(get())) invalidate();
    },

    setItemOption: (id, key, value) => {
      const to = targetFor(get());
      const item = get().items.find((i) => i.id === id);
      const def = visibleOptions(to).find((d) => d.key === key);
      const clean = def ? sanitizeValue(def, value) : undefined;
      if (!item || !def || clean === undefined) return;
      if (valueOf(def, settingsOf(item, to, get().settings)) === clean) return;
      abortRunning([id]);
      revoke(outputUrl(item));
      setItem(id, {
        overrides: { ...item.overrides, [to]: { ...item.overrides?.[to], [key]: clean } },
        conversion: { status: 'queued' },
      });
      void run();
    },

    setAreas: (ids, areas) => {
      abortRunning(ids);
      set((s) => ({
        items: s.items.map((i) => {
          if (!ids.includes(i.id)) return i;
          revoke(outputUrl(i));
          const conversion: Conversion = { status: areas.length > 0 ? 'queued' : 'idle' };
          return { ...i, areas, conversion, where: null };
        }),
      }));
      if (areas.length > 0) void run();
    },

    setMetadata: (patch) => {
      const before = get().metadata;
      const metadata = sanitizeMetadata({ ...before, ...patch });
      if (metadata.keep === before.keep && metadata.location === before.location) return;
      set({ metadata });
      saveSettings(get());
      if (METADATA_OUTPUTS.has(targetFor(get()))) invalidate();
    },

    setAutoConvert: (on) => {
      set({ autoConvert: on });
      saveSettings(get());
    },

    setRename: (pattern) => {
      const rename = cleanPattern(pattern);
      if (rename === get().rename) return;
      set({ rename });
      saveSettings(get());
    },

    markDownloaded: (ids) =>
      set((s) => ({
        items: s.items.map((i) => (ids.includes(i.id) ? { ...i, downloaded: true } : i)),
      })),

    convertAll: () =>
      enqueue(
        (i) =>
          ['idle', 'cancelled'].includes(i.conversion.status) ||
          (i.conversion.status === 'error' && !COMING_SOON.includes(i.conversion.problem)),
      ),

    convertNew: () => enqueue((i) => i.conversion.status === 'idle'),

    retry: (id) => enqueue((i) => i.id === id && !stopped(i.conversion.status)),

    cancel: () => {
      abortRunning();
      set((s) => ({
        items: s.items.map((i) =>
          stopped(i.conversion.status) ? { ...i, conversion: { status: 'cancelled' } } : i,
        ),
      }));
    },

    cancelOne: (id) => {
      abortRunning([id]);
      set((s) => ({
        items: s.items.map((i) =>
          i.id === id && stopped(i.conversion.status)
            ? { ...i, conversion: { status: 'cancelled' } }
            : i,
        ),
      }));
    },

    addFiles: async (files) => {
      const list = [...files];
      const results = await Promise.all(
        list.map(async (file) => {
          const info = await inspectFile(file);
          const pages = info.ok && info.format === 'tiff' ? await tiffPages(file) : [];
          return { file, info, pages };
        }),
      );
      const items: QueueItem[] = [];
      const rejected: RejectedFile[] = [];
      const documents: File[] = [];
      for (const { file, info, pages } of results) {
        const id = crypto.randomUUID();
        if (
          info.ok
            ? info.format === 'pdf'
            : file.type === 'application/pdf' || /\.pdf$/i.test(file.name)
        ) {
          documents.push(file);
          continue;
        }
        if (!info.ok) {
          rejected.push({ id, name: file.name, reason: info.reason });
          continue;
        }
        const item: QueueItem = {
          id,
          file,
          size: file.size,
          format: info.format,
          claimed: info.claimed,
          large: info.large,
          ...(info.animated ? { animated: true } : {}),
          previewUrl: info.displayable ? URL.createObjectURL(file) : null,
          width: null,
          height: null,
          conversion: { status: 'idle' },
          downloaded: false,
          where: null,
        };
        if (pages.length < 2) {
          items.push(item);
          continue;
        }
        const digits = Math.max(2, String(pages.at(-1)?.number).length);
        for (const [n, { number, bytes }] of pages.entries()) {
          const suffix = `-p${String(number).padStart(digits, '0')}`;
          const name = file.name.replace(/(\.[^.]*)?$/, (extension) => suffix + extension);
          items.push({
            ...item,
            id: n === 0 ? id : crypto.randomUUID(),
            // The same bytes under another name, not a copy.
            file: new File([file], name, { type: file.type, lastModified: file.lastModified }),
            page: number,
            size: bytes || file.size / pages.length,
            // The browsers that show TIFF files show their first page.
            previewUrl: n === 0 ? item.previewUrl : null,
          });
        }
      }
      set((s) => ({
        items: [...s.items, ...items],
        documents: [...s.documents, ...documents],
        rejected: [...s.rejected, ...rejected],
      }));
    },

    setDimensions: (id, width, height) =>
      set((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, width, height } : i)) })),

    dropPreview: (id) =>
      set((s) => ({
        items: s.items.map((i) => {
          if (i.id !== id) return i;
          revoke(i.previewUrl);
          return { ...i, previewUrl: null };
        }),
      })),

    remove: (id) => {
      abortRunning([id]);
      const item = get().items.find((i) => i.id === id);
      if (item) {
        revoke(item.previewUrl);
        revoke(outputUrl(item));
      }
      set((s) => ({ items: s.items.filter((i) => i.id !== id) }));
    },

    clear: () => {
      get().cancel();
      for (const item of get().items) {
        revoke(item.previewUrl);
        revoke(outputUrl(item));
      }
      set({ items: [], documents: [], rejected: [] });
    },

    dismissRejected: () => set({ rejected: [] }),
  };
});

/** The target in effect: the user's pick, else the smart default. */
export function targetFor(state: Pick<QueueState, 'items' | 'target'>): FormatId {
  return state.target ?? defaultTarget(state.items[0]?.format, readLastTarget());
}

/**
 * Leaving the page would lose work (spec §5.2): files still converting, or converted files that
 * were never downloaded.
 */
export function hasUnsavedWork(items: readonly QueueItem[]): boolean {
  return items.some(
    (i) =>
      i.conversion.status === 'queued' ||
      i.conversion.status === 'converting' ||
      (i.conversion.status === 'done' && !i.downloaded),
  );
}
