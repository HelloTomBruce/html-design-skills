---
name: deck-safety-alert
zh_name: "安全 / 风险红色 Deck"
en_name: "Testing / Safety Alert Deck"
emoji: "⚠️"
description: "红琥珀警示色 + hazard 条纹 + L1/L2/L3 tier 卡片 + 删除线标题"
category: slides
scenario: engineering
aspect_hint: "16:9"
featured: 32
tags: ["safety", "security", "policy", "incident"]
---

【模板: Safety Alert Deck】
【意图】安全 / 风险 / 事故复盘 / red team / policy-as-code 用 deck。
【布局】
- 顶/底 45° 红黑 hazard 条纹
- 红色删除线否定标题
- L1/L2/L3 绿 / 琥珀 / 红 tier 卡片
- 圆点状态 alert box
- policy-yaml 代码块 (红左边框 + bad 关键词高亮)
- 红绿 checklist + 事故堆叠柱状图

【运行时 — 必须自包含内置】
- 静态兜底样式用 `body:not(.js)` 前缀门控; JS 就绪切换为交互翻页 deck; print 全部可见分页。
- 键位契约 (左下角有键位提示, 每个提示必须有真实处理): `→ / PageDown / Space` 下一页 (Shift+Space 上翻), `← / PageUp` 上一页, `Home / End` 首末页, `F` 全屏。
- `.slide` 用 `.is-active / .is-prev` 状态类; `.progress-bar > span` 宽度随页数同步。
- `#N` 深链: 初始加载 + `hashchange` 双通道。
