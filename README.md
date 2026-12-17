# PAROLA · 意大利语语法互动学堂

面向中文学习者的互动式意大利语语法学习网站，依据《Nuova Grammatica pratica della lingua italiana》组织为 **34 个学习单元 + 7 个阶段自测 + 1 个 B2 结业模拟考**，覆盖 A1–B2，把语法讲解、互动练习、原声听力与测验整合在同一个页面里。

在线访问：**https://realrentao.github.io/parola-grammatica/**

## 内容规模

| 模块 | 内容 |
| --- | --- |
| 课程地图 | 34 个单元：A1（1–5）、A2（6–15）、B1（16–25）、B2（26–34） |
| 单元四页签 | 讲解（规则表、例句、记忆窍门）/ 练习 / 听力 / 单元测验 |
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
- **听力全文懒加载**：原文、译文、词汇与听力小题在 `assets/js/audio-data.js`，只在进入听力精练 / 单元听力 / 搜索时加载。
- **字体子集内嵌**：Fraunces 固定 `opsz=48`、Manrope 裁到站内用到的拉丁字符，base64 内嵌进 `assets/css/fonts.css`（约 45KB gzip），用 `preload + onload` 异步应用，不阻塞首屏。
- **首屏占位**：`index.html` 内预置与首页一致的 Hero 结构，CSS 到位即可先画出首屏，`core.js` 执行后替换为完整首页。
- **Service Worker**：首次访问后核心资源写入本地缓存，再次访问直接命中缓存（近乎零等待），并支持离线查看已缓存内容。资源改动后重新 `npm run build` 即会更换缓存版本号。
- **听力音频**：41 段原声从 192kbps 立体声重编码为 **64kbps 单声道 44.1kHz**（78MB → 26MB，时长不变），弱网下流式播放所需带宽降到约 8KB/s。SW 在稳定播放 4 秒后 / 鼠标悬停 / 展开原文时串行后台缓存整段（不与起播请求抢带宽），缓存命中后合成 206 响应直接起播，重听、拖动进度和离线收听都不再走网络；未命中时保持流式播放，不等待整段下载。切轨时播放器显示缓冲指示，加载失败给出提示。

## ima 知识库专用版

**入口：https://realrentao.github.io/parola-grammatica/ima/**

构建脚本生成的是一组**零 JavaScript、零外链字体、零动态请求**的静态页：

| 页面 | 内容 | 体积（原始 / gzip） |
| --- | --- | --- |
| `ima/index.html` | 轻量目录：四个级别、自测、全文版入口 | 约 10KB / 3KB |
| `ima/a1.html`、`a2.html`、`b1.html`、`b2.html` | 该级别单元的完整讲解、练习答案、测验答案、听力原文 | 每页约 60–160KB |
| `ima/tests.html` | 7 个阶段自测 + B2 模拟考说明 + 7 段自测听力原文 | 约 30KB |
| `ima/all.html` | 单文件全文版（34 单元 + 41 段听力，适合只导入一个网址） | 约 500KB / 120KB |

这样 ima 内置浏览器打开入口时只下载约 10KB 的目录，进入哪个级别再下载哪一页，避免一次性拉取 500KB。实测国内链路 github.io 下载 500KB 需要 60 秒以上，轻量目录几乎瞬时。

- 普通浏览器仍用主页；从 ima 跳转、UA 含 `ima`，或手动给主页网址加 `?ima=1` 时，会自动跳到 `/ima/` 轻量目录。
- **知识库导入建议**：若追求问答召回精度，分别导入入口 + `a1/a2/b1/b2.html` + `tests.html`；若只想导入一个网址，导入 `ima/all.html`。
- ima 知识库收录的是**抓取时的静态快照**，不会随源站自动更新。源站更新后，需要在 ima 里删除旧条目，再重新导入。
- 音频链接指向 `../assets/audio/trackNN.mp3`；做题、进度记录和连续播放请回完整互动版。

## 目录结构

```
index.html                页面外壳 + 首屏占位（加载 app.css 与 core.js；识别 ima 客户端）
favicon.svg
sw.js                     Service Worker（构建时写入缓存版本号）
package.json              构建依赖（terser / csso）
ima/                      构建生成的 ima 静态页组（勿手改）
  index.html              轻量目录（推荐入口）
  a1/a2/b1/b2.html        分级正文
  tests.html              自测与自测听力
  all.html                单文件全文版

assets/                   —— 构建产物 + 静态资源，直接上线 ——
  css/app.css             压缩后的全部样式
  css/fonts.css           base64 内嵌的字体子集
  js/core.js              34 单元元数据 + 41 听力元数据 + 应用逻辑（压缩）
  js/units-a1..b2.js      按级别懒加载的单元正文
  js/audio-data.js        懒加载的听力全文
  audio/track01..41.mp3   41 段配套原声
  fonts/*.woff2           原始字体与子集（构建时使用）

src/                      —— 源码，改内容改这里 ——
  js/app.js               路由、渲染、练习判分、测验引擎、懒加载、搜索、播放器
  js/units-a1..b2.js      单元数据（讲解 / 练习 / 测验）
  js/audio-data.js        听力数据（原文 / 译文 / 词汇 / 小题）
  css/style.css           全部样式（不含 @font-face）
  sw.js                   Service Worker 源码（__VERSION__ 占位）

tools/
  build.mjs               打包：压缩 JS/CSS、拆分懒加载块、内嵌字体、生成 sw.js 与 ima 静态页
  build-ima.mjs           ima 单文件静态页渲染器（单元/练习/听力全文内联）
  subset_fonts.py         字体子集化（Fraunces 固定 opsz=48，Manrope 裁字符）
```

## 修改内容后如何重新构建

```bash
cd site
npm install                    # 仅首次：安装 terser、csso
# 改 src/ 下的文件（或 index.html 里的文字 / 首屏占位）
npm run build                  # 生成 assets/css/*、assets/js/*、sw.js、ima/index.html
python tools/subset_fonts.py   # 仅当新增拉丁字符时（需 pip install fonttools brotli）
git add -A && git commit && git push   # 推送到 main 后 GitHub Pages 自动部署
```

> 注意：直接编辑 `assets/` 下的 `app.css`、`fonts.css`、`core.js`、`units-*.js`、`audio-data.js`，或 `sw.js`、`ima/index.html`，下次构建会被覆盖；请改 `src/` 或 `tools/build-ima.mjs`。

## 本地打开

- 直接双击 `index.html` 即可（Chrome / Edge；无需服务器，懒加载块也能正常加载）。
- 或在本目录运行 `python -m http.server 8765`，访问 `http://127.0.0.1:8765/`（此时 Service Worker 生效）。
