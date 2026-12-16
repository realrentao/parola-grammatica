/*! PAROLA · 意大利语语法互动学堂 — built by tools/build.mjs from src/ (edit src/, not this file) */
/* PAROLA · Service Worker（构建时由 tools/build.mjs 写入版本号）
   策略：核心资源缓存优先（cache-first），按需脚本首次请求时写入缓存（stale-while 语义的简化版：命中即用，未命中联网并缓存）；
   音频（assets/audio/）不拦截，交给网络与浏览器 HTTP 缓存，避免把 50MB+ 的 mp3 塞进 Cache Storage。
   任何资源改动后重新运行 `npm run build`，版本号变化会触发新 SW 安装并清掉旧缓存。 */
const VERSION = '8b8aec47f0';
const CACHE = 'parola-' + VERSION;
const CORE = [
  './',
  './index.html',
  './favicon.svg',
  './assets/css/app.css',
  './assets/css/fonts.css',
  './assets/js/core.js',
  './assets/js/units-a1.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.indexOf('parola-') === 0 && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/assets/audio/') !== -1) return; // 音频不缓存

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(err => {
        if (req.mode === 'navigate') return caches.match('./index.html');
        throw err;
      });
    })
  );
});
