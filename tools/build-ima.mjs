/**
 * 生成 ima 知识库专用静态页组。
 *
 * 目标：零 JS、零外链字体、零动态请求。默认入口 ima/index.html 是轻量目录（约 10KB），
 * 正文按级别拆到 a1/a2/b1/b2.html，自测听力在 tests.html；另保留 all.html 单文件全文版。
 * 这样 ima 内置浏览器首屏只下载目录，进入哪个级别再下载哪一页，国内慢链路也能秒开目录。
 *
 * 输入来自 src/js/units-*.js 与 src/js/audio-data.js（由 build.mjs 在沙箱中求值后传入）。
 */

const APP_URL = 'https://realrentao.github.io/parola-grammatica/';

const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const pad2 = n => String(n).padStart(2, '0');
const fmt = sec => `${Math.floor((sec || 0) / 60)}:${pad2(Math.floor((sec || 0) % 60))}`;

/* 与 src/js/app.js 中的 TESTS 保持一致；这里只做静态说明，不参与抽题。 */
const TESTS = [
  { id: 1, range: [1, 5], n: 10, minutes: 10, title: 'Test di controllo 1–5', zh: '基础关：名词 · 冠词 · essere/avere · 形容词 · 现在时', desc: '检查 A1 阶段的地基是否牢固：性数一致、冠词选择、基础动词变位。', level: 'A1' },
  { id: 2, range: [6, 10], n: 12, minutes: 12, title: 'Test di controllo 6–10', zh: '不规则动词 · 尊称 · stare · 物主词 · 自反动词', desc: '高频不规则动词、Lei 尊称、进行时、物主形容词和自反/相互动词。', level: 'A2' },
  { id: 3, range: [11, 15], n: 12, minutes: 12, title: 'Test di controllo 11–15', zh: '无人称 si · 近过去时 · 直接代词 · 介词 · 间接代词', desc: 'A2 核心句法：过去时助动词、代词位置与介词缩合。', level: 'A2' },
  { id: 4, range: [16, 20], n: 12, minutes: 13, title: 'Test di controllo 16–20', zh: '未完成过去时 · 组合代词 · 条件式 · 副词 · ci/ne', desc: '过去时对比、组合代词、条件式以及 ci 与 ne 的意义。', level: 'B1' },
  { id: 5, range: [21, 25], n: 12, minutes: 13, title: 'Test di controllo 21–25', zh: '将来时 · 比较级 · 关系代词 · 过去完成时 · 命令式', desc: '将来时、比较与最高级、关系从句、过去完成时和直接命令式。', level: 'B1' },
  { id: 6, range: [26, 29], n: 12, minutes: 14, title: 'Test di controllo 26–29', zh: '虚拟式 · 尊称命令式 · 条件句 · 被动语态', desc: 'B2 难点集中营：虚拟式时态搭配、条件句三种类型、被动与 si。', level: 'B2' },
  { id: 7, range: [30, 34], n: 12, minutes: 14, title: 'Test di controllo 30–34', zh: '远过去时 · 时态呼应 · 不定词 · 非人称形式 · 间接引语', desc: '书面叙述与高级转述：远过去时、时态呼应、不定代词和间接引语。', level: 'B2' }
];

const LEVELS = [
  { name: 'A1', it: 'Fondamenta', zh: '打下地基', range: [1, 5], file: 'a1.html' },
  { name: 'A2', it: 'Comunicare', zh: '日常沟通', range: [6, 15], file: 'a2.html' },
  { name: 'B1', it: 'Raccontare', zh: '讲述与论证', range: [16, 25], file: 'b1.html' },
  { name: 'B2', it: 'Padroneggiare', zh: '精准表达', range: [26, 34], file: 'b2.html' }
];

