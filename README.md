# PAROLA · 意大利语语法互动学堂

面向中文学习者的互动式意大利语语法学习网站，依据《Nuova Grammatica pratica della lingua italiana》组织为 **34 个学习单元 + 7 个阶段自测 + 1 个 B2 结业模拟考**，覆盖 A1–B2，把语法讲解、互动练习、原声听力与测验整合在同一个页面里。

在线访问：**https://realrentao.github.io/parola-grammatica/**

## 内容规模

| 模块 | 内容 |
| --- | --- |
| 课程地图 | 34 个单元：A1（1–5）、A2（6–15）、B1（16–25）、B2（26–34） |
| 单元四页签 | 讲解（规则表、例句、记忆窍门）/ 练习 / 听力 / 单元测验 |
| 例句点读 | 讲解中 211 句独立例句配有 **0.9 倍速意语女声**（`it-IT-IsabellaNeural`），点喇叭图标即读，与听力原声互不干扰 |
| 互动练习 | 102 组共 464 题：选择、填空、组句、配对 |
| 单元测验 | 34 单元 × 4 题 = 136 题，70 分通过后自动标记“已学完” |
| 听力精练 | 41 段配套原声（34 单元 + 7 阶段自测），含原文转写、中文译文、关键词与理解小题 |
| 自测中心 | 7 个阶段自测 + B2 结业模拟考（20 题 / 20 分钟），随机抽题、限时、解析 |
| 学习辅助 | 错题本（自动收录、重练答对自动移出）、学习记录（进度、连续天数、动态）、`Ctrl+K` 全站搜索 |
| 数据存储 | 学习进度保存在浏览器 `localStorage`（键 `parola_state_v1`），无需注册 |

## 性能设计

首屏只需 3 个请求（`index.html` + `assets/css/app.css` + `assets/js/core.js`，合计约 50KB gzip），其余全部按需：

- **目录元数据进核心包**：`core.js` 只带 34 个单元的标题、级别、题量、时长和 41 段听力的标题级信息（压缩后约 31KB）；首页、课程地图、学习记录、自测中心、错题本都不需要正文数据。
- **按级别懒加载单元正文**：讲解 / 练习 / 测验正文拆成 `assets/js/units-a1..b2.js`，进入某级别的单元时才加载；首页渲染完成后空闲时预取“下一单元”所属级别。
- **课程页渐进加载**：进入单元先用 `core.js` 目录元数据瞬间画出标题、级别、进度环与标签栏，正文未到位时显示骨架屏，数据到达后只替换正文区（不重建整页、不丢滚动位置），不再等整块正文下载完才显示页面；骨架带失败重试。课程地图悬停/键盘聚焦单元卡片即预取该级别正文，配合 SW 后台预热其余级别，切单元基本秒开。
- **听力全文渐进加载**：原文、译文、词汇与听力小题在 `assets/js/audio-data.js`（90KB），不再阻塞首屏——进入听力页先用元数据渲染 41 张卡片（列表、筛选、播放立即可用），全文后台到达后原地填入原文与小题；首屏空闲也预热全文。SW 对这类内容脚本用 stale-while-revalidate（缓存命中秒开、后台更新），核心资源仍 network-first。搜索需要全文时才等待加载。
- **字体子集内嵌**：Fraunces 固定 `opsz=48`、Manrope 裁到站内用到的拉丁字符，base64 内嵌进 `assets/css/fonts.css`（约 45KB gzip），用 `preload + onload` 异步应用，不阻塞首屏。
- **首屏占位**：`index.html` 内预置与首页一致的 Hero 结构，CSS 到位即可先画出首屏，`core.js` 执行后替换为完整首页。
- **Service Worker**：首次访问后核心资源写入本地缓存，再次访问直接命中缓存（近乎零等待），并支持离线查看已缓存内容。资源改动后重新 `npm run build` 即会更换缓存版本号。
- **听力音频**：41 段原声从 192kbps 立体声重编码为 **64kbps 单声道 44.1kHz**（78MB → 26MB，时长不变）。SW 把音频上游切到 **jsDelivr CDN**（国内实测约 3s，github.io 需 20s+，失败自动回退源站），并用 `tee` 让**一次下载同时完成起播与整段缓存**——不再像旧版播放后再下载一遍。缓存命中直接合成 206 响应，重听、拖动进度和离线收听都不走网络。同一音频的并发请求按路径去重，只下载一次；首屏空闲与进入听力页时后台预热接下来 2 段，切换更顺。切轨时播放器显示缓冲指示，加载失败给出提示。
- **例句点读**：`assets/audio/ex/` 下 211 个独立音频（edge-tts `it-IT-IsabellaNeural` 女声、`rate=-10%` 即 0.9 倍速，单句约 15–25KB），讲解页例句旁的喇叭图标点一下即读，再点停止。用独立 `Audio` 实例，不占用听力播放器进度，点读时自动暂停听力原声。文件名是句子 SHA1 前 12 位，构建时由 `tools/build.mjs` 按相同规则注入到例句数据；重生成用 `node tools/export-example-texts.mjs` → `python tools/gen_example_tts.py`（断点续传、429 退避）。

