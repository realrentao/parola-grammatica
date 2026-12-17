/** 课程例句 TTS 的共享规则：句子 → 音频文件名。build.mjs 与导出脚本共用，保证一致。 */
import crypto from 'node:crypto';

export function exampleAudioFile(text) {
  return 'ex-' + crypto.createHash('sha1').update(text, 'utf8').digest('hex').slice(0, 12) + '.mp3';
}

/** 收集 34 个单元 ruleSections 里 examples 块的独立意大利语句子（按 id 排序、去重）。 */
export function collectExamples(units) {
  const seen = new Set();
  const out = [];
  for (const u of [...units].sort((a, b) => a.id - b.id)) {
    for (const sec of u.ruleSections || []) {
      for (const b of sec.blocks || []) {
        if (b.type !== 'examples') continue;
        for (const it of b.items || []) {
          if (!it.it || seen.has(it.it)) continue;
          seen.add(it.it);
          out.push({ text: it.it, file: exampleAudioFile(it.it) });
        }
      }
    }
  }
  return out;
}
