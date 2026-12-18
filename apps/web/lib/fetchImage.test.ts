import { afterEach, describe, expect, it, vi } from 'vitest';

import { fetchImage, nameFromUrl } from './fetchImage.ts';
import { parseImageUrl } from './imageUrl.ts';

const URL_ = new URL('https://images.example/a/photo.png');
const live = () => new AbortController().signal;
const answer = (response: Response) => {
  const mock = vi.fn<typeof fetch>(async () => response);
  vi.stubGlobal('fetch', mock);
  return mock;
};
const png = (headers: Record<string, string> = {}) =>
  new Response(new Uint8Array(10), { headers: { 'content-type': 'image/png', ...headers } });

afterEach(() => vi.unstubAllGlobals());

describe('parseImageUrl', () => {
  it('accepts http(s) links only, and moves them to https', () => {
    expect(parseImageUrl(' https://a.example/x.png\n')?.href).toBe('https://a.example/x.png');
    expect(parseImageUrl('http://a.example/x.png')?.href).toBe('https://a.example/x.png');
    for (const bad of [
      '',
      'photo.png',
      'ftp://a.example/x.png',
      'file:///etc/passwd',
      'data:image/png;base64,AAAA',
      'javascript:alert(1)',
      'https://',
      'https://user:secret@a.example/x.png',
      'see https://a.example/x.png',
      'https://a.example/x.png https://a.example/y.png',
    ]) {
      expect(parseImageUrl(bad), bad).toBeNull();
    }
  });
});

describe('nameFromUrl', () => {
  it('reads the file name from the path, without the query', () => {
    expect(nameFromUrl(new URL('https://a.example/b/My%20photo.jpg?w=200#x'))).toBe('My photo.jpg');
    expect(nameFromUrl(new URL('https://a.example/'))).toBe('image');
    expect(nameFromUrl(new URL('https://a.example/a%2Fb%3Ac.png'))).toBe('a-b-c.png');
    expect(nameFromUrl(new URL('https://a.example/100%.png'))).toBe('100%.png');
  });
});

describe('fetchImage', () => {
  it('returns the image as a file, without cookies or referrer', async () => {
    const mock = answer(png({ 'content-type': 'image/png; charset=binary' }));
    const file = await fetchImage(URL_, live());
    expect(file).toMatchObject({ name: 'photo.png', type: 'image/png', size: 10 });
    expect(mock.mock.calls[0]?.[1]).toMatchObject({
      mode: 'cors',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
  });

  it('avoids a request after cancellation and rejects empty responses', async () => {
    const mock = answer(new Response(null, { status: 204 }));
    const user = new AbortController();
    user.abort();
    await expect(fetchImage(URL_, user.signal)).rejects.toMatchObject({ name: 'AbortError' });
    expect(mock).not.toHaveBeenCalled();
    await expect(fetchImage(URL_, live())).rejects.toMatchObject({ problem: 'notImage' });
  });

  it('lets the magic bytes decide when the server gives no useful type', async () => {
    answer(png({ 'content-type': 'application/octet-stream' }));
    await expect(fetchImage(URL_, live())).resolves.toMatchObject({ size: 10 });
  });

  it('refuses pages, errors and images over the limit', async () => {
    answer(new Response('<html>', { headers: { 'content-type': 'text/html' } }));
    await expect(fetchImage(URL_, live())).rejects.toMatchObject({ problem: 'notImage' });
    answer(new Response('', { status: 404 }));
    await expect(fetchImage(URL_, live())).rejects.toMatchObject({ problem: 'notFound' });
    answer(png({ 'content-length': '5000' }));
    await expect(fetchImage(URL_, live(), 100)).rejects.toMatchObject({ problem: 'tooLarge' });
    // No announced length: counted while it arrives.
    answer(png());
    await expect(fetchImage(URL_, live(), 5)).rejects.toMatchObject({ problem: 'tooLarge' });
  });

  it('tells a blocked download from an offline device', async () => {
    const fail = vi.fn<typeof fetch>(async () => {
      throw new TypeError('Failed to fetch');
    });
    vi.stubGlobal('fetch', fail);
    vi.stubGlobal('navigator', { onLine: true });
    await expect(fetchImage(URL_, live())).rejects.toMatchObject({ problem: 'blocked' });
    vi.stubGlobal('navigator', { onLine: false });
    await expect(fetchImage(URL_, live())).rejects.toMatchObject({ problem: 'offline' });
  });

  it('gives up on a silent site, and stops when the user cancels', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>(
        (_, init) =>
          new Promise((_resolve, reject) => {
            init?.signal?.addEventListener('abort', () =>
              reject(new DOMException('Aborted', 'AbortError')),
            );
          }),
      ),
    );
    await expect(fetchImage(URL_, live(), 100, 10)).rejects.toMatchObject({ problem: 'timeout' });
    const user = new AbortController();
    const pending = fetchImage(URL_, user.signal);
    user.abort();
    await expect(pending).rejects.toMatchObject({ name: 'AbortError' });
  });
});
