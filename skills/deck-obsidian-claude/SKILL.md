---
name: deck-obsidian-claude
zh_name: "GitHub Dark 紫渐变 Deck"
en_name: "Obsidian Claude Gradient Deck"
emoji: "🌃"
description: "GitHub-dark + 紫蓝环境光 + 三色渐变标题 + GitHub 风代码"
category: slides
scenario: engineering
aspect_hint: "16:9"
featured: 31
tags: ["github", "dark", "purple", "mcp", "agent"]
---

【模板: Obsidian Claude Gradient Deck】
【意图】类 GitHub Blog / Linear Changelog 的开发者教程 deck。
【布局】
- GitHub-dark #0d1117 + 紫蓝 radial 环境光 + 60px 网格 mask
- 居中布局 + 紫色 pill tag
- 三色渐变标题 (#a855f7→#60a5fa→#34d399)
- GitHub 风代码 palette + 紫色左边框高亮块

【运行时 — 必须自包含内置】
- 静态兜底样式用 `body:not(.js)` 前缀门控; JS 就绪切换为交互翻页 deck; print 全部可见分页。
- 键位契约 (左下角有键位提示, 每个提示必须有真实处理): `→ / PageDown / Space` 下一页 (Shift+Space 上翻), `← / PageUp` 上一页, `Home / End` 首末页, `F` 全屏。
- `.slide` 用 `.is-active / .is-prev` 状态类; `.progress-bar > span` 宽度随页数同步。
- `#N` 深链: 初始加载 + `hashchange` 双通道。
