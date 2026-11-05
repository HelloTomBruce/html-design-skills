---
name: deck-course-module
zh_name: "课程 / 培训 Deck"
en_name: "Course Module Deck"
emoji: "🎓"
description: "暖纸背景 + Playfair, 左侧学习目标常驻, 含 MCQ 自测页"
category: slides
scenario: education
aspect_hint: "16:9"
featured: 25
tags: ["course", "workshop", "training", "教学"]
---

【模板: 课程 / 培训模块 Deck】
【意图】教学 / workshop 用 deck, 持续显示学习目标。
【布局】
- Cover (模块名 + 讲师)
- Learning objectives 列表 (左侧持续显示)
- 正文页 (concept + 例子)
- MCQ 自测页
- Wrap-up + 下一模块预告
【设计细节】
- warm paper bg + Playfair serif

【运行时 — 必须自包含内置】
- 静态兜底样式用 `body:not(.js)` 前缀门控; JS 就绪切换为交互翻页 deck; print 全部可见分页。
- 键位契约 (左下角有键位提示, 每个提示必须有真实处理): `→ / PageDown / Space` 下一页 (Shift+Space 上翻), `← / PageUp` 上一页, `Home / End` 首末页, `F` 全屏。
- `.slide` 用 `.is-active / .is-prev` 状态类; `.progress-bar > span` 宽度随页数同步。
- `#N` 深链: 初始加载 + `hashchange` 双通道。
