import { afterEach, describe, expect, it, vi } from 'vitest';

import { download, sha256, waitAsked } from './download.ts';

const URLS = { source: 'https://models.example/a.onnx', copy: 'https://site.example/a.onnx' };
const DIGEST = sha256('model');

/** Answers of each address, in order; the last one is repeated. */
function answers(byUrl: Record<string, Array<() => Response>>) {
  const calls: string[] = [];
  vi.stubGlobal('fetch', async (url: string) => {
    const nth = calls.filter((u) => u === url).length;
    calls.push(url);
    const list = byUrl[url] ?? [];
    const answer = list[Math.min(nth, list.length - 1)];
    if (!answer) throw new Error('unreachable');
    return answer();
  });
  return calls;
}
const ok = (text = 'model') => new Response(text);
const status = (code: number, headers?: HeadersInit) =>
  new Response('no', { status: code, headers });

describe('download', () => {
  const waits: number[] = [];
  const wait = async (seconds: number) => void waits.push(seconds);
  const run = () => download('a.onnx', URLS, DIGEST, wait);
  vi.spyOn(process.stdout, 'write').mockReturnValue(true);
  afterEach(() => {
    waits.length = 0;
    vi.unstubAllGlobals();
  });

  it('takes our copy without asking the source', async () => {
    const calls = answers({ [URLS.copy]: [() => ok()] });
    expect(new TextDecoder().decode(await run())).toBe('model');
    expect(calls).toEqual([URLS.copy]);
  });

  it.each([
    ['missing', () => status(404)],
    ['another file', () => ok('<html>')],
  ])('goes to the source when our copy is %s', async (_, copy) => {
    const calls = answers({ [URLS.copy]: [copy], [URLS.source]: [() => ok()] });
    expect(sha256(await run())).toBe(DIGEST);
    expect(calls).toEqual([URLS.copy, URLS.source]);
  });

  it('waits as long as a busy source asks, then tries again', async () => {
    answers({
      [URLS.source]: [
        () => status(429, { ratelimit: '"resolvers";r=0;t=234' }),
        () => status(503),
        () => ok(),
      ],
    });
    expect(sha256(await run())).toBe(DIGEST);
    expect(waits).toEqual([235, 15]);
  });

  it('gives up after more than 5 minutes, the time over which the host counts', async () => {
    const calls = answers({ [URLS.source]: [() => status(429)] });
    await expect(run()).rejects.toThrow('a.onnx: 429');
    expect(calls.filter((u) => u === URLS.source)).toHaveLength(6);
    expect(waits.reduce((sum, s) => sum + s, 0)).toBeGreaterThan(300);
  });

  it('never accepts other content, and does not insist on a missing file', async () => {
    answers({ [URLS.source]: [() => ok('other')] });
    await expect(run()).rejects.toThrow('unexpected content');
    answers({ [URLS.source]: [() => status(404)] });
    await expect(run()).rejects.toThrow('a.onnx: 404');
    expect(waits).toEqual([]);
  });

  it('reads both ways of asking to wait', () => {
    expect(waitAsked(new Headers({ 'retry-after': '30' }))).toBe(30);
    expect(waitAsked(new Headers({ ratelimit: '"api";r=0;t=12' }))).toBe(12);
    expect(waitAsked(new Headers())).toBeNull();
  });
});
