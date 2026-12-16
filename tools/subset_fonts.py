#!/usr/bin/env python3
"""裁剪 Fraunces / Manrope 为站点实际用到的拉丁字符子集（woff2），并固定 Fraunces 的 opsz 轴。

- Fraunces（可变字体，轴：opsz/wght）固定 opsz=48（标题与卡片的折中光学尺寸），
  文件从 ~67KB 降到 ~26KB；wght 轴保留，字重 100–900 仍可调。
- Manrope 只裁字符集，wght 轴保留，~24KB -> ~17KB。

仅在新增了拉丁字符（或想调整 Fraunces 的光学尺寸）时才需要重新运行。
依赖：pip install fonttools brotli
用法：python tools/subset_fonts.py
输出：assets/fonts/fraunces.sub.woff2、assets/fonts/manrope.sub.woff2
"""
import glob
import os
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRAUNCES_OPSZ = 48

chars = set(chr(c) for c in range(0x20, 0x7F))
chars |= set("«»…–—‘’“”·•×°€¡¿")
sources = [os.path.join(ROOT, "index.html")]
sources += glob.glob(os.path.join(ROOT, "src", "js", "*.js"))
sources += [os.path.join(ROOT, "src", "css", "style.css")]
for f in sources:
    for ch in open(f, encoding="utf-8").read():
        if 0x20 <= ord(ch) <= 0x24F:
            chars.add(ch)
unicodes = sorted(ord(c) for c in chars)
print("charset:", len(unicodes), "codepoints")


def build(name, pin_opsz=None):
    src = os.path.join(ROOT, "assets", "fonts", name + ".woff2")
    dst = os.path.join(ROOT, "assets", "fonts", name + ".sub.woff2")
    if not os.path.exists(src):
        print("%-9s source missing, skipped: %s" % (name, src))
        return
    font = TTFont(src)
    if pin_opsz is not None and "fvar" in font:
        axes = {a.axisTag for a in font["fvar"].axes}
        if "opsz" in axes:
            font = instancer.instantiateVariableFont(font, {"opsz": pin_opsz})
    opts = subset.Options()
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    sub = subset.Subsetter(options=opts)
    sub.populate(unicodes=unicodes)
    sub.subset(font)
    font.flavor = "woff2"
    font.save(dst)
    print("%-9s %6d -> %6d bytes" % (name, os.path.getsize(src), os.path.getsize(dst)))


build("fraunces", pin_opsz=FRAUNCES_OPSZ)
build("manrope")
