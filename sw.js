/*! PAROLA · 意大利语语法互动学堂 — built by tools/build.mjs from src/ (edit src/, not this file) */
/* PAROLA · Service Worker（构建时由 tools/build.mjs 写入版本号）
   核心资源：network-first（联网永远拿最新，离线回退缓存）；
   内容脚本：stale-while-revalidate（缓存命中秒开、后台更新）；音频见下。
   音频（assets/audio/，已压为 64kbps 单声道）：缓存命中直接用 ArrayBuffer 合成 206 响应，
   起播无需再次联网，支持重听/拖动/离线；未命中时流式透传网络请求，同时在后台缓存整段。
   页面可在 hover / 展开原文时发 PAROLA_PREFETCH_AUDIO 消息提前缓存。
   音频缓存名固定（不随构建版本变化），核心缓存升级时不会被清掉。 */
const VERSION = '607e1c2abd';
const CACHE = 'parola-' + VERSION;
const AUDIO_CACHE = 'parola-audio-64-v1';
const CORE = [
  './',
  './index.html',
  './favicon.svg',
  './assets/css/app.css',
  './assets/css/fonts.css',
  './assets/js/core.js',
  './assets/js/units-a1.js'
];
const pending = new Map();

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k =>
        k.indexOf('parola-') === 0 && k !== CACHE && k !== AUDIO_CACHE
      ).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* 后台缓存整段音频：串行执行、带去重；已缓存则直接返回。
   只在页面明确请求时触发（稳定播放后 / 悬停 / 展开原文），不与起播请求抢带宽。 */
let queue = Promise.resolve();
function prefetchAudio(url) {
  const key = url.pathname;
  if (pending.has(key)) return pending.get(key);
  const job = queue.then(() => caches.open(AUDIO_CACHE)).then(async cache => {
    if (await cache.match(key)) return 'hit';
    const res = await fetch(url.href, { cache: 'no-store' });
    if (!res.ok) throw new Error('audio prefetch ' + res.status);
    await cache.put(key, res.clone());
    return 'cached';
  }).catch(() => null).then(result => {
    pending.delete(key);
    return result;
  });
  pending.set(key, job);
  queue = job;
  return job;
}

self.addEventListener('message', event => {
  const d = event.data;
  if (d && d.type === 'SKIP_WAITING') { self.skipWaiting(); return; }
  if (!d || d.type !== 'PAROLA_PREFETCH_AUDIO' || !d.id) return;
  const name = 'track' + (String(d.id).padStart(2, '0')) + '.mp3';
  const url = new URL('assets/audio/' + name, self.location.href);
  event.waitUntil(prefetchAudio(url));
});

async function audioResponse(req, url) {
  const key = url.pathname;
  const cache = await caches.open(AUDIO_CACHE);
  const hit = await cache.match(key);
  if (hit) {
    const buf = await hit.arrayBuffer();
    const size = buf.byteLength;
    const type = hit.headers.get('content-type') || 'audio/mpeg';
    const headers = {
      'Content-Type': type,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=31536000, immutable'
    };
    const range = req.headers.get('range');
    const m = range && /bytes\s*=\s*(\d*)\s*-\s*(\d*)/.exec(range);
    if (m) {
      let start = m[1] ? Number(m[1]) : Math.max(0, size - (Number(m[2]) || size));
      let end = m[2] && m[1] ? Math.min(size - 1, Number(m[2])) : size - 1;
      if (!isFinite(start) || !isFinite(end) || start < 0 || start >= size || end < start) {
        return new Response(null, { status: 416, headers: Object.assign({ 'Content-Range': 'bytes */' + size }, headers) });
      }
      headers['Content-Length'] = String(end - start + 1);
      headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size;
      return new Response(buf.slice(start, end + 1), { status: 206, headers });
    }
    headers['Content-Length'] = String(size);
    return new Response(buf, { status: 200, headers });
  }
  // 缓存未命中：流式透传，不预取、不等待，保证起播优先。
  return fetch(req);
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/assets/audio/') !== -1) {
    // 仅拦截以合成 Range 响应；不在此时预取，避免与音频流争抢带宽。
    event.respondWith(audioResponse(req, url));
    return;
  }

  // 内容脚本（单元正文 / 听力全文）：stale-while-revalidate。
  // 缓存命中立即返回（慢链路下听力页/讲解页秒开），后台静默拉取更新写入缓存；
  // 首次无缓存时才等待网络。核心脚本仍走 network-first，避免改了内容看到旧的。
  if (/\/assets\/js\/(units-[a-z0-9]+\.js|audio-data\.js)$/.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then(hit => {
        const network = fetch(req).then(res => {
          if (res && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then(cache => cache.put(req, copy)).catch(() => {});
          }
          return res;
        }).catch(() => hit || Response.error());
        return hit || network;
      })
    );
    return;
  }

  // 核心资源改为 network-first：联网时永远拿最新版，避免改了内容用户却因缓存
  // 一直看到旧页面（如首页问候语）。离线或网络失败时回退缓存，仍可打开。
  event.respondWith(
    fetch(req).then(res => {
      if (res && res.ok && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then(cache => cache.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      if (req.mode === 'navigate') return caches.match('./index.html');
      throw new Error('offline and no cache for ' + req.url);
    }))
  );
});
