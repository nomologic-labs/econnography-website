export const AREAS = ["economics-reviews", "finance-reviews", "student-analysis"] as const;

export type AreaSlug = (typeof AREAS)[number];

export function isAreaSlug(value: string): value is AreaSlug {
  return (AREAS as readonly string[]).includes(value);
}

export function areaTitle(slug: AreaSlug): string {
  switch (slug) {
    case "economics-reviews":
      return "Economics Reviews";
    case "finance-reviews":
      return "Finance Reviews";
    case "student-analysis":
      return "Student Analysis";
    default:
      return slug;
  }
}

export function areaDescription(slug: AreaSlug): string {
  switch (slug) {
    case "economics-reviews":
      return "Analysis and reviews focused on macro and microeconomic themes, markets, and policy tradeoffs.";
    case "finance-reviews":
      return "Corporate finance, capital markets, and institutional dynamics—explained with an editorial lens.";
    case "student-analysis":
      return "Student-written economic and financial analysis, research, and explainers.";
  }
}

export function areaHref(slug: AreaSlug): string {
  return `/${slug}`;
}

export function normalizeArea(raw: string): AreaSlug | null {
  const s = raw.trim().toLowerCase().replace(/\s+/g, "-");
  if (isAreaSlug(s)) return s;
  if (s === "economics" || s === "economics-review") return "economics-reviews";
  if (s === "finance" || s === "finance-review") return "finance-reviews";
  return null;
}
