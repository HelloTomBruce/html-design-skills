---
name: deck-tech-sharing
zh_name: "技术分享 Deck"
en_name: "Tech Sharing Deck"
emoji: "💻"
description: "GitHub-dark + JetBrains Mono + 终端代码块, 含 agenda + Q&A"
category: slides
scenario: engineering
aspect_hint: "16:9"
featured: 22
tags: ["tech talk", "conference", "engineering"]
---

【模板: Tech Sharing Deck】
【意图】工程内部分享 / 会议 talk 的 deck。
【布局】
- Cover (议题 + 讲者 + handle)
- Agenda 页
- 正文页若干 (代码块 + 关键观点)
- Demo 页 (terminal 截图)
- Q&A 页
【设计细节】
- GitHub-dark 配色 + JetBrains Mono

【运行时 — 必须自包含内置】
- 静态兜底样式用 `body:not(.js)` 前缀门控; JS 就绪切换为交互翻页 deck; print 全部可见分页。
- 键位契约 (左下角有键位提示, 每个提示必须有真实处理): `→ / PageDown / Space` 下一页 (Shift+Space 上翻), `← / PageUp` 上一页, `Home / End` 首末页, `F` 全屏。
- `.slide` 用 `.is-active / .is-prev` 状态类; `.progress-bar > span` 宽度随页数同步。
- `#N` 深链: 初始加载 + `hashchange` 双通道。
