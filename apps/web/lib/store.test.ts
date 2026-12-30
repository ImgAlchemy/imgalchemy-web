import { readFile } from 'node:fs/promises';

import type { ConvertOptions, FormatId } from '@imgalchemy/formats';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_HIDE } from './areas.ts';
import type { Edit } from './convert.ts';
import {
  NO_TRANSFORM,
  defaultTarget,
  downloadNames,
  cloudProblem,
  hasUnsavedWork,
  parseStoredSettings,
  useQueue,
} from './store.ts';
import { DEFAULT_WATERMARK } from './watermark/settings.ts';

/** The cloud flag (lib/flags.ts), switched per test: on by default to test the cloud path. */
const flags = vi.hoisted(() => ({ cloud: true }));
vi.mock('./flags.ts', () => ({
  get CLOUD_ENABLED() {
    return flags.cloud;
  },
}));

/** Every call the fake engine received, still pending until `finish` is called. */
interface Call {
  to: FormatId;
  options: ConvertOptions;
  signal: AbortSignal;
  edit?: Edit;
  finish: () => void;
}
const calls: Call[] = [];

/** The fake API: what each cloud call does, set per test. */
const cloud = {
  upload: vi.fn(),
  follow: vi.fn(),
  fetchResult: vi.fn(),
  deleteJob: vi.fn(),
};
vi.mock('./cloud/client.ts', () => {
  class CloudError extends Error {
    constructor(
      readonly code: string,
      message: string,
      readonly details?: Record<string, unknown>,
    ) {
      super(message);
    }
  }
  return {
    CloudError,
    upload: (...args: unknown[]) => cloud.upload(...args),
    follow: (...args: unknown[]) => cloud.follow(...args),
    fetchResult: (...args: unknown[]) => cloud.fetchResult(...args),
    deleteJob: (...args: unknown[]) => cloud.deleteJob(...args),
  };
});

vi.mock('./convert.ts', () => ({
  WORKERS: 2,
  convertLocally: (
    _file: Blob,
    _from: FormatId,
    to: FormatId,
    options: ConvertOptions,
    edit: Edit | undefined,
    signal: AbortSignal,
  ) =>
    new Promise((resolve, reject) => {
      signal.addEventListener('abort', () => reject(new DOMException('stop', 'AbortError')));
      calls.push({
        to,
        options,
        signal,
        edit,
        finish: () => resolve({ blob: new Blob(['abcd']), width: 1, height: 1, info: {} }),
      });
    }),
}));

const PNG = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0x0d]);
const TIFF = Uint8Array.from([0x49, 0x49, 0x2a, 0, 8, 0, 0, 0]);

beforeEach(() => {
  useQueue.getState().clear();
  useQueue.setState({
    target: 'webp',
    transform: NO_TRANSFORM,
    settings: {},
    metadata: { keep: 'none', location: false },
    autoConvert: true,
    cloudConsent: 'ask',
  });
  calls.length = 0;
  for (const fn of Object.values(cloud)) fn.mockReset();
  cloud.upload.mockImplementation(async (_f, _to, _o, onProgress: (n: number) => void) => {
    onProgress(0.5);
    return { jobId: 'job-1', expiresAt: '2026-11-30T13:00:00.000Z' };
  });
  cloud.follow.mockImplementation(async (_id, _signal, onUpdate: (j: unknown) => void) => {
    onUpdate({ status: 'processing', progress: 40 });
    return {
      id: 'job-1',
      status: 'done',
      progress: 100,
      result: { url: '/v1/files/t', size: 3, width: 2, height: 2, format: 'webp' },
    };
  });
  cloud.fetchResult.mockResolvedValue(new Blob(['abc'], { type: 'image/webp' }));
  cloud.deleteJob.mockResolvedValue(undefined);
});

