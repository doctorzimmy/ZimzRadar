/* Cache the application shell only. Never store external weather/map imagery. */
const CACHE = 'zimzradar-shell-v0.2.0';
const SHELL = ['./', './index.html', './style.css', './radar.js', './timeline.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('zimzradar-shell-') && key !== CACHE).map(key => caches.delete(key))))));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  const url = new URL(event.request.url);
  const isShell = SHELL.some(path => new URL(path, self.registration.scope).href === url.href);
  if (!isShell && event.request.mode !== 'navigate') return;
  event.respondWith(fetch(event.request).catch(async () => {
    const cached = await caches.match(event.request);
    if (cached) return cached;
    return new Response('ZimzRadar is offline. Weather imagery requires a connection.', {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}});
  }));
});
