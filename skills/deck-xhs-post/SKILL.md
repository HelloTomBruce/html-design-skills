---
name: deck-xhs-post
zh_name: "小红书图文 Deck"
en_name: "Xiaohongshu Post Deck"
emoji: "🎀"
description: "9 页 3:4 竖版图文, 暖 pastel + 虚线 sticker 卡片"
category: slides
scenario: marketing
aspect_hint: "810×1080 ×9"
featured: 24
tags: ["xhs", "instagram", "carousel"]
---

【模板: 小红书 / Instagram Carousel】
【意图】发小红书 / IG carousel 的 9 页 3:4 竖版图文。
【布局】
- Cover + N 个 content 页 + 收尾 CTA (N 由【用户内容】决定, 完整覆盖每个要点; 短内容 7 页起步, 长内容应更多, 受小红书平台单帖图片数约束建议总数 ≤ 18)
- 暖色 pastel 背景
- 虚线 sticker 卡片 + 底部页码 dots

【运行时 — 必须自包含内置】
- 静态兜底样式用 `body:not(.js)` 前缀门控; JS 就绪切换为滑动卡片 deck。
- 键位契约: `→ / Space / PageDown` 下一页, `← / PageUp` 上一页, `Home / End` 首末页。
- 触摸: 左滑下一页 (对应卡面"← 左滑 查看"提示), 右滑上一页, 阈值 48px 且 |dx|>|dy|。
- 顶部动态进度点 (当前页拉长 + accent 高亮); `#N` 深链 (初始加载 + hashchange)。
- 每一个画在 UI 上的导航提示都必须有对应的真实处理。