## 目录结构

```
index.html                页面外壳 + 首屏占位（加载 app.css 与 core.js）
favicon.svg
sw.js                     Service Worker（构建时写入缓存版本号）
package.json              构建依赖（terser / csso）

assets/                   —— 构建产物 + 静态资源，直接上线 ——
  css/app.css             压缩后的全部样式
  css/fonts.css           base64 内嵌的字体子集
  js/core.js              34 单元元数据 + 41 听力元数据 + 应用逻辑（压缩）
  js/units-a1..b2.js      按级别懒加载的单元正文
  js/audio-data.js        懒加载的听力全文
  audio/track01..41.mp3   41 段配套原声
  audio/ex/ex-*.mp3       211 句例句点读音频（0.9× 意语女声）
  fonts/*.woff2           原始字体与子集（构建时使用）

src/                      —— 源码，改内容改这里 ——
  js/app.js               路由、渲染、练习判分、测验引擎、懒加载、搜索、播放器
  js/units-a1..b2.js      单元数据（讲解 / 练习 / 测验）
  js/audio-data.js        听力数据（原文 / 译文 / 词汇 / 小题）
  css/style.css           全部样式（不含 @font-face）
  sw.js                   Service Worker 源码（__VERSION__ 占位）

tools/
  build.mjs               打包：压缩 JS/CSS、拆分懒加载块、内嵌字体、标注例句音频、生成 sw.js
  example-audio.mjs       例句 → 音频文件名的共享哈希规则
  export-example-texts.mjs  导出 211 句例句清单到 _example_texts.json
  gen_example_tts.py      edge-tts 合成例句音频（断点续传、429 退避）
  subset_fonts.py         字体子集化（Fraunces 固定 opsz=48，Manrope 裁字符）
```

## 修改内容后如何重新构建

```bash
cd site
npm install                    # 仅首次：安装 terser、csso
# 改 src/ 下的文件（或 index.html 里的文字 / 首屏占位）
npm run build                  # 生成 assets/css/*、assets/js/*、sw.js（含例句 audio 字段标注）
python tools/subset_fonts.py   # 仅当新增拉丁字符时（需 pip install fonttools brotli）
# 新增/重做例句点读音频时：
node tools/export-example-texts.mjs && python tools/gen_example_tts.py
git add -A && git commit && git push   # 推送到 main 后 GitHub Pages 自动部署
```

> 注意：直接编辑 `assets/` 下的 `app.css`、`fonts.css`、`core.js`、`units-*.js`、`audio-data.js` 或 `sw.js`，下次构建会被覆盖；请改 `src/`。

## 本地打开

- 直接双击 `index.html` 即可（Chrome / Edge；无需服务器，懒加载块也能正常加载）。
- 或在本目录运行 `python -m http.server 8765`，访问 `http://127.0.0.1:8765/`（此时 Service Worker 生效）。
