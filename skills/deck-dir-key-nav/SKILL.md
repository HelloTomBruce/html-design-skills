---
name: deck-dir-key-nav
zh_name: "极简方向键 Keynote"
en_name: "Dir-Key Nav Minimal Deck"
emoji: "▶︎"
description: "8 页单色背景, 160px display + 4px accent + Mono 箭头列表"
category: slides
scenario: personal
aspect_hint: "16:9"
featured: 34
tags: ["minimal", "kbd", "monocolor"]
---

【模板: 极简方向键 Keynote】
【意图】“有话要说但没什么可看” 的极简 keynote。
【布局】
- 页数由【用户内容】决定 (短内容 8 页起步, 长内容应更多); 每页单色背景, 从下列调色板里循环选取 (靛 / 奶 / 绛 / 翠 / 灰 / 紫 / 白 / 炭), 同色可复用
- 160px display 标题 + 4px 短粗 accent 线
- 箭头 → 前缀的 Mono 列表
- 左下 ← → kbd 提示 + 右下页码

【运行时 — 必须内置, 不依赖外部 runtime.js】
- 页面结构: `.deck` 容器 + `.slide` 节点; 当前页 `.is-active`, 已过页 `.is-prev` (左移 30px), 未到页右移 30px 淡出。
- **静态兜底**: 无 JS 时所有 slide 纵向堆叠为可滚动长页 (兜底样式必须用 `body:not(.js)` 前缀门控——JS 就绪即切换为交互 deck 模式); `@media print` 全部可见分页。
- **键盘导航** (自包含 `<script>`): `→ / PageDown / Space` 下一页, `← / PageUp` 上一页, `Shift+Space` 上翻, `Home / End` 首末页, `F` 全屏切换; 已处理按键 preventDefault 防页面滚动。
- 深链: `#N` 定位到第 N 页, 切页时 `history.replaceState` 同步 hash。
- UI 中画出的每一个键位提示 (kbd) 都必须有对应的真实按键处理——不许出现无功能的按键提示。
