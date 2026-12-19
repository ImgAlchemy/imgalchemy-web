const namePrefix = 'imgalchemy-shell-';
const version = namePrefix + 'BUILD_ID';
/** Home page in the language last used: the installed app always opens on "/". */
const LAST_HOME = '/last-home';
const shares = new Map();
self.addEventListener('install', (event) =>
  event.waitUntil(caches.open(version).then((cache) => cache.addAll(['SHELL']))),
);
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(namePrefix) && key !== version) await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener('message', (event) => {
  const page = event.data?.page;
  if (page && new URL(page, self.location.origin).origin === self.location.origin) {
    const home = page.match(/^\/[a-z]{2}(?=\/|$)/)?.[0] ?? '/';
    event.waitUntil(
      caches.open(version).then(async (cache) => {
        await cache.put(LAST_HOME, new Response(home));
        for (const path of new Set([home, page]))
          if (!(await cache.match(path))) await cache.add(path);
      }),
    );
  } else if (event.data === 'update') event.waitUntil(self.skipWaiting());
  else if (shares.has(event.data)) {
    event.source.postMessage(shares.get(event.data));
    shares.delete(event.data);
  }
});
async function receive(request) {
  const id = crypto.randomUUID();
  shares.set(
    id,
    (await request.formData())
      .getAll('images')
      .filter((file) => file instanceof File && file.type.startsWith('image/')),
  );
  setTimeout(() => shares.delete(id), 60000);
  return Response.redirect(new URL('/#share=' + id, self.location.origin), 303);
}
async function serve(request, page) {
  const cache = await caches.open(version);
  const key = page ? new URL(request.url).pathname : request;
  const hit = await cache.match(key);
  if (!page && hit) return hit;
  try {
    const response = await fetch(request);
    if (response.ok && !response.redirected && response.status === 200)
      await cache.put(key, response.clone()).catch(() => {});
    return response;
  } catch {
    // Opened offline (no referrer: not a link to the English page): the server can't redirect.
    if (key === '/' && !request.referrer) {
      const home = await (await cache.match(LAST_HOME))?.text();
      if (home && home !== '/' && (await cache.match(home)))
        return Response.redirect(new URL(home, self.location.origin), 302);
    }
    return hit || (page && (await cache.match('/'))) || Response.error();
  }
}
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/share' && request.method === 'POST') {
    event.respondWith(receive(request));
    return;
  }
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const page = request.mode === 'navigate';
  if (page || url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/icons/'))
    event.respondWith(serve(request, page));
});
