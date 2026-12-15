/* Service worker for installability only.
   It deliberately caches NOTHING: every request goes to the network, so the
   catalogue (cars.json) can never be served stale from a cache. */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { /* no respondWith: network handles it */ });
