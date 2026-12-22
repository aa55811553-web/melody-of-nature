/* 무용함의 멜로디 — offline cache service worker (v6.2 · network-first) */
/* v6.2 — index.html·네비게이션을 포함한 모든 동일 출처 GET을 network-first로 전환:
   온라인이면 항상 최신 버전을 받아 캐시를 갱신(HTTP 캐시도 건너뜀), 오프라인일 때만 캐시로 폴백. */
const CACHE_NAME = 'melody-of-nature-v6.2';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // cache: 'reload' — skip the browser's HTTP cache so installed phones get the new v6.2 bundle at once
      .then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const req = event.request;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isDoc = req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') !== -1;
  const cacheKey = isDoc ? './index.html' : req;

  // v6.2 — network-first: 온라인이면 네트워크에서 최신 버전을 받아 캐시를 덮어쓰고,
  //        오프라인(네트워크 실패)일 때만 캐시를 돌려준다.
  event.respondWith(
    fetch(req, { cache: 'no-store' })
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          return caches.open(CACHE_NAME)
            .then((cache) => cache.put(cacheKey, copy))
            .catch(() => {})
            .then(() => response);
        }
        return response;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then((cached) => cached || (isDoc ? caches.match('./index.html', { ignoreSearch: true }) : null))
        .then((fallback) => fallback || Response.error()))
  );
});
