import { services } from "@/lib/services";
import { sites } from "@/lib/sites";
import { caseStudies } from "@/lib/case-studies";
import { cmsHref, type CmsEntry } from "@/lib/cms-types";
import { publicArticles } from "@/lib/public-articles";
import type { PublicContent } from "@/lib/cms";

export type Kind = "service" | "project" | "article" | "page";
export type Item = { kind: Kind; href: string; title: string; text: string; img?: string; ext?: boolean; keys: string; projectCategory?: string };
export function buildItems(locale: "fa" | "en", content: PublicContent): Item[] {
  const fa = locale === "fa", base = fa ? "" : "/en";
  const excluded = new Set([...content.entries.filter(e => e.type === "project"), ...content.hidden.filter(e => e.type === "project")].map(e => e.slug));
  const projects: Item[] = content.entries.filter(e => e.type === "project").map((e: CmsEntry) => ({
    kind: "project", href: cmsHref(e, locale), title: e.data[locale].title, text: e.data[locale].summary,
    img: e.data.image || undefined, projectCategory: e.category, keys: e.data.fa.title + " " + e.data.en.title + " " + e.category
  }));
  return [
    ...services.map(s => ({ kind: "service" as const, href: base + "/services/" + s.slug, title: s[locale].name, text: s[locale].text, keys: s.fa.name + " " + s.en.name })),
    ...projects,
    ...sites.filter(s => !excluded.has(s.id)).map(s => ({ kind: "project" as const, projectCategory: "website", href: s.url ?? base + "/projects?category=website", ext: !!s.url, title: s[locale].name, text: s[locale].desc, img: "/work/" + s.id + ".webp", keys: s.fa.name + " " + s.en.name })),
    ...caseStudies.filter(c => !excluded.has(c.id)).map(c => ({ kind: "project" as const, projectCategory: c.category,
      href: c.category === "seo" ? base + "/projects/seo/" + (c.id === "kabab-seo" ? "kabab-dagh" : c.id === "portfolio-seo" ? "portfolio-site" : c.id === "luxora-seo" ? "luxora-store" : "apple-store") : base + "/projects/automation/" + c.id,
      title: c[locale].name, text: c[locale].desc, img: "/work/cases/" + c.image + ".webp", keys: c.fa.name + " " + c.en.name + " " + c.category })),
    ...publicArticles(content).map(p => ({ kind: "article" as const, href: base + "/articles/" + p.slug, title: p[locale].title, text: p[locale].body[0], keys: p.fa.title + " " + p.en.title })),
    { kind: "page", href: base + "/about", title: fa ? "درباره من" : "About", text: fa ? "تجربه و رویکرد کاری" : "Experience and approach", keys: "about درباره" },
    { kind: "page", href: base + "/contact", title: fa ? "تماس" : "Contact", text: fa ? "ارسال درخواست پروژه" : "Send a project inquiry", keys: "contact تماس واتساپ whatsapp" },
    { kind: "page", href: base + "/pricing", title: fa ? "تعرفه‌ها" : "Pricing", text: fa ? "مقایسه پلن‌ها" : "Compare plans", keys: "pricing price تعرفه تعرفه‌ها تعرفه ها قیمت پلن هزینه package plans" },
    { kind: "page", href: base + "/articles", title: fa ? "مقالات" : "Articles", text: fa ? "همه مقاله‌ها" : "All articles", keys: "blog مقالات مقاله" }
  ];
}
export const kindLabels = (fa: boolean): Record<"all" | Kind, string> => ({ all: fa ? "همه" : "All", service: fa ? "خدمات" : "Services", project: fa ? "پروژه‌ها" : "Projects", article: fa ? "مقاله‌ها" : "Articles", page: fa ? "صفحه‌ها" : "Pages" });