const statuses = () => useQueue.getState().items.map((i) => i.conversion.status);
const idle = () => vi.waitFor(() => expect(useQueue.getState().converting).toBe(false));
/** Lets the runner pick the next files (it awaits the engine import first). */
const settle = () => new Promise((r) => setTimeout(r, 0));
const addPngs = (count: number) =>
  useQueue
    .getState()
    .addFiles(Array.from({ length: count }, (_, n) => new File([PNG], `${n + 1}.png`)));

describe('queue store', () => {
  it('adds supported files and rejects the others', async () => {
    await useQueue
      .getState()
      .addFiles([
        new File([PNG], 'a.png'),
        new File([TIFF], 'scan.tif'),
        new File(['hello'], 'notes.txt'),
      ]);
    const { items, rejected } = useQueue.getState();
    expect(items.map((i) => [i.file.name, i.format, !!i.previewUrl])).toEqual([
      ['a.png', 'png', true],
      ['scan.tif', 'tiff', true],
    ]);
    expect(rejected).toEqual([
      expect.objectContaining({ name: 'notes.txt', reason: 'unsupported' }),
    ]);
  });

  it('keeps the order across several additions', async () => {
    await useQueue.getState().addFiles([new File([PNG], '1.png')]);
    await useQueue.getState().addFiles([new File([PNG], '2.png'), new File([PNG], '3.png')]);
    expect(useQueue.getState().items.map((i) => i.file.name)).toEqual(['1.png', '2.png', '3.png']);
  });

  it('sets dimensions, drops previews, removes and clears', async () => {
    await useQueue.getState().addFiles([new File([PNG], 'a.png'), new File([PNG], 'b.png')]);
    const [a, b] = useQueue.getState().items;
    if (!a || !b) throw new Error('items missing');

    useQueue.getState().setDimensions(a.id, 640, 480);
    expect(useQueue.getState().items[0]).toMatchObject({ width: 640, height: 480 });

    useQueue.getState().dropPreview(b.id);
    expect(useQueue.getState().items[1]?.previewUrl).toBeNull();

    useQueue.getState().remove(a.id);
    expect(useQueue.getState().items.map((i) => i.id)).toEqual([b.id]);

    useQueue.getState().clear();
    expect(useQueue.getState()).toMatchObject({ items: [], rejected: [] });
  });

  it('dismisses the rejected list', async () => {
    await useQueue.getState().addFiles([new File([], 'empty.png')]);
    expect(useQueue.getState().rejected).toHaveLength(1);
    useQueue.getState().dismissRejected();
    expect(useQueue.getState().rejected).toEqual([]);
  });
});

describe('conversion helpers', () => {
  it('picks JPG for HEIC/AVIF/WebP inputs and WebP otherwise, unless a format was used before', () => {
    expect(defaultTarget('heic', null)).toBe('jpg');
    expect(defaultTarget('webp', null)).toBe('jpg');
    expect(defaultTarget('png', null)).toBe('webp');
    expect(defaultTarget(undefined, null)).toBe('webp');
    expect(defaultTarget('heic', 'png')).toBe('png');
  });

  it('resets finished results when the target changes', async () => {
    await useQueue.getState().addFiles([new File([PNG], 'a.png')]);
    useQueue.setState((s) => ({
      items: s.items.map((i) => ({ ...i, conversion: { status: 'error', problem: 'internal' } })),
    }));
    useQueue.getState().setTarget('png');
    const state = useQueue.getState();
    expect(state.target).toBe('png');
    expect(state.items[0]?.conversion).toEqual({ status: 'idle' });
  });
});

