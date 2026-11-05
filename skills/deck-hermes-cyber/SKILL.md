---
name: deck-hermes-cyber
zh_name: "Cyber Terminal Deck"
en_name: "Hermes Cyber Terminal Deck"
emoji: "🟢"
description: "黑底 + CRT 网格扫描线 + $ 命令行标题 + 薄荷绿大字 + 三档 tag"
category: slides
scenario: engineering
aspect_hint: "16:9"
featured: 30
tags: ["cyber", "terminal", "review", "cli"]
---

【模板: Hermes Cyber Terminal Deck】
【意图】CLI / agent / dev tool 测评 deck (含 trace, diff, benchmark)。
【布局】
- #0a0c10 黑底 + 56px 赛博网格 + CRT 暗角
- 窗口红绿灯 chrome + `$ prompt` 标题
- 薄荷绿 #7ed3a4 大字 + JetBrains Mono
- Stroke-only 柱状图 + blinking 光标
- 琥珀 / 绿 / 红 三档 tag

【运行时 — 必须自包含内置】
- 静态兜底样式用 `body:not(.js)` 前缀门控; JS 就绪切换为交互翻页 deck; print 全部可见分页。
- 键位契约 (左下角有键位提示, 每个提示必须有真实处理): `→ / PageDown / Space` 下一页 (Shift+Space 上翻), `← / PageUp` 上一页, `Home / End` 首末页, `F` 全屏。
- `.slide` 用 `.is-active / .is-prev` 状态类; `.progress-bar > span` 宽度随页数同步。
- `#N` 深链: 初始加载 + `hashchange` 双通道。
