export function articleCover(slug: string) {
  const covers: Record<string, string> = { "shiraz-website-project-brief": "website-cost-factors", "search-console-service-queries": "seo-basics" };
  return `/articles/covers/${covers[slug] ?? slug}.webp`;
}
