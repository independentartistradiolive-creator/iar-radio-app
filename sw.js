const CACHE_NAME = 'iar-player-v1';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './iar-logo.png',
  './iar-player-shell.jpg',
  './iar-fire-mascot.gif'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const url = e.request.url;
  if (
    e.request.method !== 'GET' ||
    url.includes('yesstreaming.net') ||
    url.includes('/api/nowplaying') ||
    url.includes('supabase.co')
  ) {
    return;
  }
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
