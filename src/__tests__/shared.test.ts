import { describe, expect, it } from "vitest";
import { SHARED_DESIGN_DIRECTIVES, assemblePrompt } from "../shared.js";

describe("assemblePrompt", () => {
  it("concatenates directives + skill body + format + content in order", () => {
    const prompt = assemblePrompt({
      body: "【模板】十页瑞士风版面",
      content: "第一段内容\n第二段内容",
      format: "markdown",
    });
    const directivesAt = prompt.indexOf(SHARED_DESIGN_DIRECTIVES);
    const bodyAt = prompt.indexOf("【模板】十页瑞士风版面");
    const formatAt = prompt.indexOf("【输入格式】: markdown");
    const contentAt = prompt.indexOf("【用户内容】:\n第一段内容");
    expect(directivesAt).toBe(0);
    expect(bodyAt).toBeGreaterThan(directivesAt);
    expect(formatAt).toBeGreaterThan(bodyAt);
    expect(contentAt).toBeGreaterThan(formatAt);
    expect(prompt.trimEnd().endsWith("第二段内容")).toBe(true);
  });

  it("trims the skill body", () => {
    const prompt = assemblePrompt({ body: "  body  \n", content: "c", format: "text" });
    expect(prompt).toContain("\nbody\n");
    expect(prompt).not.toContain("  body  \n\n");
  });

  it("directives carry the hard rules agents must follow", () => {
    expect(SHARED_DESIGN_DIRECTIVES).toContain("<!DOCTYPE html>");
    expect(SHARED_DESIGN_DIRECTIVES).toContain("cdn.tailwindcss.com");
    expect(SHARED_DESIGN_DIRECTIVES).toContain("禁止使用 Write / Edit");
    expect(SHARED_DESIGN_DIRECTIVES).toContain("不许总结、压缩、丢弃信息");
  });
});
