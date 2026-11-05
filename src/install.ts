/**
 * Install this package's agent wrapper skill (`agent-skill/SKILL.md`) into an
 * agent skills directory, so coding agents auto-discover when/how to use the
 * library. Content-compare idempotent: identical target files are skipped
 * (same philosophy as `scripts/pull-from-html-anything.ts`).
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Resolve this repo's bundled `agent-skill/SKILL.md` from a module URL two
 * levels under the repo root (`src/x.ts` via tsx, or `dist/x.js` after build).
 * Without an argument, resolves relative to this module itself.
 */
export function agentSkillPath(importMetaUrl: string = import.meta.url): string {
  return path.resolve(path.dirname(fileURLToPath(importMetaUrl)), "..", "agent-skill", "SKILL.md");
}

export type InstallSkillResult = {
  /** Absolute path of the installed `SKILL.md`. */
  target: string;
  /** `installed` (new file) / `updated` (overwrote different content) / `unchanged` (identical, skipped). */
  action: "installed" | "updated" | "unchanged";
};

/**
 * Copy the bundled wrapper skill to `<targetDir>/html-design-skills/SKILL.md`.
 *
 * @param targetDir agent skills directory; defaults to `~/.agents/skills`
 * @param importMetaUrl module URL used to locate the bundled file (override in tests)
 */
export function installAgentSkill(
  targetDir: string = path.join(os.homedir(), ".agents", "skills"),
  importMetaUrl: string = import.meta.url,
): InstallSkillResult {
  const source = agentSkillPath(importMetaUrl);
  if (!fs.existsSync(source)) {
    throw new Error(`bundled agent skill not found: ${source}`);
  }
  const target = path.join(targetDir, "html-design-skills", "SKILL.md");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const body = fs.readFileSync(source, "utf8");
  if (fs.existsSync(target) && fs.readFileSync(target, "utf8") === body) {
    return { target, action: "unchanged" };
  }
  const existed = fs.existsSync(target);
  fs.writeFileSync(target, body);
  return { target, action: existed ? "updated" : "installed" };
}
