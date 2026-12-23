/* ==========================================================================
   PAROLA · App logic (vanilla JS, hash routing, localStorage progress)
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Data & constants ----------
     核心包（assets/js/core.js）只带 34 个单元的“目录级”元数据和 41 段听力的标题级元数据；
     单元讲解/练习/测验正文（按级别）与听力原文/译文/词汇按需懒加载。 */
  const UNITS = (window.GRAMMAR_UNITS || []).slice().sort((a, b) => a.id - b.id);
  const UNIT_BY_ID = Object.fromEntries(UNITS.map(u => [u.id, u]));
  const AUDIO = (window.GRAMMAR_AUDIO || []).slice().sort((a, b) => a.id - b.id);
  const AUDIO_BY_ID = Object.fromEntries(AUDIO.map(a => [a.id, a]));

  const JS_BASE = 'assets/js/';
  const loadedLevels = {};
  const levelTasks = {};
  let audioLoaded = false, audioTask = null;

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src; s.async = true;
      s.onload = () => resolve();
      s.onerror = () => { s.remove(); reject(new Error('Failed to load ' + src)); };
      document.head.appendChild(s);
    });
  }
  function loadLevel(level) {
    if (loadedLevels[level]) return Promise.resolve();
    if (levelTasks[level]) return levelTasks[level];
    levelTasks[level] = loadScriptOnce(JS_BASE + 'units-' + String(level).toLowerCase() + '.js').then(() => {
      const full = window.GRAMMAR_UNITS_FULL || {};
      Object.keys(full).forEach(id => { const meta = UNIT_BY_ID[id]; if (meta) Object.assign(meta, full[id]); });
      loadedLevels[level] = true;
    }).catch(err => { levelTasks[level] = null; throw err; });
    return levelTasks[level];
  }
  function loadAudio() {
    if (audioLoaded) return Promise.resolve();
    if (audioTask) return audioTask;
    audioTask = loadScriptOnce(JS_BASE + 'audio-data.js').then(() => {
      (window.GRAMMAR_AUDIO_FULL || []).forEach(full => { const meta = AUDIO_BY_ID[full.id]; if (meta) Object.assign(meta, full); });
      audioLoaded = true;
    }).catch(err => { audioTask = null; throw err; });
    return audioTask;
  }
  function levelsOfTest(testId) {
    if (Number(testId) === 8) return Object.keys(LEVELS);
    const t = TEST_BY_ID[testId];
    if (!t) return [];
    const set = {};
    for (let uid = t.range[0]; uid <= t.range[1]; uid++) { const m = UNIT_BY_ID[uid]; if (m) set[m.level] = 1; }
    return Object.keys(set);
  }
  function allLevelsLoaded() { return UNITS.every(u => loadedLevels[u.level]); }
  const LEVELS = {
    A1: { name: 'A1', it: 'Fondamenta', zh: '打下地基', desc: '名词、冠词、最基础的动词与形容词', range: [1, 5] },
    A2: { name: 'A2', it: 'Comunicare', zh: '日常沟通', desc: '不规则动词、近过去时、代词与常用表达', range: [6, 15] },
    B1: { name: 'B1', it: 'Raccontare', zh: '讲述与论证', desc: '未完成过去时、条件式、虚拟式入门与连接', range: [16, 25] },
    B2: { name: 'B2', it: 'Padroneggiare', zh: '精准表达', desc: '虚拟式体系、被动、远过去时与间接引语', range: [26, 34] }
  };
  const TESTS = [
    { id: 1, range: [1, 5], n: 10, minutes: 10, title: 'Test di controllo 1–5', zh: '基础关：名词 · 冠词 · essere/avere · 形容词 · 现在时', desc: '检查 A1 阶段的地基是否牢固：性数一致、冠词选择、基础动词变位。', level: 'A1' },
    { id: 2, range: [6, 10], n: 12, minutes: 12, title: 'Test di controllo 6–10', zh: '不规则动词 · 尊称 · stare · 物主词 · 自反动词', desc: '高频不规则动词、Lei 尊称、进行时、物主形容词和自反/相互动词。', level: 'A2' },
    { id: 3, range: [11, 15], n: 12, minutes: 12, title: 'Test di controllo 11–15', zh: '无人称 si · 近过去时 · 直接代词 · 介词 · 间接代词', desc: 'A2 核心句法：过去时助动词、代词位置与介词缩合。', level: 'A2' },
    { id: 4, range: [16, 20], n: 12, minutes: 13, title: 'Test di controllo 16–20', zh: '未完成过去时 · 组合代词 · 条件式 · 副词 · ci/ne', desc: '过去时对比、组合代词、条件式以及 ci 与 ne 的意义。', level: 'B1' },
    { id: 5, range: [21, 25], n: 12, minutes: 13, title: 'Test di controllo 21–25', zh: '将来时 · 比较级 · 关系代词 · 过去完成时 · 命令式', desc: '将来时、比较与最高级、关系从句、过去完成时和直接命令式。', level: 'B1' },
    { id: 6, range: [26, 29], n: 12, minutes: 14, title: 'Test di controllo 26–29', zh: '虚拟式 · 尊称命令式 · 条件句 · 被动语态', desc: 'B2 难点集中营：虚拟式时态搭配、条件句三种类型、被动与 si。', level: 'B2' },
    { id: 7, range: [30, 34], n: 12, minutes: 14, title: 'Test di controllo 30–34', zh: '远过去时 · 时态呼应 · 不定词 · 非人称形式 · 间接引语', desc: '书面叙述与高级转述：远过去时、时态呼应、不定代词和间接引语。', level: 'B2' }
  ];
  const TEST_BY_ID = Object.fromEntries(TESTS.map(t => [t.id, t]));
  const TEST_LEVEL = { 1: 'A1', 2: 'A2', 3: 'A2', 4: 'B1', 5: 'B1', 6: 'B2', 7: 'B2' };
  const TEST_LABEL = { 1: 'Unità 1–5', 2: 'Unità 6–10', 3: 'Unità 11–15', 4: 'Unità 16–20', 5: 'Unità 21–25', 6: 'Unità 26–29', 7: 'Unità 30–34' };
  const STORE_KEY = 'parola_state_v1';
  const DAY = 86400000;

  /* ---------- State ---------- */
  function defaultState() {
    return { learned: {}, practice: {}, quiz: {}, audio: {}, wrong: [], tests: {}, activity: [], streak: { last: '', count: 0, days: [] }, currentUnit: 1 };
  }
  let state = loadState();
  let ui = { homeLevel: null, courseFilter: 'all', listenFilter: 'all' };
  let routeToken = 0;
  let activeQuiz = null;
  let quizResult = null;
  let quizTimer = null;
  let openTrackId = null;
  let lastFocus = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return Object.assign(base, parsed, { streak: Object.assign(base.streak, parsed.streak || {}) });
    } catch (e) { return defaultState(); }
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage full / disabled */ }
  }

  /* ---------- Utils ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad2 = n => String(n).padStart(2, '0');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const stripHTML = s => String(s || '').replace(/<[^>]*>/g, '');
  const ico = (name, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/[’‘`´]/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').replace(/[.!?;:]+$/g, '').trim();
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function fmtTime(sec) { sec = Math.max(0, Math.floor(sec || 0)); return Math.floor(sec / 60) + ':' + pad2(sec % 60); }
  function fmtDur(sec) { return fmtTime(sec); }
  function dateStr(d = new Date()) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
  function relDate(ts) {
    const d = new Date(ts), now = new Date();
    const day1 = dateStr(d), day0 = dateStr(now);
    const y = new Date(now.getTime() - DAY);
    let label = day1 === day0 ? '今天' : (day1 === dateStr(y) ? '昨天' : `${d.getMonth() + 1}月${d.getDate()}日`);
    return `${label} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  }
  function unitLabel(u) { return `第 ${u.id} 单元 · ${u.titleZh}`; }

  /* ---------- Progress helpers ---------- */
  function exTotal(ex) { return ex.n != null ? ex.n : (ex.type === 'match' ? ex.pairs.length : ex.type === 'chain' ? ex.items.length + 1 : ex.items.length); }
  function unitAudio(u) { return AUDIO.find(a => a.unit === u.id); }
  function unitProgress(u) {
    let p = 0;
    if (state.learned[u.id]) p += 0.18;
    let exScore = 0, exMax = 0;
    u.exercises.forEach(ex => {
      const t = exTotal(ex); exMax += t;
      const rec = state.practice[exKey(u.id, ex.id)];
      exScore += rec ? Math.min(t, rec.best || 0) : 0;
    });
    if (exMax) p += 0.42 * (exScore / exMax);
    const qz = state.quiz[u.id];
    if (qz) p += 0.28 * (Math.max(0, Math.min(100, qz.best || 0)) / 100);
    const tr = unitAudio(u);
    if (tr && state.audio[tr.id] && (state.audio[tr.id].played || state.audio[tr.id].quiz)) p += 0.12;
    return Math.max(0, Math.min(1, p));
  }
  function exKey(unitId, exId) { return unitId + ':' + exId; }
  function allProgress() {
    const total = UNITS.length;
    const sum = UNITS.reduce((a, u) => a + unitProgress(u), 0);
    const learned = UNITS.filter(u => state.learned[u.id]).length;
    let exBest = 0, exAll = 0, quizSum = 0, quizCount = 0;
    UNITS.forEach(u => {
      u.exercises.forEach(ex => {
        const t = exTotal(ex); exAll += t;
        const rec = state.practice[exKey(u.id, ex.id)]; exBest += rec ? Math.min(t, rec.best || 0) : 0;
      });
      if (state.quiz[u.id]) { quizSum += state.quiz[u.id].best || 0; quizCount++; }
    });
    const played = AUDIO.filter(a => state.audio[a.id] && state.audio[a.id].played).length;
    return { overall: sum / total, learned, total, exBest, exAll, accuracy: exAll ? exBest / exAll : 0, quizAvg: quizCount ? quizSum / quizCount : 0, quizCount, played };
  }
  function nextUnit() {
    let u = UNITS.find(x => !state.learned[x.id] && unitProgress(x) < 0.999);
    return u || UNITS[UNITS.length - 1];
  }
  function ringSVG(pct, size = 62, stroke = 6, cls = '') {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(1, pct)));
    return `<div class="ring ${cls}" style="width:${size}px;height:${size}px">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle class="ring-bg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"/>
        <circle class="ring-fg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"/>
      </svg>
      <div class="ring-label" style="font-size:${Math.round(size * 0.28)}px">${Math.round(pct * 100)}<small>%</small></div>
    </div>`;
  }

  /* ---------- Streak & activity ---------- */
  function touchDay() {
    const today = dateStr();
    const s = state.streak;
    if (s.last === today) return;
    const y = dateStr(new Date(Date.now() - DAY));
    s.count = s.last === y ? (s.count || 0) + 1 : 1;
    s.last = today;
    s.days = (s.days || []).filter(d => d !== today);
    s.days.push(today);
    if (s.days.length > 90) s.days = s.days.slice(-90);
    saveState();
  }
  function recordActivity(kind, text, unitId) {
    touchDay();
    state.activity.unshift({ ts: Date.now(), kind, text, unitId: unitId || null });
    if (state.activity.length > 40) state.activity.length = 40;
    if (unitId) state.currentUnit = unitId;
    saveState();
  }
  function actIcon(kind) {
    return ({ learn: 'book', practice: 'pen', quiz: 'trophy', audio: 'headphones', test: 'clipboard', review: 'check-circle' })[kind] || 'check';
  }

  let toastTimer = null;
  function toast(msg, icon = 'sparkles') {
    const el = $('#toast');
    el.innerHTML = `${ico(icon)}<span>${esc(msg)}</span>`;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  /* ---------- Chrome ---------- */
  function setCrumb(html) { $('#crumb').innerHTML = html; }
  function updateChrome() {
    const p = allProgress();
    const pct = Math.round(p.overall * 100);
    $('#sidePlanNum').innerHTML = `${p.learned}<small>/ ${p.total} 单元</small>`;
    $('#sidePlanBar').style.width = Math.max(3, pct) + '%';
    $('#sidePlanNote').textContent = p.learned === 0
      ? '从第一单元开始，把语法变成开口的底气。'
      : (p.learned >= p.total ? '34 个单元全部学完，Complimenti! 继续用听力和自测巩固吧。' : `已完成 ${pct}%，继续保持每天 15 分钟的节奏。`);
    const streak = state.streak.count || 0;
    $('#streakText').textContent = streak > 0 ? `${streak} 天` : '今天开始';
    $('#wrongCount').textContent = state.wrong.length;
    const top = routeName();
    const map = { home: 'home', course: 'course', unit: 'course', listening: 'listening', tests: 'tests', test: 'tests', review: 'review', progress: 'progress' };
    $$('.side-link').forEach(a => a.classList.toggle('active', a.dataset.nav === map[top]));
    $$('.mnav-link').forEach(a => a.classList.toggle('active', a.dataset.mnav === map[top] || (top === 'unit' && a.dataset.mnav === 'course')));
  }
  function routeName() {
    const r = parseHash().parts[0] || 'home';
    return ({ '': 'home', 'course': 'course', 'unit': 'unit', 'listening': 'listening', 'tests': 'tests', 'test': 'test', 'review': 'review', 'progress': 'progress' })[r] || 'home';
  }
  function parseHash() {
    let h = location.hash.replace(/^#\/?/, '');
    if (!h) h = '';
    return { path: '/' + h, parts: h.split('/').filter(Boolean).map(decodeURIComponent) };
  }

  /* ---------- Audio player ---------- */
  const audioEl = new Audio();
  audioEl.preload = 'metadata';
  // 课程例句 TTS 用独立播放器，不占用听力进度/倍速；播放例句时暂停听力原声。
  const exAudio = new Audio();
  exAudio.preload = 'none';
  let exPlayingBtn = null;
  function stopExampleAudio() {
    try { exAudio.pause(); } catch (e) {}
    exAudio.currentTime = 0;
    if (exPlayingBtn) { exPlayingBtn.classList.remove('playing'); exPlayingBtn = null; }
  }
  exAudio.addEventListener('ended', stopExampleAudio);
  let currentTrackId = null;
  const SPEEDS = [1, 1.25, 0.75, 1.5];
  let speedIdx = 0;

  /* 音频预取：Service Worker 在后台缓存整段，命中后点击即播、重听不再走网络。
     每次进入听力页重置预算，避免用户划过整页时产生过多下载。 */
  const prefetched = new Set();
  let prefetchBudget = 5;
  function prefetchAudio(id) {
    if (!id || prefetched.has(id) || prefetchBudget <= 0) return;
    const sw = navigator.serviceWorker && navigator.serviceWorker.controller;
    if (!sw) return;
    prefetched.add(id); prefetchBudget--;
    try { sw.postMessage({ type: 'PAROLA_PREFETCH_AUDIO', id: Number(id) }); } catch (e) {}
  }
  function prefetchSuggested() {
    // 当前段之后连续预取 2 段，减少切换时的等待；预算限制总下载量，不抢带宽。
    const startId = currentTrackId || (AUDIO.find(a => !(state.audio[a.id] && state.audio[a.id].played)) || {}).id;
    if (!startId) return;
    const from = AUDIO.findIndex(a => a.id === startId);
    const begin = from < 0 ? 0 : from;
    let started = 0;
    for (let i = begin; i < AUDIO.length && started < 2; i++) {
      const before = prefetched.size;
      prefetchAudio(AUDIO[i].id);
      if (prefetched.size > before) started++;
    }
  }
  /* 课程例句点读：0.9 倍速意语女声。再点同一句停止，点别的句切换。 */
  function playExample(btn) {
    const file = btn.dataset.say;
    if (!file) return;
    if (exPlayingBtn === btn && !exAudio.paused) { stopExampleAudio(); return; }
    if (!audioEl.paused) audioEl.pause(); // 避免例句与听力原声叠播
    if (exPlayingBtn && exPlayingBtn !== btn) exPlayingBtn.classList.remove('playing');
    const src = 'assets/audio/ex/' + file;
    if (exAudio.dataset.src !== src) {
      exAudio.dataset.src = src;
      exAudio.src = src;
      exAudio.playbackRate = 1; // 0.9 倍速已在合成时处理
    }
    exAudio.currentTime = 0;
    exPlayingBtn = btn;
    btn.classList.add('playing');
    exAudio.play().catch(() => {
      btn.classList.remove('playing');
      if (exPlayingBtn === btn) exPlayingBtn = null;
      toast('例句音频加载失败，请稍后重试');
    });
  }
  function setPlayerLoading(on) {
    const p = $('#player'); if (p) p.classList.toggle('loading', !!on);
    const pp = $('#playerPlay'); if (pp) pp.classList.toggle('is-loading', !!on);
  }

  function playTrack(id, forcePlay = true) {
    const t = AUDIO_BY_ID[id];
    if (!t) return;
    if (currentTrackId === id) {
      if (audioEl.paused && forcePlay) audioEl.play().catch(() => {});
      else if (!audioEl.paused && forcePlay === 'toggle') audioEl.pause();
      updatePlayUI();
      return;
    }
    currentTrackId = id;
    audioEl.src = `assets/audio/track${pad2(id)}.mp3`;
    audioEl.playbackRate = SPEEDS[speedIdx];
    audioEl.currentTime = 0;
    $('#player').classList.add('show');
    $('#playerRail').style.width = '0%';
    $('#playerRange').value = 0;
    $('#playerCur').textContent = '0:00';
    renderPlayerInfo();
    updatePlayUI();
    setPlayerLoading(true);
    audioEl.play().catch(() => {});
    // SW 在缓存未命中时会一次下载完成「起播 + 整段缓存」，无需播放后再单独缓存。
  }
  function renderPlayerInfo() {
    const t = AUDIO_BY_ID[currentTrackId];
    if (!t) return;
    $('#playerNum').textContent = pad2(t.id);
    $('#playerTitle').textContent = t.title;
    $('#playerSub').textContent = t.unit ? `第 ${t.unit} 单元 · ${UNIT_BY_ID[t.unit].titleZh}` : `自测 ${TEST_LABEL[t.test] || ''}`;
    $('#playerDur').textContent = fmtDur(t.dur || 0);
    $('#playerSpeed').textContent = SPEEDS[speedIdx].toFixed(2).replace(/0$/, '').replace(/\.$/, '.0') + '×';
  }
  function updatePlayUI() {
    const playing = !audioEl.paused && currentTrackId;
    $$('.play-btn').forEach(btn => {
      const on = playing && Number(btn.dataset.play) === currentTrackId;
      btn.classList.toggle('playing', !!on);
      btn.innerHTML = ico(on ? 'pause' : 'play');
      btn.setAttribute('aria-label', on ? '暂停' : '播放');
    });
    $$('.track-card').forEach(card => card.classList.toggle('playing', playing && Number(card.dataset.track) === currentTrackId));
    const pp = $('#playerPlay');
    if (pp) pp.innerHTML = ico(playing ? 'pause' : 'play');
    if (!audioEl.paused && audioEl.duration && isFinite(audioEl.duration)) {
      const ratio = audioEl.currentTime / audioEl.duration;
      $('#playerRail').style.width = (ratio * 100) + '%';
      $('#playerCur').textContent = fmtTime(audioEl.currentTime);
    }
  }
  function audioMarkPlayed(id) {
    if (!state.audio[id]) state.audio[id] = {};
    if (!state.audio[id].played) {
      state.audio[id].played = true;
      const t = AUDIO_BY_ID[id];
      if (t) recordActivity('audio', `听了听力「${t.titleZh}」`, t.unit || null);
      updateChrome();
    }
  }
  audioEl.addEventListener('play', () => { if (currentTrackId) audioMarkPlayed(currentTrackId); setPlayerLoading(false); updatePlayUI(); refreshUnitProgressUI(); });
  audioEl.addEventListener('pause', updatePlayUI);
  audioEl.addEventListener('waiting', () => setPlayerLoading(true));
  audioEl.addEventListener('canplay', () => { setPlayerLoading(false); updatePlayUI(); });
  audioEl.addEventListener('playing', () => { setPlayerLoading(false); updatePlayUI(); });
  audioEl.addEventListener('error', () => {
    setPlayerLoading(false);
    if (!currentTrackId) return;
    const t = AUDIO_BY_ID[currentTrackId];
    toast(t ? `音频「${t.title}」加载失败，请检查网络后重试` : '音频加载失败，请检查网络后重试', 'info');
  });
  audioEl.addEventListener('ended', () => {
    updatePlayUI();
    $('#playerRail').style.width = '100%';
    $('#playerCur').textContent = $('#playerDur').textContent;
  });
  audioEl.addEventListener('timeupdate', () => {
    if (!audioEl.duration || !isFinite(audioEl.duration)) return;
    const ratio = audioEl.currentTime / audioEl.duration;
    $('#playerRail').style.width = (ratio * 100) + '%';
    $('#playerRange').value = Math.round(ratio * 1000);
    $('#playerCur').textContent = fmtTime(audioEl.currentTime);
  });
  audioEl.addEventListener('loadedmetadata', () => {
    if (isFinite(audioEl.duration) && audioEl.duration > 0) $('#playerDur').textContent = fmtTime(audioEl.duration);
  });
  function setupPlayer() {
    $('#playerPlay').addEventListener('click', () => {
      if (!currentTrackId) return;
      if (audioEl.paused) audioEl.play().catch(() => {}); else audioEl.pause();
    });
    $('#playerRange').addEventListener('input', e => {
      if (audioEl.duration && isFinite(audioEl.duration)) audioEl.currentTime = (Number(e.target.value) / 1000) * audioEl.duration;
    });
    $('#playerSpeed').addEventListener('click', () => {
      speedIdx = (speedIdx + 1) % SPEEDS.length;
      audioEl.playbackRate = SPEEDS[speedIdx];
      renderPlayerInfo();
    });
    $('#playerClose').addEventListener('click', () => {
      currentTrackId = null;
      setPlayerLoading(false);
      audioEl.pause(); audioEl.removeAttribute('src'); audioEl.load();
      $('#player').classList.remove('show');
      updatePlayUI();
    });
    const goTrack = () => {
      if (!currentTrackId) return;
      openTrackId = currentTrackId;
      if (routeName() === 'listening') { renderRoute(); }
      else location.hash = '#/listening';
    };
    $('#playerCover').addEventListener('click', goTrack);
    $('#playerInfo').addEventListener('click', goTrack);
  }

  /* ---------- Sidebar / mobile menu ---------- */
  function closeSidebar() {
    $('#sidebar').classList.remove('open');
    $('#sidebarBackdrop').classList.remove('show');
    $('#menuBtn').setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }
  function setupSidebar() {
    $('#menuBtn').addEventListener('click', () => {
      const open = !$('#sidebar').classList.contains('open');
      $('#sidebar').classList.toggle('open', open);
      $('#sidebarBackdrop').classList.toggle('show', open);
      $('#menuBtn').setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('no-scroll', open);
    });
    $('#sidebarBackdrop').addEventListener('click', closeSidebar);
    document.addEventListener('click', e => {
      const a = e.target.closest('.side-link');
      if (a) closeSidebar();
      const say = e.target.closest('[data-say]');
      if (say) { e.preventDefault(); playExample(say); }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 920) closeSidebar(); });
  }

  /* ==========================================================================
     VIEWS
     ========================================================================== */
  function renderHome() {
    document.title = 'PAROLA · 意大利语语法互动学堂';
    setCrumb(`<span>学习首页</span>`);
    const p = allProgress();
    const nu = nextUnit();
    const np = unitProgress(nu);
    const level = ui.homeLevel || nu.level;
    const countByLevel = { A1: UNITS.filter(u => u.level === 'A1').length, A2: UNITS.filter(u => u.level === 'A2').length, B1: UNITS.filter(u => u.level === 'B1').length, B2: UNITS.filter(u => u.level === 'B2').length };
    const hello = (() => { const h = new Date().getHours(); return h < 12 ? 'Buongiorno' : (h < 18 ? 'Buon pomeriggio' : 'Buonasera'); })();
    const started = p.overall > 0 || p.learned > 0;
    const heroUnits = UNITS.filter(u => u.level === level);
    const levelStats = {};
    Object.keys(LEVELS).forEach(lv => {
      const us = UNITS.filter(u => u.level === lv);
      levelStats[lv] = { done: us.filter(u => state.learned[u.id]).length, total: us.length, avg: us.reduce((a, u) => a + unitProgress(u), 0) / us.length };
    });

    return `
    <div class="hero">
      <div class="hero-copy">
        <div class="eyebrow">Il tuo percorso · A1 → B2</div>
        <h1>${hello}<br>把语法，变成<br><em>开口的底气。</em></h1>
        <p>34 个单元，从最基础的名词与冠词一路走到虚拟式和间接引语。每一页都有中文讲解、互动练习，以及教材配套的 41 段原声听力——边听，边学，边用。</p>
        <div class="hero-cta">
          <a class="btn btn-primary btn-lg" href="#/unit/${nu.id}">${started ? '继续学习 · 第 ' + nu.id + ' 单元' : '从第一单元开始'}${ico('arrow-right')}</a>
          <a class="btn btn-outline btn-lg" href="#/course">浏览全部单元</a>
        </div>
        <div class="hero-meta">
          <span>${ico('book')}34 个单元</span>
          <span>${ico('headphones')}41 段原声听力</span>
          <span>${ico('pen')}${totalQuestionCount()}+ 道互动题</span>
          <span>${ico('clock')}每单元约 20 分钟</span>
        </div>
      </div>
      <div class="hero-art">
        <div class="phrase-card">
          <svg class="arches" viewBox="0 0 240 160" fill="none" stroke="#fff" stroke-width="2" aria-hidden="true">
            <path d="M10 160V90a40 40 0 0 1 80 0v70"/><path d="M90 160V70a45 45 0 0 1 90 0v90"/><path d="M180 160V50a35 35 0 0 1 70 0v110"/>
            <path d="M0 160h240M0 120h240"/>
          </svg>
          <div>
            <div class="phrase-label"><span class="it">Proverbio del giorno</span><span>Vol. 01</span></div>
            <div class="phrase-it">«Sbagliando s’impara.»</div>
            <div class="phrase-zh">在错误中学习。——别怕做错，每一道错题都是通往流利的台阶。</div>
          </div>
          <div class="phrase-foot">
            <span>意大利谚语 · 适合 A1–B2</span>
            <a href="#/review">去错题本看看 ${ico('arrow-right')}</a>
          </div>
        </div>
      </div>
    </div>

    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-top"><span>学习进度</span><span class="stat-ic green">${ico('target')}</span></div>
        <div class="stat-val">${Math.round(p.overall * 100)}<small>%</small></div>
        <div class="stat-sub">已完成 ${p.learned} / ${p.total} 个单元</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>练习正确率</span><span class="stat-ic terra">${ico('pen')}</span></div>
        <div class="stat-val">${Math.round(p.accuracy * 100)}<small>%</small></div>
        <div class="stat-sub">${p.exBest} / ${p.exAll} 题答对（取最佳成绩）</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>听力打卡</span><span class="stat-ic blue">${ico('headphones')}</span></div>
        <div class="stat-val">${p.played}<small>/ 41 段</small></div>
        <div class="stat-sub">${p.played === 0 ? '还没有开始听原声' : '原声输入是最好的语法课'}</div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>自测平均分</span><span class="stat-ic gold">${ico('trophy')}</span></div>
        <div class="stat-val">${p.quizCount ? Math.round(p.quizAvg) : '—'}<small>${p.quizCount ? '分' : ''}</small></div>
        <div class="stat-sub">${p.quizCount ? `已完成 ${p.quizCount} 个单元测验` : '学完一单元就来测一测'}</div>
      </div>
    </div>

    <div class="continue-card">
      <div class="continue-num">${nu.id}</div>
      <div class="continue-info">
        <div class="k">${started ? 'Riprendi da qui · 继续学习' : 'Inizia da qui · 从这里开始'}</div>
        <h3>${nu.titleIt} <span class="zh-serif" style="font-size:16px;color:var(--ink-3);font-family:var(--font-zh-serif);font-weight:600">· ${nu.titleZh}</span></h3>
        <p>${nu.tagline}</p>
      </div>
      <div class="continue-bar">
        <div class="t"><span>本单元进度</span><span>${Math.round(np * 100)}%</span></div>
        <div class="bar"><i style="width:${Math.max(3, Math.round(np * 100))}%"></i></div>
      </div>
      <a class="btn btn-primary" href="#/unit/${nu.id}">${np > 0 ? '继续' : '开始'}${ico('arrow-right')}</a>
    </div>

    <div class="home-grid">
      <section>
        <div class="section-head">
          <div>
            <div class="eyebrow plain">La mappa del corso</div>
            <h2>课程地图</h2>
            <p>按教材 34 个单元编排，每一级都建立在前一级之上。</p>
          </div>
          <a class="link-more" href="#/course">全部 34 个单元 ${ico('arrow-right')}</a>
        </div>
        <div class="level-tabs">
          ${Object.keys(LEVELS).map(lv => `<button class="filter-pill ${lv === level ? 'active' : ''}" data-home-level="${lv}">${lv} · ${LEVELS[lv].zh} <span class="n">${levelStats[lv].done}/${levelStats[lv].total}</span></button>`).join('')}
        </div>
        <div class="unit-grid">
          ${heroUnits.map(u => unitCardHTML(u)).join('')}
        </div>
      </section>
      <aside class="home-side">
        <div class="side-card">
          <h3>学习路线</h3>
          <div class="sub">从 A1 到 B2，一步一个台阶</div>
          <div class="roadmap-mini">
            ${Object.keys(LEVELS).map(lv => {
              const s = levelStats[lv];
              return `<a class="roadmap-row ${lv}" href="#/course" data-jump-level="${lv}">
                <span class="lvl">${lv}</span>
                <span class="info"><b>${LEVELS[lv].it} · ${LEVELS[lv].zh}</b><span>${s.done}/${s.total} 单元 · ${Math.round(s.avg * 100)}%</span><span class="bar"><i style="width:${Math.max(2, Math.round(s.avg * 100))}%"></i></span></span>
              </a>`;
            }).join('')}
          </div>
        </div>
        <div class="side-card listen-promo">
          <div class="promo-ic">${ico('headphones')}</div>
          <h3>把耳朵也交给意大利语</h3>
          <div class="sub">41 段教材配套录音，按单元与自测编排。每段都配有原文、译文、关键词和一道听力小题。</div>
          <a class="btn btn-sm" href="#/listening">进入听力精练 ${ico('arrow-right')}</a>
        </div>
        <div class="side-card">
          <div class="eyebrow plain" style="margin-bottom:8px">Consiglio del giorno</div>
          <div class="side-quote">“Non aver paura di sbagliare: ogni errore corretto è un passo in più verso l’italiano.”</div>
          <div class="side-quote-zh">别怕出错：每改正一个错误，你就离意大利语更近一步。练习时大胆作答，错题本会帮你记住它们。</div>
        </div>
      </aside>
    </div>
    ${footerHTML()}`;
  }

  function totalQuestionCount() {
    let n = 0;
    UNITS.forEach(u => { u.exercises.forEach(ex => { n += exTotal(ex); }); n += (u.quiz || []).length; });
    return n;
  }
  function footerHTML() {
    return `<footer class="site-foot"><span class="ft-brand"><i></i>PAROLA · 意大利语语法互动学堂</span><span>内容依据 Nuova Grammatica pratica della lingua italiana 的 34 个单元体系编写，讲解与练习为教学目的重新整理。</span></footer>`;
  }
  function unitCardHTML(u) {
    const p = unitProgress(u);
    const done = !!state.learned[u.id];
    const nu = nextUnit();
    const tr = unitAudio(u);
    return `<a class="unit-card ${done ? 'done' : ''}" href="#/unit/${u.id}">
      <div class="unit-card-num">${u.id}</div>
      <div class="unit-card-body">
        <div class="unit-card-top"><span class="badge level-badge ${u.level}">${u.level}</span>${u.id === nu.id ? '<span class="continue-tag">Continue</span>' : ''}</div>
        <h3>${esc(u.titleIt)}</h3>
        <div class="zh">${esc(u.titleZh)} · ${esc(u.tagline.split('：')[0])}</div>
        <div class="meta"><span>${ico('pen')}${u.exercises.reduce((a, ex) => a + exTotal(ex), 0) + u.quiz.length} 题</span>${tr ? `<span>${ico('headphones')}${fmtDur(tr.dur)}</span>` : ''}<span>${Math.round(p * 100)}%</span></div>
        <div class="mini-bar"><i style="width:${Math.max(2, Math.round(p * 100))}%"></i></div>
      </div>
    </a>`;
  }

  function renderCourse() {
    document.title = '课程地图 · PAROLA';
    setCrumb(`<span>课程地图</span>`);
    const filter = ui.courseFilter;
    const levels = filter === 'all' ? Object.keys(LEVELS) : [filter];
    return `
    <div class="page-head">
      <div class="eyebrow">La mappa del corso</div>
      <h1>34 个单元，<em style="color:var(--green)">一条完整的路</em></h1>
      <p>从 A1 的名词与冠词，到 B2 的虚拟式、被动语态与间接引语。每个单元都包含中文讲解、互动练习、单元测验，以及与教材配套的原声听力。</p>
    </div>
    <div class="course-toolbar">
      <div class="pill-row">
        <button class="filter-pill ${filter === 'all' ? 'active' : ''}" data-course-filter="all">全部 <span class="n">34</span></button>
        ${Object.keys(LEVELS).map(lv => `<button class="filter-pill ${filter === lv ? 'active' : ''}" data-course-filter="${lv}">${lv} · ${LEVELS[lv].zh} <span class="n">${UNITS.filter(u => u.level === lv).length}</span></button>`).join('')}
      </div>
      <div class="muted" style="font-size:12.5px">点击单元即可进入 · 进度自动保存在本机</div>
    </div>
    ${levels.map(lv => {
      const us = UNITS.filter(u => u.level === lv);
      const avg = us.reduce((a, u) => a + unitProgress(u), 0) / us.length;
      const done = us.filter(u => state.learned[u.id]).length;
      return `<section class="level-block" id="level-${lv}">
        <div class="level-head">
          <div class="level-title">
            <span class="badge level-badge ${lv}" style="font-size:13px;padding:5px 11px">${lv}</span>
            <div><div class="big" style="font-family:var(--font-display);font-size:26px;font-weight:600;line-height:1.1">${LEVELS[lv].it} <span style="font-family:var(--font-zh-serif);font-size:17px;color:var(--ink-2);font-weight:600">· ${LEVELS[lv].zh}</span></div><div class="desc">${LEVELS[lv].desc}</div></div>
          </div>
          <div class="level-line"></div>
          <div class="level-count">${done}/${us.length} 单元 · ${Math.round(avg * 100)}%</div>
        </div>
        <div class="course-unit-list">
          ${us.map(u => {
            const p = unitProgress(u), doneU = !!state.learned[u.id];
            return `<a class="course-unit ${doneU ? 'done' : ''}" href="#/unit/${u.id}" data-unit-level="${lv}">
              <span class="n">${doneU ? ico('check') : u.id}</span>
              <span class="txt"><b>${esc(u.titleIt)}</b><span>${esc(u.titleZh)} · ${esc(u.tagline.split('：')[0])}</span></span>
              <span class="status"><span class="pct">${Math.round(p * 100)}%</span><span class="chev">${ico('chevron-right')}</span></span>
            </a>`;
          }).join('')}
        </div>
      </section>`;
    }).join('')}
    ${footerHTML()}`;
  }

  /* ---------- Unit page ----------
     正文按级别懒加载（units-XX.js，32–69KB）：先用 core.js 的目录元数据渲染英雄区/标签/进度，
     正文未到位时放骨架，数据到达后只替换 #unitBody，不再整页白屏等待。 */
  function unitBodySkeleton(tab) {
    const label = tab === 'practice' ? '练习' : tab === 'quiz' ? '测验' : tab === 'listening' ? '听力' : '讲解';
    return `<div class="unit-pending" role="status" aria-live="polite">
      <div class="up-head"><span class="spinner sm" aria-hidden="true"></span><span>正在加载本单元${label}…</span></div>
      <div class="up-note">首次打开需下载本级别内容，之后自动缓存，下次秒开</div>
      <div class="up-lines" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    </div>`;
  }
  function hydrateUnitBody(parts) {
    const u = UNIT_BY_ID[Number(parts[1])];
    const box = document.getElementById('unitBody');
    if (!u || !box || !box.querySelector('.unit-pending')) return;
    box.innerHTML = unitTabBody(u, parts[2] || 'learn');
    if ((parts[2] || 'learn') === 'listening' && audioLoaded) hydrateAudioPanels();
  }
  function showUnitBodyError() {
    const box = document.getElementById('unitBody');
    if (!box || !box.querySelector('.unit-pending')) return;
    box.innerHTML = `<div class="unit-pending unit-pending-error" role="alert">${ico('info')}<span>内容加载失败，请检查网络。</span><button class="btn btn-primary btn-sm" type="button" data-retry-route="1">${ico('rotate')}重试</button></div>`;
  }
  function prefetchLevel(level) {
    if (!level || loadedLevels[level] || levelTasks[level]) return;
    loadLevel(level).catch(() => {});
  }
  function renderUnit(id, tab) {
    const u = UNIT_BY_ID[id];
    if (!u) { location.hash = '#/course'; return ''; }
    const tabs = ['learn', 'practice', 'listening', 'quiz'];
    if (!tabs.includes(tab)) tab = 'learn';
    document.title = `第 ${u.id} 单元 ${u.titleZh} · PAROLA`;
    setCrumb(`<a class="crumb-prev" href="#/course">课程地图</a><span class="sep">/</span><a class="crumb-prev" href="#/course">${u.level}</a><span class="sep">/</span><b>第 ${u.id} 单元 · ${esc(u.titleZh)}</b>`);
    const p = unitProgress(u);
    const done = !!state.learned[u.id];
    const tr = unitAudio(u);
    const exCount = u.exercises.reduce((a, ex) => a + exTotal(ex), 0);
    const tabsHTML = `<div class="unit-tabs" role="tablist">
      <a class="unit-tab ${tab === 'learn' ? 'active' : ''}" href="#/unit/${u.id}/learn" role="tab">${ico('book')}讲解</a>
      <a class="unit-tab ${tab === 'practice' ? 'active' : ''}" href="#/unit/${u.id}/practice" role="tab">${ico('pen')}练习 <span class="n">${exCount}</span>${practiceDone(u) ? '<span class="done-dot"></span>' : ''}</a>
      <a class="unit-tab ${tab === 'listening' ? 'active' : ''}" href="#/unit/${u.id}/listening" role="tab">${ico('headphones')}听力${tr && state.audio[tr.id] && state.audio[tr.id].played ? '<span class="done-dot"></span>' : ''}</a>
      <a class="unit-tab ${tab === 'quiz' ? 'active' : ''}" href="#/unit/${u.id}/quiz" role="tab">${ico('trophy')}测验 <span class="n">${u.quiz.length}</span>${state.quiz[u.id] ? '<span class="done-dot"></span>' : ''}</a>
    </div>`;
    const prev = UNIT_BY_ID[u.id - 1], next = UNIT_BY_ID[u.id + 1];
    return `
    <section class="unit-hero" data-num="${pad2(u.id)}">
      <div class="unit-hero-top">
        <span class="badge level-badge ${u.level}">${u.level} · ${LEVELS[u.level].it}</span>
        <span class="badge badge-neutral">Unità ${u.id} / 34</span>
        <span class="badge badge-neutral">${ico('clock')}约 ${u.minutes} 分钟</span>
        ${done ? `<span class="badge badge-ok">${ico('check')}已学完</span>` : ''}
      </div>
      <div class="unit-hero-main">
        <div>
          <h1>${esc(u.titleIt)}</h1>
          <div class="zh-title">${esc(u.titleZh)}</div>
          <p class="tagline">${esc(u.tagline)}</p>
        </div>
        <div class="unit-hero-progress" id="unitHeroProgress">
          ${ringSVG(p, 58, 6)}
          <div class="t"><b>本单元进度</b><span id="unitHeroPct">${Math.round(p * 100)}%</span> · 讲解 / 练习 / 听力 / 测验</div>
        </div>
      </div>
      ${tabsHTML}
    </section>
    <div id="unitBody">${loadedLevels[u.level] ? unitTabBody(u, tab) : unitBodySkeleton(tab)}</div>
    <div class="unit-nav">
      ${prev ? `<a href="#/unit/${prev.id}">${ico('arrow-left')}<span><span class="k">Unità ${prev.id}</span><span class="v">${esc(prev.titleIt)}</span></span></a>` : `<span></span>`}
      ${next ? `<a class="next" href="#/unit/${next.id}"><span><span class="k">Unità ${next.id}</span><span class="v">${esc(next.titleIt)}</span></span>${ico('arrow-right')}</a>` : `<a class="next" href="#/tests"><span><span class="k">Finito il corso</span><span class="v">去自测中心检验成果</span></span>${ico('arrow-right')}</a>`}
    </div>
    ${footerHTML()}`;
  }
  function practiceDone(u) {
    return u.exercises.every(ex => { const r = state.practice[exKey(u.id, ex.id)]; return r && r.best >= exTotal(ex); });
  }
  function unitTabBody(u, tab) {
    if (tab === 'practice') return unitPracticeHTML(u);
    if (tab === 'listening') return unitListeningHTML(u);
    if (tab === 'quiz') return unitQuizStartHTML(u);
    return unitLearnHTML(u);
  }
  function unitLearnHTML(u) {
    const done = !!state.learned[u.id];
    return `<div class="unit-layout">
      <div class="lesson-main">
        <div class="objectives">
          <h3>${ico('target')}学完这一单元，你将能够</h3>
          <ul>${u.objectives.map(o => `<li>${esc(o)}</li>`).join('')}</ul>
        </div>
        ${u.ruleSections.map((sec, i) => ruleSectionHTML(sec, i)).join('')}
      </div>
      <aside class="lesson-side">
        <div class="toc-card">
          <div class="k">In questa unità</div>
          <h4>本单元内容</h4>
          <div class="toc-list">
            ${u.ruleSections.map((sec, i) => `<a href="#rule-${i}" data-scroll="rule-${i}"><span>${pad2(i + 1)}</span>${esc(sec.title)}</a>`).join('')}
            <a href="#/unit/${u.id}/practice"><span>✎</span>互动练习（${u.exercises.reduce((a, ex) => a + exTotal(ex), 0)} 题）</a>
            <a href="#/unit/${u.id}/listening"><span>♪</span>配套听力与原声</a>
            <a href="#/unit/${u.id}/quiz"><span>✓</span>单元测验（${u.quiz.length} 题）</a>
          </div>
        </div>
        <div class="complete-card ${done ? 'learned' : ''}" id="completeCard">
          ${done
            ? `<div class="learned-mark">${ico('check-circle')}已标记为学完</div><p style="margin:8px 0 12px">这一单元的讲解你已经读完了。去练习里检验一下，或者直接做单元测验。</p><a class="btn btn-soft btn-sm btn-block" href="#/unit/${u.id}/practice">去做练习 ${ico('arrow-right')}</a>`
            : `<p>读完讲解后，标记为已学完。之后随时可以回来复习，进度会自动保存。</p><button class="btn btn-primary btn-block" data-mark-learned="${u.id}">${ico('check')}标记为已学完</button>`}
        </div>
        <div class="tip-card">
          <div class="k">${ico('bulb')}${esc(u.tip.title)}</div>
          <p>${esc(u.tip.text)}</p>
        </div>
      </aside>
    </div>`;
  }
  function ruleSectionHTML(sec, i) {
    return `<article class="rule-card" id="rule-${i}">
      <div class="rule-head">
        <div class="rule-index">${i + 1}</div>
        <div><h2>${esc(sec.title)}</h2>${sec.it ? `<div class="it-sub">${esc(sec.it)}</div>` : ''}</div>
      </div>
      <div class="rule-body">
        ${sec.blocks.map(b => {
          if (b.type === 'p') return `<p>${b.html}</p>`;
          if (b.type === 'note') return `<div class="rule-note">${b.html}</div>`;
          if (b.type === 'ul') return `<ul class="bullets">${b.items.map(x => `<li>${x}</li>`).join('')}</ul>`;
          if (b.type === 'table') return `<div class="table-wrap"><table class="grammar-table"><thead><tr>${b.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
          if (b.type === 'examples') return `<div class="examples">${b.items.map(x => `<div class="example"><button type="button" class="ex-i ex-play" data-say="${x.audio || ''}" title="播放例句（0.9× 女声）" aria-label="播放例句">${ico('volume')}</button><div><div class="it-line">${formatItExample(x.it)}</div><div class="zh-line">${esc(x.zh)}</div></div></div>`).join('')}</div>`;
          return '';
        }).join('')}
      </div>
    </article>`;
  }
  function formatItExample(s) {
    // bold the target forms marked with *...* if present
    return esc(s).replace(/\*(.+?)\*/g, '<b>$1</b>');
  }

  /* ---------- Exercise rendering ---------- */
  function choiceListHTML(options, name) {
    return `<div class="choice-list">${options.map((o, i) => `<button type="button" class="choice" data-opt="${i}" aria-label="选项 ${'ABCD'[i] || i + 1}：${esc(stripHTML(o))}"><span class="key">${'ABCD'[i] || i + 1}</span><span>${o}</span></button>`).join('')}</div>`;
  }
  function unitPracticeHTML(u) {
    const total = u.exercises.reduce((a, ex) => a + exTotal(ex), 0);
    const best = u.exercises.reduce((a, ex) => { const r = state.practice[exKey(u.id, ex.id)]; return a + (r ? Math.min(exTotal(ex), r.best || 0) : 0); }, 0);
    return `<div class="narrow-wrap ex-wrap">
      <div class="ex-intro">
        <div class="txt"><b>互动练习 · ${u.exercises.length} 组 / ${total} 题</b><span>最佳成绩：<span id="practiceBest">${best}</span> / ${total} 题。可以反复重做，系统只记录最好成绩。</span></div>
        <a class="btn btn-soft btn-sm" href="#/unit/${u.id}/quiz">${ico('trophy')}去单元测验</a>
      </div>
      ${u.exercises.map(ex => `<div class="ex-slot" data-ex-slot="${exKey(u.id, ex.id)}">${renderExercise(u, ex)}</div>`).join('')}
    </div>`;
  }
  function renderExercise(u, ex) {
    const key = exKey(u.id, ex.id);
    const rec = state.practice[key];
    if (ex.type === 'match') return renderMatchExercise(u, ex, rec);
    if (ex.type === 'order') return renderOrderExercise(u, ex, rec);
    if (ex.type === 'fill') return renderFillExercise(u, ex, rec);
    if (ex.type === 'chain') return renderChainExercise(u, ex, rec);
    return renderChoiceExercise(u, ex, rec);
  }
  function exHeadHTML(ex) {
    const tag = { choice: ['check-circle', '选择'], fill: ['pen', '填空'], order: ['layers', '组句'], match: ['layers', '配对'], chain: ['sparkles', '闯关'] }[ex.type] || ['pen', '练习'];
    const total = exTotal(ex);
    return `<div class="ex-head"><span class="ex-tag">${ico(tag[0])}${tag[1]}</span><div><h3>${esc(ex.title)}</h3></div></div>
      <div class="ex-instruction">${ex.instruction}</div>`;
  }
  function exScoreText(rec, total) {
    return rec ? `最佳：<b>${Math.min(total, rec.best || 0)}</b> / ${total}` : `共 ${total} 题 · 尚未作答`;
  }
  function renderChoiceExercise(u, ex, rec) {
    const key = exKey(u.id, ex.id);
    return `<div class="ex-card" data-ex="${key}" data-type="choice">
      ${exHeadHTML(ex)}
      <div class="ex-list">${ex.items.map((it, i) => `<div class="q-item" data-idx="${i}">
        <div class="q-prompt"><span class="qn">${i + 1}</span><div>${it.q}</div></div>
        <div class="q-body">${choiceListHTML(it.options)}<div class="q-feedback" hidden></div></div>
      </div>`).join('')}</div>
      <div class="ex-foot"><div class="ex-score" data-score>${exScoreText(rec, ex.items.length)}</div><div class="actions"><button class="btn btn-ghost btn-sm" data-act="reset">${ico('rotate')}重做本组</button><button class="btn btn-primary btn-sm" data-act="check-all">${ico('check')}检查本组</button></div></div>
    </div>`;
  }
  function renderChainExercise(u, ex, rec) {
    const key = exKey(u.id, ex.id);
    const mode = ex.mode === 'acrostic' ? 'acrostic' : 'path';
    // 线索格：acrostic 显示每答对一题点亮一个首字母；path 显示答对进度圆点。
    const rail = mode === 'acrostic'
      ? `<div class="chain-rail" data-chain-rail aria-label="首字母线索">${ex.items.map((it, i) => `<span class="chain-cell" data-step="${i}" data-reveal="${esc(it.reveal || '?')}">?</span>`).join('')}</div>`
      : `<div class="chain-rail path" data-chain-rail aria-label="路线进度">${ex.items.map((_, i) => `<span class="chain-node" data-step="${i}"></span>${i < ex.items.length - 1 ? '<span class="chain-link"></span>' : '<span class="chain-flag">🏁</span>'}`).join('')}</div>`;
    const railTip = mode === 'acrostic'
      ? `点亮 <b>0/${ex.items.length}</b> 个首字母`
      : `路线已点亮 <b>0/${ex.items.length}</b> 段`;
    return `<div class="ex-card chain-card" data-ex="${key}" data-type="chain" data-mode="${mode}">
      ${exHeadHTML(ex)}
      <div class="chain-board">
        <div class="chain-rail-wrap">${rail}<div class="chain-rail-tip" data-rail-tip>${railTip}</div></div>
        <div class="ex-list">${ex.items.map((it, i) => `<div class="q-item chain-step" data-idx="${i}">
          <div class="q-prompt"><span class="qn">${i + 1}</span><div>${it.q}</div></div>
          <div class="q-body">${choiceListHTML(it.options)}<div class="q-feedback" hidden></div></div>
        </div>`).join('')}${ex.items.filter(it => it.note).map(it => `<div class="q-item bridge-bubble"><div class="q-body">${it.note}</div></div>`).join('')}</div>
        <div class="chain-finale" data-chain-finale>
          <div class="chain-finale-badge">${ico('flag')} 终点 · ${mode === 'acrostic' ? '拼出城市名' : '走出湖名'}</div>
          <div class="q-item" data-idx="${ex.items.length}">
            <div class="q-prompt"><span class="qn">★</span><div>${blanksHTML(ex.finale)}</div></div>
            <div class="q-body">
              <div class="q-actions"><button class="btn btn-soft btn-sm" data-act="check-one">${ico('check')}检查</button><button class="hint-btn" data-act="hint" type="button">${ico('bulb')} 提示</button></div>
              <div class="hint-text" hidden>提示：${esc(ex.finale.hint || '')}</div>
              <div class="q-feedback" hidden></div>
            </div>
          </div>
        </div>
      </div>
      <div class="ex-foot"><div class="ex-score" data-score>${exScoreText(rec, ex.items.length + 1)}</div><div class="actions"><button class="btn btn-ghost btn-sm" data-act="reset">${ico('rotate')}重做本组</button><button class="btn btn-primary btn-sm" data-act="check-all">${ico('check')}检查本组</button></div></div>
    </div>`;
  }
  function blanksHTML(it) {
    const n = (it.q.match(/___/g) || []).length || 1;
    const long = n === 1 && stripHTML(it.q).length > 52;
    const cls = long ? (stripHTML(it.q).length > 78 ? 'xxwide' : 'wide') : 'sized';
    let idx = 0;
    return it.q.replace(/___/g, () => `<input class="blank ${cls}" data-blank="${idx++}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="填空 ${idx}">`);
  }
  function renderFillExercise(u, ex, rec) {
    const key = exKey(u.id, ex.id);
    return `<div class="ex-card" data-ex="${key}" data-type="fill">
      ${exHeadHTML(ex)}
      <div class="ex-list">${ex.items.map((it, i) => `<div class="q-item" data-idx="${i}">
        <div class="q-prompt"><span class="qn">${i + 1}</span><div>${blanksHTML(it)}</div></div>
        <div class="q-body">
          <div class="q-actions"><button class="btn btn-soft btn-sm" data-act="check-one">${ico('check')}检查</button>${it.hint ? `<button class="hint-btn" data-act="hint" type="button">${ico('bulb')} 提示</button>` : ''}</div>
          ${it.hint ? `<div class="hint-text" hidden>提示：${esc(it.hint)}</div>` : ''}
          <div class="q-feedback" hidden></div>
        </div>
      </div>`).join('')}</div>
      <div class="ex-foot"><div class="ex-score" data-score>${exScoreText(rec, ex.items.length)}</div><div class="actions"><button class="btn btn-ghost btn-sm" data-act="reset">${ico('rotate')}重做本组</button><button class="btn btn-primary btn-sm" data-act="check-all">${ico('check')}检查本组</button></div></div>
    </div>`;
  }
  function renderOrderExercise(u, ex, rec) {
    const key = exKey(u.id, ex.id);
    return `<div class="ex-card" data-ex="${key}" data-type="order">
      ${exHeadHTML(ex)}
      <div class="order-list">${ex.items.map((it, i) => `<div class="order-item" data-idx="${i}">
        <div class="order-zh">${i + 1}. ${esc(it.zh)}</div>
        <div class="order-zone" data-zone><span class="placeholder">点击下方单词，按顺序排列句子…</span></div>
        <div class="order-bank" data-bank>${shuffle(it.tokens).map(t => `<button type="button" class="token" data-token="${esc(t)}">${esc(t)}</button>`).join('')}</div>
        <div class="q-actions"><button class="btn btn-soft btn-sm" data-act="check-one">${ico('check')}检查</button><button class="btn btn-ghost btn-sm" data-act="clear">清空</button></div>
        <div class="q-feedback" hidden></div>
      </div>`).join('')}</div>
      <div class="ex-foot"><div class="ex-score" data-score>${exScoreText(rec, ex.items.length)}</div><div class="actions"><button class="btn btn-ghost btn-sm" data-act="reset">${ico('rotate')}重做本组</button><button class="btn btn-primary btn-sm" data-act="check-all">${ico('check')}检查本组</button></div></div>
    </div>`;
  }
  function renderMatchExercise(u, ex, rec) {
    const key = exKey(u.id, ex.id);
    const left = ex.pairs.map((p, i) => ({ ...p, i }));
    const right = shuffle(ex.pairs.map((p, i) => ({ ...p, i })));
    return `<div class="ex-card" data-ex="${key}" data-type="match">
      ${exHeadHTML(ex)}
      <div class="match-grid">
        <div class="match-col">${left.map(p => `<button type="button" class="match-item" data-side="l" data-idx="${p.i}"><span class="it">${p.l}</span></button>`).join('')}</div>
        <div class="match-col">${right.map(p => `<button type="button" class="match-item" data-side="r" data-idx="${p.i}"><span class="it">${p.r}</span></button>`).join('')}</div>
      </div>
      <div class="match-note" data-match-note>先点左边的词，再点右边与它搭配的选项。配对成功会变绿。</div>
      <div class="ex-foot"><div class="ex-score" data-score>${exScoreText(rec, ex.pairs.length)}</div><div class="actions"><button class="btn btn-ghost btn-sm" data-act="reset">${ico('rotate')}重做本组</button></div></div>
    </div>`;
  }

  /* ---------- Exercise interactions ---------- */
  function getExRecord(key, total, correct) {
    let rec = state.practice[key];
    if (!rec) rec = { best: 0, total };
    if (correct > (rec.best || 0)) rec.best = correct;
    rec.total = total;
    state.practice[key] = rec;
    saveState();
    return rec;
  }
  function updateExerciseScore(card) {
    const slot = card.closest('.ex-slot');
    if (!slot) return;
    const key = card.dataset.ex;
    const [uid, exid] = key.split(':');
    const u = UNIT_BY_ID[Number(uid)];
    const ex = u && u.exercises.find(e => e.id === exid);
    if (!ex) return;
    const total = exTotal(ex);
    let correct = 0;
    if (ex.type === 'match') {
      const matched = $$('.match-item.matched[data-side="l"]', card).length;
      correct = matched;
      if (matched === total) {
        card.querySelector('[data-match-note]').textContent = '全部配对成功！Bravo! 再读一遍这些搭配，加深记忆。';
        toast('全部配对成功！', 'sparkles');
        recordActivity('practice', `完成配对练习「${ex.title}」`, u.id);
      }
    } else {
      correct = $$('.q-item.correct', card).length;
      const doneCount = $$('.q-item.correct, .q-item.wrong', card).length;
      if (doneCount === total) recordActivity('practice', `完成练习「${ex.title}」${correct}/${total}`, u.id);
    }
    const rec = getExRecord(key, total, correct);
    const sc = card.querySelector('[data-score]');
    if (sc) sc.innerHTML = `最佳：<b>${Math.min(total, rec.best || 0)}</b> / ${total}`;
    refreshPracticeMeta(u);
    updateChrome();
  }
  function refreshPracticeMeta(u) {
    const total = u.exercises.reduce((a, ex) => a + exTotal(ex), 0);
    const best = u.exercises.reduce((a, ex) => { const r = state.practice[exKey(u.id, ex.id)]; return a + (r ? Math.min(exTotal(ex), r.best || 0) : 0); }, 0);
    const el = $('#practiceBest'); if (el) el.textContent = best;
    refreshUnitProgressUI(u);
  }
  function refreshUnitProgressUI(u) {
    if (!u) return;
    const p = unitProgress(u);
    const hero = $('#unitHeroProgress');
    if (hero) {
      hero.innerHTML = `${ringSVG(p, 58, 6)}<div class="t"><b>本单元进度</b><span id="unitHeroPct">${Math.round(p * 100)}%</span> · 讲解 / 练习 / 听力 / 测验</div>`;
    }
  }
  function choiceFeedback(qEl, ok, text) {
    const fb = qEl.querySelector('.q-feedback');
    fb.hidden = false;
    fb.className = 'q-feedback ' + (ok ? 'ok' : 'err');
    fb.innerHTML = `${ico(ok ? 'check-circle' : 'x-circle')}<div>${ok ? 'Esatto! ' : ''}${text}</div>`;
  }
  /* chain 闯关题：判一步选择题，答对则点亮对应线索格（首字母/路径圆点）。 */
  function checkChainStep(qEl, it, litIndex) {
    if (qEl.classList.contains('correct') || qEl.classList.contains('wrong')) return false;
    const sel = qEl.querySelector('.choice.selected');
    const choices = $$('.choice', qEl);
    choices.forEach(c => c.disabled = true);
    let ok = false;
    if (!sel) {
      qEl.classList.add('wrong'); choices[it.a].classList.add('reveal-ok');
      choiceFeedback(qEl, false, `未作答。正确答案是 <b>${'ABCD'[it.a]}</b>。${it.explain || ''}`);
    } else {
      const ans = Number(sel.dataset.opt);
      ok = ans === it.a;
      if (ok) { qEl.classList.add('correct'); choiceFeedback(qEl, true, it.explain || ''); }
      else { qEl.classList.add('wrong'); sel.classList.remove('selected'); choices[it.a].classList.add('reveal-ok'); choiceFeedback(qEl, false, `正确答案是 <b>${'ABCD'[it.a]}</b>。${it.explain || ''}`); }
    }
    if (ok) {
      const card = qEl.closest('.chain-card');
      const target = card && card.querySelector(`[data-chain-rail] [data-step="${litIndex}"]`);
      if (target) {
        target.classList.add('lit');
        if (card.dataset.mode === 'acrostic') target.textContent = target.dataset.reveal || '?';
      }
      if (card) {
        const lit = card.querySelectorAll('[data-chain-rail] .lit').length;
        const tip = card.querySelector('[data-rail-tip]');
        const total = card.querySelectorAll('.chain-step').length;
        if (tip) tip.innerHTML = `${card.dataset.mode === 'acrostic' ? '点亮' : '路线已点亮'} <b>${lit}/${total}</b>${card.dataset.mode === 'acrostic' ? ' 个首字母' : ' 段'}`;
      }
    }
    return ok;
  }
  function checkChainCard(card) {
    const [uid, exid] = card.dataset.ex.split(':');
    const ex = UNIT_BY_ID[Number(uid)].exercises.find(e => e.id === exid);
    const steps = $$('.chain-step', card);
    let allAnswered = true, litCount = 0;
    steps.forEach((qEl, i) => {
      if (qEl.classList.contains('correct')) { litCount++; return; }
      if (!qEl.querySelector('.choice.selected')) allAnswered = false;
      if (checkChainStep(qEl, ex.items[i], i)) litCount++;
    });
    // 终点填空
    const finaleEl = card.querySelector('[data-chain-finale] .q-item');
    const finaleOk = finaleEl && !finaleEl.classList.contains('correct') && !finaleEl.classList.contains('wrong')
      ? checkFillItem(finaleEl, ex.finale) : finaleEl && finaleEl.classList.contains('correct');
    // 全部选择题答对后，把线索完整显示（acrostic 拼出城市名，path 显示终点达成）
    if (litCount === ex.items.length) {
      const rail = card.querySelector('[data-chain-rail]');
      if (rail) rail.classList.add('complete');
    }
    updateExerciseScore(card);
    const corr = card.querySelectorAll('.chain-step.correct').length + (finaleOk ? 1 : 0);
    const total = ex.items.length + 1;
    if (allAnswered) toast(corr === total ? '闯关成功，Bravissimo!' : `答对 ${corr} / ${total}，看看线索再试一次`, corr === total ? 'sparkles' : 'bulb');
  }
  function checkChoiceCard(card, unitId) {
    const key = card.dataset.ex;
    const [uid, exid] = key.split(':');
    const u = UNIT_BY_ID[Number(uid)];
    const ex = u.exercises.find(e => e.id === exid);
    let allAnswered = true;
    $$('.q-item', card).forEach((qEl, i) => {
      if (qEl.classList.contains('correct') || qEl.classList.contains('wrong')) return;
      const it = ex.items[i];
      const sel = qEl.querySelector('.choice.selected');
      const choices = $$('.choice', qEl);
      choices.forEach(c => c.disabled = true);
      if (!sel) { allAnswered = false; qEl.classList.add('wrong'); choices[it.a].classList.add('reveal-ok'); choiceFeedback(qEl, false, `未作答。正确答案是 <b>${'ABCD'[it.a]}</b>。${it.explain || ''}`); return; }
      const ans = Number(sel.dataset.opt);
      if (ans === it.a) { qEl.classList.add('correct'); choiceFeedback(qEl, true, it.explain || ''); }
      else { qEl.classList.add('wrong'); sel.classList.remove('selected'); choices[it.a].classList.add('reveal-ok'); choiceFeedback(qEl, false, `正确答案是 <b>${'ABCD'[it.a]}</b>。${it.explain || ''}`); }
    });
    updateExerciseScore(card);
    if (allAnswered) {
      const corr = $$('.q-item.correct', card).length;
      toast(corr === ex.items.length ? '全部正确，Bravissimo!' : `本组答对 ${corr} / ${ex.items.length}，看看解析再试一次`, corr === ex.items.length ? 'sparkles' : 'bulb');
    }
  }
  function checkFillItem(qEl, it) {
    if (qEl.classList.contains('correct') || qEl.classList.contains('wrong')) return true;
    const inputs = $$('.blank', qEl);
    let ok = true, missing = false;
    inputs.forEach((inp, bi) => {
      const val = norm(inp.value);
      if (!val) missing = true;
      const accepted = (it.a[bi] || []).map(norm);
      const good = accepted.includes(val) && val !== '';
      if (!good) ok = false;
      inp.classList.toggle('good', good);
    });
    qEl.classList.add(ok ? 'correct' : 'wrong');
    $$('.blank', qEl).forEach(inp => { inp.readOnly = true; });
    const btn = qEl.querySelector('[data-act="check-one"]'); if (btn) btn.disabled = true;
    const answers = it.a.map(arr => arr[0]).join(' / ');
    if (ok) choiceFeedback(qEl, true, it.explain || '');
    else choiceFeedback(qEl, false, `${missing ? '还有空格没填。' : ''}参考答案：<span class="it">${esc(answers)}</span>。${it.explain || ''}`);
    return ok;
  }
  function checkFillCard(card) {
    const [, exid] = card.dataset.ex.split(':');
    const u = UNIT_BY_ID[Number(card.dataset.ex.split(':')[0])];
    const ex = u.exercises.find(e => e.id === exid);
    $$('.q-item', card).forEach((qEl, i) => checkFillItem(qEl, ex.items[i]));
    updateExerciseScore(card);
    const corr = $$('.q-item.correct', card).length;
    toast(corr === ex.items.length ? '全部正确，Bravissimo!' : `本组答对 ${corr} / ${ex.items.length}，看看解析再试一次`, corr === ex.items.length ? 'sparkles' : 'bulb');
  }
  function orderTokens(zone) {
    return $$('.token', zone).map(t => t.dataset.token);
  }
  function checkOrderItem(itemEl, it, silent) {
    if (itemEl.classList.contains('correct') || itemEl.classList.contains('wrong')) return itemEl.classList.contains('correct');
    const zone = itemEl.querySelector('[data-zone]');
    const tokens = orderTokens(zone);
    const fb = itemEl.querySelector('.q-feedback');
    const ok = norm(tokens.join(' ')) === norm(it.a);
    itemEl.classList.add(ok ? 'correct' : 'wrong');
    if (ok) {
      fb.hidden = false; fb.className = 'q-feedback ok'; fb.innerHTML = `${ico('check-circle')}<div>Esatto! ${it.explain || ''}</div>`;
      zone.classList.add('locked');
    } else {
      fb.hidden = false; fb.className = 'q-feedback err'; fb.innerHTML = `${ico('x-circle')}<div>正确句子：<span class="it">${esc(it.a)}</span>。${it.explain || ''}</div>`;
    }
    itemEl.querySelectorAll('button, .token').forEach(b => b.disabled = true);
    if (!silent) toast(ok ? '句子正确！' : '语序还不对，看看正确句子再试一次', ok ? 'sparkles' : 'bulb');
    return ok;
  }
  function checkOrderCard(card) {
    const [uid, exid] = card.dataset.ex.split(':');
    const ex = UNIT_BY_ID[Number(uid)].exercises.find(e => e.id === exid);
    $$('.order-item', card).forEach((el, i) => checkOrderItem(el, ex.items[i], true));
    updateExerciseScore(card);
    const corr = $$('.order-item.correct', card).length;
    toast(corr === ex.items.length ? '全部正确，Bravissimo!' : `本组答对 ${corr} / ${ex.items.length}`, corr === ex.items.length ? 'sparkles' : 'bulb');
  }
  function resetExercise(card) {
    const key = card.dataset.ex;
    const [uid, exid] = key.split(':');
    const u = UNIT_BY_ID[Number(uid)];
    const ex = u.exercises.find(e => e.id === exid);
    // 重做只清空当前作答界面，保留历史最佳成绩（exScoreText 会继续显示“最佳”）
    const tmp = document.createElement('div');
    tmp.innerHTML = renderExercise(u, ex);
    const fresh = tmp.firstElementChild;
    card.replaceWith(fresh);
    refreshPracticeMeta(u);
    updateChrome();
  }
  function handleExerciseClick(e) {
    const card = e.target.closest('.ex-card');
    if (!card) return;
    const type = card.dataset.type;
    const actBtn = e.target.closest('[data-act]');
    if (actBtn) {
      const act = actBtn.dataset.act;
      if (act === 'reset') { resetExercise(card); return; }
      if (act === 'hint') { const h = actBtn.closest('.q-item').querySelector('.hint-text'); if (h) h.hidden = !h.hidden; return; }
      if (act === 'check-all') {
        if (type === 'choice') checkChoiceCard(card);
        else if (type === 'fill') checkFillCard(card);
        else if (type === 'order') checkOrderCard(card);
        else if (type === 'chain') checkChainCard(card);
        return;
      }
      if (act === 'check-one') {
        const qEl = actBtn.closest('.q-item, .order-item');
        const idx = Number(qEl.dataset.idx);
        const [uid, exid] = card.dataset.ex.split(':');
        const ex = UNIT_BY_ID[Number(uid)].exercises.find(x => x.id === exid);
        if (type === 'fill') { checkFillItem(qEl, ex.items[idx]); updateExerciseScore(card); }
        else if (type === 'order') { checkOrderItem(qEl, ex.items[idx]); updateExerciseScore(card); }
        else if (type === 'chain') { checkFillItem(qEl, ex.finale); updateExerciseScore(card); }
        return;
      }
      if (act === 'clear') {
        const itemEl = actBtn.closest('.order-item');
        const zone = itemEl.querySelector('[data-zone]'), bank = itemEl.querySelector('[data-bank]');
        $$('.token', zone).forEach(t => { t.classList.remove('used'); bank.appendChild(t); });
        zone.innerHTML = '<span class="placeholder">点击下方单词，按顺序排列句子…</span>';
        return;
      }
    }
    if ((type === 'choice' || type === 'chain') && e.target.closest('.choice')) {
      const btn = e.target.closest('.choice');
      if (btn.disabled) return;
      const qEl = btn.closest('.q-item');
      if (qEl.classList.contains('correct') || qEl.classList.contains('wrong')) return;
      $$('.choice', qEl).forEach(c => c.classList.remove('selected'));
      btn.classList.add('selected');
      return;
    }
    if (type === 'order' && e.target.closest('.token')) {
      const tok = e.target.closest('.token');
      if (tok.disabled || tok.classList.contains('used')) return;
      const itemEl = tok.closest('.order-item');
      if (itemEl.classList.contains('correct') || itemEl.classList.contains('wrong')) return;
      const zone = itemEl.querySelector('[data-zone]');
      const ph = zone.querySelector('.placeholder'); if (ph) ph.remove();
      tok.classList.add('used');
      const clone = document.createElement('button');
      clone.type = 'button'; clone.className = 'token in-zone'; clone.dataset.token = tok.dataset.token; clone.textContent = tok.dataset.token; clone.title = '点击移回下方';
      zone.appendChild(clone);
      return;
    }
    if (type === 'order' && e.target.closest('.token.in-zone')) {
      const tok = e.target.closest('.token.in-zone');
      const itemEl = tok.closest('.order-item');
      if (itemEl.classList.contains('correct') || itemEl.classList.contains('wrong')) return;
      const zone = itemEl.querySelector('[data-zone]');
      const bank = itemEl.querySelector('[data-bank]');
      const orig = $$('.token', bank).find(t => t.dataset.token === tok.dataset.token);
      if (orig) orig.classList.remove('used');
      tok.remove();
      if (!zone.querySelector('.token')) zone.innerHTML = '<span class="placeholder">点击下方单词，按顺序排列句子…</span>';
      return;
    }
    if (type === 'match' && e.target.closest('.match-item')) {
      const btn = e.target.closest('.match-item');
      if (btn.classList.contains('matched')) return;
      const grid = card.querySelector('.match-grid');
      const sel = grid.querySelector('.match-item.selected');
      if (!sel) { btn.classList.add('selected'); return; }
      if (sel === btn) { btn.classList.remove('selected'); return; }
      if (sel.dataset.side === btn.dataset.side) { sel.classList.remove('selected'); btn.classList.add('selected'); return; }
      if (sel.dataset.idx === btn.dataset.idx) {
        sel.classList.remove('selected'); sel.classList.add('matched'); btn.classList.add('matched');
        updateExerciseScore(card);
      } else {
        btn.classList.add('shake'); sel.classList.add('shake');
        const a = sel, b = btn;
        setTimeout(() => { a.classList.remove('shake', 'selected'); b.classList.remove('shake'); }, 400);
      }
    }
  }

  /* ---------- Unit listening / quiz tabs ---------- */
  function unitListeningHTML(u) {
    const t = unitAudio(u);
    return `<div class="narrow-wrap">
      <div class="ex-intro" style="margin-bottom:14px">
        <div class="txt"><b>本单元配套听力 · Track ${t ? pad2(t.id) : '—'}</b><span>先盲听一遍抓大意，再打开原文对照，最后完成小题。原文已按录音整理，可用于跟读。</span></div>
        <a class="btn btn-soft btn-sm" href="#/listening">${ico('headphones')}全部 41 段听力</a>
      </div>
      ${t ? trackCardHTML(t, true) : `<div class="empty-state">${ico('headphones')}本单元暂无配套听力。</div>`}
      <div class="rule-card" style="margin-top:16px">
        <div class="rule-head"><div class="rule-index">${ico('bulb')}</div><div><h2>三步精听法</h2><div class="it-sub">Come usare l’ascolto</div></div></div>
        <div class="rule-body">
          <ol class="steps">
            <li><b>盲听（1 遍）：</b>不打开原文，只抓关键词和大意，回答卡片右侧的小题。</li>
            <li><b>对照（1–2 遍）：</b>打开原文和译文，把没听出来的词标出来，注意连读和重音。</li>
            <li><b>跟读（2 遍）：</b>用 0.75× 速度逐句跟读，再回到 1.0× 完整复述。把新表达记进笔记。</li>
          </ol>
        </div>
      </div>
    </div>`;
  }
  function unitQuizStartHTML(u) {
    const rec = state.quiz[u.id];
    const wrongCnt = state.wrong.filter(w => w.unitId === u.id).length;
    return `<div class="narrow-wrap">
      <div class="quiz-start">
        <div class="eyebrow">Verifica finale · 单元测验</div>
        <h1>${esc(u.titleIt)} <span style="color:var(--muted);font-size:.6em">· ${esc(u.titleZh)}</span></h1>
        <p class="desc">用 ${u.quiz.length} 道题检查这一单元的核心规则。提交后会立即看到得分、逐题解析和错题回顾；达到 <b>70 分</b>即视为通过，并自动标记本单元为“已学完”。</p>
        <div class="quiz-facts">
          <div class="quiz-fact">${ico('list')}<div><b>${u.quiz.length} 题</b><span>选择 + 填空</span></div></div>
          <div class="quiz-fact">${ico('clock')}<div><b>约 4 分钟</b><span>不限时，可回看</span></div></div>
          <div class="quiz-fact">${ico('target')}<div><b>70 分通过</b><span>错题自动收入错题本</span></div></div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
          <button class="btn btn-primary btn-lg" data-start-quiz="${u.id}">${rec ? '再测一次' : '开始测验'}${ico('arrow-right')}</button>
          ${rec ? `<span class="best" style="font-size:13px;color:var(--muted)">历史最佳：<b style="color:var(--green);font-family:var(--font-display);font-size:17px">${rec.best}</b> 分 · 已测 ${rec.attempts || 1} 次</span>` : ''}
        </div>
        ${rec ? `<div class="prev">${ico('check-circle')} 上次成绩：<b>${rec.last}</b> 分${wrongCnt ? ` · 本单元还有 ${wrongCnt} 道错题在错题本` : ''} · <a href="#/review" style="color:var(--green);font-weight:700">查看错题本</a></div>` : `<div class="prev">${ico('bulb')} 小提示：不确定时相信第一直觉，但先读完整个句子再作答。</div>`}
      </div>
    </div>`;
  }

  /* ---------- Track card ----------
     卡片外壳只用 core.js 里的元数据（标题/时长/进度），先渲染、可播放；
     原文/译文/词汇/小题属于 90KB 全文数据，异步到达后再填入，避免整页卡在下载上。 */
  function trackMeta(t) {
    if (t.unit) { const u = UNIT_BY_ID[t.unit]; return { badge: `${u.level} · 第 ${u.id} 单元`, label: `第 ${u.id} 单元 · ${u.titleZh}` }; }
    return { badge: `Test · ${TEST_LABEL[t.test] || ''}`, label: `自测关 · ${TEST_LABEL[t.test] || ''}` };
  }
  /* 原文/译文/词汇：唯一受收纳状态控制的内容块。 */
  function transcriptInner(t) {
    if (!t || !t.transcript) return `<div class="panel-pending">${ico('headphones')}原文加载中…</div>`;
    return `<div class="transcript-box">
        <div class="k"><span>${ico('headphones')} 听力原文 · Trascrizione</span><span>Track ${pad2(t.id)}</span></div>
        <div class="transcript-it">${esc(t.transcript)}</div>
        <div class="transcript-zh"><span class="zh-tag">中文译文</span>${esc(t.zh || '')}</div>
      </div>
      <div class="vocab-list">
        ${(t.vocab || []).map(v => `<div class="vocab-item"><b>${esc(v[0])}</b><span>${esc(v[1])}</span></div>`).join('')}
      </div>`;
  }
  /* 听力小题：独立于收纳状态，任何时候都保持可见、可作答。 */
  function listenSideInner(t) {
    if (!t || !t.quiz) return `<div class="panel-pending">${ico('target')}小题加载中…</div>`;
    const q = t.quiz;
    return `<h4>${ico('target')}听力小题 · Comprensione</h4>
      <div class="track-q" data-track-q="${t.id}">
        <div class="qq">${q.q}</div>
        <div class="choice-list">${(q.options || []).map((o, i) => `<button type="button" class="choice" data-tq-opt="${i}" data-tid="${t.id}"><span class="key">${'ABC'[i] || i + 1}</span><span>${esc(o)}</span></button>`).join('')}</div>
        <div class="q-feedback" hidden></div>
      </div>
      <p style="font-size:12.5px;color:var(--muted);line-height:1.7;margin-top:10px">建议先听 1–2 遍再作答；答完可再听一遍，核对细节与发音。</p>`;
  }
  function trackCardHTML(t, open) {
    const meta = trackMeta(t);
    const level = t.unit ? UNIT_BY_ID[t.unit].level : TEST_LEVEL[t.test];
    const done = state.audio[t.id] && state.audio[t.id].played;
    const qz = state.audio[t.id] && state.audio[t.id].quiz;
    return `<article class="track-card" data-track="${t.id}" id="track-${t.id}">
      <div class="track-row">
        <div class="track-num">${pad2(t.id)}</div>
        <button class="play-btn" type="button" data-play="${t.id}" aria-label="播放 Track ${t.id} ${esc(t.title)}">${ico('play')}</button>
        <div class="track-info">
          <h3>${esc(t.title)}</h3>
          <div class="it-sub"><span class="badge level-badge ${level}">${meta.badge}</span><span>${esc(t.titleZh)}</span>${done ? `<span class="dot"></span><span style="color:var(--ok);font-weight:700">${ico('check', 'ic')} 已听</span>` : ''}${qz ? `<span class="dot"></span><span style="color:var(--green);font-weight:700">小题已完成</span>` : ''}</div>
        </div>
        <div class="track-right">
          <span class="track-dur">${fmtDur(t.dur)}</span>
          <button class="mini-toggle" type="button" data-expand="${t.id}" aria-expanded="${open ? 'true' : 'false'}" aria-controls="fold-${t.id}"><span>${open ? '收起原文' : '展开原文'}</span>${ico('chevron-down')}</button>
        </div>
      </div>
      <div class="track-panel" id="panel-${t.id}">
        <div class="panel-transcript" id="fold-${t.id}" ${open ? '' : 'hidden'}>${transcriptInner(t)}</div>
        <div class="listen-side">${listenSideInner(t)}</div>
      </div>
    </article>`;
  }
  /* 全文加载完成后，分别替换原文块与小题块的内部，不重建整页（保留收纳与滚动状态）。 */
  function hydrateAudioPanels() {
    if (!audioLoaded) return;
    $$('.track-card').forEach(card => {
      const id = Number((card.id || '').replace('track-', ''));
      const t = AUDIO_BY_ID[id];
      if (!t || !t.transcript) return;
      const col = card.querySelector('.panel-transcript');
      if (col && col.querySelector('.panel-pending')) col.innerHTML = transcriptInner(t);
      const side = card.querySelector('.listen-side');
      if (side && side.querySelector('.panel-pending')) side.innerHTML = listenSideInner(t);
    });
  }
  function setupListenCardEvents() {
    document.addEventListener('click', e => {
      const exp = e.target.closest('[data-expand]');
      if (exp) {
        const id = exp.dataset.expand;
        // 只切换原文/译文块；听力小题独立于收纳状态，始终保持可见。
        const col = document.getElementById('fold-' + id);
        if (!col) return;
        const isOpen = !col.hidden;
        col.hidden = isOpen;
        exp.setAttribute('aria-expanded', String(!isOpen));
        exp.querySelector('span').textContent = isOpen ? '展开原文' : '收起原文';
        try { prefetchAudio(Number(id)); } catch (e) {} // 展开原文说明用户要听这段，提前缓存整段；失败不影响收纳
        return;
      }
      const tq = e.target.closest('[data-tq-opt]');
      if (tq) {
        const box = tq.closest('.track-q');
        const tid = Number(tq.dataset.tid);
        const t = AUDIO_BY_ID[tid];
        if (!t || box.dataset.done === '1') return;
        const ans = Number(tq.dataset.tqOpt);
        const choices = $$('.choice', box);
        choices.forEach(c => c.disabled = true);
        const fb = box.querySelector('.q-feedback');
        if (ans === t.quiz.a) {
          tq.classList.add('selected');
          fb.hidden = false; fb.className = 'q-feedback ok'; fb.innerHTML = `${ico('check-circle')}<div>Esatto! ${esc(t.quiz.explain || '')}</div>`;
        } else {
          tq.classList.add('wrong'); tq.style.borderColor = 'var(--red)'; tq.style.background = 'var(--red-soft)';
          choices[t.quiz.a].classList.add('reveal-ok');
          fb.hidden = false; fb.className = 'q-feedback err'; fb.innerHTML = `${ico('x-circle')}<div>正确答案是 <b>${'ABC'[t.quiz.a]}</b>。${esc(t.quiz.explain || '')}</div>`;
        }
        box.dataset.done = '1';
        if (!state.audio[tid]) state.audio[tid] = {};
        if (!state.audio[tid].quiz) {
          state.audio[tid].quiz = true;
          recordActivity('audio', `完成听力小题「${t.titleZh}」`, t.unit || null);
          saveState(); updateChrome(); refreshUnitProgressUI(t.unit ? UNIT_BY_ID[t.unit] : null);
        }
        return;
      }
    });
  }

  /* ---------- Listening lab ---------- */
  function listeningLevel(t) { return t.unit ? UNIT_BY_ID[t.unit].level : TEST_LEVEL[t.test]; }
  function renderListening() {
    document.title = '听力精练 · PAROLA';
    setCrumb(`<span>听力精练</span>`);
    const filter = ui.listenFilter;
    const played = AUDIO.filter(a => state.audio[a.id] && state.audio[a.id].played).length;
    const answered = AUDIO.filter(a => state.audio[a.id] && state.audio[a.id].quiz).length;
    let list = AUDIO.slice();
    if (filter === 'test') list = list.filter(t => !t.unit);
    else if (filter !== 'all') list = list.filter(t => listeningLevel(t) === filter);
    if (!list.length) list = AUDIO.slice();
    const html = `
    <div class="listen-hero">
      <div class="page-head">
        <div class="eyebrow">Ascolto · 41 tracce originali</div>
        <h1>把耳朵，交给<em style="color:var(--green)">原声</em></h1>
        <p>教材配套的 41 段录音全部在这里：34 个单元各一段，加 7 个自测关各一段。每段都配有整理后的原文、中文译文、关键词和一道听力小题。点击播放，底部播放器会陪你切换页面继续听。</p>
      </div>
      <div class="listen-stats">
        <div class="listen-stat"><b>${played}<span style="font-size:12px;color:var(--muted);font-weight:600"> / 41</span></b><span>已听</span></div>
        <div class="listen-stat"><b>${answered}</b><span>完成小题</span></div>
      </div>
    </div>
    <div class="listen-toolbar">
      <div class="pill-row">
        <button class="filter-pill ${filter === 'all' ? 'active' : ''}" data-listen-filter="all">全部 <span class="n">${AUDIO.length}</span></button>
        ${['A1', 'A2', 'B1', 'B2'].map(lv => `<button class="filter-pill ${filter === lv ? 'active' : ''}" data-listen-filter="${lv}">${lv} <span class="n">${AUDIO.filter(t => listeningLevel(t) === lv).length}</span></button>`).join('')}
        <button class="filter-pill ${filter === 'test' ? 'active' : ''}" data-listen-filter="test">自测关 <span class="n">${AUDIO.filter(t => !t.unit).length}</span></button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-outline btn-sm" data-expand-all="1">${ico('text')}展开全部原文</button>
        <button class="btn btn-ghost btn-sm" data-expand-all="0">收起全部原文</button>
      </div>
    </div>
    <div class="track-list">${list.map(t => trackCardHTML(t, openTrackId === t.id)).join('')}</div>
    ${footerHTML()}`;
    setTimeout(() => {
      if (openTrackId) {
        const el = document.getElementById('track-' + openTrackId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        openTrackId = null;
      }
    }, 80);
    return html;
  }

  /* ---------- Tests center ---------- */
  function renderTests() {
    document.title = '自测中心 · PAROLA';
    setCrumb(`<span>自测中心</span>`);
    const bestOverall = Math.max(0, ...TESTS.map(t => (state.tests[t.id] && state.tests[t.id].best) || 0));
    return `
    <div class="page-head">
      <div class="eyebrow">Verifiche · Test di controllo</div>
      <h1>自测中心：像考试一样，<em style="color:var(--green)">检验成果</em></h1>
      <p>按照教材的 7 个阶段自测组织，每次从对应单元题库中抽题。提交后立即出分、逐题解析，做错的题会自动进入错题本；达到 70 分即算通过。</p>
    </div>
    <div class="tests-grid">
      <div class="test-card test-feature">
        <div class="t-main">
          <div class="t-num">Grande prova · 综合模拟</div>
          <h3>B2 结业模拟考</h3>
          <div class="t-zh">从 34 个单元中随机抽取 20 题 · 限时 20 分钟</div>
          <div class="t-desc">不限范围、混合题型，模拟真实考试节奏。适合在学完大部分单元后检验整体掌握程度，或每周做一次保持手感。</div>
          <div class="t-meta"><span>${ico('list')}20 题</span><span>${ico('clock')}20 分钟</span><span>${ico('target')}70 分通过</span></div>
        </div>
        <button class="btn btn-lg" data-start-test="8">开始模拟考 ${ico('arrow-right')}</button>
      </div>
      ${TESTS.map(t => {
        const rec = state.tests[t.id];
        return `<div class="test-card">
          <div class="t-top"><span class="t-num">Test ${t.id} · ${TEST_LABEL[t.id]}</span><span class="badge level-badge ${t.level}">${t.level}</span></div>
          <h3>${esc(t.title.replace('Test di controllo ', 'Unità '))}</h3>
          <div class="t-zh">${esc(t.zh)}</div>
          <div class="t-desc">${esc(t.desc)}</div>
          <div class="t-meta"><span>${ico('list')}${t.n} 题</span><span>${ico('clock')}${t.minutes} 分钟</span>${rec ? `<span>${ico('rotate')}已测 ${rec.attempts} 次</span>` : ''}</div>
          <div class="t-foot">
            <span class="best">${rec ? `最佳成绩 <b>${rec.best}</b> 分 ${rec.best >= 70 ? '· 已通过' : '· 未通过'}` : '尚未挑战'}</span>
            <a class="btn btn-outline btn-sm" href="#/test/${t.id}">${rec ? '再测一次' : '查看并开始'}${ico('arrow-right')}</a>
          </div>
        </div>`;
      }).join('')}
    </div>
    <div class="rule-card" style="margin-top:20px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:space-between">
      <div style="display:flex;gap:12px;align-items:center">
        <span class="stat-ic terra" style="width:42px;height:42px">${ico('pencil')}</span>
        <div><b style="font-size:15px">错题本</b><div style="font-size:13px;color:var(--muted)">${state.wrong.length ? `有 ${state.wrong.length} 道题等待复习，重练答对后会自动移出。` : '目前还没有错题。做错的题会自动收进来，方便反复复习。'}</div></div>
      </div>
      <a class="btn btn-soft btn-sm" href="#/review">${ico('pencil')}打开错题本${state.wrong.length ? `（${state.wrong.length}）` : ''}</a>
    </div>
    ${footerHTML()}`;
  }
  function renderTestStart(id) {
    const t = TEST_BY_ID[id];
    if (!t) { location.hash = '#/tests'; return ''; }
    document.title = `Test ${t.id} · PAROLA`;
    setCrumb(`<a class="crumb-prev" href="#/tests">自测中心</a><span class="sep">/</span><b>Test ${t.id} · ${TEST_LABEL[t.id]}</b>`);
    const rec = state.tests[t.id];
    return `<div class="narrow-wrap">
      <div class="quiz-start">
        <div class="eyebrow">Test di controllo · ${TEST_LABEL[t.id]} · ${t.level}</div>
        <h1>${esc(t.title.replace('Test di controllo ', 'Unità '))}</h1>
        <div style="font-family:var(--font-zh-serif);font-size:17px;color:var(--ink-2);margin-top:6px;font-weight:600">${esc(t.zh)}</div>
        <p class="desc">${esc(t.desc)} 本次将从 ${UNIT_BY_ID[t.range[0]].titleZh} 到 ${UNIT_BY_ID[t.range[1]].titleZh} 的单元题库中随机抽取 <b>${t.n} 道题</b>，限时 <b>${t.minutes} 分钟</b>。时间到会自动交卷；交卷后逐题解析，错题自动进入错题本。</p>
        <div class="quiz-facts">
          <div class="quiz-fact">${ico('list')}<div><b>${t.n} 题</b><span>随机抽题</span></div></div>
          <div class="quiz-fact">${ico('clock')}<div><b>${t.minutes} 分钟</b><span>倒计时，自动交卷</span></div></div>
          <div class="quiz-fact">${ico('target')}<div><b>70 分通过</b><span>满分 100</span></div></div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
          <button class="btn btn-primary btn-lg" data-start-test="${t.id}">开始自测${ico('arrow-right')}</button>
          <a class="btn btn-ghost" href="#/tests">返回自测中心</a>
        </div>
        ${rec ? `<div class="prev">${ico('trophy')} 历史最佳：<b>${rec.best}</b> 分 · 已测 ${rec.attempts} 次 · 上次 ${rec.last} 分</div>` : ''}
      </div>
    </div>`;
  }

  /* ---------- Wrong book ---------- */
  function renderReview() {
    document.title = '错题本 · PAROLA';
    setCrumb(`<span>错题本</span>`);
    const wrong = state.wrong.slice().sort((a, b) => (b.ts || 0) - (a.ts || 0));
    return `
    <div class="page-head">
      <div class="eyebrow">Il quaderno degli errori</div>
      <h1>错题本：<em style="color:var(--green)">把错误变成进步</em></h1>
      <p>练习测验中做错或未作答的题会自动收进这里。重练时答对的题会自动移出；也可以逐题查看解析，或标记为“已掌握”。</p>
    </div>
    <div class="wrong-toolbar">
      <div class="pill-row">
        <span class="filter-pill active">待复习 <span class="n">${wrong.length}</span></span>
        ${wrong.length ? `<button class="btn btn-primary btn-sm" data-retry-wrong="1">${ico('rotate')}重练全部错题（${wrong.length}）</button>` : ''}
      </div>
      ${wrong.length ? `<button class="text-btn-danger" data-clear-wrong="1">清空错题本</button>` : ''}
    </div>
    ${wrong.length === 0 ? `<div class="card empty-state" style="padding:56px 20px">${ico('check-circle')}<div style="font-family:var(--font-display);font-size:22px;color:var(--ink);margin-bottom:6px">Nessun errore! 暂无错题</div><p>去 <a href="#/course" style="color:var(--green);font-weight:700">课程地图</a> 学一个单元，或者到 <a href="#/tests" style="color:var(--green);font-weight:700">自测中心</a> 做一次阶段自测吧。</p></div>` : `
    <div class="ex-list">
      ${wrong.map(w => {
        const u = UNIT_BY_ID[w.unitId];
        const correct = w.type === 'choice' ? (w.options[w.a]) : (w.a || []).map(arr => arr[0]).join(' / ');
        return `<div class="wrong-item">
          <div class="w-body">
            <div class="w-q">${w.q}</div>
            <div class="w-ans"><span class="bad">你的答案：${esc(w.userText || '未作答')}</span><span class="good">正确答案：${esc(stripHTML(correct))}</span></div>
            ${w.explain ? `<div class="w-expl">${ico('bulb', 'ic')} ${esc(stripHTML(w.explain))}</div>` : ''}
            <a class="unit-link" href="#/unit/${w.unitId}/learn">${u ? `第 ${u.id} 单元 · ${esc(u.titleZh)}` : '返回单元'} ${ico('arrow-right')}</a>
          </div>
          <div class="w-side">
            <button class="btn btn-outline btn-sm" data-wrong-remove="${esc(w.id)}">${ico('check')}已掌握</button>
          </div>
        </div>`;
      }).join('')}
    </div>`}
    ${footerHTML()}`;
  }

  /* ---------- Progress page ---------- */
  function renderProgress() {
    document.title = '学习记录 · PAROLA';
    setCrumb(`<span>学习记录</span>`);
    const p = allProgress();
    const acts = state.activity.slice(0, 16);
    return `
    <div class="page-head">
      <div class="eyebrow">Il tuo quaderno</div>
      <h1>学习记录：<em style="color:var(--green)">看见每一步</em></h1>
      <p>所有进度都保存在这台设备的浏览器里，不需要注册登录。换设备或清除浏览器数据会丢失记录。</p>
    </div>
    <div class="progress-grid">
      <div class="prog-card">
        <h3>${ico('target')}总体进度</h3>
        <div class="prog-overall">
          ${ringSVG(p.overall, 112, 9)}
          <div class="info">
            <b>${p.learned} / ${p.total} 个单元已学完</b>
            <p>已完成练习 ${p.exBest} / ${p.exAll} 题（最佳成绩），单元测验平均 ${p.quizCount ? Math.round(p.quizAvg) : 0} 分，听过 ${p.played} / 41 段听力。</p>
            <a class="link-more" href="#/unit/${nextUnit().id}" style="margin-top:8px">继续学习第 ${nextUnit().id} 单元 ${ico('arrow-right')}</a>
          </div>
        </div>
        <div class="prog-levels">
          ${Object.keys(LEVELS).map(lv => {
            const us = UNITS.filter(u => u.level === lv);
            const avg = us.reduce((a, u) => a + unitProgress(u), 0) / us.length;
            const done = us.filter(u => state.learned[u.id]).length;
            const cls = lv === 'A1' ? '#1c8a64' : lv === 'A2' ? '#3d709e' : lv === 'B1' ? '#c99636' : '#c0523a';
            return `<div class="prog-level"><span class="lvl" style="background:${cls}22;color:${cls}">${lv}</span><div class="info"><b>${LEVELS[lv].it} · ${LEVELS[lv].zh}<span>${done}/${us.length} 单元 · ${Math.round(avg * 100)}%</span></b><div class="bar"><i style="width:${Math.max(2, Math.round(avg * 100))}%;background:${cls}"></i></div></div></div>`;
          }).join('')}
        </div>
      </div>
      <div class="prog-card">
        <h3>${ico('flame')}连续学习与统计</h3>
        <div class="stats-row" style="grid-template-columns:1fr 1fr;margin-top:16px">
          <div class="stat-card" style="box-shadow:none"><div class="stat-top"><span>连续学习</span><span class="stat-ic gold">${ico('flame')}</span></div><div class="stat-val">${state.streak.count || 0}<small>天</small></div><div class="stat-sub">每天学一点，胜过偶尔突击</div></div>
          <div class="stat-card" style="box-shadow:none"><div class="stat-top"><span>练习正确率</span><span class="stat-ic green">${ico('pen')}</span></div><div class="stat-val">${Math.round(p.accuracy * 100)}<small>%</small></div><div class="stat-sub">${p.exBest} / ${p.exAll} 题</div></div>
          <div class="stat-card" style="box-shadow:none"><div class="stat-top"><span>听力完成</span><span class="stat-ic blue">${ico('headphones')}</span></div><div class="stat-val">${p.played}<small>/ 41</small></div><div class="stat-sub">已听过的录音</div></div>
          <div class="stat-card" style="box-shadow:none"><div class="stat-top"><span>错题待复习</span><span class="stat-ic terra">${ico('pencil')}</span></div><div class="stat-val">${state.wrong.length}<small>题</small></div><div class="stat-sub"><a href="#/review" style="color:var(--green);font-weight:700">去错题本 →</a></div></div>
        </div>
      </div>
      <div class="prog-card" style="grid-column:1/-1">
        <h3>${ico('clock')}最近学习动态</h3>
        ${acts.length === 0 ? `<div class="empty-state">${ico('sparkles')}还没有学习记录。从第一单元开始，或先听一段原声，这里就会留下你的足迹。</div>` : `<div class="activity-list">${acts.map(a => `<div class="activity-item"><span class="a-ic">${ico(actIcon(a.kind))}</span><div class="a-txt">${esc(a.text)}<span>${relDate(a.ts)}</span></div>${a.unitId ? `<a class="link-more" href="#/unit/${a.unitId}">第 ${a.unitId} 单元 ${ico('chevron-right')}</a>` : ''}</div>`).join('')}</div>`}
      </div>
    </div>
    <div class="danger-zone"><button class="text-btn-danger" data-reset-all="1">重置全部学习数据</button></div>
    ${footerHTML()}`;
  }

  /* ==========================================================================
     QUIZ ENGINE
     ========================================================================== */
  function buildUnitQuiz(u) {
    return u.quiz.map((q, i) => ({ ...q, type: q.options ? 'choice' : 'fill', unitId: u.id, id: `u${u.id}-q${i}` }));
  }
  function buildTestQuiz(test) {
    const pool = [];
    for (let uid = test.range[0]; uid <= test.range[1]; uid++) {
      const u = UNIT_BY_ID[uid]; if (!u) continue;
      u.quiz.forEach((q, i) => pool.push({ ...q, type: q.options ? 'choice' : 'fill', unitId: u.id, id: `u${u.id}-q${i}` }));
    }
    const picked = shuffle(pool).slice(0, Math.min(test.n, pool.length));
    return { questions: picked, title: test.title.replace('Test di controllo ', 'Unità '), sub: `${TEST_LABEL[test.id] || 'Unità 1–34'} · ${test.level}`, limit: test.minutes * 60, type: 'test', testId: test.id };
  }
  function startUnitQuiz(id) {
    const u = UNIT_BY_ID[id];
    if (!u) return;
    activeQuiz = { type: 'unit', unitId: id, questions: buildUnitQuiz(u), answers: {}, index: 0, startTime: Date.now(), limit: 0, title: u.titleIt, sub: `第 ${u.id} 单元 · ${u.titleZh}`, back: `#/unit/${id}/quiz` };
    quizResult = null;
    renderQuizRunner();
  }
  function startTestQuiz(testId) {
    const token = routeToken;
    const levels = levelsOfTest(testId);
    const missing = levels.filter(l => !loadedLevels[l]);
    if (missing.length) {
      const btn = $(`[data-start-test="${testId}"]`);
      if (btn) { btn.disabled = true; btn.innerHTML = `<span class="spinner sm" aria-hidden="true"></span>正在准备题目…`; }
      Promise.all(missing.map(loadLevel)).then(() => {
        if (token !== routeToken) return;
        startTestQuiz(testId);
      }).catch(() => {
        if (token !== routeToken) return;
        toast('题库加载失败，请检查网络后重试', 'info');
        renderRoute();
      });
      return;
    }
    if (Number(testId) === 8) {
      const all = buildTestQuiz({ id: 8, range: [1, 34], n: 20, minutes: 20, title: 'B2 结业模拟考', level: 'B2' });
      activeQuiz = { ...all, answers: {}, index: 0, startTime: Date.now(), back: '#/tests', isGrand: true };
      quizResult = null;
      renderQuizRunner();
      return;
    }
    const t = TEST_BY_ID[testId];
    if (!t) return;
    const q = buildTestQuiz(t);
    activeQuiz = { ...q, answers: {}, index: 0, startTime: Date.now(), back: `#/test/${t.id}` };
    quizResult = null;
    renderQuizRunner();
  }
  function startWrongQuiz() {
    const items = state.wrong.slice(0, 20).map(w => ({ ...w }));
    if (!items.length) return;
    activeQuiz = { type: 'review', questions: shuffle(items), answers: {}, index: 0, startTime: Date.now(), limit: 0, title: '错题重练', sub: `共 ${items.length} 题 · 答对自动移出错题本`, back: '#/review' };
    quizResult = null;
    renderQuizRunner();
  }
  function clearQuizTimer() { if (quizTimer) { clearInterval(quizTimer); quizTimer = null; } }
  function renderQuizRunner() {
    clearQuizTimer();
    const qz = activeQuiz;
    if (!qz) return;
    document.title = `${qz.title} · 测验 · PAROLA`;
    setCrumb(`<a class="crumb-prev" href="${qz.back}">${qz.type === 'unit' ? '第 ' + qz.unitId + ' 单元' : qz.type === 'review' ? '错题本' : '自测'}</a><span class="sep">/</span><b>${esc(qz.title)}</b>`);
    $('#view').innerHTML = `<div class="quiz-shell">
      <div class="quiz-top">
        <button class="btn btn-ghost btn-sm back" data-quit-quiz="1">${ico('arrow-left')}退出</button>
        <div class="quiz-progress-wrap">
          <div class="quiz-progress-meta"><span>${esc(qz.sub)}</span><span>第 <b id="qCurrent">1</b> / ${qz.questions.length} 题</span></div>
          <div class="quiz-bar"><i id="quizBar" style="width:${100 / qz.questions.length}%"></i></div>
        </div>
        <div class="quiz-timer" title="${qz.limit ? '剩余时间' : '已用时间'}">${ico('clock')}<span id="quizTimer">${qz.limit ? fmtTime(qz.limit) : '0:00'}</span></div>
      </div>
      <div id="quizCard"></div>
      <div class="quiz-dots" id="quizDots"></div>
    </div>`;
    renderQuizQuestion();
    updateQuizTimer();
    quizTimer = setInterval(() => {
      if (!activeQuiz || quizResult) return;
      updateQuizTimer();
    }, 1000);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  function elapsedQuiz() { return activeQuiz ? Math.floor((Date.now() - activeQuiz.startTime) / 1000) : 0; }
  function updateQuizTimer() {
    if (!activeQuiz) return;
    const el = $('#quizTimer'); if (!el) return;
    if (activeQuiz.limit) {
      const left = activeQuiz.limit - elapsedQuiz();
      el.textContent = fmtTime(Math.max(0, left));
      if (left <= 0) { submitQuiz(true); }
    } else el.textContent = fmtTime(elapsedQuiz());
  }
  function captureQuizAnswer() {
    if (!activeQuiz) return;
    const inputs = $$('#quizCard [data-quiz-blank]');
    if (!inputs.length) return;
    if (inputs.length === 1) activeQuiz.answers[activeQuiz.index] = inputs[0].value;
    else activeQuiz.answers[activeQuiz.index] = inputs.map(i => i.value);
  }
  function renderQuizPrompt(q) {
    if (q.type === 'fill') {
      let i = 0;
      return q.q.replace(/___/g, () => `<input class="blank ${stripHTML(q.q).length > 55 ? 'wide' : ''}" data-quiz-blank="${i++}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="填空 ${i}">`);
    }
    return q.q;
  }
  function renderQuizQuestion() {
    const qz = activeQuiz; if (!qz) return;
    const q = qz.questions[qz.index];
    const u = UNIT_BY_ID[q.unitId];
    const saved = qz.answers[qz.index];
    let body = '';
    if (q.type === 'choice') {
      body = `<div class="choice-list">${q.options.map((o, i) => `<button type="button" class="choice ${saved === i ? 'selected' : ''}" data-qz-opt="${i}"><span class="key">${'ABCD'[i] || i + 1}</span><span>${o}</span></button>`).join('')}</div>`;
    } else {
      let idx = 0;
      const prompt = q.q.replace(/___/g, () => {
        const val = Array.isArray(saved) ? (saved[idx] || '') : (saved || '');
        idx++;
        return `<input class="blank ${stripHTML(q.q).length > 55 ? 'wide' : ''}" data-quiz-blank="${idx - 1}" type="text" value="${esc(val)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="填空 ${idx}">`;
      });
      body = `<div class="q-text" style="font-size:20px;line-height:1.8">${prompt}</div>`;
    }
    const isLast = qz.index === qz.questions.length - 1;
    const answeredCount = Object.keys(qz.answers).filter(k => { const v = qz.answers[k]; return Array.isArray(v) ? v.some(x => String(x).trim()) : (v !== undefined && v !== null && v !== ''); }).length;
    $('#quizCard').innerHTML = `<div class="q-card" data-qtype="${q.type}">
      <div class="q-meta">
        <span class="qnum">Domanda ${qz.index + 1} / ${qz.questions.length}</span>
        ${u ? `<span class="badge level-badge ${u.level}">${q.type === 'choice' ? '选择' : '填空'}</span><a class="badge badge-neutral" href="#/unit/${u.id}/learn" style="text-decoration:none">第 ${u.id} 单元 · ${esc(u.titleZh)}</a>` : `<span class="badge badge-neutral">${q.type === 'choice' ? '选择' : '填空'}</span>`}
      </div>
      ${q.type === 'choice' ? `<div class="q-text">${q.q}</div><div class="q-body">${body}</div>` : `<div class="q-body" style="margin-top:0">${body}</div>`}
      <div class="quiz-nav">
        <button class="btn btn-outline btn-sm" data-qz-prev ${qz.index === 0 ? 'disabled' : ''}>${ico('arrow-left')}上一题</button>
        <span class="mid">已作答 ${answeredCount} / ${qz.questions.length} · 交卷后统一批改</span>
        ${isLast
          ? `<button class="btn btn-primary" data-qz-submit="1">${ico('check')}提交测验</button>`
          : `<button class="btn btn-primary" data-qz-next="1">下一题${ico('arrow-right')}</button>`}
      </div>
    </div>`;
    $('#qCurrent').textContent = qz.index + 1;
    $('#quizBar').style.width = (((qz.index + 1) / qz.questions.length) * 100) + '%';
    $('#quizDots').innerHTML = qz.questions.map((_, i) => {
      const a = qz.answers[i];
      const ans = Array.isArray(a) ? a.some(x => String(x).trim()) : (a !== undefined && a !== null && a !== '');
      return `<button class="quiz-dot ${i === qz.index ? 'current' : ''} ${ans ? 'answered' : ''}" data-qz-jump="${i}" aria-label="第 ${i + 1} 题">${i + 1}</button>`;
    }).join('');
  }
  function quizGo(delta) {
    if (!activeQuiz) return;
    captureQuizAnswer();
    const ni = activeQuiz.index + delta;
    if (ni < 0 || ni >= activeQuiz.questions.length) return;
    activeQuiz.index = ni;
    renderQuizQuestion();
  }
  function quizJump(i) {
    if (!activeQuiz) return;
    captureQuizAnswer();
    activeQuiz.index = Math.max(0, Math.min(activeQuiz.questions.length - 1, i));
    renderQuizQuestion();
  }
  function quitQuiz() {
    if (!activeQuiz) return;
    const any = Object.keys(activeQuiz.answers).length > 0;
    if (any && !window.confirm('确定退出本次测验吗？已作答的内容不会保存。')) return;
    clearQuizTimer();
    const back = activeQuiz.back || '#/tests';
    activeQuiz = null;
    if (location.hash === back || ('#' + location.hash).endsWith(back)) { renderRoute(); }
    else location.hash = back;
  }
  function gradeQuestion(q, ans) {
    if (q.type === 'choice') return ans === q.a;
    if (ans === undefined || ans === null) return false;
    const given = Array.isArray(ans) ? ans : [ans];
    return q.a.every((opts, i) => (opts || []).map(norm).includes(norm(given[i] || '')));
  }
  function answerText(q, ans) {
    if (q.type === 'choice') return (ans === undefined || ans === null || !q.options[ans]) ? '未作答' : stripHTML(q.options[ans]);
    if (ans === undefined || ans === null) return '未作答';
    const arr = Array.isArray(ans) ? ans : [ans];
    const s = arr.map(x => String(x || '').trim()).filter(Boolean).join(' / ');
    return s || '未作答';
  }
  function correctText(q) {
    if (q.type === 'choice') return stripHTML(q.options[q.a]);
    return q.a.map(arr => arr[0]).join(' / ');
  }
  function submitQuiz(auto) {
    if (!activeQuiz || quizResult) return;
    captureQuizAnswer();
    clearQuizTimer();
    const qz = activeQuiz;
    const timeUsed = Math.min(elapsedQuiz(), qz.limit || 99999);
    let correct = 0;
    const details = qz.questions.map((q, i) => {
      const ok = gradeQuestion(q, qz.answers[i]);
      if (ok) correct++;
      return { q, i, ok, userRaw: qz.answers[i] };
    });
    const total = qz.questions.length;
    const score = Math.round((correct / total) * 100);
    const passed = score >= 70;
    let newLearned = false;
    // save
    if (qz.type === 'unit') {
      const prev = state.quiz[qz.unitId] || { best: 0, attempts: 0 };
      const rec = { best: Math.max(prev.best || 0, score), last: score, attempts: (prev.attempts || 0) + 1, ts: Date.now() };
      state.quiz[qz.unitId] = rec;
      if (passed && !state.learned[qz.unitId]) { state.learned[qz.unitId] = true; newLearned = true; }
      recordActivity('quiz', `第 ${qz.unitId} 单元测验 ${score} 分${passed ? ' · 通过' : ''}${newLearned ? ' · 单元已完成' : ''}`, qz.unitId);
    } else if (qz.type === 'test') {
      const tid = qz.isGrand ? 8 : qz.testId;
      const prev = state.tests[tid] || { best: 0, attempts: 0 };
      state.tests[tid] = { best: Math.max(prev.best || 0, score), last: score, attempts: (prev.attempts || 0) + 1, ts: Date.now() };
      recordActivity('test', `${tid === 8 ? 'B2 结业模拟考' : 'Test ' + tid}：${score} 分${passed ? ' · 通过' : ''}`);
    } else if (qz.type === 'review') {
      recordActivity('review', `错题重练：答对 ${correct} / ${total} 题`);
    }
    // wrong book updates
    details.forEach(d => {
      const q = d.q, id = q.id || `tmp-${d.i}`;
      const existingIdx = state.wrong.findIndex(w => w.id === id);
      if (!d.ok) {
        const entry = { id, unitId: q.unitId, q: q.q, type: q.type, options: q.options || null, a: q.a, explain: q.explain || '', ts: Date.now(), userText: answerText(q, d.userRaw), userRaw: d.userRaw };
        if (existingIdx >= 0) state.wrong[existingIdx] = entry; else state.wrong.push(entry);
      } else if (existingIdx >= 0) {
        state.wrong.splice(existingIdx, 1);
      }
    });
    saveState();
    quizResult = { qz, correct, total, score, passed, timeUsed, auto: !!auto, details, newLearned };
    updateChrome();
    renderQuizResult();
  }
  function renderQuizResult() {
    const r = quizResult; if (!r) return;
    const { qz, correct, total, score, passed, timeUsed, auto, details } = r;
    const wrongDetails = details.filter(d => !d.ok);
    const msg = score === 100 ? 'Perfetto! 满分通过，这一单元你真正掌握了。' : passed ? 'Ottimo lavoro! 已经达到通过线，继续保持。把错题弄懂，下次可以冲满分。' : 'Non arrenderti! 先看一遍下面的解析，再回到讲解或错题本复习，然后重新测一次。';
    const ringPct = score / 100;
    document.title = `${score} 分 · ${qz.title} · PAROLA`;
    $('#view').innerHTML = `<div class="quiz-shell">
      <div class="result-card">
        <div class="eyebrow plain" style="justify-content:center">${auto ? 'Tempo scaduto · 自动交卷' : 'Risultato · 测验结果'}</div>
        <div class="result-ring-wrap">${ringSVG(ringPct, 150, 11)}</div>
        <h1>${score} 分 · ${passed ? '通过！' : '再试一次'}</h1>
        <p class="msg">${msg}</p>
        <div class="result-stats">
          <div class="result-stat"><b>${correct} / ${total}</b><span>答对题数</span></div>
          <div class="result-stat"><b>${fmtTime(timeUsed)}</b><span>用时</span></div>
          <div class="result-stat"><b>${passed ? '通过' : '未通过'}</b><span>70 分通过线</span></div>
          <div class="result-stat"><b>${wrongDetails.length}</b><span>本次错题</span></div>
        </div>
        <div class="result-actions">
          ${qz.type === 'unit' ? `<button class="btn btn-primary" data-retry-quiz="unit-${qz.unitId}">${ico('rotate')}再测一次</button><a class="btn btn-outline" href="#/unit/${qz.unitId}/practice">${ico('pen')}回去练一练</a><a class="btn btn-ghost" href="#/unit/${qz.unitId}/learn">复习讲解</a>` : ''}
          ${qz.type === 'test' ? `<a class="btn btn-primary" href="#/test/${qz.isGrand ? 8 : qz.testId}">${ico('rotate')}再测一次</a><a class="btn btn-outline" href="#/tests">返回自测中心</a>` : ''}
          ${qz.type === 'review' ? `<a class="btn btn-primary" href="#/review">${ico('pencil')}回到错题本</a><a class="btn btn-outline" href="#/tests">去自测中心</a>` : ''}
          ${wrongDetails.length ? `<a class="btn btn-soft" href="#/review">${ico('pencil')}查看错题本（${state.wrong.length}）</a>` : ''}
        </div>
        ${qz.type === 'unit' && passed ? `<div class="result-note">${ico('check-circle')}<span>本单元已自动标记为“已学完”</span></div>` : ''}
        ${wrongDetails.length ? `<div class="review-list">
          <div style="font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);padding:6px 2px 2px">错题回顾 · ${wrongDetails.length} 题</div>
          ${wrongDetails.map(d => `<div class="review-item">
            <div class="rq">${d.q.q}</div>
            <div class="review-ans"><span class="bad">你的答案：${esc(answerText(d.q, d.userRaw))}</span><span class="good">正确答案：${esc(correctText(d.q))}</span></div>
            ${d.q.explain ? `<div class="expl">${ico('bulb', 'ic')} ${esc(stripHTML(d.q.explain))}</div>` : ''}
            ${UNIT_BY_ID[d.q.unitId] ? `<a class="unit-link" href="#/unit/${d.q.unitId}/learn">复习第 ${d.q.unitId} 单元 · ${esc(UNIT_BY_ID[d.q.unitId].titleZh)} ${ico('arrow-right')}</a>` : ''}
          </div>`).join('')}
        </div>` : `<div class="result-note result-note-lg">${ico('sparkles')}<span>全部答对，没有错题！</span></div>`}
      </div>
    </div>`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==========================================================================
     SEARCH
     ========================================================================== */
  let searchIndexCache = null;
  let searchIndexLoading = false;
  function ensureSearchIndex(box) {
    if (searchIndexCache) return true;
    if (!allLevelsLoaded() || !audioLoaded) {
      if (!searchIndexLoading) {
        searchIndexLoading = true;
        const Need = Object.keys(LEVELS).filter(l => !loadedLevels[l]).map(loadLevel).concat([loadAudio()]);
        Promise.all(Need).then(() => {
          searchIndexLoading = false;
          const ov = $('#searchOverlay'), inp = $('#searchInput');
          if (ov.classList.contains('open') && inp.value.trim()) renderSearchResults(inp.value);
        }).catch(() => {
          searchIndexLoading = false;
          const b = $('#searchResults');
          if (b) b.innerHTML = `<div class="search-empty">${ico('info')}<div style="margin-top:8px">内容索引加载失败，请检查网络后重试。</div></div>`;
        });
      }
      box.innerHTML = `<div class="search-empty"><span class="spinner" aria-hidden="true"></span><div style="margin-top:10px">正在整理全站内容…</div></div>`;
      searchHits = [];
      return false;
    }
    return true;
  }
  function buildSearchIndex() {
    if (searchIndexCache) return searchIndexCache;
    const idx = [];
    const plainInstr = s => stripHTML(String(s || '').replace(/data:image\/[a-z]+;base64,[^"'\s)]+/gi, ''));
    UNITS.forEach(u => {
      idx.push({
        kind: 'unit', id: u.id, title: `第 ${u.id} 单元 · ${u.titleIt} · ${u.titleZh}`, sub: u.tagline,
        hay: norm(['第' + u.id + '单元', u.titleIt, u.titleZh, u.tagline, LEVELS[u.level].zh, LEVELS[u.level].it, ...u.objectives, ...u.ruleSections.map(s => s.title + ' ' + (s.it || '') + ' ' + s.blocks.map(b => b.html || b.text || (b.head || []).join(' ') + ' ' + (b.rows || []).map(r => r.join(' ')).join(' ') + ' ' + (b.items || []).map(x => typeof x === 'string' ? x : (x.it || '') + ' ' + (x.zh || '')).join(' ')).join(' ')).join(' '), ...u.quiz.map(q => stripHTML(q.q) + ' ' + (q.options || []).join(' ') + ' ' + (q.explain || '')), u.tip ? (u.tip.title || '') + ' ' + (u.tip.text || '') : '', ...u.exercises.map(ex => ex.title + ' ' + plainInstr(ex.instruction))].join(' '))
      });
    });
    AUDIO.forEach(t => {
      idx.push({
        kind: 'audio', id: t.id, title: `听力 ${pad2(t.id)} · ${t.title} · ${t.titleZh}`, sub: t.unit ? `第 ${t.unit} 单元配套听力 · ${fmtDur(t.dur)}` : `自测关配套听力 · ${TEST_LABEL[t.test] || ''} · ${fmtDur(t.dur)}`,
        hay: norm([t.title, t.titleZh, t.transcript, t.zh, ...t.vocab.map(v => v.join(' ')), t.unit ? UNIT_BY_ID[t.unit].titleZh : '自测'].join(' '))
      });
    });
    searchIndexCache = idx;
    return idx;
  }
  let searchActive = 0, searchHits = [];
  function openSearch() {
    lastFocus = document.activeElement;
    $('#searchOverlay').classList.add('open');
    document.body.classList.add('no-scroll');
    const inp = $('#searchInput');
    inp.value = ''; inp.focus();
    renderSearchResults('');
  }
  function closeSearch() {
    $('#searchOverlay').classList.remove('open');
    document.body.classList.remove('no-scroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function renderSearchResults(query) {
    const q = norm(query);
    const box = $('#searchResults');
    if (!q) {
      searchHits = [];
      box.innerHTML = `<div class="search-group-label">热门搜索</div>
        ${['congiuntivo', '冠词', 'passato prossimo', 'ci ne', '介词', '命令式'].map(s => `<div class="search-result" data-suggest="${s}"><span class="sr-ic">${ico('search')}</span><div class="sr-txt"><b>${s}</b><span>点击搜索</span></div></div>`).join('')}
        <div class="search-group-label">快捷入口</div>
        <div class="search-result" data-goto="#/course"><span class="sr-ic">${ico('book')}</span><div class="sr-txt"><b>课程地图</b><span>全部 34 个单元</span></div><span class="sr-kind">页面</span></div>
        <div class="search-result" data-goto="#/listening"><span class="sr-ic">${ico('headphones')}</span><div class="sr-txt"><b>听力精练</b><span>41 段原声与原文</span></div><span class="sr-kind">页面</span></div>
        <div class="search-result" data-goto="#/tests"><span class="sr-ic">${ico('clipboard')}</span><div class="sr-txt"><b>自测中心</b><span>7 个阶段自测 + 综合模拟</span></div><span class="sr-kind">页面</span></div>`;
      return;
    }
    if (!ensureSearchIndex(box)) return;
    const tokens = q.split(/\s+/).filter(Boolean);
    const idx = buildSearchIndex();
    const scored = [];
    idx.forEach(item => {
      let score = 0, all = true;
      tokens.forEach(tok => {
        if (item.hay.includes(tok)) score += 1;
        else all = false;
      });
      if (all) { score += Math.max(0, 3 - Math.floor(item.hay.indexOf(q) / 60)); scored.push({ item, score }); }
    });
    scored.sort((a, b) => b.score - a.score);
    searchHits = scored.slice(0, 14).map(x => x.item);
    searchActive = 0;
    if (!searchHits.length) {
      box.innerHTML = `<div class="search-empty">${ico('search')}<div style="margin-top:8px">没有找到「${esc(query)}」相关的内容。<br>试试更短的关键词，比如 “冠词”“虚拟式”“听力”。</div></div>`;
      return;
    }
    const units = searchHits.filter(h => h.kind === 'unit');
    const audios = searchHits.filter(h => h.kind === 'audio');
    let n = 0;
    const row = (h) => {
      const i = n++;
      return `<div class="search-result ${i === 0 ? 'active' : ''}" data-hit="${i}"><span class="sr-ic">${h.kind === 'unit' ? pad2(h.id) : ico('headphones')}</span><div class="sr-txt"><b>${esc(h.title)}</b><span>${esc(h.sub)}</span></div><span class="sr-kind">${h.kind === 'unit' ? '单元' : '听力'}</span></div>`;
    };
    box.innerHTML = (units.length ? `<div class="search-group-label">课程单元 · ${units.length}</div>${units.map(row).join('')}` : '') +
      (audios.length ? `<div class="search-group-label">听力材料 · ${audios.length}</div>${audios.map(row).join('')}` : '');
  }
  function goHit(h) {
    if (!h) return;
    closeSearch();
    if (h.kind === 'unit') location.hash = `#/unit/${h.id}/learn`;
    else { openTrackId = h.id; if (routeName() === 'listening') renderRoute(); else location.hash = '#/listening'; }
  }
  function setupSearch() {
    const overlay = $('#searchOverlay'), inp = $('#searchInput');
    $('#searchTrigger').addEventListener('click', openSearch);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeSearch(); });
    inp.addEventListener('input', () => { searchActive = 0; renderSearchResults(inp.value); });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeSearch(); return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (!searchHits.length) return;
        e.preventDefault();
        searchActive = (searchActive + (e.key === 'ArrowDown' ? 1 : -1) + searchHits.length) % searchHits.length;
        $$('.search-result[data-hit]', overlay).forEach((el, i) => el.classList.toggle('active', i === searchActive));
        const active = overlay.querySelector('.search-result.active'); if (active) active.scrollIntoView({ block: 'nearest' });
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (searchHits.length) goHit(searchHits[searchActive]);
        else if (inp.value.trim()) { /* no results */ }
      }
    });
    overlay.addEventListener('click', e => {
      const sug = e.target.closest('[data-suggest]');
      if (sug) { inp.value = sug.dataset.suggest; inp.focus(); renderSearchResults(inp.value); return; }
      const goto = e.target.closest('[data-goto]');
      if (goto) { closeSearch(); location.hash = goto.dataset.goto; return; }
      const hit = e.target.closest('[data-hit]');
      if (hit) goHit(searchHits[Number(hit.dataset.hit)]);
    });
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (overlay.classList.contains('open')) closeSearch(); else openSearch(); }
      if (e.key === 'Escape') {
        if (overlay.classList.contains('open')) closeSearch();
        if (activeQuiz && !quizResult) { /* don't auto-quit from Esc to avoid accidental loss */ }
      }
    });
  }

  /* ==========================================================================
     ROUTER & EVENTS
     ========================================================================== */
  function routeNeeds(top, parts) {
    const levels = []; let audio = false;
    if (top === 'unit') {
      const u = UNIT_BY_ID[Number(parts[1])];
      if (u) { levels.push(u.level); if ((parts[2] || 'learn') === 'listening') audio = true; }
    } else if (top === 'listening') audio = true;
    return { levels, audio };
  }
  function showRouteLoading(top, parts) {
    let label = '正在加载内容…';
    if (top === 'unit') {
      const u = UNIT_BY_ID[Number(parts[1])];
      label = u ? `正在打开第 ${u.id} 单元 · ${u.titleZh}…` : label;
    } else if (top === 'listening') label = '正在加载 41 段听力材料…';
    $('#view').innerHTML = `<div class="route-loading" role="status" aria-live="polite"><span class="spinner" aria-hidden="true"></span><span>${esc(label)}</span></div>`;
    window.scrollTo({ top: 0, behavior: 'auto' });
    updateChrome();
  }
  function showRouteError() {
    $('#view').innerHTML = `<div class="route-loading route-error" role="alert">${ico('info')}<span>内容加载失败，请检查网络后重试。</span><button class="btn btn-primary btn-sm" type="button" data-retry-route="1">${ico('rotate')}重试</button></div>`;
  }
  function renderRoute() {
    clearQuizTimer();
    activeQuiz = null;
    quizResult = null;
    closeSearch();
    closeSidebar();
    const token = ++routeToken;
    const { parts } = parseHash();
    const top = parts[0] || '';
    const need = routeNeeds(top, parts);
    const missingLevels = need.levels.filter(l => !loadedLevels[l]);
    // 单元正文（units-XX.js）与听力全文（audio-data.js）都不再阻塞首屏：
    //   单元页先用目录元数据渲染标题/标签/骨架，正文到位后局部填充；
    //   听力页先用元数据渲染卡片，后台加载完成后填充原文/小题。
    if (missingLevels.length && top === 'unit' && UNIT_BY_ID[Number(parts[1])]) {
      renderRouteNow(parts);
      const level = UNIT_BY_ID[Number(parts[1])].level;
      loadLevel(level)
        .then(() => { if (token === routeToken) hydrateUnitBody(parts); })
        .catch(() => { if (token === routeToken) showUnitBodyError(); });
      if (need.audio && !audioLoaded) loadAudio().then(hydrateAudioPanels).catch(() => {});
      return;
    }
    if (missingLevels.length) {
      showRouteLoading(top, parts);
      Promise.all(missingLevels.map(loadLevel))
        .then(() => { if (token === routeToken) renderRouteNow(parts); })
        .catch(() => { if (token === routeToken) showRouteError(); });
      return;
    }
    renderRouteNow(parts);
    if (need.audio && !audioLoaded) loadAudio().then(hydrateAudioPanels).catch(() => {});
  }
  function renderRouteNow(parts) {
    const top = parts[0] || '';
    let html = '';
    if (!top) html = renderHome();
    else if (top === 'course') html = renderCourse();
    else if (top === 'unit') { html = renderUnit(Number(parts[1]), parts[2] || 'learn'); }
    else if (top === 'listening') html = renderListening();
    else if (top === 'tests') html = renderTests();
    else if (top === 'test') html = renderTestStart(Number(parts[1]));
    else if (top === 'review') html = renderReview();
    else if (top === 'progress') html = renderProgress();
    else { location.hash = '#/'; return; }
    if (html !== '') {
      const view = $('#view');
      view.innerHTML = html;
      view.style.animation = 'none';
      void view.offsetWidth;
      view.style.animation = '';
      window.scrollTo({ top: 0, behavior: 'auto' });
      updateChrome();
    }
    // 听力页就绪后：空闲预取下一段要听的音频（有 SW 时才生效，首次点击即可秒开）
    if (top === 'listening' || (top === 'unit' && (parts[2] || 'learn') === 'listening')) {
      prefetchBudget = 5;
      if ('requestIdleCallback' in window) requestIdleCallback(prefetchSuggested, { timeout: 2200 });
      else setTimeout(prefetchSuggested, 1100);
    }
  }

  function setupViewEvents() {
    const view = $('#view');
    // 鼠标悬停即提前缓存：课程卡片预取该级别正文，播放按钮预取整段音频（触屏不触发，避免误下载）
    let hoverTimer = null, levelHoverTimer = null;
    view.addEventListener('pointerover', e => {
      if (e.pointerType === 'touch') return;
      const card = e.target.closest('[data-unit-level]');
      if (card) {
        if (levelHoverTimer) clearTimeout(levelHoverTimer);
        const lv = card.dataset.unitLevel;
        levelHoverTimer = setTimeout(() => { prefetchLevel(lv); levelHoverTimer = null; }, 180);
        return;
      }
      const listenLink = e.target.closest('a[href="#/listening"]');
      if (listenLink) {
        if (levelHoverTimer) clearTimeout(levelHoverTimer);
        levelHoverTimer = setTimeout(() => { if (!audioLoaded) loadAudio().catch(() => {}); levelHoverTimer = null; }, 160);
        return;
      }
      const pb = e.target.closest('[data-play]');
      if (!pb) return;
      if (hoverTimer) clearTimeout(hoverTimer);
      const id = Number(pb.dataset.play);
      hoverTimer = setTimeout(() => { prefetchAudio(id); hoverTimer = null; }, 260);
    });
    view.addEventListener('pointerout', e => {
      if (e.target.closest('[data-unit-level], a[href="#/listening"]') && levelHoverTimer) { clearTimeout(levelHoverTimer); levelHoverTimer = null; }
      if (!e.target.closest('[data-play]')) return;
      if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
    });
    view.addEventListener('focusin', e => {
      const card = e.target.closest('[data-unit-level]');
      if (card) prefetchLevel(card.dataset.unitLevel);
      if (e.target.closest('a[href="#/listening"]') && !audioLoaded) loadAudio().catch(() => {});
      const pb = e.target.closest('[data-play]');
      if (pb) prefetchAudio(Number(pb.dataset.play));
    });
    view.addEventListener('click', e => {
      // Retry lazy-loaded chunk after a network failure
      if (e.target.closest('[data-retry-route]')) { renderRoute(); return; }
      // Home level tabs
      const hl = e.target.closest('[data-home-level]');
      if (hl) { ui.homeLevel = hl.dataset.homeLevel; renderRoute(); return; }
      const jl = e.target.closest('[data-jump-level]');
      if (jl) { e.preventDefault(); ui.courseFilter = jl.dataset.jumpLevel; if (routeName() === 'course') renderRoute(); else location.hash = '#/course'; return; }
      // Course filter
      const cf = e.target.closest('[data-course-filter]');
      if (cf) { ui.courseFilter = cf.dataset.courseFilter; renderRoute(); return; }
      // Listening filter
      const lf = e.target.closest('[data-listen-filter]');
      if (lf) { ui.listenFilter = lf.dataset.listenFilter; renderRoute(); return; }
      // Transcript scroll links
      const sc = e.target.closest('[data-scroll]');
      if (sc) { e.preventDefault(); const el = document.getElementById(sc.dataset.scroll); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      // Play buttons
      const pb = e.target.closest('[data-play]');
      if (pb) { playTrack(Number(pb.dataset.play)); return; }
      // Mark learned
      const ml = e.target.closest('[data-mark-learned]');
      if (ml) {
        const uid = Number(ml.dataset.markLearned);
        state.learned[uid] = true;
        const u = UNIT_BY_ID[uid];
        recordActivity('learn', `学完第 ${uid} 单元「${u ? u.titleZh : ''}」`, uid);
        saveState();
        toast('已标记为学完，继续去练习吧！', 'check-circle');
        renderRoute();
        return;
      }
      // Expand all
      const ea = e.target.closest('[data-expand-all]');
      if (ea) {
        const open = ea.dataset.expandAll === '1';
        // 批量收纳只作用于原文/译文块，选择题不受影响。
        $$('.panel-transcript').forEach(c => { c.hidden = !open; });
        $$('[data-expand]').forEach(b => { b.setAttribute('aria-expanded', String(open)); const s = b.querySelector('span'); if (s) s.textContent = open ? '收起原文' : '展开原文'; });
        return;
      }
      // Start quiz / test / retry
      const sq = e.target.closest('[data-start-quiz]');
      if (sq) { startUnitQuiz(Number(sq.dataset.startQuiz)); return; }
      const st = e.target.closest('[data-start-test]');
      if (st) { startTestQuiz(Number(st.dataset.startTest)); return; }
      const rq = e.target.closest('[data-retry-quiz]');
      if (rq) { startUnitQuiz(Number(String(rq.dataset.retryQuiz).replace('unit-', ''))); return; }
      // Quiz interactions
      if (e.target.closest('[data-qz-opt]')) {
        const i = Number(e.target.closest('[data-qz-opt]').dataset.qzOpt);
        activeQuiz.answers[activeQuiz.index] = i;
        $$('#quizCard .choice').forEach(c => c.classList.toggle('selected', Number(c.dataset.qzOpt) === i));
        // update dots
        $$('#quizDots .quiz-dot')[activeQuiz.index]?.classList.add('answered');
        return;
      }
      if (e.target.closest('[data-qz-next]')) { quizGo(1); return; }
      if (e.target.closest('[data-qz-prev]')) { quizGo(-1); return; }
      if (e.target.closest('[data-qz-submit]')) {
        const qz = activeQuiz;
        if (!qz) return;
        captureQuizAnswer();
        const unanswered = qz.questions.length - Object.keys(qz.answers).filter(k => { const v = qz.answers[k]; return Array.isArray(v) ? v.some(x => String(x).trim()) : (v !== undefined && v !== null && v !== ''); }).length;
        if (unanswered > 0 && !window.confirm(`还有 ${unanswered} 题未作答，未作答将计为错误。确定现在交卷吗？`)) return;
        submitQuiz(false);
        return;
      }
      const jd = e.target.closest('[data-qz-jump]');
      if (jd) { quizJump(Number(jd.dataset.qzJump)); return; }
      if (e.target.closest('[data-quit-quiz]')) { quitQuiz(); return; }
      // Wrong book
      const wr = e.target.closest('[data-wrong-remove]');
      if (wr) { state.wrong = state.wrong.filter(w => w.id !== wr.dataset.wrongRemove); saveState(); updateChrome(); renderRoute(); toast('已移出错题本', 'check'); return; }
      if (e.target.closest('[data-retry-wrong]')) { startWrongQuiz(); return; }
      if (e.target.closest('[data-clear-wrong]')) {
        if (window.confirm('确定清空错题本吗？此操作不可撤销。')) { state.wrong = []; saveState(); updateChrome(); renderRoute(); toast('错题本已清空', 'trash'); }
        return;
      }
      if (e.target.closest('[data-reset-all]')) {
        if (window.confirm('确定重置全部学习数据吗？所有单元进度、测验成绩、听力记录和错题都会被清空，且无法恢复。')) {
          if (window.confirm('再确认一次：真的要清空全部记录吗？')) {
            state = defaultState(); saveState(); location.hash = '#/'; renderRoute(); updateChrome(); toast('学习数据已重置', 'rotate');
          }
        }
        return;
      }
      // Exercise handling
      if (e.target.closest('.ex-card')) { handleExerciseClick(e); return; }
    });
    view.addEventListener('input', e => {
      if (e.target.matches('[data-quiz-blank]')) {
        // live save without re-render
        if (!activeQuiz) return;
        const inputs = $$('#quizCard [data-quiz-blank]');
        activeQuiz.answers[activeQuiz.index] = inputs.length === 1 ? inputs[0].value : inputs.map(i => i.value);
        const v = activeQuiz.answers[activeQuiz.index];
        const has = Array.isArray(v) ? v.some(x => String(x).trim()) : String(v).trim() !== '';
        $$('#quizDots .quiz-dot')[activeQuiz.index]?.classList.toggle('answered', has);
      }
    });
    view.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.matches('.blank[data-blank]')) {
        e.preventDefault();
        const qEl = e.target.closest('.q-item');
        const card = e.target.closest('.ex-card');
        if (qEl && card) {
          const btn = qEl.querySelector('[data-act="check-one"]'); if (btn) btn.click();
        }
      }
      if (e.key === 'Enter' && e.target.matches('[data-quiz-blank]')) {
        e.preventDefault();
        const nextBtn = $('[data-qz-next]'); const subBtn = $('[data-qz-submit]');
        if (nextBtn) nextBtn.click(); else if (subBtn) subBtn.click();
      }
    });
  }

  /* ---------- Init ---------- */
  function init() {
    // ensure razor-sharp icons inside dynamically generated markup
    setupSidebar();
    setupPlayer();
    setupSearch();
    setupListenCardEvents();
    setupViewEvents();
    touchDay();
    if (!location.hash) location.hash = '#/';
    window.addEventListener('hashchange', renderRoute);
    renderRoute();
    // 首屏渲染完成后，空闲时只预取“下一单元”所在级别的正文（用户最可能的下一步）。
    // 不再无差别预热 88KB 听力全文：首页用不到它，且会与后续点击抢带宽；
    // 听力全文改由「进入听力页 / 悬停听力入口 / 点击播放」按需加载（见 routeNeeds 与 setupViewEvents）。
    const warm = () => {
      const nu = nextUnit();
      const lv = nu ? nu.level : 'A1';
      if (!loadedLevels[lv]) loadLevel(lv).catch(() => {});
    };
    if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 2500 }); else setTimeout(warm, 1400);
    // Service Worker：再次访问时核心资源直接走本地缓存（也支持离线打开）；file:// 下跳过。
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      // updateViaCache:'none' 让浏览器每次都重新拉取 sw.js，配合 network-first 保证内容更新可见。
      const reg = () => {
        navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => {
          // register 本身已触发更新检查（updateViaCache:'none' 每次拉最新 sw.js），
          // 无需再手动 r.update()——那会在首屏多发一次 sw.js 请求，拖慢高延迟网络。
          // 有新版 SW 在等待时立即激活它，避免旧缓存继续命中。
          if (r.waiting) r.waiting.postMessage({ type: 'SKIP_WAITING' });
        }).catch(() => {});
      };
      let refreshed = false;
      // 新 SW 接管后自动重载一次，用户无需手动清缓存即可看到最新内容（每会话仅一次）。
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        const warmAudio = () => {
          const r = routeName();
          if (r === 'listening' || (r === 'unit' && location.hash.indexOf('/listening') !== -1)) prefetchSuggested();
        };
        warmAudio();
        // 用时间戳节流替代「每会话仅一次」：否则同一会话里已 reload 过一次，
        // 后续 SW 版本更新（如题目顺序修正）就不会再自动刷新，用户会看到旧缓存。
        const last = Number(sessionStorage.getItem('parola_sw_last') || 0);
        if (!refreshed && Date.now() - last > 8000) {
          refreshed = true;
          sessionStorage.setItem('parola_sw_last', String(Date.now()));
          location.reload();
        }
      });
      // SW 已接管页面时不会触发 controllerchange，补一次音频预热（不刷新）。
      if (navigator.serviceWorker.controller) {
        const warmAudio = () => {
          const r = routeName();
          if (r === 'listening' || (r === 'unit' && location.hash.indexOf('/listening') !== -1)) prefetchSuggested();
        };
        warmAudio();
      }
      if (document.readyState === 'complete') reg(); else window.addEventListener('load', reg, { once: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
