import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { seoCases } from "@/lib/seo-cases";
import { caseStudies } from "@/lib/case-studies";
import { getPublicContent } from "@/lib/cms";
import { publicArticles } from "@/lib/public-articles";
import { cmsHref } from "@/lib/cms-types";

export const dynamic = "force-dynamic";
const base = process.env.NEXT_PUBLIC_SITE_URL || "https://fatemeh-rostami.vercel.app";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getPublicContent();
  const overridden = new Set([...content.entries.filter(e => e.type === "project"), ...content.hidden.filter(e => e.type === "project")].map(e => e.slug));
  const paths = [
    "/about", "/en/about", "/projects", "/en/projects", "/pricing", "/en/pricing",
    "/articles", "/en/articles", "/contact", "/en/contact",
    ...publicArticles(content).flatMap(p => ["/articles/" + p.slug, "/en/articles/" + p.slug]),
    ...content.entries.filter(e => e.type === "project").flatMap(e => [cmsHref(e, "fa"), cmsHref(e, "en")]),
    ...Object.keys(seoCases).filter(slug => !overridden.has(slug === "kabab-dagh" ? "kabab-seo" : slug === "portfolio-site" ? "portfolio-seo" : slug === "luxora-store" ? "luxora-seo" : "apple-seo"))
      .flatMap(slug => ["/projects/seo/" + slug, "/en/projects/seo/" + slug]),
    ...caseStudies.filter(c => c.category === "automation" && !overridden.has(c.id))
      .flatMap(c => ["/projects/automation/" + c.id, "/en/projects/automation/" + c.id]),
    ...services.flatMap(s => ["/services/" + s.slug, "/en/services/" + s.slug])
  ];
  return [...paths.map(path => ({ url: base + path })),
    { url: base, alternates: { languages: { fa: base, en: base + "/en" } }, changeFrequency: "monthly", priority: 1 },
    { url: base + "/en", alternates: { languages: { fa: base, en: base + "/en" } }, changeFrequency: "monthly", priority: 0.8 }];
}
