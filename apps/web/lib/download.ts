import { createHash } from 'node:crypto';

/** Build scripts only: files fetched from other sites, checked against a known SHA-256. */

/** Longest wait asked by a busy host that we accept: Hugging Face counts over 5 minutes. */
const MAX_WAIT_S = 310;
/** Waits between tries when the host doesn't say how long: 6 minutes in all. */
const WAITS_S = [5, 15, 40, 100, 200];

const sleep = (seconds: number) => new Promise<void>((done) => setTimeout(done, seconds * 1000));

export const sha256 = (data: Uint8Array | string) =>
  createHash('sha256').update(data).digest('hex');

/** Seconds to wait, from `Retry-After: 30` or `RateLimit: "api";r=0;t=30`. */
export function waitAsked(headers: Headers): number | null {
  const seconds =
    /^\s*(\d+)\s*$/.exec(headers.get('retry-after') ?? '') ??
    /;\s*t=(\d+)/.exec(headers.get('ratelimit') ?? '');
  return seconds ? Number(seconds[1]) : null;
}

class FinalError extends Error {}

/** Busy or broken for now: worth another try, unlike a 404. */
const isTemporary = (status: number) => status === 408 || status === 429 || status >= 500;

/**
 * The file, from our own copy when it is there, else from its source. A source that is busy
 * (429), broken or unreachable is tried again for a few minutes. Throws when nothing has the
 * expected content.
 */
export async function download(
  name: string,
  { source, copy }: { source: string; copy: string },
  digest: string,
  wait: (seconds: number) => Promise<void> = sleep,
): Promise<Uint8Array> {
  const get = (url: string) => fetch(url, { signal: AbortSignal.timeout(120_000) });
  try {
    const response = await get(copy);
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (response.ok && sha256(bytes) === digest) return bytes;
  } catch {
    // No copy: the source has it.
  }
  for (let attempt = 0; ; attempt++) {
    let problem: string;
    let asked: number | null = null;
    try {
      const response = await get(source);
      if (response.ok) {
        const bytes = new Uint8Array(await response.arrayBuffer());
        if (sha256(bytes) !== digest) throw new FinalError(`${name}: unexpected content`);
        return bytes;
      }
      await response.body?.cancel();
      problem = String(response.status);
      if (!isTemporary(response.status)) throw new FinalError(`${name}: ${problem}`);
      asked = waitAsked(response.headers);
    } catch (error) {
      if (error instanceof FinalError) throw error;
      problem = error instanceof Error ? error.message : String(error);
    }
    const planned = WAITS_S[attempt];
    if (planned === undefined || (asked ?? 0) > MAX_WAIT_S) throw new Error(`${name}: ${problem}`);
    const seconds = Math.max(planned, (asked ?? 0) + 1);
    process.stdout.write(`${name}: ${problem}, new try in ${seconds} s\n`);
    await wait(seconds);
  }
}