describe('conversion runner', () => {
  it('converts new files with the settings of the target format', async () => {
    useQueue.getState().setOption('webp', 'quality', 55);
    await addPngs(2);
    useQueue.getState().convertNew();
    await settle();
    expect(statuses()).toEqual(['converting', 'converting']);
    expect(calls.map((c) => [c.to, c.options.quality])).toEqual([
      ['webp', 55],
      ['webp', 55],
    ]);
    for (const call of calls) call.finish();
    await idle();
    expect(useQueue.getState().items.map((i) => i.conversion)).toEqual([
      expect.objectContaining({ status: 'done', format: 'webp', size: 4 }),
      expect.objectContaining({ status: 'done', format: 'webp', size: 4 }),
    ]);
    const { items, rename } = useQueue.getState();
    expect([...downloadNames(items, rename).values()]).toEqual(['1.webp', '2.webp']);
  });

  it('feeds the workers a few files at a time and picks up files added meanwhile', async () => {
    await addPngs(5);
    useQueue.getState().convertNew();
    await settle();
    // poolSize (2) + 1 lane reading the next file.
    expect(calls).toHaveLength(3);
    await addPngs(1);
    useQueue.getState().convertNew();
    for (let n = 0; n < 6; n++) {
      await vi.waitFor(() => expect(calls[n]).toBeDefined());
      calls[n]?.finish();
    }
    await idle();
    expect(statuses()).toEqual(Array(6).fill('done'));
  });

  it('re-runs the files when a setting of the target changes, not for other formats', async () => {
    await addPngs(1);
    useQueue.getState().convertNew();
    await settle();
    calls[0]?.finish();
    await idle();

    useQueue.getState().setOption('jpg', 'quality', 40);
    expect(statuses()).toEqual(['done']);

    useQueue.getState().setOption('webp', 'quality', 40);
    expect(statuses()).toEqual(['idle']);
    expect(useQueue.getState().settings).toEqual({ jpg: { quality: 40 }, webp: { quality: 40 } });
  });

  it('restarts a running file with the new settings', async () => {
    await addPngs(1);
    useQueue.getState().convertNew();
    await settle();
    const first = calls[0];
    useQueue.getState().setOption('webp', 'lossless', true);
    expect(first?.signal.aborted).toBe(true);
    await vi.waitFor(() => expect(calls).toHaveLength(2));
    expect(calls[1]?.options.lossless).toBe(true);
    calls[1]?.finish();
    await idle();
    expect(statuses()).toEqual(['done']);
  });

  it('ignores invalid values and resets a format to its defaults', () => {
    useQueue.getState().setOption('webp', 'quality', 'loud');
    useQueue.getState().setOption('webp', 'palette', true);
    expect(useQueue.getState().settings).toEqual({});
    useQueue.getState().setOption('webp', 'quality', 30);
    useQueue.getState().resetOptions('webp');
    expect(useQueue.getState().settings).toEqual({});
  });

  it('cancels everything; auto-convert leaves cancelled files alone, Convert restarts them', async () => {
    await addPngs(4);
    useQueue.getState().convertNew();
    await settle();
    useQueue.getState().cancel();
    expect(statuses()).toEqual(Array(4).fill('cancelled'));
    expect(calls.every((c) => c.signal.aborted)).toBe(true);
    await idle();

    useQueue.getState().convertNew();
    expect(statuses()).toEqual(Array(4).fill('cancelled'));

    useQueue.getState().convertAll();
    expect(statuses()).toEqual(Array(4).fill('queued'));
    useQueue.getState().cancel();
    await idle();
  });

  it('stops and retries one file', async () => {
    await addPngs(2);
    useQueue.getState().convertNew();
    await settle();
    const [a] = useQueue.getState().items;
    if (!a) throw new Error('item missing');

    useQueue.getState().cancelOne(a.id);
    expect(statuses()).toEqual(['cancelled', 'converting']);
    expect(calls[0]?.signal.aborted).toBe(true);
    calls[1]?.finish();
    await idle();
    expect(statuses()).toEqual(['cancelled', 'done']);

    useQueue.getState().retry(a.id);
    await vi.waitFor(() => expect(calls).toHaveLength(3));
    calls[2]?.finish();
    await idle();
    expect(statuses()).toEqual(['done', 'done']);
  });

  it('asks before sending formats without a local codec to the cloud', async () => {
    await useQueue.getState().addFiles([new File([TGA], 'layers.tga')]);
    useQueue.getState().convertNew();
    await idle();
    expect(useQueue.getState().items[0]).toMatchObject({
      where: 'cloud',
      conversion: { status: 'awaitingConsent' },
    });
    expect(calls).toHaveLength(0);
    expect(cloud.upload).not.toHaveBeenCalled();
  });

  it('converts TIFF on the device', async () => {
    await useQueue.getState().addFiles([new File([TIFF], 'scan.tif')]);
    expect(useQueue.getState().items[0]).toMatchObject({ file: { name: 'scan.tif' }, size: 8 });
    useQueue.getState().convertNew();
    await settle();
    expect(calls).toHaveLength(1);
    calls[0]?.finish();
    await idle();
    expect(useQueue.getState().items[0]?.conversion).toMatchObject({ status: 'done' });
  });

  it('converts each page of a TIFF as a file of its own, never in the cloud', async () => {
    const bytes = await readFile(new URL('../e2e/fixtures/two-pages.tif', import.meta.url));
    const file = new File([new Uint8Array(bytes)], 'my.scan.tif', { type: 'image/tiff' });
    await useQueue.getState().addFiles([file]);
    const { items } = useQueue.getState();
    expect(items.map((i) => [i.file.name, i.page])).toEqual([
      ['my.scan-p01.tif', 1],
      ['my.scan-p02.tif', 2],
    ]);
    // Each counts for its own part, so that the total is not twice the file.
    expect(items.reduce((sum, i) => sum + i.size, 0)).toBeLessThanOrEqual(file.size);
    useQueue.getState().convertNew();
    await vi.waitFor(() => expect(calls).toHaveLength(2));
    expect(calls.map((call) => call.edit)).toEqual([{ page: 1 }, { page: 2 }]);
    for (const call of calls) call.finish();
    await idle();
    expect([...downloadNames(useQueue.getState().items, '{name}.{ext}').values()]).toEqual([
      'my.scan-p01.webp',
      'my.scan-p02.webp',
    ]);
    // JPEG XL needs the server, which would only send back the first page.
    useQueue.getState().setTarget('jxl');
    useQueue.getState().convertNew();
    await idle();
    expect(statuses()).toEqual(['error', 'error']);
    expect(cloud.upload).not.toHaveBeenCalled();
  });

  it('converts HEIC on the device, in every browser', async () => {
    const HEIC = Uint8Array.from([0, 0, 0, 0x18, ...[...'ftypheic'].map((c) => c.charCodeAt(0))]);
    await useQueue.getState().addFiles([new File([HEIC], 'IMG_0001.HEIC')]);
    useQueue.getState().convertNew();
    await vi.waitFor(() => expect(calls).toHaveLength(1));
    calls[0]?.finish();
    await idle();
    expect(useQueue.getState().items[0]?.conversion).toMatchObject({ status: 'done' });
    expect(cloud.upload).not.toHaveBeenCalled();
  });
});

