import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { bundledSkillsDir, listSkills, loadSkill, skillHasPreview } from "../loader.js";

const realSkills = bundledSkillsDir();

afterAll(() => {
  // sanity: the bundled dir must still look like this repo's skills/
  expect(fs.existsSync(path.join(realSkills, "deck-pitch", "SKILL.md"))).toBe(true);
});

describe("bundled library (real skills/ data)", () => {
  it("lists every skill folder with usable metadata", () => {
    const diskFolders = fs
      .readdirSync(realSkills, { withFileTypes: true })
      .filter((e) => e.isDirectory() && /^[a-z0-9][a-z0-9-]*$/i.test(e.name));
    const skills = listSkills(realSkills);
    expect(skills.length).toBe(diskFolders.length);
    expect(skills.length).toBeGreaterThanOrEqual(80);
    for (const s of skills) {
      expect(s.id).toBeTruthy();
      expect(s.zhName).toBeTruthy();
      expect(s.scenario).toBeTruthy();
      expect(Array.isArray(s.tags)).toBe(true);
    }
  });

  it("loads a full skill: body + example html + example md", () => {
    const skill = loadSkill(realSkills, "article-magazine");
    expect(skill).not.toBeNull();
    expect(skill!.body.length).toBeGreaterThan(100);
    expect(skill!.exampleHtml).toBeTruthy();
    expect(skill!.exampleMd).toBeTruthy();
    expect(skill!.scenario).toBe("marketing");
  });

  it("loads a skill without example files", () => {
    const skill = loadSkill(realSkills, "deck-pitch");
    expect(skill).not.toBeNull();
    expect(skill!.body).toContain("Pitch");
    expect(skill!.exampleHtml).toBeTruthy(); // deck-pitch ships example.html
  });

  it("rejects unknown and unsafe ids", () => {
    expect(loadSkill(realSkills, "nope-not-here")).toBeNull();
    expect(loadSkill(realSkills, "../escape")).toBeNull();
    expect(loadSkill(realSkills, "")).toBeNull();
    expect(skillHasPreview(realSkills, "../escape")).toBe(false);
  });

  it("reports preview availability", () => {
    expect(skillHasPreview(realSkills, "deck-pitch")).toBe(true);
  });
});

describe("parameterized skills dir (custom pack)", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "hds-loader-"));

  it("listSkills/loadSkill work against any directory", () => {
    fs.mkdirSync(path.join(tmp, "my-custom-skill"), { recursive: true });
    fs.writeFileSync(
      path.join(tmp, "my-custom-skill", "SKILL.md"),
      `---
zh_name: "自定义技能"
scenario: design
tags: ["custom"]
---

自定义 prompt 正文`,
      "utf8",
    );
    fs.mkdirSync(path.join(tmp, "Bad Id")); // space → invalid id, skipped by listSkills

    const skills = listSkills(tmp);
    expect(skills).toHaveLength(1);
    expect(skills[0]!.id).toBe("my-custom-skill");
    expect(skills[0]!.zhName).toBe("自定义技能");

    const loaded = loadSkill(tmp, "my-custom-skill");
    expect(loaded!.body).toBe("自定义 prompt 正文");
    expect(loaded!.exampleHtml).toBeUndefined();
  });
});
