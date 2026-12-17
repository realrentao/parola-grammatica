#!/usr/bin/env node
/** 导出课程讲解里的独立意大利语句子，供 edge-tts 合成。听力 41 段原声不受影响。 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { collectExamples } from './example-audio.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const lv of ['a1', 'a2', 'b1', 'b2']) {
  const f = path.join(ROOT, 'src/js', `units-${lv}.js`);
  vm.runInContext(fs.readFileSync(f, 'utf8'), sandbox, { filename: f });
}
const list = collectExamples(sandbox.window.GRAMMAR_UNITS);
fs.writeFileSync(path.join(ROOT, 'tools/_example_texts.json'), JSON.stringify(list, null, 2));
console.log('exported', list.length, 'example sentences');
