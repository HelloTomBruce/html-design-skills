import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { agentSkillPath, installAgentSkill } from "../install.js";

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "hds-install-"));

afterAll(() => {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
});

const fileUrl = (p: string) => `file://${p.replace(/\\/g, "/")}`;

describe("installAgentSkill", () => {
  it("resolves the bundled agent-skill/SKILL.md from the repo root", () => {
    const p = agentSkillPath();
    expect(fs.existsSync(p)).toBe(true);
    expect(path.basename(p)).toBe("SKILL.md");
    expect(path.basename(path.dirname(p))).toBe("agent-skill");
  });

  it("installs into a custom target dir and is idempotent", () => {
    const targetDir = path.join(tmpRoot, "skills-a");
    const first = installAgentSkill(targetDir);
    expect(first.action).toBe("installed");
    const target = path.join(targetDir, "html-design-skills", "SKILL.md");
    expect(fs.readFileSync(target, "utf8")).toBe(fs.readFileSync(agentSkillPath(), "utf8"));

    const second = installAgentSkill(targetDir);
    expect(second.action).toBe("unchanged");
    expect(second.target).toBe(target);
  });

  it("reports updated when the target file drifted", () => {
    const targetDir = path.join(tmpRoot, "skills-b");
    installAgentSkill(targetDir);
    const target = path.join(targetDir, "html-design-skills", "SKILL.md");
    fs.writeFileSync(target, "drifted");

    const result = installAgentSkill(targetDir);
    expect(result.action).toBe("updated");
    expect(fs.readFileSync(target, "utf8")).toBe(fs.readFileSync(agentSkillPath(), "utf8"));
  });

  it("throws a clear error when the bundled source is missing", () => {
    const bogus = fileUrl(path.join(tmpRoot, "no-such-root", "src", "x.ts"));
    expect(() => installAgentSkill(path.join(tmpRoot, "skills-c"), bogus)).toThrow(/not found/);
  });
});
