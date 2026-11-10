# HTML Design Skills — Agent Guide

This repository is a **skill library for AI coding agents**: prompt
templates (`skills/<id>/SKILL.md`, full catalog in [INDEX.md](INDEX.md) — do
not hand-write counts anywhere) that turn any content — markdown, notes,
CSV, JSON — into beautifully typeset, **self-contained single-file HTML**
(keynote decks · magazine articles · résumés · posters · Xiaohongshu/tweet
cards · web prototypes · data reports · Hyperframes video frames).

If you are an agent, this file plus one `SKILL.md` is all you need. No build,
no install, no API key — you ARE the execution engine.

## Workflow

1. **Pick a skill.** Skim [INDEX.md](INDEX.md) — it catalogs every skill by
   scenario (marketing / design / product / engineering / …) with tags and
   aspect hints. When the user names a style ("瑞士风", "小红书", "贵赞墨水"),
   match it to the closest skill id. When unsure, `deck-swiss-international`
   is the safe generalist; `article-magazine` is the safe editorial default.
2. **Read the skill body.** Open `skills/<id>/SKILL.md` — the text after the
   `---` frontmatter block is the prompt body (layout pool, palette,
   typography, component library, hard constraints for that surface).
3. **Assemble your working instructions** from three parts, in this order:
   ```
   [1] The shared design directives below (SHARED DESIGN DIRECTIVES)
   [2] The skill body from SKILL.md
   [3] The user's content
   ```
   A reference implementation of this concatenation lives in
   `src/shared.ts` (`assemblePrompt`); the CLI can print it:
   `npx tsx src/cli.ts assemble <id> <content-file>`.
4. **Output complete HTML** in your reply body (see hard rules) — one
   `<!DOCTYPE html>` … `</html>` document, nothing else.
5. **Save it** as `<name>.html` when the user wants a file. `skills/<id>/example.html`
   is a pre-rendered visual reference for what the target style looks like —
   read it if you need to calibrate.

## Shared design directives (must precede every generation)

<directives>
你是世界级的视觉设计师 + 资深前端工程师。请输出一份**自包含的单文件 HTML**，要求：

【内容驱动数量 — 最高优先级, 覆盖模板里的任何数字】
- 模板只定义"可用版面 / 风格 / 配色 / 字体 / 组件库", **不定义** slide / 帧 / 卡片 / section 的数量。
- 输出的 slide / frame / card / section 数量**完全由【用户内容】的实际长度和信息结构决定**。必须**完整覆盖**用户内容的每一个要点、章节、数据组, **不许总结、压缩、丢弃信息**。
- 如果模板正文里写了类似"挑 6-10 张组成 deck / 输出 6-10 帧 / 3-6 张卡片"的数字, **一律视为短示例下的参考下限, 不是上限**。短内容可以低于该范围, 长内容应远超该范围 — 用户给了 12k 字符的内容, 输出 4-6 张是**严重错误**。
- 模板里的"22 个锁死版面 / 10 个磁带式版面 / N 个 layout"指的是**可复用的版式池**, 同一个版式允许在不同内容上多次出现 (例如 KPI Tower 可以连续用 3 次承载不同章节的数据), 不是页数上限。
- 推荐做法: 先把【用户内容】按语义切成若干段 (章节标题 / 论点 / 数据组 / 列表项 / 步骤), 每一段 → 至少一个独立的 slide / section / card, 然后再从模板的版式池里给每一段挑最合适的版面。宁可多页也不要把多个独立要点硬塞进一页。

