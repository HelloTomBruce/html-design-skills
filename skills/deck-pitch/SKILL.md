---
name: deck-pitch
zh_name: "投资人 Pitch Deck"
en_name: "Investor Pitch Deck"
emoji: "🚀"
description: "10 页融资 deck, 白底 + 蓝紫渐变 hero, traction 柱状, $X.XM ask"
category: slides
scenario: finance
aspect_hint: "16:9 ×10"
featured: 20
tags: ["pitch", "investor", "seed", "vc"]
---

【模板: Investor Pitch Deck】
【意图】10 页投资人 ready 的 fundraising deck。
【布局】
- Cover (Logo + Tagline + Round/$Ask)
- Problem · Solution · Why Now
- Product (截图占位)
- Market size (TAM/SAM/SOM)
- Traction (柱状图大数字)
- Business model
- Go-to-market
- Team
- Ask: $4.5M-style page
- Thanks / Contact

【运行时 — 必须自包含内置】
- 静态兜底样式用 `body:not(.js)` 前缀门控; JS 就绪切换为交互翻页 deck; print 全部可见分页。
- 键位契约 (左下角有键位提示, 每个提示必须有真实处理): `→ / PageDown / Space` 下一页 (Shift+Space 上翻), `← / PageUp` 上一页, `Home / End` 首末页, `F` 全屏。
- `.slide` 用 `.is-active / .is-prev` 状态类; `.progress-bar > span` 宽度随页数同步。
- `#N` 深链: 初始加载 + `hashchange` 双通道。
