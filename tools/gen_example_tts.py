#!/usr/bin/env python3
"""把课程例句合成为 0.9 倍速意大利语女声（it-IT-IsabellaNeural, rate=-10%）。

用法：
  node tools/export-example-texts.mjs   # 先导出句子清单
  python tools/gen_example_tts.py       # 合成到 assets/audio/ex/
支持断点续传：已存在且非空的音频会跳过；遇 429 限流指数退避重试。
"""
import asyncio
import json
import random
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets' / 'audio' / 'ex'
LIST = ROOT / 'tools' / '_example_texts.json'
VOICE = 'it-IT-IsabellaNeural'
RATE = '-10%'  # 0.9 倍速
GAP = 0.35     # 每句之间的基础间隔，降低被限流概率


async def synth(text, path):
    """带 429 退避的合成，返回是否成功。"""
    for attempt in range(8):
        try:
            await edge_tts.Communicate(text, VOICE, rate=RATE).save(str(path))
            if path.exists() and path.stat().st_size > 1000:
                return True
        except Exception as e:
            msg = str(e)
            if '429' not in msg and 'Handshake' not in msg:
                print('    error:', msg[:120], flush=True)
        wait = min(2 ** attempt + random.random(), 30)
        await asyncio.sleep(wait)
    return False


async def main():
    if not LIST.exists():
        sys.exit('缺少 tools/_example_texts.json，请先运行 node tools/export-example-texts.mjs')
    items = json.loads(LIST.read_text(encoding='utf-8'))
    OUT.mkdir(parents=True, exist_ok=True)
    todo = [it for it in items
            if not (OUT / it['file']).exists() or (OUT / it['file']).stat().st_size < 1000]
    print('total %d, to synthesize %d' % (len(items), len(todo)), flush=True)
    failed = []
    for i, it in enumerate(todo, 1):
        ok = await synth(it['text'], OUT / it['file'])
        if not ok:
            failed.append(it['file'])
        if i % 20 == 0 or i == len(todo):
            print('  %d/%d (failed %d)' % (i, len(todo), len(failed)), flush=True)
        await asyncio.sleep(GAP + random.random() * 0.3)
    print('done, failed:', len(failed), failed[:20], flush=True)


if __name__ == '__main__':
    asyncio.run(main())
