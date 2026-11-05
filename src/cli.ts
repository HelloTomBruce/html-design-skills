#!/usr/bin/env node
/**
 * html-design-skills CLI — inspect and use the skill library from a terminal.
 *
 *   html-design-skills list                     # list every skill
 *   html-design-skills show <id>                # print one skill's prompt body
 *   html-design-skills match <file>             # auto-pick a skill for content
 *   html-design-skills assemble <id> <file>     # print the final agent prompt
 *   html-design-skills install-skill [dir]      # install the agent wrapper skill (default ~/.agents/skills)
 *
 * All commands accept `--dir <path>` to point at a different skills folder
 * (default: this repo's bundled `skills/`). `match` runs offline keyword +
 * rule scoring only; the AI-summary fallback lives in the library API
 * (`matchTemplate` with an injected `askAgent`).
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { bundledSkillsDir, listSkills, loadSkill, matchTemplate, assemblePrompt } from "./index.js";
import { installAgentSkill } from "./install.js";

function usage(): string {
  return `html-design-skills — agent-ready HTML design skills

Usage:
  html-design-skills list [--dir <skillsDir>]
  html-design-skills show <id> [--dir <skillsDir>]
  html-design-skills match <file> [--dir <skillsDir>]
  html-design-skills assemble <id> <file> [--dir <skillsDir>] [--format <fmt>]
  html-design-skills install-skill [dir]

Commands:
  list           List every skill (id, emoji, name, scenario, tags)
  show           Print one skill's SKILL.md prompt body
  match          Auto-pick the best skill for a content file (offline scoring)
  assemble       Print the final prompt: shared design directives + skill body + content
  install-skill  Install the agent wrapper skill as <dir>/html-design-skills/SKILL.md (default ~/.agents/skills)`;
}

function parseArgs(argv: string[]): {
  positional: string[];
  dir?: string;
  format?: string;
} {
  const positional: string[] = [];
  let dir: string | undefined;
  let format: string | undefined;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === undefined) continue;
    if (a === "--dir") {
      const v = argv[++i];
      if (v !== undefined) dir = v;
    } else if (a === "--format") {
      const v = argv[++i];
      if (v !== undefined) format = v;
    } else {
      positional.push(a);
    }
  }
  return { positional, dir, format };
}

function readContent(file: string): string {
  if (file === "-") return fs.readFileSync(0, "utf8"); // stdin
  return fs.readFileSync(file, "utf8");
}

export async function main(argv: string[]): Promise<void> {
  const { positional, dir, format } = parseArgs(argv);
  const command = positional[0];
  const skillsDir = dir ?? bundledSkillsDir();

  if (!command || command === "help" || command === "--help" || command === "-h") {
    console.log(usage());
    return;
  }

  if (command === "list") {
    const skills = listSkills(skillsDir);
    if (skills.length === 0) {
      console.error(`no skills found in ${skillsDir}`);
      process.exitCode = 1;
      return;
    }
    for (const s of skills) {
      const tags = s.tags.length ? ` [${s.tags.join(", ")}]` : "";
      console.log(`${s.id.padEnd(28)} ${s.emoji} ${s.zhName}  (${s.scenario})${tags}`);
    }
    console.log(`\n${skills.length} skills in ${skillsDir}`);
    return;
  }

  if (command === "show") {
    const id = positional[1];
    if (!id) {
      console.error("usage: html-design-skills show <id>");
      process.exitCode = 1;
      return;
    }
    const skill = loadSkill(skillsDir, id);
    if (!skill) {
      console.error(`unknown skill: ${id}`);
      process.exitCode = 1;
      return;
    }
    console.log(skill.body);
    return;
  }

  if (command === "match") {
    const file = positional[1];
    if (!file) {
      console.error("usage: html-design-skills match <file>  (or `-` for stdin)");
      process.exitCode = 1;
      return;
    }
    const content = readContent(file);
    const result = await matchTemplate(content, listSkills(skillsDir));
    console.log(`${result.templateId}\t${result.zhName}\tconfidence ${result.confidence}/10\t${result.reason}`);
    return;
  }

  if (command === "assemble") {
    const id = positional[1];
    const file = positional[2];
    if (!id || !file) {
      console.error("usage: html-design-skills assemble <id> <file>  (or `-` for stdin)");
      process.exitCode = 1;
      return;
    }
    const skill = loadSkill(skillsDir, id);
    if (!skill) {
      console.error(`unknown skill: ${id}`);
      process.exitCode = 1;
      return;
    }
    const content = readContent(file);
    process.stdout.write(assemblePrompt({ body: skill.body, content, format: format ?? "markdown" }));
    return;
  }

  if (command === "install-skill") {
    const dir = positional[1];
    try {
      const { target, action } = installAgentSkill(dir);
      console.log(`${action}: ${target}`);
      if (action !== "unchanged") {
        console.log(`agents scanning this skills dir will now auto-use the library on layout/rendering requests.`);
      }
    } catch (err) {
      console.error(err instanceof Error ? err.message : String(err));
      process.exitCode = 1;
    }
    return;
  }

  console.error(`unknown command: ${command}\n\n${usage()}`);
  process.exitCode = 1;
}

// Only run when executed directly (not when imported by tests). realpath on
// both sides so `npm link` bin symlinks match too.
function isDirectRun(): boolean {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    const real = (p: string) => fs.realpathSync(path.resolve(p));
    return pathToFileURL(real(entry)).href === pathToFileURL(real(fileURLToPath(import.meta.url))).href;
  } catch {
    return false;
  }
}

if (isDirectRun()) {
  await main(process.argv.slice(2));
}