/** No signature: known by its extension and length. */
const TGA = new Uint8Array(18);

describe('v1, cloud off', () => {
  beforeEach(() => {
    flags.cloud = false;
    return () => {
      flags.cloud = true;
    };
  });

  it('marks server-only conversions as coming soon, never asks, never uploads', async () => {
    await useQueue.getState().addFiles([new File([TGA], 'layers.tga')]);
    useQueue.getState().convertNew();
    await idle();
    const [tga] = useQueue.getState().items;
    expect(tga?.conversion).toEqual({ status: 'error', problem: 'soon', to: 'webp' });
    expect(useQueue.getState().cloudConsent).toBe('ask');
    expect(cloud.upload).not.toHaveBeenCalled();
    expect(calls).toHaveLength(0);
  });

  it('Convert does not retry them: nothing can fix them in this version', async () => {
    await useQueue.getState().addFiles([new File([TGA], 'layers.tga')]);
    useQueue.getState().convertNew();
    await idle();
    useQueue.getState().convertAll();
    await idle();
    expect(useQueue.getState().items[0]?.conversion).toMatchObject({ problem: 'soon' });
    expect(cloud.upload).not.toHaveBeenCalled();
  });
});

describe('cloud path', () => {
  const addTga = async () => {
    await useQueue.getState().addFiles([new File([TGA], 'layers.tga')]);
    useQueue.getState().convertNew();
    await idle();
  };

  it('converts on the server once the user continues, with progress, into the same queue', async () => {
    await addTga();
    const seen: unknown[] = [];
    const stop = useQueue.subscribe((s) => seen.push(s.items[0]?.conversion));
    useQueue.getState().setCloudConsent('granted');
    await idle();
    stop();
    expect(seen).toContainEqual({ status: 'converting', stage: 'upload', progress: 50 });
    expect(seen).toContainEqual({ status: 'converting', stage: 'server', progress: 40 });
    expect(useQueue.getState().items[0]).toMatchObject({
      where: 'cloud',
      downloaded: false,
      conversion: { status: 'done', format: 'webp', size: 3, cloudJobId: 'job-1' },
    });
    // Only API options are sent along (registry + keepMetadata, no "rename").
    expect(cloud.upload.mock.calls[0]?.[1]).toBe('webp');
    const { items, rename } = useQueue.getState();
    expect([...downloadNames(items, rename).values()]).toEqual(['layers.webp']);
  });

  it('skips the files when the user says no, and remembers it for the next ones', async () => {
    await addTga();
    useQueue.getState().setCloudConsent('denied');
    expect(statuses()).toEqual(['skipped']);
    await addTga();
    expect(statuses()).toEqual(['skipped', 'skipped']);
    expect(cloud.upload).not.toHaveBeenCalled();
  });

  it('translates API errors for the card', async () => {
    useQueue.setState({ cloudConsent: 'granted' });
    cloud.upload.mockRejectedValueOnce(
      Object.assign(new Error('big'), { code: 'FILE_TOO_LARGE', details: { limit: 52428800 } }),
    );
    await addTga();
    expect(useQueue.getState().items[0]?.conversion).toEqual({
      status: 'error',
      problem: 'cloudTooLarge',
      limit: 52428800,
    });
    expect(cloudProblem('QUOTA_EXCEEDED', true)).toBe('quota');
    expect(cloudProblem('RATE_LIMITED', true)).toBe('quota');
    expect(cloudProblem('NETWORK', false)).toBe('offline');
    expect(cloudProblem('NETWORK', true)).toBe('cloud');
    expect(cloudProblem('JOB_EXPIRED', true)).toBe('expired');
    expect(cloudProblem('UNSUPPORTED_INPUT', true)).toBe('unsupported');
    expect(cloudProblem('WHATEVER', true)).toBe('internal');
  });

  it('reports a failed server job', async () => {
    useQueue.setState({ cloudConsent: 'granted' });
    cloud.follow.mockResolvedValueOnce({
      status: 'error',
      progress: 0,
      error: { code: 'CORRUPT_FILE', message: 'x' },
    });
    await addTga();
    expect(useQueue.getState().items[0]?.conversion).toEqual({
      status: 'error',
      problem: 'corrupt',
    });
  });

  it('deletes a result from the server on request', async () => {
    useQueue.setState({ cloudConsent: 'granted' });
    await addTga();
    const [item] = useQueue.getState().items;
    if (!item) throw new Error('item missing');
    await useQueue.getState().deleteFromServer(item.id);
    expect(cloud.deleteJob).toHaveBeenCalledWith('job-1');
    expect(useQueue.getState().items[0]?.conversion).toMatchObject({ cloudDeleted: true });
  });

  it('cancelling a cloud conversion deletes its server job', async () => {
    useQueue.setState({ cloudConsent: 'granted' });
    cloud.follow.mockImplementationOnce(
      (_id, signal: AbortSignal) =>
        new Promise((_, reject) => signal.addEventListener('abort', () => reject(new Error('x')))),
    );
    await useQueue.getState().addFiles([new File([TGA], 'layers.tga')]);
    useQueue.getState().convertNew();
    await vi.waitFor(() => expect(cloud.follow).toHaveBeenCalled());
    useQueue.getState().cancel();
    await idle();
    await vi.waitFor(() => expect(cloud.deleteJob).toHaveBeenCalledWith('job-1'));
    expect(statuses()).toEqual(['cancelled']);
  });

  it('remembers the answer for the browser session', () => {
    const memory = new Map<string, string>();
    vi.stubGlobal('sessionStorage', {
      getItem: (k: string) => memory.get(k) ?? null,
      setItem: (k: string, v: string) => memory.set(k, v),
    });
    try {
      useQueue.getState().setCloudConsent('denied');
      expect(memory.get('imgalchemy:cloud-consent')).toBe('denied');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('target changes', () => {
  it('re-runs the files when the smart default target is replaced (stored last target)', async () => {
    const memory = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => memory.get(k) ?? null,
      setItem: (k: string, v: string) => memory.set(k, v),
    });
    try {
      useQueue.setState({ target: null });
      await addPngs(1);
      useQueue.setState((s) => ({
        items: s.items.map((i) => ({
          ...i,
          conversion: { status: 'done', blob: new Blob(), url: 'blob:x', size: 1, format: 'webp' },
        })),
      }));
      useQueue.getState().setTarget('jpg');
      expect(memory.get('imgalchemy:target')).toBe('jpg');
      expect(statuses()).toEqual(['idle']);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('downloads', () => {
  const done = (format: FormatId = 'webp') =>
    ({ status: 'done', blob: new Blob(), url: 'blob:x', size: 1, format }) as const;

  it('names the converted files with the pattern, unique and in list order', async () => {
    await useQueue
      .getState()
      .addFiles([
        new File([PNG], 'photo.png'),
        new File([TIFF], 'scan.tif'),
        new File([PNG], 'photo.png'),
        new File([PNG], 'Photo.PNG'),
      ]);
    useQueue.setState((s) => ({
      items: s.items.map((i) => (i.format === 'png' ? { ...i, conversion: done() } : i)),
    }));
    const { items } = useQueue.getState();
    expect([...downloadNames(items, '{name}.{ext}').values()]).toEqual([
      'photo.webp',
      'photo-1.webp',
      'Photo-2.webp',
    ]);
    // A preview stops after successful outputs, even if an earlier input is still pending.
    expect([...downloadNames(items, '{name}.{ext}', 2).values()]).toEqual([
      'photo.webp',
      'photo-1.webp',
    ]);
    expect([...downloadNames(items, 'img-{n}', 2).values()]).toEqual(['img-1.webp', 'img-3.webp']);
    // {n} is the position in the whole list (the TIFF is 2nd).
    expect([...downloadNames(items, 'img-{n}').values()]).toEqual([
      'img-1.webp',
      'img-3.webp',
      'img-4.webp',
    ]);
  });

  it('renames without converting again, and remembers the pattern', async () => {
    await addPngs(1);
    useQueue.setState((s) => ({ items: s.items.map((i) => ({ ...i, conversion: done() })) }));
    useQueue.getState().setRename('  {name}-small.{ext} ');
    expect(useQueue.getState().rename).toBe('{name}-small.{ext}');
    expect(statuses()).toEqual(['done']);
    useQueue.getState().setRename('');
    expect(useQueue.getState().rename).toBe('{name}.{ext}');
  });

  it('warns before leaving while converting or with results not downloaded', async () => {
    await addPngs(2);
    const items = () => useQueue.getState().items;
    expect(hasUnsavedWork(items())).toBe(false);
    useQueue.setState((s) => ({
      items: s.items.map((i) => ({ ...i, conversion: done() })),
    }));
    expect(hasUnsavedWork(items())).toBe(true);
    useQueue.getState().markDownloaded(items().map((i) => i.id));
    expect(hasUnsavedWork(items())).toBe(false);
    useQueue.setState((s) => ({
      items: s.items.map((i, n) => (n === 0 ? { ...i, conversion: { status: 'converting' } } : i)),
    }));
    expect(hasUnsavedWork(items())).toBe(true);
  });

  it('a new result is not downloaded yet', async () => {
    await addPngs(1);
    const [item] = useQueue.getState().items;
    if (!item) throw new Error('item missing');
    useQueue.getState().markDownloaded([item.id]);
    useQueue.getState().convertNew();
    await settle();
    calls[0]?.finish();
    await idle();
    expect(useQueue.getState().items[0]?.downloaded).toBe(false);
  });
});

describe('settings of one file', () => {
  it('converts that file again, alone, with its own quality', async () => {
    await addPngs(2);
    useQueue.getState().convertNew();
    await settle();
    for (const call of calls) call.finish();
    await idle();
    const [first] = useQueue.getState().items;
    if (!first) throw new Error('item missing');

    useQueue.getState().setItemOption(first.id, 'quality', 30);
    expect(statuses()).toEqual(['queued', 'done']);
    await settle();
    expect(calls).toHaveLength(3);
    expect(calls[2]?.options.quality).toBe(30);
    // Another change while it runs replaces it.
    useQueue.getState().setItemOption(first.id, 'quality', 40);
    expect(calls[2]?.signal.aborted).toBe(true);
    await vi.waitFor(() => expect(calls).toHaveLength(4));
    expect(calls[3]?.options.quality).toBe(40);
    calls[3]?.finish();
    await idle();
    expect(statuses()).toEqual(['done', 'done']);
    expect(useQueue.getState().settings).toEqual({});
  });

  it('gives way to a later choice for every file', async () => {
    await addPngs(1);
    const id = useQueue.getState().items[0]?.id ?? '';
    useQueue.getState().setItemOption(id, 'quality', 30);
    useQueue.getState().setItemOption(id, 'nope', 1);
    expect(useQueue.getState().items[0]?.overrides).toEqual({ webp: { quality: 30 } });
    useQueue.getState().setOption('webp', 'quality', 70);
    expect(useQueue.getState().items[0]?.overrides).toEqual({ webp: {} });
  });
});

describe('metadata to keep', () => {
  const png = () => new File([PNG], 'photo.png', { type: 'image/png' });

  it('asks for nothing by default, then for what was chosen', async () => {
    await useQueue.getState().addFiles([png()]);
    useQueue.getState().convertNew();
    await settle();
    expect(calls[0]?.options).not.toHaveProperty('metadata');
    calls[0]?.finish();
    await idle();

    useQueue.getState().setMetadata({ keep: 'all' });
    expect(useQueue.getState().items[0]?.conversion.status).not.toBe('done');
    useQueue.getState().convertNew();
    await settle();
    expect(calls[1]?.options.metadata).toEqual({ keep: 'all', location: false });
  });

  it('forgets the location choice as soon as "everything" is left', () => {
    const { setMetadata } = useQueue.getState();
    setMetadata({ location: true });
    expect(useQueue.getState().metadata).toEqual({ keep: 'none', location: false });
    setMetadata({ keep: 'all', location: true });
    expect(useQueue.getState().metadata).toEqual({ keep: 'all', location: true });
    setMetadata({ keep: 'date' });
    setMetadata({ keep: 'all' });
    expect(useQueue.getState().metadata).toEqual({ keep: 'all', location: false });
  });

  it('does not ask for it, or redo the results, when the format cannot hold any', async () => {
    useQueue.setState({ target: 'bmp' });
    await useQueue.getState().addFiles([png()]);
    useQueue.getState().convertNew();
    await settle();
    calls[0]?.finish();
    await idle();
    useQueue.getState().setMetadata({ keep: 'all' });
    expect(useQueue.getState().items[0]?.conversion.status).toBe('done');
    expect(calls[0]?.options).not.toHaveProperty('metadata');
  });

  it('reads the stored choice, never a location without "everything"', () => {
    const stored = (metadata: unknown) =>
      parseStoredSettings(JSON.stringify({ metadata })).metadata;
    expect(stored({ keep: 'all', location: true })).toEqual({ keep: 'all', location: true });
    expect(stored({ keep: 'date', location: true })).toEqual({ keep: 'date', location: false });
    expect(stored({ keep: 'gps', location: true })).toEqual({ keep: 'none', location: false });
    expect(stored('all')).toEqual({ keep: 'none', location: false });
  });
});

describe('stored settings', () => {
  it('reads valid settings and the auto-convert choice', () => {
    expect(
      parseStoredSettings(
        JSON.stringify({ formats: { jpg: { quality: 60, x: 1 } }, autoConvert: false }),
      ),
    ).toEqual({
      settings: { jpg: { quality: 60 } },
      autoConvert: false,
      rename: '{name}.{ext}',
      metadata: { keep: 'none', location: false },
    });
    expect(parseStoredSettings(JSON.stringify({ rename: 'img-{n}' })).rename).toBe('img-{n}');
  });

  it('falls back to the defaults on missing or broken data', () => {
    const defaults = {
      settings: {},
      autoConvert: true,
      rename: '{name}.{ext}',
      metadata: { keep: 'none', location: false },
    };
    expect(parseStoredSettings(null)).toEqual(defaults);
    expect(parseStoredSettings('{not json')).toEqual(defaults);
    expect(parseStoredSettings('42')).toEqual(defaults);
  });
});

describe('watermark and blur tools', () => {
  const AREA = { x: 0.1, y: 0.1, width: 0.5, height: 0.5 };
  const add = (...names: string[]) =>
    useQueue.getState().addFiles(names.map((name) => new File([PNG], name)));

  it('never converts a file before there is something to hide in it', async () => {
    useQueue.getState().setTransform({ hide: DEFAULT_HIDE });
    await add('a.png', 'b.png');
    useQueue.getState().convertNew();
    useQueue.getState().convertAll();
    expect(statuses()).toEqual(['idle', 'idle']);

    const [a, b] = useQueue.getState().items;
    useQueue.getState().setAreas([a?.id ?? ''], [AREA]);
    await vi.waitFor(() => expect(calls).toHaveLength(1));
    expect(calls[0]?.edit).toEqual({ hide: { areas: [AREA], ...DEFAULT_HIDE } });
    calls[0]?.finish();
    await idle();
    expect(statuses()).toEqual(['done', 'idle']);

    // Without areas again, the hidden version goes away with them.
    useQueue.getState().setAreas([a?.id ?? '', b?.id ?? ''], []);
    expect(statuses()).toEqual(['idle', 'idle']);
  });

  it('waits again when the watermark is emptied while converting', async () => {
    useQueue.setState({
      transform: { ...NO_TRANSFORM, hide: DEFAULT_HIDE },
    });
    await add('a.png');
    const id = useQueue.getState().items[0]?.id ?? '';
    useQueue.getState().setAreas([id], [AREA]);
    await vi.waitFor(() => expect(calls).toHaveLength(1));
    useQueue.getState().setTransform({ watermark: DEFAULT_WATERMARK });
    await idle();
    expect(calls[0]?.signal.aborted).toBe(true);
    expect(calls).toHaveLength(1);
    expect(statuses()).toEqual(['idle']);
  });

  it('never sends a picture to the server, which would ignore the tool', async () => {
    useQueue.setState({
      target: 'jxl',
      cloudConsent: 'granted',
      transform: { ...NO_TRANSFORM, hide: DEFAULT_HIDE },
    });
    await add('a.png');
    useQueue.getState().setAreas([useQueue.getState().items[0]?.id ?? ''], [AREA]);
    await idle();
    expect(cloud.upload).not.toHaveBeenCalled();
    expect(useQueue.getState().items[0]?.conversion).toEqual({
      status: 'error',
      problem: 'unsupported',
    });
  });
});
