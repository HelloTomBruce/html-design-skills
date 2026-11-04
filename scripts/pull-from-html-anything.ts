/**
 * One-way pull: sync skill folders from the upstream html-anything repo into
 * this repo's `skills/`. This repo is the iteration home going forward; run
 * this only to catch up when upstream gains new/updated skills.
 *
 *   pnpm pull                                  # add + update, never delete
 *   pnpm pull --prune                          # also delete skills removed upstream
 *   SKILLS_REPO=/other/path pnpm pull          # custom upstream checkout
 *
 * After pulling, regenerate the catalog: `pnpm index`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isValidSkillId } from "../src/loader.js";

const args = process.argv.slice(2);
const prune = args.includes("--prune");

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source =
  process.env.SKILLS_REPO ??
  path.resolve(repoRoot, "..", "html-anything", "next", "src", "lib", "templates", "skills");
const target = path.join(repoRoot, "skills");

if (!fs.existsSync(source)) {
  console.error(
    `upstream skills dir not found: ${source}\n` +
    "Set SKILLS_REPO=/path/to/html-anything/next/src/lib/templates/skills to override.",
  );
  process.exit(1);
}

const sourceIds = new Set(
  fs
    .readdirSync(source, { withFileTypes: true })
    .filter((e) => e.isDirectory() && isValidSkillId(e.name))
    .map((e) => e.name),
);
const targetIds = new Set(
  fs
    .readdirSync(target, { withFileTypes: true })
    .filter((e) => e.isDirectory() && isValidSkillId(e.name))
    .map((e) => e.name),
);

let added = 0;
let updated = 0;
for (const id of sourceIds) {
  const src = path.join(source, id);
  const dst = path.join(target, id);
  const exists = targetIds.has(id);
  fs.rmSync(dst, { recursive: true, force: true });
  fs.cpSync(src, dst, { recursive: true });
  if (exists) updated++;
  else added++;
  console.log(`  ${exists ? "updated" : "added   "}  ${id}`);
}

const removed: string[] = [...targetIds].filter((id) => !sourceIds.has(id));
for (const id of removed) {
  if (prune) {
    fs.rmSync(path.join(target, id), { recursive: true, force: true });
    console.log(`  pruned    ${id}`);
  } else {
    console.log(`  local-only (kept, prune to delete): ${id}`);
  }
}

console.log(
  `\n${sourceIds.size} upstream skills → ${added} added, ${updated} updated` +
    (removed.length ? `, ${removed.length} local-only${prune ? " (pruned)" : " (kept)"}` : "") +
    ".\nRegenerate the catalog with: pnpm index",
);
