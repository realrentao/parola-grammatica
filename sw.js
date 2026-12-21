/*! PAROLA · 意大利语语法互动学堂 — built by tools/build.mjs from src/ (edit src/, not this file) */
/* PAROLA · Service Worker（构建时由 tools/build.mjs 写入版本号）
   核心资源：cache-first（本地命中秒开，未命中才走网络）——构建时对核心文件做内容哈希，
     内容变化 → VERSION 变化 → 新 CACHE 全量重装 → controllerchange 自动刷新，故无需 network-first；
   内容脚本：stale-while-revalidate（缓存命中秒开、后台更新）；音频见下。
   音频（assets/audio/，已压为 64kbps 单声道）：
     - 上游改为 jsDelivr CDN（国内实测约 3s，github.io 需 20s+），失败自动回退源站；
     - 一次下载同时完成「起播 + 整段缓存」：缓存未命中时用 tee 把同一条 CDN 流
       分成播放流和缓存流，边下边播、边下边存，杜绝原先「播放 + 4 秒后再下载一遍」的重复流量，
       且不等整段下载完就能起播；
     - 缓存命中直接用 ArrayBuffer 合成 206，重听/拖动/离线都不走网络；
     - 并发请求按 pathname 去重（pending），同一段音频只下载一次。
   音频缓存名固定（不随构建版本变化），核心缓存升级时不会被清掉。 */
const VERSION = 'e4af996cb8';
const CACHE = 'parola-' + VERSION;
const AUDIO_CACHE = 'parola-audio-64-v1';
const AUDIO_CDN = 'https://cdn.jsdelivr.net/gh/realrentao/parola-grammatica@main';
const CORE = [
  './',
  './index.html',
  './favicon.svg',
  './assets/css/app.css',
  './assets/css/fonts.css',
  './assets/js/core.js'
];

// 同一 pathname 的并发音频请求共享一个 in-flight 任务：
//   play  —— 供首个请求者立即起播的流响应（无流时 resolve null）
//   done  —— 缓存完成后的 {buf, headers}，供后续请求者切片
//   claimed —— 是否已有请求者消费了 play 流
const inflight = new Map();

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
      // 后台预热其余级别正文与听力全文：不阻塞激活，命中缓存后切单元/听力即秒开。
      .then(() => caches.open(CACHE))
      .then(cache => Promise.all([
        './assets/js/units-a1.js', './assets/js/units-a2.js', './assets/js/units-b1.js',
        './assets/js/units-b2.js', './assets/js/audio-data.js'
      ].map(u => cache.match(u).then(hit => hit || fetch(u).then(res => {
        if (res && res.ok) return cache.put(u, res.clone());
      }).catch(() => {})))))
  );
});

/* CDN 地址映射：把 /…/assets/audio/track01.mp3 映射到 jsDelivr 对应路径。 */
function cdnAudioURL(url) {
  const m = /\/assets\/audio\/(.+)$/.exec(url.pathname);
  return m ? AUDIO_CDN + '/assets/audio/' + m[1] : url.href;
}

/* 拉取上游音频：优先 CDN，失败回退源站。 */
async function upstreamAudio(url) {
  let res = null;
  try { res = await fetch(cdnAudioURL(url), { cache: 'no-store' }); } catch (e) {}
  if (!res || !res.ok) {
    try { res = await fetch(url.href, { cache: 'no-store' }); } catch (e) {}
  }
  return (res && res.ok) ? res : null;
}

function audioHeaders(res) {
  return {
    'Content-Type': (res && res.headers.get('content-type')) || 'audio/mpeg',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=31536000, immutable'
  };
}

