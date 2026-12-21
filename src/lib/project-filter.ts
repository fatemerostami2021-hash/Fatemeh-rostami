import { siteCats } from "@/lib/sites";
export function matchesProject(slug: string, category: string, filter: string) {
  return filter === "all" || category === filter || (category === "website" && siteCats[slug] === filter);
}
