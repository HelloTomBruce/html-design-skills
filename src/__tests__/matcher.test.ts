import { describe, expect, it } from "vitest";
import { bundledSkillsDir, listSkills, loadSkill, type SkillMeta } from "../loader.js";
import { kwMatches, matchTemplate } from "../matcher.js";

const allSkills = listSkills(bundledSkillsDir());

function meta(overrides: Partial<SkillMeta>): SkillMeta {
  return {
    id: "test-skill",
    zhName: "测试技能",
    enName: "test",
    emoji: "✨",
    description: "",
    category: "other",
    scenario: "marketing",
    aspectHint: "",
    tags: [],
    ...overrides,
  };
}

describe("kwMatches", () => {
  it("matches ASCII keywords on word boundaries", () => {
    expect(kwMatches("build a deck with slides", "deck")).toBe(true);
    expect(kwMatches("a decked floor", "deck")).toBe(false);
    expect(kwMatches("weekly report", "weekly")).toBe(true);
  });

  it("matches CJK keywords by substring", () => {
    expect(kwMatches("帮我做一份个人简历", "简历")).toBe(true);
    expect(kwMatches("小红书卡片", "红书")).toBe(true);
    expect(kwMatches("无关内容", "简历")).toBe(false);
  });
});

describe("matchTemplate (offline, no askAgent)", () => {
  it("strong-signal keywords win", async () => {
    const result = await matchTemplate(
      "我的个人简历，包含工作经历和教育背景，求职前端岗位",
      allSkills,
    );
    expect(result.templateId).toBe("resume-modern");
    expect(result.reason).toContain("关键词命中");
  });

  it("falls back to rule scoring when no strong signal", async () => {
    const templates = [
      meta({ id: "pricing-page", zhName: "定价页", scenario: "sales", tags: ["pricing"] }),
      meta({ id: "other", zhName: "别的", scenario: "design", tags: ["wireframe"] }),
    ];
    const result = await matchTemplate("做一个 pricing 套餐定价方案页", templates);
    expect(result.templateId).toBe("pricing-page");
    expect(result.confidence).toBeGreaterThanOrEqual(3);
  });

  it("degrades to the default deck when nothing matches", async () => {
    const templates = [meta({ id: "deck-swiss-international", zhName: "瑞士风" })];
    const result = await matchTemplate("just one short line", templates);
    expect(result.templateId).toBe("deck-swiss-international");
    expect(result.confidence).toBe(1);
  });

  it("throws a clear error on an empty templates list", async () => {
    await expect(matchTemplate("x", [])).rejects.toThrow(/empty templates list/);
  });
});

describe("matchTemplate with injected askAgent (AI fallback)", () => {
  it("re-scores the agent's doc-type summary", async () => {
    const templates = [
      meta({ id: "invoice", zhName: "发票", scenario: "finance", tags: ["invoice"] }),
    ];
    const asked: string[] = [];
    const result = await matchTemplate(
      "这是一段完全没有任何关键词可以命中的神秘文字内容，足够长以触发 AI 兜底路径的判断逻辑。".repeat(3),
      templates,
      {
        forceAi: true,
        askAgent: async (prompt) => {
          asked.push(prompt);
          return "发票";
        },
      },
    );
    expect(asked).toHaveLength(1);
    expect(result.templateId).toBe("invoice");
  });

  it("returns the rule match when askAgent throws", async () => {
    const templates = [
      meta({ id: "kanban-board", zhName: "看板", scenario: "operations", tags: ["kanban"] }),
    ];
    const result = await matchTemplate("项目 kanban 任务看板，用于跟进进度", templates, {
      forceAi: true,
      askAgent: async () => {
        throw new Error("agent unavailable");
      },
    });
    expect(result.templateId).toBe("kanban-board");
  });
});

describe("real-skill sanity", () => {
  it("every strong-signal target id exists in the bundled library", () => {
    // Guard against the keyword table drifting away from the data.
    const ids = new Set(allSkills.map((s) => s.id));
    for (const id of ["resume-modern", "deck-swiss-international", "card-xiaohongshu", "deck-pitch"]) {
      expect(ids.has(id)).toBe(true);
    }
    // and a loaded body feeds assemblePrompt-style usage end to end
    const deck = loadSkill(bundledSkillsDir(), "deck-swiss-international");
    expect(deck!.body.length).toBeGreaterThan(200);
  });
});
