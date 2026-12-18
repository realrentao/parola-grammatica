#!/usr/bin/env node
/**
 * PAROLA 构建脚本：把 src/ 下的源码打包成 assets/ 下可直接上线的产物。
 *
 *   src/js/units-a*.js ─┬─> assets/js/core.js         （34 个单元的目录级元数据 + 压缩后的 app.js）
 *                       ├─> assets/js/units-<lv>.js   （按级别懒加载的完整单元数据：讲解/练习/测验）
 *   src/js/audio-data.js ──> assets/js/audio-data.js  （懒加载的听力全文：原文/译文/词汇/小题）
 *   src/css/style.css ─────> assets/css/app.css       （压缩样式 + base64 内嵌的字体子集）
 *
 * 用法：
 *   cd site && npm install      # 仅首次，安装 terser / csso
 *   npm run build               # 等价于 node tools/build.mjs
 *   python tools/subset_fonts.py  # 仅当新增了拉丁字符需要重新裁剪字体时运行
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { exampleAudioFile } from './example-audio.mjs';

const require = createRequire(import.meta.url);
const { minify } = require('terser');
const csso = require('csso');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'assets');
const read = p => fs.readFileSync(p, 'utf8');
const kb = n => (n / 1024).toFixed(1) + ' KB';
function write(rel, data) {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, data);
  console.log('  ' + rel.padEnd(26) + kb(Buffer.byteLength(data)));
  return p;
}

/* ---------- 1. 读取数据源（在隔离沙箱里执行） ---------- */
function evalData(files, globalName) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const f of files) vm.runInContext(read(f), sandbox, { filename: f });
  return sandbox.window[globalName];
}

const LEVEL_FILES = ['a1', 'a2', 'b1', 'b2'];
const fullUnits = evalData(LEVEL_FILES.map(lv => path.join(SRC, 'js', `units-${lv}.js`)), 'GRAMMAR_UNITS')
  .sort((a, b) => a.id - b.id);
const fullAudio = evalData([path.join(SRC, 'js', 'audio-data.js')], 'GRAMMAR_AUDIO')
  .sort((a, b) => a.id - b.id);

if (fullUnits.length !== 34) throw new Error('期望 34 个单元，实际 ' + fullUnits.length);
if (fullAudio.length !== 41) throw new Error('期望 41 段音频，实际 ' + fullAudio.length);

/* 给课程讲解的独立例句标注 TTS 音频文件名（听力 41 段原声不动）。 */
let exAudioCount = 0;
for (const u of fullUnits) {
  for (const sec of u.ruleSections || []) {
    for (const b of sec.blocks || []) {
      if (b.type !== 'examples') continue;
      for (const it of b.items || []) {
        if (!it.it) continue;
        it.audio = exampleAudioFile(it.it);
        exAudioCount++;
      }
    }
  }
}
console.log('  例句 TTS 标注:', exAudioCount);

/* ---------- 2. 生成目录级元数据（首屏只需这些） ---------- */
const exTotal = ex => (ex.type === 'match' ? ex.pairs.length : ex.type === 'chain' ? ex.items.length + 1 : ex.items.length);
const unitMeta = fullUnits.map(u => ({
  id: u.id, level: u.level, titleIt: u.titleIt, titleZh: u.titleZh,
  tagline: u.tagline, minutes: u.minutes,
  exercises: u.exercises.map(ex => ({ id: ex.id, type: ex.type, n: exTotal(ex) })),
  quiz: new Array(u.quiz.length).fill(null)
}));
const audioMeta = fullAudio.map(t => {
  const m = { id: t.id };
  if (t.unit) m.unit = t.unit;
  if (t.test) m.test = t.test;
  m.dur = t.dur; m.title = t.title; m.titleZh = t.titleZh;
  return m;
});

