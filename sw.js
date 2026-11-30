// 통합 TASK 앱 셸 캐시 (데이터는 캐시하지 않음 — 항상 Apps Script에서 실시간)
const CACHE = 'task-shell-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;  // 외부(Apps Script) 요청은 건드리지 않음
  e.respondWith(
    fetch(req).then(res => {
      const u = new URL(req.url);
      if (res.ok && !u.search) {                 // 정상 응답 + 쿼리 없는 주소만 저장(?key=… 주소는 캐시에 남기지 않음)
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
