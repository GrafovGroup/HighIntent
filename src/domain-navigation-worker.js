// Browser HTTP caches can keep the old directory redirect under the referring
// site's cache partition. A navigation handler can reach the real listing.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.mode !== 'navigate' || request.method !== 'GET') return;
  const scope = self.registration.scope;
  if (!request.url.startsWith(scope)) return;
  const path = new URL(request.url).pathname.slice(new URL(scope).pathname.length);
  if (/^[a-z0-9-]+\.ca\/?$/.test(path)) {
    event.respondWith(fetch(new Request(request, { cache: 'reload' })));
  }
});