/* ---------- 3. core.js：元数据 + 压缩后的应用逻辑 ---------- */
const BANNER = '/*! PAROLA · 意大利语语法互动学堂 — built by tools/build.mjs from src/ (edit src/, not this file) */\n';
const appSrc = read(path.join(SRC, 'js', 'app.js'));
const coreRaw =
  `window.GRAMMAR_UNITS=${JSON.stringify(unitMeta)};\n` +
  `window.GRAMMAR_AUDIO=${JSON.stringify(audioMeta)};\n` +
  appSrc;
const coreMin = (await minify(coreRaw, {
  compress: { passes: 2 },
  mangle: true,
  format: { comments: /^!/, ascii_only: false }
})).code;
console.log('build PAROLA ->');
write('js/core.js', BANNER + coreMin);

/* ---------- 4. 按级别拆分的单元正文（懒加载） ---------- */
const byLevel = {};
for (const u of fullUnits) (byLevel[u.level] = byLevel[u.level] || {})[u.id] = u;
for (const lv of LEVEL_FILES) {
  const map = byLevel[lv.toUpperCase()];
  if (!map) throw new Error('缺少级别 ' + lv);
  const code = `window.GRAMMAR_UNITS_FULL=Object.assign(window.GRAMMAR_UNITS_FULL||{},${JSON.stringify(map)});`;
  write(`js/units-${lv}.js`, code);
}

/* ---------- 5. 听力全文（懒加载） ---------- */
write('js/audio-data.js', `window.GRAMMAR_AUDIO_FULL=${JSON.stringify(fullAudio)};`);

/* ---------- 6. app.css（压缩样式） + fonts.css（base64 内嵌字体子集，异步加载） ---------- */
const b64 = name => fs.readFileSync(path.join(OUT, 'fonts', name)).toString('base64');
if (!fs.existsSync(path.join(OUT, 'fonts', 'fraunces.sub.woff2'))) {
  throw new Error('缺少 assets/fonts/*.sub.woff2，请先运行 python tools/subset_fonts.py');
}
const fontCss =
  "@font-face{font-family:'Fraunces';font-style:normal;font-weight:100 900;font-display:swap;" +
  "src:url(data:font/woff2;base64," + b64('fraunces.sub.woff2') + ") format('woff2')}\n" +
  "@font-face{font-family:'Manrope';font-style:normal;font-weight:200 800;font-display:swap;" +
  "src:url(data:font/woff2;base64," + b64('manrope.sub.woff2') + ") format('woff2')}\n";
write('css/fonts.css', BANNER + fontCss);
const styleMin = csso.minify(read(path.join(SRC, 'css', 'style.css'))).css;
write('css/app.css', BANNER + styleMin);

/* ---------- 7. sw.js：Service Worker（内容哈希作缓存版本） ---------- */
const hashFiles = [
  'index.html', 'src/sw.js',
  'assets/css/app.css', 'assets/css/fonts.css',
  'assets/js/core.js', 'assets/js/units-a1.js', 'assets/js/units-a2.js',
  'assets/js/units-b1.js', 'assets/js/units-b2.js', 'assets/js/audio-data.js',
  'assets/img/expr1.png', 'assets/img/expr2.png', 'assets/img/expr3.png',
  'assets/img/expr4.png', 'assets/img/expr5.png', 'assets/img/expr6.png',
  'assets/img/expr7.png', 'assets/img/expr8.png', 'assets/img/expr9.png'
];
const h = crypto.createHash('sha1');
for (const f of hashFiles) h.update(fs.readFileSync(path.join(ROOT, f)));
const version = h.digest('hex').slice(0, 10);
const sw = read(path.join(SRC, 'sw.js')).replace('__VERSION__', version);
fs.writeFileSync(path.join(ROOT, 'sw.js'), BANNER + sw);
console.log('  sw.js                     ' + kb(Buffer.byteLength(sw)) + '  (cache version ' + version + ')');

console.log('done — 记得把 assets/、sw.js 的变更一并提交。');