function blockHTML(b) {
  switch (b.type) {
    case 'p': return `<p class="para">${b.html}</p>`;
    case 'ul': return `<ul class="bullets">${b.items.map(i => `<li>${i}</li>`).join('')}</ul>`;
    case 'table': return `<div class="table-wrap"><table><thead><tr>${b.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    case 'examples': return `<div class="examples">${b.items.map(i => `<div class="pair"><span class="it">${i.it}</span><span class="zh">${i.zh}</span></div>`).join('')}</div>`;
    case 'note': return `<div class="note"><span class="note-tag">注意</span><div>${b.html}</div></div>`;
    default: return b.html ? `<p class="para">${b.html}</p>` : '';
  }
}

function answerHTML(a) {
  if (!Array.isArray(a)) return esc(a);
  return esc(a.map(group => Array.isArray(group) ? group.join(' / ') : group).join('；'));
}

function quizHTML(q, idx) {
  let qtext = q.q;
  if (!Array.isArray(q.options) && Array.isArray(q.a)) {
    let n = 0;
    qtext = String(q.q || '').replace(/___/g, () => `<span class="blank-ans">${answerHTML(q.a[n++])}</span>`);
  }
  const opts = Array.isArray(q.options)
    ? `<ol class="opts">${q.options.map((o, i) => `<li class="${i === q.a ? 'correct' : ''}"><span class="letter">${'ABCD'[i] || i + 1}</span>${o}${i === q.a ? '<span class="tick">✓</span>' : ''}</li>`).join('')}</ol>`
    : `<p class="answer-line">正确答案：<b>${answerHTML(q.a)}</b></p>`;
  return `<li class="qitem"><div class="qno">${idx + 1}</div><div class="qmain"><div class="qtext">${qtext}</div>${opts}${q.explain ? `<p class="explain">解析：${esc(q.explain)}</p>` : ''}</div></li>`;
}

function exercisesHTML(ex) {
  const head = `<div class="ex-head"><h4>${esc(ex.title)}</h4><span class="ex-type">${{ choice: '选择', fill: '填空', order: '组句', match: '配对' }[ex.type] || '练习'}</span></div><p class="instruction">${ex.instruction}</p>`;
  let body = '';
  if (ex.type === 'choice') {
    body = `<ol class="qlist">${ex.items.map(it => `<li class="qitem"><div class="qno">${it.q}</div><div class="qmain"><ol class="opts">${it.options.map((o, i) => `<li class="${i === it.a ? 'correct' : ''}"><span class="letter">${'ABCD'[i] || i + 1}</span>${o}${i === it.a ? '<span class="tick">✓</span>' : ''}</li>`).join('')}</ol>${it.explain ? `<p class="explain">解析：${esc(it.explain)}</p>` : ''}</div></li>`).join('')}</ol>`;
  } else if (ex.type === 'fill') {
    body = `<ol class="qlist">${ex.items.map(it => {
      let n = 0;
      const shown = it.q.replace(/___/g, () => `<span class="blank-ans">${answerHTML(it.a[n++])}</span>`);
      return `<li class="qitem"><div class="qno">${shown}</div><div class="qmain">${it.hint ? `<p class="hint">提示：${esc(it.hint)}</p>` : ''}${it.explain ? `<p class="explain">解析：${esc(it.explain)}</p>` : ''}</div></li>`;
    }).join('')}</ol>`;
  } else if (ex.type === 'order') {
    body = `<ol class="qlist">${ex.items.map(it => `<li class="qitem"><div class="qno">${esc(it.zh)}</div><div class="qmain"><p class="answer-line">正确语序：<b>${esc(it.tokens.join(' '))}</b></p></div></li>`).join('')}</ol>`;
  } else if (ex.type === 'match') {
    body = `<ul class="matches">${ex.pairs.map(p => `<li><span class="it">${esc(p.l)}</span><span class="arrow">→</span><span class="it">${esc(p.r)}</span></li>`).join('')}</ul>`;
  }
  return `<div class="excard">${head}${body}</div>`;
}

function trackHTML(t, unitId) {
  const q = t.quiz || {};
  const opts = Array.isArray(q.options)
    ? `<ol class="opts">${q.options.map((o, i) => `<li class="${i === q.a ? 'correct' : ''}"><span class="letter">${'ABCD'[i] || i + 1}</span>${esc(o)}${i === q.a ? '<span class="tick">✓</span>' : ''}</li>`).join('')}</ol>`
    : '';
  return `<article class="track" id="track-${t.id}">
    <div class="track-head"><h4>Track ${pad2(t.id)} · ${esc(t.title)}</h4><span>${esc(t.titleZh)} · ${fmt(t.dur)}</span></div>
    <p class="audio-link"><a href="../assets/audio/track${pad2(t.id)}.mp3">▶ 播放原声音频（${fmt(t.dur)}）</a>${unitId ? '' : ' · 自测听力'}</p>
    <div class="transcript"><div class="label">意大利语原文</div><p>${esc(t.transcript)}</p></div>
    <div class="transcript zh"><div class="label">中文译文</div><p>${esc(t.zh)}</p></div>
    ${Array.isArray(t.vocab) && t.vocab.length ? `<div class="vocab"><div class="label">关键词</div>${t.vocab.map(v => `<span><b>${esc(v[0])}</b> ${esc(v[1])}</span>`).join('')}</div>` : ''}
    ${q.q ? `<div class="track-quiz"><div class="label">听力小题</div><p>${esc(q.q)}</p>${opts}${q.explain ? `<p class="explain">解析：${esc(q.explain)}</p>` : ''}</div>` : ''}
  </article>`;
}

function unitHTML(u, audioByUnit) {
  const t = audioByUnit.get(u.id);
  return `<section class="unit" id="u${u.id}">
    <div class="unit-head"><span class="level">${u.level}</span><h2>第 ${u.id} 单元 · ${esc(u.titleIt)} <small>${esc(u.titleZh)}</small></h2><p class="tagline">${esc(u.tagline)} · 约 ${u.minutes} 分钟</p></div>
    ${Array.isArray(u.objectives) && u.objectives.length ? `<div class="objectives"><div class="label">本单元目标</div><ul>${u.objectives.map(o => `<li>${esc(o)}</li>`).join('')}</ul></div>` : ''}
    ${(u.ruleSections || []).map(s => `<div class="rule"><h3>${esc(s.title)} <span>${esc(s.it)}</span></h3>${(s.blocks || []).map(blockHTML).join('')}</div>`).join('')}
    ${u.tip ? `<div class="tip"><div class="label">${esc(u.tip.title || '记忆窍门')}</div><p>${esc(u.tip.text)}</p></div>` : ''}
    <div class="subhead">练习（含答案）</div>
    ${(u.exercises || []).map(exercisesHTML).join('')}
    <div class="subhead">单元测验（含答案）</div>
    <ol class="qlist">${(u.quiz || []).map(quizHTML).join('')}</ol>
    ${t ? `<div class="subhead">本单元听力原文</div>${trackHTML(t, u.id)}` : ''}
    <p class="back"><a href="#top">↑ 返回本页顶部</a> · <a href="index.html">返回目录</a></p>
  </section>`;
}

function levelTocHTML(units) {
  return LEVELS.map(l => {
    const list = units.filter(u => u.level === l.name);
    return `<div class="toc-level"><h3><a href="${l.file}">${l.name} · ${l.it} · ${l.zh}</a></h3><p>第 ${l.range[0]}–${l.range[1]} 单元 · 点击标题进入完整正文</p><ul>${list.map(u => `<li><a href="${l.file}#u${u.id}">${pad2(u.id)}. ${esc(u.titleIt)} · ${esc(u.titleZh)}</a></li>`).join('')}</ul></div>`;
  }).join('');
}

function testsHTML(units) {
  const name = id => { const u = units.find(x => x.id === id); return u ? u.titleZh : ''; };
  return `<section class="tests" id="tests">
    <h2>自测中心</h2>
    <p>7 个阶段自测加 1 个 B2 结业模拟考。互动版会从对应单元题库随机抽题、计时并自动收录错题；本页保留自测范围与说明，具体题目见各单元的“单元测验（含答案）”。</p>
    <div class="test-grid"><div class="test-card feature"><div class="test-num">Grande prova · 综合模拟</div><h3>B2 结业模拟考</h3><p>从 34 个单元中随机抽取 20 题 · 限时 20 分钟 · 70 分通过。</p></div>
    ${TESTS.map(t => `<div class="test-card"><div class="test-num">Test ${t.id} · Unità ${t.range[0]}–${t.range[1]}</div><h3>${esc(t.title.replace('Test di controllo ', 'Unità '))}</h3><p>${esc(t.zh)}</p><p class="muted">${esc(t.desc)}</p><p class="meta">${t.n} 题 · ${t.minutes} 分钟 · ${t.level} · 覆盖 ${name(t.range[0])} 至 ${name(t.range[1])}</p></div>`).join('')}</div>
  </section>`;
}

const CSS = `
:root{--ink:#1d2b27;--ink2:#3e534d;--muted:#6b7d77;--paper:#fbf8f1;--card:#fff;--line:#ded8cb;--green:#18705a;--green-soft:#e8f3ee;--terra:#a75a3a;--it:#8a4b32}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.75 system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;-webkit-text-size-adjust:100%}
a{color:var(--green);text-decoration:none}a:hover{text-decoration:underline}
.wrap{max-width:980px;margin:0 auto;padding:0 20px 80px}
header.top{background:linear-gradient(135deg,#164c40,#1d6a55);color:#fff;padding:34px 20px 28px;margin-bottom:24px}
header.top .wrap{padding:0 20px}
h1{font-size:30px;line-height:1.25;margin:0 0 8px;letter-spacing:.5px}h1 em{color:#cce8dc;font-style:normal}
.lead{margin:0;color:#e6f1ed;max-width:760px}
.badge{display:inline-block;border:1px solid rgba(255,255,255,.5);border-radius:99px;padding:2px 11px;font-size:12px;margin-bottom:12px}
.notice{background:#fff8e8;border:1px solid #e8d6a8;border-radius:10px;padding:12px 16px;margin:18px 0 26px;font-size:13px;color:#6a542a}
.notice b{color:#4c3b16}
nav.toc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px 22px;margin-bottom:24px}
nav.toc h2{font-size:18px;margin:0 0 14px}
.toc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}
.toc-level h3{font-size:14px;margin:0 0 2px}.toc-level h3 a{color:var(--green)}
.toc-level p{font-size:12px;color:var(--muted);margin:0 0 6px}
.toc-level ul{list-style:none;margin:0;padding:0;font-size:13px}.toc-level li{padding:2px 0;break-inside:avoid}
.toc-extra{margin-top:14px;padding-top:12px;border-top:1px solid var(--line);font-size:13px}
.quick-links{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 4px}
.quick-links a{display:inline-block;border:1px solid var(--line);border-radius:8px;padding:7px 13px;background:#fff;font-size:13px}
.quick-links a.primary{background:var(--green);border-color:var(--green);color:#fff}
section.unit,section.tests{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:26px;margin-bottom:24px;scroll-margin-top:18px}
.unit-head{border-bottom:2px solid var(--green-soft);padding-bottom:14px;margin-bottom:18px}
.unit-head h2{font-size:22px;margin:6px 0 4px;line-height:1.35}.unit-head h2 small{font-size:15px;color:var(--ink2);font-weight:600}
.level{display:inline-block;background:var(--green);color:#fff;border-radius:6px;padding:1px 9px;font-size:12px;font-weight:700}
.tagline{margin:0;color:var(--muted);font-size:13px}
.label{font-size:12px;font-weight:700;color:var(--terra);letter-spacing:.4px;margin-bottom:5px}
.objectives,.tip{background:var(--green-soft);border-radius:10px;padding:12px 16px;margin:14px 0}
.objectives ul{margin:0;padding-left:20px}.tip{margin:18px 0 22px}.tip p{margin:0}
.rule{margin:22px 0}.rule h3{font-size:17px;margin:0 0 8px;padding-bottom:6px;border-bottom:1px dashed var(--line)}
.rule h3 span{font-size:13px;color:var(--muted);font-weight:500;margin-left:6px}
.para{margin:8px 0}.bullets{margin:8px 0;padding-left:21px}
.table-wrap{overflow-x:auto;margin:10px 0}table{border-collapse:collapse;width:100%;font-size:13px}
th,td{border:1px solid var(--line);padding:7px 9px;text-align:left;vertical-align:top}th{background:#f3efe5;font-weight:700}
.examples{border-left:3px solid var(--green);background:#fafcfb;padding:6px 14px;margin:10px 0}
.pair{padding:5px 0;border-bottom:1px dotted var(--line)}.pair:last-child{border-bottom:0}
.pair .it{display:block;color:var(--it);font-family:Georgia,serif;font-size:15px}.pair .zh{display:block;color:var(--ink2);font-size:13px}
.note{background:#fff5ed;border-left:3px solid var(--terra);padding:9px 13px;margin:10px 0;border-radius:0 8px 8px 0;display:flex;gap:10px;font-size:13px}
.note-tag{color:var(--terra);font-weight:700;white-space:nowrap}.it{font-family:Georgia,"Times New Roman",serif;color:var(--it)}
.subhead{font-size:14px;font-weight:700;color:var(--green);margin:24px 0 10px;padding-left:9px;border-left:3px solid var(--green)}
.excard{border:1px solid var(--line);border-radius:10px;padding:13px 16px;margin:10px 0;background:#fdfcf9}
.ex-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.ex-head h4{font-size:15px;margin:0}
.ex-type{font-size:11px;color:var(--muted);border:1px solid var(--line);border-radius:99px;padding:1px 8px}
.instruction{margin:3px 0 9px;color:var(--muted);font-size:12px}
.qlist{list-style:none;margin:0;padding:0}.qitem{display:flex;gap:10px;padding:8px 0;border-top:1px dotted var(--line)}
.qitem:first-child{border-top:0}.qno{min-width:26px;font-weight:700;color:var(--green);font-size:13px}.qmain{flex:1;min-width:0}.qtext{margin-bottom:3px}
.opts{list-style:none;margin:4px 0;padding:0;font-size:13px}.opts li{padding:2px 0;color:var(--ink2)}
.opts li.correct{color:var(--green);font-weight:700}.letter{display:inline-block;width:21px;color:var(--muted);font-weight:600}.tick{margin-left:6px;color:var(--green)}
.explain,.hint{margin:4px 0 0;font-size:12px;color:var(--muted)}.hint{color:var(--terra)}.answer-line{margin:3px 0;font-size:13px}
.blank-ans{background:var(--green-soft);color:var(--green);border-bottom:1px solid var(--green);padding:0 5px;border-radius:3px;font-weight:700}
.matches{list-style:none;margin:6px 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:4px 16px;font-size:13px}
.matches li{display:flex;gap:8px;align-items:baseline}.arrow{color:var(--muted)}
.track{border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin:10px 0;background:#fdfcf9}
.track-head{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline}
.track-head h4{font-size:15px;margin:0}.track-head span{font-size:12px;color:var(--muted)}
.audio-link{margin:6px 0 10px;font-size:13px}.audio-link a{display:inline-block;background:var(--green);color:#fff;border-radius:6px;padding:3px 10px}
.audio-link a:hover{text-decoration:none;background:#105846}
.transcript{margin:9px 0}.transcript p{margin:2px 0 0;font-family:Georgia,serif;font-size:14px}
.transcript.zh p{font-family:inherit;color:var(--ink2);font-size:13px}
.vocab{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px;margin:9px 0}.vocab b{color:var(--it)}
.track-quiz{border-top:1px dotted var(--line);margin-top:10px;padding-top:8px;font-size:13px}
.test-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
.test-card{border:1px solid var(--line);border-radius:10px;padding:12px 15px;background:#fdfcf9}
.test-card.feature{background:var(--green-soft);border-color:#b8d9cc}
.test-num{font-size:11px;color:var(--terra);font-weight:700;margin-bottom:3px}.test-card h3{font-size:15px;margin:0 0 4px}
.test-card p{margin:3px 0;font-size:12px}.test-card .muted{color:var(--muted)}.test-card .meta{color:var(--green);font-weight:600}
.back{text-align:right;font-size:12px;margin:20px 0 0}
footer{text-align:center;color:var(--muted);font-size:12px;padding:26px 10px 0}
@media(max-width:640px){header.top{padding:24px 16px}h1{font-size:24px}.wrap{padding:0 12px 50px}section.unit,section.tests{padding:18px 15px}nav.toc{padding:14px}.toc-grid{grid-template-columns:1fr}}
@media print{header.top{background:#fff;color:#000;border-bottom:2px solid #000}header.top .lead,.notice,.audio-link{display:none}.unit,.tests{break-inside:avoid-page;border:0;padding:0}}
`;

function shell(title, lead, body, badge = 'ima 知识库专用 · 静态精简版') {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="PAROLA 意大利语语法学堂 ima 知识库静态版：34 单元讲解、练习答案、41 段听力原文，无脚本。">
<title>${esc(title)}</title>
<style>${CSS}</style>
</head>
<body id="top">
<header class="top"><div class="wrap">
  <span class="badge">${esc(badge)}</span>
  <h1>PAROLA · <em>意大利语语法学堂</em></h1>
  <p class="lead">${lead}</p>
</div></header>
<div class="wrap">
  <div class="notice"><b>关于这个版本：</b>为 ima 知识库与内置浏览器优化，无脚本、无外链字体。<a href="${APP_URL}">完整互动版</a>可做题、记录进度、连续播放音频。</div>
${body}
  <footer>PAROLA · 34 单元 · 41 段听力 · ima 静态快照版</footer>
</div>
</body>
</html>`;
}

function hubHTML(units) {
  const body = `<nav class="toc" aria-label="目录">
    <h2>目录 · Indice</h2>
    <div class="toc-grid">${levelTocHTML(units)}</div>
    <div class="toc-extra"><a href="tests.html">自测中心 + 7 段自测听力原文</a> · <a href="all.html">单文件全文版（约 500KB，适合一次导入）</a></div>
  </nav>
  <div class="quick-links">
    <a class="primary" href="a1.html">从 A1 开始</a>
    <a href="tests.html">阶段自测</a>
    <a href="all.html">下载/查看全文</a>
    <a href="${APP_URL}">返回互动版</a>
  </div>`;
  return shell('PAROLA · 意大利语语法学堂（ima 精简目录）',
    '依据《Grammatica Pratica della Lingua Italiana》编排：34 个单元、7 个阶段自测、41 段原书配套听力。这里是轻量目录，正文按级别拆开，打开哪一页只下载哪一页。', body);
}

function levelHTML(level, units, audioByUnit) {
  const list = units.filter(u => u.level === level.name);
  const others = LEVELS.filter(l => l.name !== level.name).map(l => `<a href="${l.file}">${l.name}</a>`).join(' · ');
  const body = `<nav class="toc"><h2>${level.name} · ${level.it} · ${level.zh}</h2><p>第 ${level.range[0]}–${level.range[1]} 单元 · ${list.length} 个单元的完整讲解、练习答案、测验答案与听力原文。</p><div class="toc-extra"><a href="index.html">← 返回目录</a> · 其他级别：${others}</div></nav>
  ${list.map(u => unitHTML(u, audioByUnit)).join('\n')}`;
  return shell(`PAROLA · ${level.name} 完整正文（ima 静态版）`,
    `第 ${level.range[0]}–${level.range[1]} 单元：${level.desc || level.zh}。正文、练习答案、听力原文全部在本页，无脚本。`, body, `ima 静态版 · ${level.name}`);
}

function testsPageHTML(units, testTracks) {
  const body = `${testsHTML(units)}
  <section class="tests" id="listening"><h2>自测听力原文</h2><p>7 段与阶段自测配套的录音，均附意大利语原文、中文译文、关键词与听力小题答案。</p>${testTracks.map(t => trackHTML(t, null)).join('\n')}<p class="back"><a href="index.html">← 返回目录</a></p></section>`;
  return shell('PAROLA · 自测与听力原文（ima 静态版）',
    '7 个阶段自测、B2 结业模拟考说明，以及 7 段自测听力的原文、译文、关键词与小题答案。', body);
}

function allHTML(units, audioByUnit, testTracks) {
  const byLevel = Object.fromEntries(LEVELS.map(l => [l.name, units.filter(u => u.level === l.name)]));
  const toc = LEVELS.map(l => `<div class="toc-level"><h3>${l.name} · ${l.it} · ${l.zh}</h3><p>第 ${l.range[0]}–${l.range[1]} 单元</p><ul>${byLevel[l.name].map(u => `<li><a href="#u${u.id}">${pad2(u.id)}. ${esc(u.titleIt)} · ${esc(u.titleZh)}</a></li>`).join('')}</ul></div>`).join('');
  const body = `<nav class="toc" aria-label="目录"><h2>目录 · Indice</h2><div class="toc-grid">${toc}</div><div class="toc-extra"><a href="#tests">自测中心</a> · <a href="#listening">自测听力原文</a> · <a href="index.html">返回轻量目录</a></div></nav>
  ${units.map(u => unitHTML(u, audioByUnit)).join('\n')}
  ${testsHTML(units)}
  <section class="tests" id="listening"><h2>自测听力原文</h2><p>7 段与阶段自测配套的录音，均附意大利语原文、中文译文、关键词与听力小题答案。</p>${testTracks.map(t => trackHTML(t, null)).join('\n')}<p class="back"><a href="#top">↑ 返回目录</a></p></section>`;
  return shell('PAROLA · 意大利语语法学堂（ima 单文件全文版）',
    '34 个单元、41 段听力的完整静态快照，全部内容在一个 HTML 文件里。若 ima 只导入一个网址，请用本页；日常打开建议用轻量目录。', body, 'ima 知识库 · 单文件全文');
}

export function buildImaPages(fullUnits, fullAudio) {
  const units = fullUnits.slice().sort((a, b) => a.id - b.id);
  const audioByUnit = new Map(fullAudio.filter(t => t.unit).map(t => [t.unit, t]));
  const testTracks = fullAudio.filter(t => !t.unit).sort((a, b) => a.id - b.id);
  const pages = {
    'ima/index.html': hubHTML(units),
    'ima/tests.html': testsPageHTML(units, testTracks),
    'ima/all.html': allHTML(units, audioByUnit, testTracks)
  };
  for (const l of LEVELS) pages[`ima/${l.file}`] = levelHTML(l, units, audioByUnit);
  return pages;
}
