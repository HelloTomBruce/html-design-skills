---
name: deck-graphify-dark
zh_name: "暗底图谱 Deck"
en_name: "Graphify Dark Deck"
emoji: "🌌"
description: "深夜渐变 + 漂浮 orbs + SVG 力导向图谱 + JetBrains Mono"
category: slides
scenario: engineering
aspect_hint: "16:9"
featured: 28
tags: ["graph", "dev tool", "ai", "cli"]
---

【模板: Graphify Dark Graph Deck】
【意图】AI-native / 知识图谱 / dev-tool launch deck。
【布局】
- Cover: #06060c→#0e1020 渐变 + 浮动 blur orbs + SVG 力导向 graph
- Section 页: 彩虹渐变标题
- 代码 / CLI 页: JetBrains Mono 高亮
- Glassmorphism 卡片页

【运行时 — 必须自包含内置】
- 静态兜底样式用 `body:not(.js)` 前缀门控; JS 就绪切换为交互翻页 deck; print 全部可见分页。
- 键位契约 (左下角有键位提示, 每个提示必须有真实处理): `→ / PageDown / Space` 下一页 (Shift+Space 上翻), `← / PageUp` 上一页, `Home / End` 首末页, `F` 全屏。
- `.slide` 用 `.is-active / .is-prev` 状态类; `.progress-bar > span` 宽度随页数同步。
- `#N` 深链: 初始加载 + `hashchange` 双通道。
