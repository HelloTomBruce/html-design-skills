# HTML Design Skills

**81 个开箱即用的 HTML 设计技能库** — 抽取自 [html-anything](https://github.com/nexu-io/html-anything) 的模板/技能系统核心，做成**独立、零依赖、任何 AI agent 可直接使用**的仓库。

> Markdown 是草稿，HTML 才是人类阅读的格式。每个技能是一个 `SKILL.md` 提示词模板（版式池 + 配色 + 字体 + 组件库 + 硬性约束），驱动 coding agent 把任意内容（Markdown / CSV / JSON / 笔记）渲染成**自包含单文件 HTML**：主题演讲 · 杂志文章 · 简历 · 海报 · 小红书卡 · 推文卡 · Web 原型 · 数据报告 · Hyperframes 视频帧。

## 面向 Agent 使用（推荐入口）

**任何 agent 拿到这个仓库：先读 [AGENTS.md](AGENTS.md)。** 里面有完整的

1. 技能选择指引（配 [INDEX.md](INDEX.md) 全量目录），
2. 每次生成必须遵循的**共享设计指令**全文（单文件 HTML、Tailwind CDN、内容驱动页数、真实数据、CJK 排版规范等），
3. 最终 prompt 的组装公式：`设计指令 + SKILL.md 正文 + 用户内容`。

仅凭 AGENTS.md + 任意一个 `SKILL.md` 即可拼出完整可用的 prompt，**不需要运行任何代码**。

## 仓库结构

```
skills/        81 个技能文件夹（SKILL.md + example.html 视觉参照 + example.md 示例输入）
INDEX.md       自动生成的技能目录（按场景分组，含 tags / 比例 / 推荐 排名）
AGENTS.md      agent 使用指南（内嵌共享设计指令全文）
src/           零运行时依赖 TS 核心：loader / frontmatter / matcher / assemblePrompt
scripts/       INDEX.md 生成器 + 上游同步
cli.ts         CLI（list / show / match / assemble）
```

## 快速开始

```bash
pnpm install
pnpm test            # 34+ 用例，基于真实技能数据跑
pnpm index           # 重新生成 INDEX.md（新增技能后跑）

# CLI（构建后可用 npx html-design-skills）
pnpm build
node dist/cli.js list
node dist/cli.js match resume.md                     # 自动匹配技能 → resume-modern
node dist/cli.js assemble deck-pitch content.md      # 输出最终 prompt
```

编程接口：

```ts
import { listSkills, loadSkill, assemblePrompt, matchTemplate } from "html-design-skills";
```

## 新增 / 修改技能

**加文件夹即注册**，不需要改任何代码：

```
skills/your-skill/
├── SKILL.md      ← frontmatter（name/zh_name/scenario/tags…）+ 中文 prompt 正文
├── example.html  ← 视觉参照（推荐）
└── example.md    ← 示例输入（可选）
```

frontmatter 字段规范见 [AGENTS.md](AGENTS.md)。正文沿用现有技能的四段结构：【模板】【意图】【布局】【设计细节】。改完跑 `pnpm index` 更新目录。

> **注意**：技能正文里的数量词（"挑 6-10 张"）只是短内容的参考下限，页数由共享设计指令中"内容驱动数量"规则接管——宁可多页不可丢信息。

## 与上游 html-anything 的关系

本仓库从 `html-anything` 的 `next/src/lib/templates/`（loader、共享设计指令、场景常量）与 `cli/src/`（matcher、参数化 loader）抽取而来，并做了三处解耦：

- loader 目录参数化（不再 `process.cwd()` 硬编码、不再合并 marketplace 用户技能）；
- 场景常量剥离 i18n 依赖；
- matcher 的 AI 兜底从依赖 CLI `invokeAgent` 改为注入式 `askAgent` 回调。

**后续迭代以本仓库为准。** 若上游 html-anything 新增/更新了技能，可单向拉取：

```bash
pnpm pull            # 增量拉取 skills/*（默认同级 ../html-anything，SKILLS_REPO 可覆盖）
pnpm pull --prune    # 同时删除上游已移除的技能
pnpm index           # 拉完重新生成目录
```

## License

Apache-2.0（见 [LICENSE](LICENSE)）。借鉴自第三方作品的技能（如 [`deck-guizang-editorial`](skills/deck-guizang-editorial/) ← [op7418/guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill)、[`doc-kami-parchment`](skills/doc-kami-parchment/) ← [tw93/kami](https://github.com/tw93/kami)）通过 SKILL.md frontmatter 的 `example_source_url` / `example_source_label` 字段标注出处，正文附 "Inspired by" 注记——新增借鉴类技能时请沿用此署名约定。
