import { posts } from "@/lib/posts";
import type { PublicContent } from "@/lib/cms";

export type PublicArticle = {
  slug: string; cat: string; min: number; image?: string; date?: string; keys?: { fa?: string; en?: string };
  fa: { title: string; body: string[]; sections: string[][] };
  en: { title: string; body: string[]; sections: string[][] };
};
// If the whole article was typed into the summary box, cards get a short excerpt and the page gets the full text.
export function splitLong(t: { title: string; summary: string; sections: { heading: string; body: string }[] }) {
  const long = t.summary.length > 260;
  const short = long ? t.summary.slice(0, 200).replace(/\s+\S*$/, "").replace(/[=*#\[\]]/g, "") + "…" : t.summary;
  const sections: [string, string][] = t.sections.filter(s => s.heading || s.body).map(s => [s.heading, s.body]);
  return { title: t.title, body: [short], sections: long ? [["", t.summary] as [string, string], ...sections] : sections };
}
export function publicArticles(content: PublicContent): PublicArticle[] {
  const overrides = new Set(content.entries.filter(e => e.type === "article").map(e => e.slug));
  const hidden = new Set(content.hidden.filter(e => e.type === "article").map(e => e.slug));
  return [
    ...content.entries.filter(e => e.type === "article" && !e.category.startsWith("personal-")).map(e => ({
      slug: e.slug, cat: e.category, min: 4, image: e.data.image || "/work/hero.webp", date: e.data.publishedAt || e.updatedAt || undefined, keys: { fa: e.data.fa.keywords, en: e.data.en.keywords },
      fa: splitLong(e.data.fa),
      en: splitLong(e.data.en)
    })),
    ...posts.filter(p => !overrides.has(p.slug) && !hidden.has(p.slug))
  ];
}
