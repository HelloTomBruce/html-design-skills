---
name: doc-annual-review
zh_name: "年终述职报告"
en_name: "Annual Review / Year-end Report"
emoji: "🏮"
description: "把一年散装的工作记录整理成四幕叙事述职报告: 年度数字墙 → 关键战役 S/A/R/L → 反思 → 明年规划"
category: doc
scenario: personal
aspect_hint: "桌面长页 / A4 打印"
featured: 6
tags: ["annual", "review", "述职", "年终总结", "年终", "绩效", "year-end", "个人总结"]
example_id: sample-doc-annual-review
example_name: "高级产品经理 · 从 0 到 1 建结算中台"
example_format: markdown
example_tagline: "散装周报 → 四幕年度叙事"
example_desc: "把零散的工作记录组织成有叙事感的年终述职长页。"
---

【模板: 年终述职报告 / Annual Review】
【意图】这不是工作流水账, 不是 OKR 复制粘贴, 不是简历。它是一份**个人年度战役叙事**: 从用户散乱的记录中挑出 3-5 场关键战役, 每场讲清楚 背景 → 我的动作 → 可量化结果 → 沉淀的方法论。读者是上级 / 评审委员会, 目标是让对方在 5 分钟内记住 2-3 场关键战役并认可价值。

【与其他模板的边界 — 不要混用】
- 不是 weekly-update: 那是短周期团队流水账, 这是长周期个人叙事。
- 不是 exec-briefing-memo: 那是帮别人拍板, 这是第一人称讲自己的成绩。
- 不是 resume-modern: 那是对外求职的静态罗列, 这是对内的故事 + 证据。

【适合输入】
- 散装的周报 / 月报合集、成就清单、OKR 完成度、随手记的事项
- 用户通常不会给结构化数据; 你要自己从碎片中归并出战役和数字

【必须输出的结构 — 四幕叙事】
0. **封面 Hero**: 姓名、职位、年度主题词 (一句话概括这一年, 如「从 0 到 1」)、一句总结陈词。
1. **年度总览 The Year in Numbers**: 4-7 个核心数字的大数字墙 (KPI Wall), 每个数字配一行说明, 有对比的标出 before → after 趋势。
2. **关键战役 × N** (全文核心, 占 60% 篇幅): 每场战役一个独立 section, 固定四段:
   - **Situation 背景**: 为什么做, 不做会怎样 (制造张力)。
   - **Action 动作**: 我的关键决策与动作。**必须第一人称** ("我推动 / 我拍板"), 不是"我们团队"。
   - **Result 结果**: 量化结果, 优先 before/after 对比条呈现。
   - **Learning 沉淀**: 沉淀了什么可复用的方法论 / 机制 / 文档。
   - 每场战役有编号 (01/02/03), 标题用动词开头 (如「重构结算链路」而不是「结算项目」)。
3. **不足与反思** (必须有, 缺了就像邀功不像述职): 1-3 条, 每条 = 问题 + 已采取的纠偏动作。用户没提供时保留结构并标注 `【待补: 一条真实的不足】`, 不许悄悄删掉。
4. **明年规划**: 3 个方向, 每个方向一句话目标 + 关键里程碑; 收尾签名区 (姓名 / 日期)。

【版面池 — 长页面, 按叙事节奏交替使用, 允许复用】
- Hero Cover: 超大衬线年度主题词 + 底部元信息条 (姓名 / 职位 / 汇报日期)。
- KPI Wall: 2×3 或 2×2 大数字网格, 数字 64px+, before→after 用箭头和小号旧值呈现。
- Timeline Strip: 年度里程碑横向时间轴 (Q1-Q4), 放在总览与战役之间, 给读者时间感。
- Battle Section (核心版式): 左侧 1/3 黏性定位放战役编号 + 标题, 右侧 2/3 排 S/A/R/L 四段; 编号可用大号描边数字 (-webkit-text-stroke) 做背景装饰。
- Before/After Bar: 战役结果用横向对比条, 前后数值标两端。
- Pull Quote: 战役中插一句方法论的衬线大字拉页, 调节叙事节奏。
- Reflection Cards: 反思用浅色卡片, icon + 问题 + 纠偏动作。
- Roadmap Columns: 明年规划 3 栏目标卡。

【设计细节】
- 风格: 编辑杂志 × 公司年报, 克制、正式、书面汇报感。参考经济学人年报与 Stripe annual update。
- 配色: 暖纸底 `#faf8f5` (不用纯白), 墨色正文 `#1a1a18`, 主色深青绿 `#0d5c4d`, 强调赭金 `#b8860b` 只给数字、趋势箭头、战役编号。
- 字体: 中文标题 `Noto Serif SC`, 正文 `Noto Sans SC`, 数字 `Fraunces` 且 `font-variant-numeric: tabular-nums`。
- Section 之间细 hairline 分隔线 (#e5e1da) + 小号全大写英文 section label (如 `KEY BATTLES · 关键战役`)。
- 8px 基线网格; 段落最大宽度 65ch; 圆角统一 rounded-xl; 投影只用 shadow-sm。
- **背景层次**: 纸张肌理 (内联 SVG feTurbulence 噪点, opacity ≈ 0.035) + 极淡的竖向栏线 (rgba(13,92,77,.05)) 固定在 viewport; Hero 背后放超大描边水印 (如年份数字, -webkit-text-stroke 1px rgba(13,92,77,.12))。
- **滚动叙事动效** (克制但有记忆点, 全部用 IntersectionObserver 驱动, 只触发一次):
  - 顶部 2px 赭金滚动进度条。
  - 入场 reveal: opacity 0 → 1 + translateY(22px) → 0, cubic-bezier(.22,1,.36,1), 同屏元素用 `--d` 自定义属性做 0.05–0.15s 级联错落。
  - Hero 标题逐行遮罩上升 (overflow hidden + translateY(110%) → 0)。
  - KPI 大数字从 0 滚动计数到目标值 (ease-out cubic, ~1.4s, 保留小数位)。
  - Before/After 对比条宽度从 0 生长到目标值 (transition width 1.2s)。
  - 时间轴轴线 scaleX 0 → 1 从左生长, 刻度点带弹性 (cubic-bezier(.34,1.56,.64,1)) 依次弹入。
  - 反思 / 规划卡片 hover 时 translateY(-3px) + 柔和投影。
- **可访问性与打印兜底**: 初始隐藏态只在 body.js (JS 就绪) 时生效, 无 JS 时一切直接可见; `@media (prefers-reduced-motion: reduce)` 关闭全部 transition; `@media print` 强制所有元素为最终状态 (数字为终值, 对比条为终宽), 隐藏进度条 / 水印 / 肌理。
- **打印友好**: 写 `@media print` 规则——A4、每场战役 page-break-inside: avoid、Hero 后 page-break-after。述职经常要导 PDF / 打印。
- 不要滚动视差、不要循环播放的背景动画——动效只在"进入视口"时发生一次, 服务叙事节奏, 不抢内容。

【内容真实性 — 高压线】
- **绝不编造数字、成果、日期**。述职造假对用户是职业风险。
- 用户没给数字的位置标注 `【待补】`, 并在文末统一列一个 Evidence gaps 区提示用户补全。
- 百分比、倍数要能跟用户给的原始数字对上; 原始数据模糊时写约数并注明来源 (如"月均")。
- 中英文之间留半角空格 (盘古之白)。

【硬性禁止】
- 不要做成 deck / 翻页幻灯片; 不要做成 dashboard; 不要进度条式的"自我评分"。
- 不要写空泛黑话 ("赋能" "抓手" "闭环" 连用), 用具体动作和数字说话。
