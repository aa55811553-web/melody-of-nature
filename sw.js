/* 나다온 NADAON — Turn on Nāda. Tune into Nature. · offline cache service worker (v7.4 · network-first + assets cache) */
/* v7.4 — 첫 화면 헤더에 풀 브랜드 카드(512px WebP 인라인 data URI) 적용: 캐시 이름만 nadaon-v7.4로 올려
   설치된 폰 PWA가 새 index.html을 받게 한다 (코어 목록·에셋 30개·저장값·엔진은 v7 그대로).
   v7.3 — 헤더 왼쪽 로고 마크(딥 포레스트 그린 + 샴페인 금빛 음파 · 128px WebP 인라인 data URI) 삽입: 캐시 이름만 nadaon-v7.3으로 올려
   설치된 폰 PWA가 새 index.html을 받게 한다 (코어 목록·에셋 30개·저장값·엔진은 v7 그대로).
   v7.2 — 최종 앱 아이콘(딥 포레스트 그린 + 샴페인 금빛 음파)과 두 줄 슬로건 반영: 캐시 이름을 nadaon-v7.2로 올리고
   새 아이콘(apple-touch-icon·favicon-32)을 코어 캐시에 추가 (index·assets·저장값은 v7 그대로).
   v7.1 — 『무용함의 멜로디』 → 나다온(NADAON) 리브랜딩: 캐시 이름만 nadaon-v7.1로 올려
   설치된 폰 PWA가 새 index.html·manifest를 받게 한다 (index·assets·저장값은 v7 그대로).
   v7 — 실제 샘플+IR 에셋(assets/) 프리캐시 · assets 요청은 cache-first(오프라인 즉시 재생),
   index.html·네비게이션 등 나머지 동일 출처 GET은 network-first:
   온라인이면 항상 최신 버전을 받아 캐시를 갱신(HTTP 캐시도 건너뜀), 오프라인일 때만 캐시로 폴백. */
const CACHE_NAME = 'nadaon-v7.4';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png',
  './favicon-32.png'
];
const V7_ASSETS = [
  './assets/manifest.json',
  './assets/CREDITS.md',
  './assets/ir/ir_dasi_wood.wav',
  './assets/ir/ir_sansa_hall.wav',
  './assets/ir/ir_cave_stone.wav',
  './assets/samples/piano_A2.mp3',
  './assets/samples/piano_F3.mp3',
  './assets/samples/piano_G3.mp3',
  './assets/samples/piano_A3.mp3',
  './assets/samples/piano_A4.mp3',
  './assets/samples/piano_F5.mp3',
  './assets/samples/piano_G5.mp3',
  './assets/samples/piano_A5.mp3',
  './assets/samples/harp_C3.mp3',
  './assets/samples/harp_G3.mp3',
  './assets/samples/harp_D4.mp3',
  './assets/samples/harp_A4.mp3',
  './assets/samples/harp_C5.mp3',
  './assets/samples/harp_E5.mp3',
  './assets/samples/harp_G5.mp3',
  './assets/samples/flute_C4.mp3',
  './assets/samples/flute_A4.mp3',
  './assets/samples/flute_C5.mp3',
  './assets/samples/flute_A5.mp3',
  './assets/samples/flute_C6.mp3',
  './assets/samples/bowl_strike.mp3',
  './assets/nature/water_stream.mp3',
  './assets/nature/fire_crackle.mp3',
  './assets/nature/wind_trees.mp3',
  './assets/nature/night_crickets.mp3',
  './assets/nature/dawn_birds.mp3',
  './assets/nature/rain_soft.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // cache: 'reload' — skip the browser's HTTP cache so installed phones get the new bundle at once
      // v7.1 수정: addAll은 undefined를 돌려주므로 cache를 다음 단계로 넘긴다
      //            (v7은 이 자리에서 cache.add가 TypeError를 내 설치가 실패했다) — v7.3도 그대로 유지
      .then((cache) => cache.addAll(CORE_ASSETS.map((url) => new Request(url, { cache: 'reload' }))).then(() => cache))
      // v7 에셋은 개별 캐시 — 하나가 실패해도 서비스워커 설치는 계속된다 (페이지는 v6.2 자동 폴백)
      .then((cache) => Promise.all(V7_ASSETS.map((url) =>
        cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
      )))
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

  // v7 — 에셋은 cache-first (정적 파일 · 오프라인에서도 즉시 재생, 없을 때만 네트워크)
  if (url.pathname.indexOf('/assets/') !== -1) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return response;
        }).catch(() => Response.error());
      })
    );
    return;
  }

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
