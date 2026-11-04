import { describe, expect, it } from "vitest";
import { parseFrontmatter } from "../frontmatter.js";

describe("parseFrontmatter", () => {
  it("parses strings, ints, and one-line tags array", () => {
    const raw = `---
name: deck-pitch
zh_name: "投资人 Pitch Deck"
emoji: 🚀
description: "a \\"quoted\\" description"
category: slides
scenario: finance
aspect_hint: "16:9 ×10"
featured: 20
recommended: 7
tags: ["pitch", "investor", "seed"]
---

【模板】 body starts here
`;
    const { fm, body } = parseFrontmatter(raw);
    expect(fm.name).toBe("deck-pitch");
    expect(fm.zh_name).toBe("投资人 Pitch Deck");
    expect(fm.emoji).toBe("🚀");
    expect(fm.description).toBe('a "quoted" description');
    expect(fm.category).toBe("slides");
    expect(fm.scenario).toBe("finance");
    expect(fm.aspect_hint).toBe("16:9 ×10");
    expect(fm.featured).toBe(20);
    expect(fm.recommended).toBe(7);
    expect(fm.tags).toEqual(["pitch", "investor", "seed"]);
    expect(body).toBe("【模板】 body starts here");
  });

  it("returns the raw text as body when no frontmatter block exists", () => {
    const { fm, body } = parseFrontmatter("just some text\nno fm");
    expect(fm).toEqual({});
    expect(body).toBe("just some text\nno fm");
  });

  it("drops unknown keys and non-numeric featured values", () => {
    const raw = `---
unknown_key: whatever
featured: not-a-number
name: ok
---

body`;
    const { fm } = parseFrontmatter(raw);
    expect(fm).toEqual({ name: "ok" });
    expect(fm.featured).toBeUndefined();
  });

  it("handles CRLF line endings", () => {
    const raw = "---\r\nname: a\r\nscenario: design\r\n---\r\n\r\nbody\r\n";
    const { fm, body } = parseFrontmatter(raw);
    expect(fm.name).toBe("a");
    expect(fm.scenario).toBe("design");
    expect(body).toBe("body");
  });
});
