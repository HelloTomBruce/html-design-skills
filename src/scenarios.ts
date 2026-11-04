/**
 * Scenario vocabulary + display ordering for skills. Tiny constants module so
 * consumers (INDEX.md builder, pickers, matchers) can import it without
 * pulling in the disk loader. No i18n framework here — just bilingual labels.
 *
 * Skills whose `frontmatter.scenario` uses a key not listed below still load
 * — they sort under a synthetic "other" bucket at the end.
 */

/** Canonical scenario keys. */
export const SCENARIO_KEYS = [
  "marketing",
  "engineering",
  "operations",
  "product",
  "design",
  "finance",
  "sales",
  "hr",
  "personal",
  "education",
  "creator",
  "video",
] as const;

export type ScenarioKey = (typeof SCENARIO_KEYS)[number];

/** Bilingual labels for INDEX.md / pickers. */
export const SCENARIO_LABELS: Record<ScenarioKey, { zh: string; en: string }> = {
  marketing: { zh: "营销", en: "Marketing" },
  engineering: { zh: "工程", en: "Engineering" },
  operations: { zh: "运营", en: "Operations" },
  product: { zh: "产品", en: "Product" },
  design: { zh: "设计", en: "Design" },
  finance: { zh: "财务", en: "Finance" },
  sales: { zh: "销售", en: "Sales" },
  hr: { zh: "人事", en: "HR" },
  personal: { zh: "个人", en: "Personal" },
  education: { zh: "教育", en: "Education" },
  creator: { zh: "创作者", en: "Creator" },
  video: { zh: "视频", en: "Video" },
};

/** Display order (not the same as SCENARIO_KEYS order — curated). */
export const SCENARIO_ORDER: string[] = [
  "marketing",
  "design",
  "product",
  "engineering",
  "operations",
  "creator",
  "finance",
  "education",
  "personal",
  "hr",
  "sales",
  "video",
];
