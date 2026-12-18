const namePrefix = 'imgalchemy-shell-';
const version = namePrefix + 'BUILD_ID';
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
  if (
    event.data?.page &&
    event.data.page !== '/' &&
    new URL(event.data.page, self.location.origin).origin === self.location.origin
  ) {
    event.waitUntil(
      caches.open(version).then(async (cache) => {
        if (!(await cache.match(event.data.page))) await cache.add(event.data.page);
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
