/*
 * 把每个单元的 quiz 题库扩充到 20 题。
 * 题目来源全部是该单元已人工校验过的 exercises 和讲解例句，保证语法正确。
 * 保留原有 quiz 题（前 4 题），从候选池补足，选项打乱。
 * 固定随机种子 -> 可复现。
 * 用法: node tools/expand_quiz.mjs
 */
import fs from 'fs';
import path from 'path';
import vm from 'vm';

const ROOT = path.resolve(import.meta.dirname, '..');
const FILES = ['units-a1', 'units-a2', 'units-b1', 'units-b2'];
const TARGET = 20;

const strip = s => String(s == null ? '' : s).replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();

let seed = 20261217;
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const pickN = (arr, n, exclude) => shuffle(arr.filter(x => x !== exclude)).slice(0, n);

function buildCandidates(u) {
  const cands = [];
  const seen = new Set((u.quiz || []).map(q => strip(q.q)));
  const add = q => { const k = strip(q.q); if (!k || seen.has(k)) return; seen.add(k); cands.push(q); };

  // 1) exercises choice / chain 的选择步 -> quiz choice（结构完全兼容，直接复用）
  for (const ex of u.exercises || []) if (ex.type === 'choice' || ex.type === 'chain') for (const it of ex.items || []) {
    if (Array.isArray(it.options) && it.options.length >= 2 && it.a >= 0 && it.a < it.options.length)
      add({ q: it.q, options: it.options.slice(), a: it.a, explain: it.explain || '' });
  }
  // 2) exercises fill -> quiz fill
  for (const ex of u.exercises || []) if (ex.type === 'fill') for (const it of ex.items || []) {
    if (Array.isArray(it.a) && it.a.length && (String(it.q).match(/___/g) || []).length === it.a.length)
      add({ q: it.q, a: it.a, explain: it.explain || '', type: 'fill' });
  }
  // 3) 讲解例句 -> 翻译选择（意译中 / 中译意）
  const exs = [];
  for (const sec of u.ruleSections || []) for (const b of sec.blocks || [])
    if (b.type === 'examples') for (const e of b.items || [])
      if (strip(e.it) && strip(e.zh)) exs.push(e);
  const zhAll = exs.map(e => strip(e.zh));
  const itAll = exs.map(e => strip(e.it));
  for (const e of exs) {
    const right = strip(e.zh), opts = [right, ...pickN(zhAll, 3, right)];
    if (new Set(opts).size === opts.length) {
      const sh = shuffle(opts);
      add({ q: `选出意大利语「${strip(e.it)}」的正确中文意思`, options: sh, a: sh.indexOf(right), explain: `${strip(e.it)} = ${right}` });
    }
    const rightIt = strip(e.it), optsIt = [rightIt, ...pickN(itAll, 3, rightIt)];
    if (new Set(optsIt).size === optsIt.length) {
      const sh = shuffle(optsIt);
      add({ q: `选出与中文「${strip(e.zh)}」对应的意大利语`, options: sh, a: sh.indexOf(rightIt), explain: `${rightIt} = ${strip(e.zh)}` });
    }
  }
  // 4) match 配对 -> 选择
  for (const ex of u.exercises || []) if (ex.type === 'match') {
    const rights = (ex.pairs || []).map(p => strip(p.r));
    for (const p of ex.pairs || []) {
      const right = strip(p.r), opts = [right, ...pickN(rights, 3, right)];
      if (new Set(opts).size === opts.length) {
        const sh = shuffle(opts);
        add({ q: `选出与「${strip(p.l)}」正确配对的一项`, options: sh, a: sh.indexOf(right), explain: `${strip(p.l)} → ${right}` });
      }
    }
  }
  // 5) order 连词成句 -> 填空（挖一个实词）
  for (const ex of u.exercises || []) if (ex.type === 'order') for (const it of ex.items || []) {
    const ans = strip(it.a), words = ans.split(/\s+/);
    let idx = words.findIndex(w => w.replace(/[^A-Za-zÀ-ÿ]/g, '').length >= 4);
    if (idx < 0) idx = 0;
    const m = words[idx].match(/^(.*?)([.,!?;:]*)$/) || [words[idx], words[idx], ''];
    const orig = m[1], tail = m[2];
    words[idx] = '___' + tail;
    const qtext = words.join(' ') + (strip(it.zh) ? `（${strip(it.zh)}）` : '');
    if ((qtext.match(/___/g) || []).length === 1)
      add({ q: qtext, a: [[orig]], explain: `完整句子：${ans}`, type: 'fill' });
  }
  return cands;
}

function buildQuiz(u) {
  const base = (u.quiz || []).map(q => ({ ...q }));
  const need = TARGET - base.length;
  if (need <= 0) return base;
  const cands = buildCandidates(u);
  const chosen = shuffle(cands).slice(0, need);
  if (chosen.length < need) console.warn(`  ! U${u.id} 候选不足: 需${need} 仅有${cands.length} -> 仅补${chosen.length}`);
  // 保留原有题在前，补题打乱在后（保证幂等：重跑时前 4 题不变）
  return base.concat(chosen);
}

const ss = s => JSON.stringify(String(s == null ? '' : s));
function serQ(q) {
  const parts = ['q: ' + ss(q.q)];
  if (q.options) parts.push('options: [' + q.options.map(ss).join(', ') + ']');
  parts.push('a: ' + (Array.isArray(q.a) ? JSON.stringify(q.a) : q.a));
  if (q.explain) parts.push('explain: ' + ss(q.explain));
  if (q.type === 'fill' && !q.options) parts.push("type: 'fill'");
  return '{ ' + parts.join(', ') + ' }';
}
function quizBlock(quiz) {
  return '  quiz: [\n' + quiz.map(q => '    ' + serQ(q)).join(',\n') + '\n  ]';
}

for (const f of FILES) {
  const file = path.join(ROOT, 'src', 'js', f + '.js');
  let src = fs.readFileSync(file, 'utf8');
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  const units = sandbox.window.GRAMMAR_UNITS || [];
  const lines = src.split('\n');
  // 定位所有顶层 quiz 数组区间（缩进2空格的 quiz: [ 到同缩进的 ]）
  const regions = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^  quiz: \[/.test(lines[i])) {
      let j = i + 1;
      while (j < lines.length && !/^  \]/.test(lines[j])) j++;
      regions.push({ start: i, end: j });
      i = j;
    }
  }
  if (regions.length !== units.length) throw new Error(`${f}: quiz区间数(${regions.length})≠单元数(${units.length})`);
  // 从后往前替换，避免行号漂移
  for (let k = regions.length - 1; k >= 0; k--) {
    const u = units[k], quiz = buildQuiz(u);
    lines.splice(regions[k].start, regions[k].end - regions[k].start + 1, quizBlock(quiz));
    console.log(`  U${String(u.id).padStart(2, '0')} ${u.titleZh}: ${(u.quiz || []).length} -> ${quiz.length} 题`);
  }
  fs.writeFileSync(file, lines.join('\n'));
  console.log(`${f}.js 已更新\n`);
}