/* 按 Range 把完整音频切成 206 / 200 响应。 */
function rangeResponse(buf, req, headers) {
  const size = buf.byteLength;
  const h = Object.assign({
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=31536000, immutable'
  }, headers || {});
  if (!h['Content-Type']) h['Content-Type'] = 'audio/mpeg';
  const range = req.headers.get('range');
  const m = range && /bytes\s*=\s*(\d*)\s*-\s*(\d*)/.exec(range);
  if (m) {
    let start = m[1] ? Number(m[1]) : Math.max(0, size - (Number(m[2]) || size));
    let end = m[2] && m[1] ? Math.min(size - 1, Number(m[2])) : size - 1;
    if (!isFinite(start) || !isFinite(end) || start < 0 || start >= size || end < start) {
      return new Response(null, { status: 416, headers: Object.assign({ 'Content-Range': 'bytes */' + size }, h) });
    }
    h['Content-Length'] = String(end - start + 1);
    h['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size;
    return new Response(buf.slice(start, end + 1), { status: 206, headers: h });
  }
  h['Content-Length'] = String(size);
  return new Response(buf, { status: 200, headers: h });
}

/* 为该 pathname 启动一次下载：拉取上游、流分两路（播放 + 缓存）、写入缓存。
   在 audioResponse 同步注册，保证并发请求共享同一次下载。 */
function startFetch(key, url, cache, fromStart) {
  let resolvePlay;
  const play = new Promise(r => { resolvePlay = r; });
  const done = (async () => {
    const res = await upstreamAudio(url);
    if (!res) { resolvePlay(null); return null; }
    const headers = audioHeaders(res);
    if (res.body && fromStart) {
      const [playStream, store] = res.body.tee();
      // 首个请求者立即拿到播放流，不等整段下载完。
      resolvePlay(new Response(playStream, { status: 200, headers }));
      await cache.put(key, new Response(store, { headers })).catch(() => {});
    } else {
      // 中段 Range：缓冲整段写缓存，播放流用切片。
      const buf = await res.arrayBuffer();
      await cache.put(key, new Response(buf.slice(0), { headers })).catch(() => {});
      resolvePlay(null);
    }
    const c = await cache.match(key).catch(() => null);
    return c ? { buf: await c.arrayBuffer(), headers } : null;
  })().catch(() => { resolvePlay(null); return null; });
  const flight = { play, done, claimed: false };
  done.then(() => { if (inflight.get(key) === flight) inflight.delete(key); });
  inflight.set(key, flight);
  return flight;
}

async function audioResponse(req, url) {
  const key = url.pathname;
  const range = req.headers.get('range') || '';
  const fromStart = !range || /^bytes\s*=\s*0\s*-/.test(range);
  const cache = await caches.open(AUDIO_CACHE);
  const hit = await cache.match(key);
  if (hit) return rangeResponse(await hit.arrayBuffer(), req, {
    'Content-Type': hit.headers.get('content-type') || 'audio/mpeg'
  });

  // 同步注册/复用 in-flight（cache.match 之后无其他 await 介入前）。
  let flight = inflight.get(key);
  if (!flight) flight = startFetch(key, url, cache, fromStart);

  // 首个请求者消费播放流（立即起播）；其余等缓存完成后切片。
  if (!flight.claimed) {
    flight.claimed = true;
    const playRes = await flight.play;
    if (playRes) return playRes;
  }
  const got = await flight.done;
  return got ? rangeResponse(got.buf, req, got.headers) : fetch(req);
}

self.addEventListener('message', event => {
  const d = event.data;
  if (d && d.type === 'SKIP_WAITING') { self.skipWaiting(); return; }
  if (!d || d.type !== 'PAROLA_PREFETCH_AUDIO' || !d.id) return;
  const name = 'track' + (String(d.id).padStart(2, '0')) + '.mp3';
  const url = new URL('assets/audio/' + name, self.location.href);
  event.waitUntil((async () => {
    const key = url.pathname;
    const cache = await caches.open(AUDIO_CACHE);
    if (await cache.match(key)) return;
    // 复用进行中的下载，或启动一次预取（不占用播放流，直接整段写缓存）。
    let flight = inflight.get(key);
    // fromStart=false：预取走整段缓冲写缓存，不 tee（避免无人消费播放流造成背压）。
    if (!flight) flight = startFetch(key, url, cache, false);
    await flight.done;
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/assets/audio/') !== -1) {
    event.respondWith(audioResponse(req, url));
    return;
  }

  // 内容脚本（单元正文 / 听力全文）：stale-while-revalidate。
  // units-a1.js 属首屏核心数据（也在 CORE 列表），必须 network-first，
  // 否则 SWR 先吐旧缓存，用户会看到上一次改动的顺序（如第7题湖名排列）。
  if (/\/assets\/js\/(units-[a-z0-9]+\.js|audio-data\.js)$/.test(url.pathname) &&
      url.pathname.indexOf('units-a1.js') === -1) {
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

  // 核心资源 cache-first：本地命中直接返回（首屏秒开，不再每次都走高延迟的 github.io）。
  // 内容更新由「内容哈希 → VERSION → 新 CACHE 重装 → controllerchange 自动刷新」保证，
  // 因此缓存命中不会让用户看到旧内容；未命中才走网络并回填。
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => {
        if (req.mode === 'navigate') return caches.match('./index.html');
        throw new Error('offline');
      });
    })
  );
});
