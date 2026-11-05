---
name: deck-presenter-mode
zh_name: "演讲者模式 Deck"
en_name: "Presenter Mode Deck"
emoji: "🎤"
description: "tokyo-night 默认主题, T 切换 5 主题, S 打开提词器 popup"
category: slides
scenario: engineering
aspect_hint: "16:9"
featured: 26
tags: ["presenter", "notes", "提词", "teleprompter"]
---

【模板: Presenter Mode Deck】
【意图】怕忘词的演讲者专用 deck, 含逐字稿 notes 与 popup teleprompter。
【布局】
- 每页 + `<aside class="notes">` 150-300 字稿
- 右下小 toolbar: T 切主题 / S 打开 popup
- Popup: CURRENT / NEXT / SCRIPT / TIMER 四张磁吸卡
【设计细节】
- 默认 tokyo-night; 共 5 套主题 (含 light)

【运行时 — 必须自包含内置, 不依赖外部 runtime.js】
- 静态兜底样式用 `body:not(.js)` 前缀门控; JS 就绪切换为交互 deck; print 全部可见分页。
- 键位契约 (每个提示的键都必须有真实处理): `← → / Space / PageUp / PageDown` 翻页, `Home / End` 首末, `S` 演讲者视图 (底部 `.notes-overlay`: 当前页码/标题 + ⏱ 计时器 + 当前页 `.notes` 逐字稿), `T` 循环切换 5 套主题 (JS 内联 token 覆写 `:root` 变量, 主题名 toast 提示 1.4s), `F` 全屏, `O` 总览网格 (`.overview` + 动态生成 `.thumb`, 点击跳页), `R` 重置计时器。
- `#N` 深链: 初始加载 + `hashchange` 双通道。
- 主题 token 集: tokyo-night (内联默认) / dracula / catppuccin-mocha / nord / corporate-clean (light), 每套覆写 `--bg --surface --text-1..3 --accent..3 --good --warn --bad --grad --shadow` 等 :root 变量。
