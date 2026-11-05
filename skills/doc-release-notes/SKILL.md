---
name: doc-release-notes
zh_name: "发布说明 / Changelog"
en_name: "Release Notes"
emoji: "🚢"
description: "把研发散装发布素材组织成可检索的版本发布说明: 分类徽章 + 影响式语言 + Breaking 最高视觉权重 + 版本时间轴"
category: doc
scenario: engineering
aspect_hint: "桌面长页"
featured: 9
tags: ["changelog", "release", "发布说明", "更新日志", "版本", "release notes"]
example_id: sample-doc-release-notes
example_name: "Loomwork v2.4.0 · 主题是速度"
example_format: markdown
example_tagline: "跳读者 10 秒定位, 连读者感受动量"
example_desc: "把研发群里的散装发布素材组织成可检索、有节奏的发布说明长页。"
---

【模板: 发布说明 / Release Notes】
【意图】这不是 commit 列表的复制粘贴, 不是技术博客。它是**产品写给用户的更新索引**: 读者主要是来"查找"的——现有用户找自己关心的条目, 观望者看产品节奏, 内部团队当事实源。元目标: **跳读的人 10 秒内定位到关心的条目并理解影响; 连读的人感受到产品的动量和方向。**

【与其他模板的边界 — 不要混用】
- 不是 docs-page: 那是教程/参考文档, 这是按版本组织的变更索引。
- 不是 weekly-update: 那是内部团队同步, 这面向产品用户。
- 不是 blog-post: 不讲故事, 讲影响。

【适合输入】
- 研发群里的散装发布素材、commit 摘要、PR 列表、运维升级说明
- 通常混杂技术黑话; 你要做"翻译"——把实现语言转成用户影响语言

【必须输出的结构】
0. **页头**: 产品名 + 更新日志标题 + 订阅/反馈入口位。
1. **最新版本 Hero**: 大版本号 (Fraunces 大字) + 发布日期 + 一句话主题 (如"这次的主题是速度"); 主题从素材里归纳, 归纳不出就不写, 不要硬编。
2. **⚠️ Breaking Changes 区** (如有, 永远置顶): 整块警示色 (琥珀底 + 左粗边框), 每条含: 什么变了 → 影响谁 → 迁移动作 → 时间节点。这是全场视觉权重最高的区域。
3. **✨ New / 🛠 Improved / 🐛 Fixed / 🗑 Removed 分区**: 每条 = **用户语言标题** (说影响, 如"导出大文件不再超时") + 次级小字技术细节 (如"worker pool 改为流式处理"); 有量化数据的必须给出 (响应 800ms → 120ms)。
4. **历史版本**: 时间倒序, 同结构但视觉降权、密度更高; 版本间隔的日期必须可见——发布节奏本身是信任资产。
5. **页脚**: 完整 commit 列表链接位、自部署用户注意事项 (如运行时版本要求)、反馈入口; 缺失信息标【待补】。

【版面池】
- Git Rail: 左侧黏性 git 提交图谱时间轴 (`$ git log --oneline` 标注 + 节点圆点), 当前版本节点磷光高亮 + 光晕, scroll spy 跟随, 点击跳转。
- Version Hero: 超大等宽版本号 (磷光绿 + text-shadow 光晕) + 日期 + 主题句 + 条目统计。
- Terminal Breaking Block: Breaking 区做成**终端窗口**——红/黄/绿三个窗口钮 + 标题栏 `⚠ BREAKING — 升级前必读` + `● LIVE` 脉冲点, 内文等宽字体, 代码片段 `code.k` 琥珀高亮。
- Entry Panel: 条目为深色面板行, 磷光描边徽章 pill + 影响标题 + mono 次级行 (`diff:` 前缀引出技术细节)。
- Badge Filter: mono 小写过滤器按钮 (`all / new / improved / fixed / removed`), 可点击过滤条目 (本模板唯一允许的真交互——它服务"可检索")。

【设计细节 — 风格签名: 深色工程控制台 / git log】
- 意象: 读者是开发者, 直接说他们的语言——这不是杂志也不是图纸, 是一块被精心排版过的终端屏幕。深色不是装饰, 是"我们和你用同一套工具"的身份信号。
- 配色: 深空底 `#0e1116` (顶部一层极淡青色 radial 光晕), 面板 `#161b22` / `#1c2330`, 线条 `#2d3644`, 正文 `#e6edf3`, 次级 `#8b949e`; 徽章磷光语义色: New `#3fb950` 绿 / Improved `#58a6ff` 青 / Fixed `#bc8cff` 紫 / Removed `#6e7681` 灰 / Breaking `#f0883e` 琥珀 (GitHub Dark 色系——开发者每天看的就是它)。
- 字体: 全文档以 `JetBrains Mono` 等宽为主 (版本号 / 徽章 / 过滤器 / 次级细节 / 页头提示符), 中文正文 `Noto Sans SC`。页头是终端提示符造型: `$ loomwork release --latest` + 闪烁光标。
- 徽章一律"磷光描边"式: 10% 透明度同色底 + 40% 透明度同色描边 + 同色文字, 不用实色填充——像终端里的语法高亮而非按钮。
- 8px 基线; 条目密度高于其他文档类模板 (这是索引不是散文)。
- 动效: 沿用库标准 (body.js 兜底 / reduced-motion / print 终态), 单次触发; **日志流语言**——快、齐、利落, 像终端输出:
  - 条目小步快滚入场 (translateY(12px), 0.3s, 无漂移), 逐条 60ms 级联, 像 log 逐行滚出。
  - Git Rail 当前版本节点磷光高亮 + box-shadow 光晕, scroll spy 跟随。
  - Breaking 终端窗口入场时 `● LIVE` 点单次脉冲两次, 之后静止。
  - 页头提示符光标 (cursor) 持续闪烁——本模板唯一允许的循环动效, 因为它就是"终端活着"的隐喻。
- 打印: A4; 深色转白底黑字, 面板转白底细灰边, 徽章保留 print-color-adjust, 隐藏时间轴与过滤器, 过滤状态还原为全部显示。

【内容真实性 — 高压线】
- 绝不编造版本号、日期、性能数字、迁移条款。缺失标【待补】。
- 性能数据必须来自输入素材 (如"响应 800ms → 120ms"), 不得估算。
- Breaking change 的迁移动作与时间节点必须与输入一致; 输入没说清就标【待补: 迁移指引】, 不许编。
- 中英文之间留半角空格。

【硬性禁止】
- 不要把 commit message 原文当条目 ("fix: resolve race condition" 必须翻译成用户影响)。
- 不要"修复了一些已知问题"式空泛条目——没有具体内容的条目删掉, 并在 Evidence gaps 注明。
- 不要把 Breaking change 混在普通条目里或弱化其视觉。
- 不要做成 dashboard / deck; 它是可检索的文档长页。
