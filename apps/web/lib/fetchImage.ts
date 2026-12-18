import { formatFromMime } from '@imgalchemy/formats';

/** Largest image downloaded from a link. */
export const MAX_URL_BYTES = 100 * 1024 * 1024;
/** Time without receiving anything before giving up. */
const IDLE_MS = 30_000;

export type FetchImageProblem =
  /** CORS, a DNS error, a refused connection…: browsers don't say which. */
  | 'blocked'
  /** The site answered with an error (404, 403…). */
  | 'notFound'
  /** A web page or another file, not an image. */
  | 'notImage'
  | 'tooLarge'
  | 'offline'
  | 'timeout';

export class FetchImageError extends Error {
  readonly problem: FetchImageProblem;
  constructor(problem: FetchImageProblem) {
    super(problem);
    this.name = 'FetchImageError';
    this.problem = problem;
  }
}

/** Types servers use when they don't know: the first bytes of the file decide later. */
const UNKNOWN_TYPES = new Set(['', 'application/octet-stream', 'binary/octet-stream']);

function isImageType(contentType: string): boolean {
  const type = contentType.split(';')[0]?.trim().toLowerCase() ?? '';
  return type.startsWith('image/') || UNKNOWN_TYPES.has(type) || formatFromMime(type) !== null;
}

/** "https://example.com/a/My%20photo.jpg?w=200" → "My photo.jpg". */
export function nameFromUrl(url: URL): string {
  const last = url.pathname.split('/').filter(Boolean).at(-1) ?? '';
  let name = last;
  try {
    name = decodeURIComponent(last);
  } catch {
    // Not valid percent-encoding: the raw text is good enough.
  }
  // Characters no file system accepts, and control characters.
  // eslint-disable-next-line no-control-regex
  name = name.replace(/[\u0000-\u001f\u007f/\\:*?"<>|]+/g, '-').slice(-120);
  return name || 'image';
}

/**
 * Downloads an image straight from its site to the browser, never through a server of ours. No
 * cookie and no referrer is sent. Throws a FetchImageError, or an AbortError when `signal` aborts.
 */
export async function fetchImage(
  url: URL,
  signal: AbortSignal,
  maxBytes = MAX_URL_BYTES,
  idleMs = IDLE_MS,
): Promise<File> {
  // The user may cancel while the import chunk is still loading.
  if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
  // One controller for both reasons to stop (AbortSignal.any is too recent for older Safari).
  const controller = new AbortController();
  const stop = () => controller.abort();
  signal.addEventListener('abort', stop);
  let timedOut = false;
  const expire = () => {
    timedOut = true;
    stop();
  };
  let timer = setTimeout(expire, idleMs);
  const stillAlive = () => {
    clearTimeout(timer);
    timer = setTimeout(expire, idleMs);
  };
  try {
    const response = await fetch(url, {
      mode: 'cors',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: controller.signal,
    });
    if (!response.ok) throw await refuse(response, 'notFound');
    const type = response.headers.get('content-type') ?? '';
    if (!isImageType(type)) throw await refuse(response, 'notImage');
    if (Number(response.headers.get('content-length')) > maxBytes) {
      throw await refuse(response, 'tooLarge');
    }
    const chunks: Uint8Array<ArrayBuffer>[] = [];
    let size = 0;
    const reader = response.body?.getReader();
    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      stillAlive();
      size += value.byteLength;
      // The announced length can be missing or wrong: count what really arrives.
      if (size > maxBytes) {
        await reader.cancel().catch(() => undefined);
        throw new FetchImageError('tooLarge');
      }
      chunks.push(value);
    }
    if (!size) throw new FetchImageError('notImage');
    return new File(chunks, nameFromUrl(url), { type: type.split(';')[0]?.trim() ?? '' });
  } catch (error) {
    if (signal.aborted || error instanceof FetchImageError) throw error;
    if (timedOut) throw new FetchImageError('timeout');
    throw new FetchImageError(navigator.onLine === false ? 'offline' : 'blocked');
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', stop);
  }
}

/** Stops the download of an answer we don't want. */
async function refuse(response: Response, problem: FetchImageProblem): Promise<FetchImageError> {
  await response.body?.cancel().catch(() => undefined);
  return new FetchImageError(problem);
}
