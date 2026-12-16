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

## 技术说明

- 纯静态站点：HTML + CSS + 原生 JavaScript，hash 路由，无构建步骤、无外部依赖。
- 所有 41 段 MP3 放在 `assets/audio/track01.mp3 … track41.mp3`，由底部全局单例播放器统一播放（播放 / 暂停、进度条、0.75–1.5 倍速，切换页面不断播）。
- 字体 Fraunces / Manrope 以 base64 内嵌在 `assets/css/fonts.css`，因此直接双击 `index.html` 也能完整显示。
- 适配桌面端与移动端（窄屏为抽屉导航 + 底部标签栏），支持 `prefers-reduced-motion`。

## 目录结构

```
index.html               页面外壳（侧边栏、顶栏、视图容器、播放器、搜索弹窗）
favicon.svg
assets/
  css/style.css          全部样式与响应式断点
  css/fonts.css          内嵌字体
  js/audio-data.js       41 段听力数据（原文、译文、词汇、小题）
  js/units-a1.js         单元 1–5
  js/units-a2.js         单元 6–15
  js/units-b1.js         单元 16–25
  js/units-b2.js         单元 26–34
  js/app.js              路由、渲染、练习判分、测验引擎、搜索、播放器
  audio/track01–41.mp3   配套音频
```

## 本地打开

- 直接双击 `index.html` 即可（推荐 Chrome / Edge）。
- 或在本目录运行 `python -m http.server 8765`，访问 `http://127.0.0.1:8765/`。
