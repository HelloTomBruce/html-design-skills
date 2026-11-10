---
name: html-design-skills
description: 把任意内容（Markdown / 笔记 / CSV / JSON）渲染成自包含单文件 HTML 的模板技能库 + CLI（模板清单见 INDEX.md）。当用户要把内容做成主题演讲/PPT、杂志长文、简历、海报、小红书卡、推文卡、Web 原型、数据报告、Hyperframes 视频帧，或点名某种排版风格（瑞士风、小红书、贵赞墨水等）时使用。通过 html-design-skills CLI 自动匹配模板并组装最终 prompt，agent 按 prompt 输出完整 HTML。
metadata:
  npm: html-design-skills
  keywords: [html, slides, deck, poster, xiaohongshu, resume, 排版, 单文件, agent]
---

# HTML Design Skills

开箱即用的排版模板库。CLI 负责「选模板 + 组装 prompt」，你负责「执行 prompt 输出 HTML」。无需安装、无需 API key——`npx` 直接跑。模板清单见仓库 `INDEX.md`（勿在文档手写计数）。

## 何时使用

用户给出**内容**（Markdown / 笔记 / 会议记录 / 简历数据 / CSV / JSON / 文档），希望得到**排版精美的成品 HTML**时使用：

| 用户想要的产物 | 对应模板类别 |
|---|---|
| 主题演讲 / PPT / 汇报 | deck 类（如 `deck-pitch`、`deck-swiss-international`） |
| 杂志长文 / 深度文章 / 公众号 | article 类（`article-magazine` 是安全默认） |
| 简历 / 个人主页 | resume / personal 类 |
| 海报 / 单页宣传 | poster 类 |
| 小红书图文卡 / 推文卡 | social 类 |
| Web 原型 / 落地页 demo | prototype 类 |
| 数据报告 / 图表页 | data 类 |
| Hyperframes 视频帧 | frame 类 |

**何时不用**：需要 React/Vue 工程化、多文件、真实后端的前端开发任务；要求交付 pptx/docx 等二进制格式的场景（本库只产出 HTML）。

## 前置准备

```bash
npx html-design-skills list   # 能列出技能清单即就绪，无需安装
```

也可全局安装（`npm i -g html-design-skills`）后直接用 `html-design-skills` 命令；所有命令支持 `--dir <path>` 指向自定义技能包。

## 标准工作流（4 步）

### 1. 落盘内容

把用户内容原样写入临时文件（如 `content.md`）。内容是 stdin 时可省略，直接用 `-` 管道。

### 2. 选模板

- **用户点名了风格**（"瑞士风"、"小红书"、"贵赞墨水"、"杂志风"）→ `npx html-design-skills list` 里按名称/tags 找到对应 id；拿不准就翻包内 `INDEX.md`（按场景分类的全量目录）。
- **用户没点名** → 让 CLI 自动匹配（离线关键词+规则评分）：

```bash
npx html-design-skills match content.md
# 输出：article-magazine	杂志文章	confidence 9/10	关键词命中: 杂志, 公众号, 写作 → 杂志文章
cat notes.md | npx html-design-skills match -   # stdin 等价形式
```

置信度 ≤ 6 时说明内容特征不明显，结合内容语义自行从 list 里挑最贴的 id。

### 3. 组装最终 prompt

```bash
npx html-design-skills assemble <id> content.md
```

输出的文本 = **共享设计指令 + 该技能版式/配色/组件库正文 + 用户内容**，是一份完整可执行的工作指令。

### 4. 执行 prompt，输出 HTML

严格按 assemble 输出的指令生成 HTML，保存为 `<name>.html`。关键约束（指令里有全文，此处是速记）：

- **内容驱动数量（最高优先级）**：slide / section / card 数量完全由内容长度与结构决定，完整覆盖每个要点，**不许总结、压缩、丢弃信息**；模板正文里"挑 6-10 张"之类的数字只是短内容参考下限。
- 输出完整 `<!DOCTYPE html>` … `</html>` 文档，纯 HTML 无 markdown 围栏；`<head>` 里引 Tailwind v3 Play CDN + Google Fonts。
- 只用用户真实数据，不编造、不 lorem ipsum。
- 需要视觉校准时可读包内 `skills/<id>/example.html` 作参照。

## 编程接口（可选）

agent 环境支持跑 Node 时也可跳过 CLI：

```ts
import { listSkills, loadSkill, matchTemplate, assemblePrompt } from "html-design-skills";
const prompt = assemblePrompt({ body: loadSkill("./skills", "deck-pitch").body, content, format: "markdown" });
```

## 常见坑

- `match` 是离线评分，不是 AI 理解——结果只作参考，最终选型以内容语义为准。
- `assemble` 的输出**原样作为工作指令执行**，不要自行概括或裁剪，共享设计指令里的硬性约束一条都不能丢。
- 短内容（几段话）可产出单页卡片/海报；长内容（万字报告）应产出几十页 deck——页数永远跟着内容走。
