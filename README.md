# HTML Design Skills

**开箱即用的 HTML 设计技能库** — 抽取自 [html-anything](https://github.com/nexu-io/html-anything) 的模板/技能系统核心，做成**独立、零依赖、任何 AI agent 可直接使用**的仓库。

> **Markdown 是草稿，HTML 才是人类阅读的格式。**
> 每个技能是一个 `SKILL.md` 提示词模板（版式池 + 配色 + 字体 + 组件库 + 硬性约束），驱动 coding agent 把任意内容（Markdown / CSV / JSON / 笔记）渲染成**自包含单文件 HTML**——双击即开，无需构建、无需 API key，agent 本身就是执行引擎。

模板数量与完整清单以 [INDEX.md](INDEX.md) 为准（自动生成，文档各处勿手写计数）。

## 效果预览

以下均为仓库内 `example.html` 的真实渲染截图，点击图片可直接打开对应模板的完整视觉参照。

**演示文稿 Slides**

| | |
|---|---|
| <a href="skills/deck-guizang-editorial/example.html"><img src="docs/images/deck-guizang-editorial.png" width="480" alt="deck-guizang-editorial"/></a><br><sub><b>deck-guizang-editorial</b> · 贵赞编辑墨水 Deck</sub> | <a href="skills/deck-swiss-international/example.html"><img src="docs/images/deck-swiss-international.png" width="480" alt="deck-swiss-international"/></a><br><sub><b>deck-swiss-international</b> · 瑞士国际主义 Deck</sub> |

**长文与报告**

| | |
|---|---|
| <a href="skills/article-magazine/example.html"><img src="docs/images/article-magazine.png" width="480" alt="article-magazine"/></a><br><sub><b>article-magazine</b> · 杂志长文</sub> | <a href="skills/data-report/example.html"><img src="docs/images/data-report.png" width="480" alt="data-report"/></a><br><sub><b>data-report</b> · 数据周报</sub> |

**卡片与海报**

| | |
|---|---|
| <a href="skills/card-xiaohongshu/example.html"><img src="docs/images/card-xiaohongshu.png" width="480" alt="card-xiaohongshu"/></a><br><sub><b>card-xiaohongshu</b> · 小红书图文卡</sub> | <a href="skills/poster-hero/example.html"><img src="docs/images/poster-hero.png" width="480" alt="poster-hero"/></a><br><sub><b>poster-hero</b> · 活动海报</sub> |

**原型与个人**

| | |
|---|---|
| <a href="skills/web-proto-brutalist/example.html"><img src="docs/images/web-proto-brutalist.png" width="480" alt="web-proto-brutalist"/></a><br><sub><b>web-proto-brutalist</b> · Brutalist Web 原型</sub> | <a href="skills/resume-modern/example.html"><img src="docs/images/resume-modern.png" width="480" alt="resume-modern"/></a><br><sub><b>resume-modern</b> · 现代简历</sub> |

以上只是冰山一角——全量模板（Keynote 风格 Deck · 杂志文章 · 简历 · 海报 · 小红书/推文卡 · Web 原型 · 数据大屏 · Hyperframes 视频帧……）见 [INDEX.md](INDEX.md)。

## 为什么是这个仓库

- **Agent-first**：不需要运行任何代码——`AGENTS.md` + 任意一个 `SKILL.md` 即可拼出完整可用的 prompt，任何 coding agent 都是执行引擎。
- **每个模板是一份"设计决策"而非皮肤**：版式池、配色、字体、组件库、硬性约束全部内置，并配有 `example.html` 视觉参照校准输出质量。
- **零依赖、离线可用**：模板匹配用离线关键词 + 规则评分完成，AI 兜底为可选的注入式回调。
- **质量有门禁**：共享设计指令强制"内容驱动页数、真实数据、自包含单文件"，`prepublishOnly` 拦截目录漂移。

## 安装

```bash
# 全局 CLI（发布到 npm 后）
npm i -g html-design-skills

# 或不发布，直接把本仓库链接为全局命令（改代码即时生效）
cd html-design-skills && npm link

# 或作为库引入
npm i html-design-skills
```

## 面向 Agent 使用（推荐入口）

**任何 agent 拿到这个仓库：先读 [AGENTS.md](AGENTS.md)。** 里面有完整的

1. 技能选择指引（配 [INDEX.md](INDEX.md) 全量目录），
2. 每次生成必须遵循的**共享设计指令**全文（单文件 HTML、Tailwind CDN、内容驱动页数、真实数据、CJK 排版规范等），
3. 最终 prompt 的组装公式：`设计指令 + SKILL.md 正文 + 用户内容`。

仅凭 AGENTS.md + 任意一个 `SKILL.md` 即可拼出完整可用的 prompt，**不需要运行任何代码**。

### 作为可安装的 Agent Skill

本仓库自带一个 agent skills 格式的包装技能 [`agent-skill/SKILL.md`](agent-skill/SKILL.md)（随 npm 包分发），教会 agent **何时、如何**使用本 CLI（npx 免安装 → `match` 选模板 → `assemble` 组装 prompt → 输出单文件 HTML）。一条命令安装（内容比对幂等：已装且相同则跳过）：

```bash
npx html-design-skills install-skill                    # 默认装到 ~/.agents/skills
npx html-design-skills install-skill ~/.claude/skills   # 或任何 agent 技能目录
```

装好后 agent 在收到"把这份内容做成 PPT / 海报 / 小红书卡"类需求时会自动触发该技能。

## CLI 用法

```bash
html-design-skills list                        # 列出全部技能（id / 名称 / 场景 / tags）
html-design-skills show deck-pitch             # 打印某技能的 prompt 正文
html-design-skills match resume.md             # 按内容自动匹配技能（离线关键词+规则评分）
cat notes.md | html-design-skills match -      # stdin 管道
html-design-skills assemble deck-pitch content.md > prompt.txt   # 输出最终 agent prompt
html-design-skills install-skill               # 安装 agent 包装技能到 ~/.agents/skills（幂等）
html-design-skills install-skill ~/.claude/skills   # 装到其他 agent 技能目录
```

所有命令支持 `--dir <path>` 指向其他技能包；`assemble` 支持 `--format <fmt>`（默认 markdown）。开发期可直接 `node dist/cli.js`（先 `pnpm build`）或 `npx tsx src/cli.ts`。

## 编程接口

```ts
import { listSkills, loadSkill, assemblePrompt, matchTemplate } from "html-design-skills";

const skills = listSkills("./skills");               // SkillMeta[]
const skill  = loadSkill("./skills", "deck-pitch");  // body + examples
const prompt = assemblePrompt({ body: skill.body, content: userText, format: "markdown" });
const pick   = await matchTemplate(userText, skills); // 离线匹配；传 { askAgent } 启用 AI 兜底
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

## 测试

```bash
pnpm typecheck     # 严格模式 tsc --noEmit
pnpm test          # 用例：frontmatter / shared / install / loader（跑真实技能数据）/ matcher / assemblePrompt
pnpm build         # 产物 dist/ + bin
pnpm index && git diff --exit-code INDEX.md   # 目录漂移检测：改了技能忘跑 index 会拦下
pnpm pull          # 上游同步幂等性：无变更时应报告 unchanged 且 git 干净
```

端到端验证：`assemble <id> <file>` 生成的 prompt 丢给任意真 agent，检查产出 HTML——`<!DOCTYPE html>` 开头 / 无 markdown 围栏 / Tailwind CDN / 页数覆盖全部内容段 / 使用真实数据 / 与 `example.html` 风格对照。

## 发布（维护者）

`npm publish` 前会自动过 `prepublishOnly` 门禁（typecheck + 测试 + 构建 + INDEX.md 一致性）。包内含 `skills/` 与 `dist/`，全局安装后 CLI 自带全部技能、无需额外下载。

## 与上游 html-anything 的关系

本仓库从 `html-anything` 的 `next/src/lib/templates/`（loader、共享设计指令、场景常量）与 `cli/src/`（matcher、参数化 loader）抽取而来，并做了三处解耦：

- loader 目录参数化（不再 `process.cwd()` 硬编码、不再合并 marketplace 用户技能）；
- 场景常量剥离 i18n 依赖；
- matcher 的 AI 兜底从依赖 CLI `invokeAgent` 改为注入式 `askAgent` 回调。

**后续迭代以本仓库为准。** 若上游 html-anything 新增/更新了技能，可单向拉取（逐字节比对，只重写有变更的文件夹）：

```bash
pnpm pull            # 增量拉取 skills/*（默认同级 ../html-anything，SKILLS_REPO 可覆盖）
pnpm pull --prune    # 同时删除上游已移除的技能
pnpm index           # 拉完重新生成目录
```

## License

Apache-2.0（见 [LICENSE](LICENSE)）。借鉴自第三方作品的技能（如 [`deck-guizang-editorial`](skills/deck-guizang-editorial/) ← [op7418/guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill)、[`doc-kami-parchment`](skills/doc-kami-parchment/) ← [tw93/kami](https://github.com/tw93/kami)）通过 SKILL.md frontmatter 的 `example_source_url` / `example_source_label` 字段标注出处，正文附 "Inspired by" 注记——新增借鉴类技能时请沿用此署名约定。