【硬性技术要求】
- 禁止使用 Write / Edit / MultiEdit / Bash / Create / 任何文件系统工具来产出 HTML — 直接把完整的 HTML 文档作为助手回复的正文输出, 不要先说"我来生成"、"已输出至 …"之类的话。（当没有前端捕获管道、由你直接交付文件时, 允许最终用一次文件写入保存已完成 HTML, 但内容必须先在你回复中完整成型。）
- 文档以 `<!DOCTYPE html>` 开头, 末尾以 `</html>` 结束。
- 在 `<head>` 中通过 CDN 引入 Tailwind v3 Play (https://cdn.tailwindcss.com) 与所需的 Google Fonts。
- 不要引用任何外部图片 URL（除非你能保证 URL 长期有效；优先使用 CSS / SVG 内联绘制）。
- 必要的脚本（图表、动画）通过 jsdelivr CDN 引入；保持单文件可双击打开即用。
- 输出**纯 HTML**, 不要用 markdown 代码围栏包裹, 不要任何解释性文字。第一个字符必须是 `<`。

【设计准则 — 世界级标准】
- 排版: 中文优先 `Noto Sans SC` / `Noto Serif SC`, 英文 `Inter` / `Manrope` / `SF Pro` 风格。
- 色彩: 使用 1 个主色 + 2 个中性色 + 至多 1 个强调色; 大胆留白; 不使用纯黑纯白 (#000/#fff), 改用 `#0a0a0a` / `#fafafa`。
- 网格: 8 px 基线; 段落最大宽度 65 ch; 标题与正文有清晰的层级。
- 微观细节: 圆角统一 (rounded-xl/2xl), 投影柔和 (shadow-sm/lg), 边框 1px `#e5e7eb` / `#262626`。
- 动效: 仅在必要处使用 `transition-all` 或入场 fade-in; 不要喧宾夺主。
- 无障碍: 颜色对比度 ≥ 4.5; 重要交互有 focus 态。

【内容真实性】
- **必须使用用户提供的真实数据**, 不要编造、不要 lorem ipsum、不要 "Your text here"。
- 如果用户数据是结构化数据 (CSV/JSON), 请提取关键洞察并以图表/表格呈现。
- 中文与英文混排时, 中英文之间留半角空格 (盘古之白)。
</directives>

> Note: the `<directives>` block above is byte-identical to
> `src/shared.ts` (`SHARED_DESIGN_DIRECTIVES`), except the file-tool rule is
> relaxed for direct agent use (agents that ARE the delivery channel may
> write the finished file; the library's original rule targets a streaming
> pipeline that captures stdout). When programmatically assembling prompts
> via `assemblePrompt`, the strict original wording applies.

## Library layout

```
skills/<id>/
  SKILL.md      ← frontmatter + prompt body (the skill)
  example.html  ← optional visual reference of the target style
  example.md    ← optional sample input content
  DESIGN.md     ← optional design rationale (原则/灵感/方法论, 见下)
src/            ← zero-dependency TS runtime (loader / frontmatter / matcher / assemblePrompt)
scripts/        ← INDEX.md generator + upstream pull
INDEX.md        ← generated catalog of all skills (start here to pick one)
STYLE-MAP.md    ← style signature / scene anchor registry (check before adding)
```

Skills inspired by third-party work credit the source via SKILL.md
frontmatter (`example_source_url` / `example_source_label`, e.g.
`deck-guizang-editorial` → `op7418/guizang-ppt-skill`) plus an
"Inspired by" note in the body — follow the same convention when adding
your own.

## Skill frontmatter reference

| field | required | notes |
|---|---|---|
| `name` | yes | folder id, kebab-case; must match the folder name |
| `zh_name` / `en_name` | recommended | display names |
| `emoji` | recommended | picker glyph |
| `description` | yes | one line; also feeds the matcher's rule scoring |
| `category` | recommended | e.g. `slides`, `article`, `social`, `prototype` |
| `scenario` | recommended | one of: marketing / design / product / engineering / operations / creator / finance / education / personal / hr / sales / video |
| `aspect_hint` | recommended | e.g. `16:9 ×10`, `长页面`, `1080×1440` |
| `featured` / `recommended` | optional | picker ranking (lower = higher) |
| `tags` | recommended | one-line array `["a", "b"]`; also feeds the matcher |
| `style_signature` | recommended | the template's own visual territory; check `STYLE-MAP.md` for collisions |
| `scene_anchor` | optional | time · place · object · human action, for scene-driven templates |

## Adding / editing a skill

Before you start, check [STYLE-MAP.md](STYLE-MAP.md): the new template's style
signature and scene anchor must not collide with a registered one. This is a
precondition, not a review step — deriving a design from "what the last template
looked like" is the fastest way this library drifts into look-alike skins.

Before you finish, pass the acceptance gate in
[Design review standard](#design-review-standard-acceptance-gate) below. A skill
that renders beautifully but cannot explain where its form came from is not done.

1. Create `skills/<your-id>/SKILL.md` with the frontmatter above and a
   Chinese prompt body following the existing skills' structure
   (【模板】【意图】【布局】【设计细节】 sections are the convention).
2. Drop an `example.html` (visual reference) and optionally `example.md`
   (sample input) alongside.
3. Write `DESIGN.md` — the design rationale, for humans learning from the
   library. Five sections: ① 读者与场景洞察 (who reads it / in what
   situation / what decision follows) ② 参考系与灵感来源 (what to borrow,
   what to avoid) ③ 从场景推导设计原则 ④ 具体决策 × 原则映射 (every visual
   decision must trace back to a principle) ⑤ 可复用的方法论沉淀 (heuristics
   that transfer to other templates). See `skills/doc-annual-review/DESIGN.md`
   for the reference example.
4. Declare a **style signature** (风格签名) in SKILL.md's 设计细节 section:
   the template's own visual territory — palette, typography temperament,
   texture, grid, motion language. Engineering standards (body.js fallback,
   IO single-trigger, reduced-motion, print final-state) are shared across
   the library, but visual vocabulary must NOT be copied wholesale from
   another template. Each template should occupy a distinct territory, e.g.
   `doc-annual-review` = 编辑杂志·暖纸衬线·慢漂浮动效;
   `sales-proposal` = 瑞士图纸·冷白直角等宽·硬切动效;
   `doc-release-notes` = 深色终端·等宽磷光·日志流动效. Derive the style from
   the reader (who reads it) — never from "what the last template looked like".
   Register both the signature and the scene anchor in `STYLE-MAP.md`, and put the
   five-question scene script plus the three-layer evidence model in `DESIGN.md`
   (reference: `skills/pricing-page/DESIGN.md`, `skills/resume-modern/DESIGN.md`).
5. Regenerate the catalog: `pnpm index`.

No code registration anywhere — folders ARE the registry. If your skill is
inspired by someone else's work, credit them via the
`example_source_url` / `example_source_label` frontmatter fields and an
"Inspired by" note in the body (see `skills/deck-guizang-editorial/` for
the pattern).

## Design review standard (acceptance gate)

> 新增 / 重写模板的**准入门槛**，不是单次生成 HTML 的指令。
> 来自 `pricing-page` × `resume-modern` 两个标杆的三轮返工：精致但没有概念的
> 成品，比粗糙却有现场感的草稿更难通过。适用边界见
> [STYLE-MAP.md](STYLE-MAP.md) 的「验收口径的适用边界」。

Applies to every new or rewritten skill. The gate asks **where the design came
from**, not how polished it looks. A design that cannot explain itself fails
here even if every pixel is aligned.

### 先问读者任务，再判适用口径（Task first）

本库在册的风格签名样本目前**全部属于记录族 / Documentary**（概念内核：一份被
使用过的实物载体，痕迹是证据）。**门槛的第 3 / 4 条只对这一类模板生效**：它们
要求痕迹层、空白签名位、裁切标尺、彩色 ≤5%，预设了「一张被填写 / 签阅的纸」。

若新模板不做实物载体（纯数字平面、数据页、空间导视、图案构成等），动手前须在
`DESIGN.md` ① 声明，并自行给出可检验的替代判据，同时在 `STYLE-MAP.md` 登记；
**不得直接套用第 3 / 4 条，也不得因为「查重表上没有同族样本」就认定方向成立**。
用记录族的条款去验收非记录族，会把库锁死在单一视觉语言里——这正是连续两轮
都产出票据载体的根因。

所有方向共同遵守第 1、2、5 条与「方向没对齐就回到剧本」，以及 Acceptance
checklist 里的零信息丢失、打印 / 窄屏 / 无 JS、reduced-motion、示意数据可清除。

### 1. Script before canvas (先写剧本，再开画布)

Write the five-question script first: **who / when / where / what just happened /
what decision follows**. It belongs in `DESIGN.md` ① and in a comment inside
`example.html`. Concrete values, not archetypes — "2026.10.08 08:40, 采购公告栏,
第 04 版刚钉上" is a script; "a pricing page for buyers" is not.
- **Check:** `DESIGN.md` ① has a specific time, a named human action and a next
  decision, and those values actually appear in the HTML.
- **Fail:** the design starts from a mood board, a color, or another template.

### 2. Concept derives form, not the reverse (概念内核推导形式)

Declare a **style signature (风格签名)** as the document's *identity*, not a
palette + font list. Grid, type scale, spot color, negative space and ornament
must all be derivable from that identity. Every visual decision gets a row in
`DESIGN.md` ④ mapping it back to a principle.
- **Check:** pick three elements at random; each must answer "which clause of the
  identity requires this?".
- **Fail:** an element exists only because it looked good. Delete it.

### 3. Human traces are information hierarchy, not stickers (痕迹即信息层级)

Handwriting, highlighter, stamps, signatures and cup rings are *evidence of a
human action in the script*; each carries one piece of narrative. They live in a
**trace layer (L2)** that is off by default (`data-scene-trace`) and can be
stripped with one toggle. Environment (L1) stays outside the content container;
content (L0) is never stripped.
- **Hard check:** remove L1 + L2 entirely — L0 must still be a complete,
  professional, machine-readable document.
- **Fail:** the scene only works while the decoration is on. That is a skin, not
  a design; redo it.

### 4. Negative space has a job, ornament has a provenance (留白有身份 / 装饰有出处)

Blank area is an **action that has not happened yet** — an empty signature line,
a half-torn stub, a spare thumbtack — never "nothing decided here yet". Ornament
must name the production step it came from (裁切标尺 → 印刷, 装订孔 → 归档,
色标条 → 校色), stay at ≤12% contrast, be pinned to page edges / corners /
column rules, and reduce to outlines in monochrome print.
- **Fail:** a decoration that cannot name its step. Delete it, however faint.

Colour obeys the same provenance rule: put it only on information that **already**
carries meaning (price direction, a settled status, a deadline), keep the paper's
coloured area within the quota in `STYLE-MAP.md` (≤5%, solids ≤2%), and never let a
semantic colour become a title / card / button / background — that promotes an
encoding into a signature colour and defeats the de-duplication step. Adding a
colour "because the page looks plain" is the fastest way to grow a theme skin.
- **Fail:** an accent hue with no data meaning, or a second accent introduced only
  to make the layout livelier.

### 5. Delivery states outrank demo states (交付态优先)

A showcase `example.html` may turn traces on to explain the intent, but the real
default is off. ATS, print and `≤768px` are **first-class states**, not post-hoc
patches. When a layout collapses (margin notes hidden, columns merged), the
information must reappear as plain text inline — **zero information loss is a
hard metric**, above any visual tradeoff. Honor `prefers-reduced-motion` and keep
the page fully readable with JS disabled.

### Two rules that are easy to get wrong

- **Density has a ceiling (克制比添加更难).** Once the script's evidence is
  complete, stop adding. Extra traces turn a *scene* into *clutter*; prefer
  subtraction — narrow a circle that crosses a rule, delete ruler numerals that
  read as noise, move a pen off a margin note. No trace may cover a single line
  of body text. See the density cap in `STYLE-MAP.md`.
- **If the direction is rejected, do not add polish (方向没对齐就回到剧本).**
  Feedback like "平庸 / 一般 / 不够身临其境" almost never asks for more
  refinement — it asks for a stronger *narrative*. Stop redrawing, go back to
  step 1, and offer two or three concrete scene scripts for the user to choose
  from. Concept misalignment is the most expensive bug here: the better the
  execution, the costlier the rework.

### 跨族通用教训（2026-11-09 三轮返工）

以下三条来自三轮返工，适用于任何新增模板，**不是某一族的验收门禁**：

- **理论依据分「形式渊源 / 图形感知」两类写**。只写 Müller-Brockmann、包豪斯、
  生成艺术谱系，产出的是自洽的美学说明，不是编码论证。
- **形状与含义是约定关系（Bertin 的「键」）**：不可假定读者凭直觉反解，
  也不可因「图例属另一族」而省略解码。
- **把冲突写进文档而视觉一行不改，等于把缺陷合法化**：承认缺陷 ≠ 修好设计。

> 2026-11-09 期间试做过四个新增方向，均因方向偏差或「数据不明显、图形对读数几乎是
> 副作用」被否；四个模板与专用判据已一并删除。当前在册的 `card-market-brief` 与
> `analog-console` 是通过验收的独立样本，与本批被否方向无关。未来若重启，
> 须重新登记风格签名并重建该方向的验收判据。

### Acceptance checklist

- [ ] **先回答读者任务**：读者来这里拿什么、读完做什么决定；据此判断第 3 / 4 条是否适用
- [ ] Five-question script in `DESIGN.md` ① and in `example.html` comments
- [ ] Style signature + scene anchor registered in `STYLE-MAP.md`, no collision
- [ ] Every decision in `DESIGN.md` ④ traces to a principle; no orphan element
- [ ] L1 + L2 stripped → L0 still complete, professional, machine-readable
- [ ] **读者任务优先于查重**：先定读者任务，再谈色域与族谱；连续三轮偏差都源于「找空位」优先于「完成阅读任务」
- [ ] 记录族：each blank area is a pending action; each ornament names its production step
- [ ] 记录族：coloured area ≤5% / solids ≤2%; no semantic colour promoted to a signature; colour retires in print / plain state
- [ ] ATS / print / `≤768px` verified, zero information loss, no trace residue
- [ ] No trace covers body text; density within the cap in `STYLE-MAP.md`（记录族）
- [ ] Demo-only names, dates and evidence sources marked and removable

## Optional: programmatic use

```ts
import { listSkills, loadSkill, assemblePrompt, matchTemplate } from "./src/index.js";

const skills = listSkills("./skills");            // SkillMeta[]
const skill  = loadSkill("./skills", "deck-pitch"); // body + examples
const prompt = assemblePrompt({ body: skill!.body, content: userText, format: "markdown" });
const pick   = await matchTemplate(userText, skills); // offline keyword/rule scoring
```

CLI: `list` · `show <id>` · `match <file>` · `assemble <id> <file>` (see
`src/cli.ts`). All accept `--dir <path>` to point at another skill pack.
