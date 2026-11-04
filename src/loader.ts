import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseFrontmatter, type SkillFrontmatter } from "./frontmatter.js";

/**
 * File-based skill registry. Each skill is a folder:
 *
 *   <skillsDir>/<id>/
 *     SKILL.md      — frontmatter (name, scenario, tags, …) + prompt body
 *     example.md    — (optional) sample input content
 *     example.html  — (optional) pre-rendered preview of the target style
 *
 * Adding a skill = adding a folder. No code change required.
 *
 * Unlike the html-anything app loader, the skills directory is a parameter —
 * point `listSkills` / `loadSkill` at any folder of skills (this repo's
 * `skills/`, a vendored copy, or a custom pack). Reads always hit disk so
 * freshly added folders are visible on the next call.
 */

export type SkillExampleMeta = {
  id: string;
  name: string;
  format: string;
  tagline: string;
  desc: string;
  source?: { url: string; label: string };
  /** true iff `example.html` exists on disk */
  hasHtml: boolean;
  /** true iff `example.md` exists on disk */
  hasMd: boolean;
};

/**
 * Skill metadata (no prompt body) — cheap to list in full, e.g. for INDEX.md
 * or a picker UI.
 */
export type SkillMeta = {
  id: string;
  zhName: string;
  enName: string;
  emoji: string;
  description: string;
  category: string;
  scenario: string;
  aspectHint: string;
  featured?: number;
  /**
   * If set, the skill belongs in the "推荐 / Featured" group. Lower number =
   * higher rank in that group.
   */
  recommended?: number;
  tags: string[];
  example?: SkillExampleMeta;
};

export type LoadedSkill = SkillMeta & {
  body: string;
  exampleMd?: string;
  exampleHtml?: string;
};

// ─── helpers ─────────────────────────────────────────────────────────

function safeRead(p: string): string | undefined {
  try {
    return fs.readFileSync(p, "utf8");
  } catch {
    return undefined;
  }
}

function fmToMeta(id: string, fm: SkillFrontmatter, hasHtml: boolean, hasMd: boolean): SkillMeta {
  const meta: SkillMeta = {
    id,
    zhName: fm.zh_name ?? fm.name ?? id,
    enName: fm.en_name ?? id,
    emoji: fm.emoji ?? "✨",
    description: fm.description ?? "",
    category: fm.category ?? "other",
    scenario: fm.scenario ?? "marketing",
    aspectHint: fm.aspect_hint ?? "",
    tags: Array.isArray(fm.tags) ? fm.tags : [],
  };
  if (typeof fm.featured === "number") meta.featured = fm.featured;
  if (typeof fm.recommended === "number") meta.recommended = fm.recommended;
  if (fm.example_id || hasMd || hasHtml) {
    meta.example = {
      id: fm.example_id ?? `example-${id}`,
      name: fm.example_name ?? `${meta.zhName} 示例`,
      format: fm.example_format ?? "markdown",
      tagline: fm.example_tagline ?? "",
      desc: fm.example_desc ?? "",
      hasHtml,
      hasMd,
      ...(fm.example_source_url
        ? {
            source: {
              url: fm.example_source_url,
              label: fm.example_source_label ?? fm.example_source_url,
            },
          }
        : {}),
    };
  }
  return meta;
}

/** Bundled ids stay strictly kebab-case. */
export function isValidSkillId(id: string): boolean {
  return /^[a-z0-9][a-z0-9-]*$/i.test(id);
}

function loadSkillFromDir(id: string, dir: string): LoadedSkill | null {
  const raw = safeRead(path.join(dir, "SKILL.md"));
  if (!raw) return null;
  const { fm, body } = parseFrontmatter(raw);
  const exampleMd = safeRead(path.join(dir, "example.md"));
  const exampleHtml = safeRead(path.join(dir, "example.html"));
  const meta = fmToMeta(id, fm, !!exampleHtml, !!exampleMd);
  return { ...meta, body, exampleMd, exampleHtml };
}

function metaFromDir(id: string, dir: string): SkillMeta | null {
  const raw = safeRead(path.join(dir, "SKILL.md"));
  if (!raw) return null;
  const { fm } = parseFrontmatter(raw);
  const hasHtml = fs.existsSync(path.join(dir, "example.html"));
  const hasMd = fs.existsSync(path.join(dir, "example.md"));
  return fmToMeta(id, fm, hasHtml, hasMd);
}

// ─── public surface ──────────────────────────────────────────────────

/** Return metadata for every skill in `skillsDir` (folders with valid ids). */
export function listSkills(skillsDir: string): SkillMeta[] {
  const out: SkillMeta[] = [];
  let dirents: fs.Dirent[] = [];
  try {
    dirents = fs.readdirSync(skillsDir, { withFileTypes: true });
  } catch {
    dirents = [];
  }
  for (const ent of dirents) {
    if (!ent.isDirectory()) continue;
    const id = ent.name;
    if (!isValidSkillId(id)) continue;
    const meta = metaFromDir(id, path.join(skillsDir, id));
    if (meta) out.push(meta);
  }
  return out;
}

/** Load one skill including its prompt body and example contents. */
export function loadSkill(skillsDir: string, id: string): LoadedSkill | null {
  if (!isValidSkillId(id)) return null;
  return loadSkillFromDir(id, path.join(skillsDir, id));
}

/** True iff `example.html` exists for the skill (visual reference available). */
export function skillHasPreview(skillsDir: string, id: string): boolean {
  if (!isValidSkillId(id)) return false;
  return fs.existsSync(path.join(skillsDir, id, "example.html"));
}

/**
 * Resolve this repo's bundled `skills/` directory from a module URL two
 * levels under the repo root (`src/x.ts` via tsx, or `dist/x.js` after
 * build). Without an argument, resolves relative to this module itself.
 */
export function bundledSkillsDir(importMetaUrl: string = import.meta.url): string {
  return path.resolve(path.dirname(fileURLToPath(importMetaUrl)), "..", "skills");
}
