import { services } from "@/lib/services";
import { posts } from "@/lib/posts";
import { sites } from "@/lib/sites";

export type Kind = "service" | "project" | "article" | "page";
export type Item = { kind: Kind; href: string; title: string; text: string; img?: string; ext?: boolean; keys: string };
export function buildItems(locale: "fa" | "en"): Item[] {
  const fa = locale === "fa", base = fa ? "" : "/en";
  return [
    ...services.map(s => ({ kind: "service" as Kind, href: `${base}/services/${s.slug}`, title: s[locale].name, text: s[locale].text, keys: `${s.fa.name} ${s.en.name}` })),
    ...sites.map(s => ({ kind: "project" as Kind, href: s.url ?? `${base}/projects`, ext: !!s.url, title: s[locale].name, text: s[locale].desc, img: `/work/${s.id}.webp`, keys: `${s.fa.name} ${s.en.name} ${s[locale].kind} ${s[locale].feats.join(" ")}` })),
    ...posts.map(p => ({ kind: "article" as Kind, href: `${base}/articles/${p.slug}`, title: p[locale].title, text: p[locale].body[0], keys: `${p.fa.title} ${p.en.title}` })),
    { kind: "page", href: `${base}/about`, title: fa ? "درباره من" : "About", text: fa ? "تجربه و رویکرد کاری" : "Experience and approach", keys: "about درباره" },
    { kind: "page", href: `${base}/contact`, title: fa ? "تماس" : "Contact", text: fa ? "ارسال درخواست پروژه" : "Send a project inquiry", keys: "contact تماس واتساپ whatsapp" },
    { kind: "page", href: `${base}/pricing`, title: fa ? "تعرفه‌ها" : "Pricing", text: fa ? "مقایسه پلن پایه، حرفه‌ای و پیشرفته" : "Compare Basic, Professional and Advanced", keys: "pricing price plans تعرفه قیمت پلن" },
    { kind: "page", href: `${base}/articles`, title: fa ? "مقالات" : "Articles", text: fa ? "همه مقاله‌ها" : "All articles", keys: "blog مقالات مقاله" },
  ];
}
export const kindLabels = (fa: boolean): Record<"all" | Kind, string> => ({ all: fa ? "همه" : "All", service: fa ? "خدمات" : "Services", project: fa ? "پروژه‌ها" : "Projects", article: fa ? "مقاله‌ها" : "Articles", page: fa ? "صفحه‌ها" : "Pages" });
