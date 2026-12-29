import { posts } from "@/lib/posts";
import type { PublicContent } from "@/lib/cms";

export type PublicArticle = {
  slug: string; cat: string; min: number; image?: string; date?: string; keys?: { fa?: string; en?: string };
  fa: { title: string; body: string[]; sections: string[][] };
  en: { title: string; body: string[]; sections: string[][] };
};
export function publicArticles(content: PublicContent): PublicArticle[] {
  const overrides = new Set(content.entries.filter(e => e.type === "article").map(e => e.slug));
  const hidden = new Set(content.hidden.filter(e => e.type === "article").map(e => e.slug));
  return [
    ...content.entries.filter(e => e.type === "article" && !e.category.startsWith("personal-")).map(e => ({
      slug: e.slug, cat: e.category, min: 4, image: e.data.image || "/work/hero.webp", date: e.data.publishedAt || e.updatedAt || undefined, keys: { fa: e.data.fa.keywords, en: e.data.en.keywords },
      fa: { title: e.data.fa.title, body: [e.data.fa.summary], sections: e.data.fa.sections.map(s => [s.heading, s.body]) },
      en: { title: e.data.en.title, body: [e.data.en.summary], sections: e.data.en.sections.map(s => [s.heading, s.body]) }
    })),
    ...posts.filter(p => !overrides.has(p.slug) && !hidden.has(p.slug))
  ];
}
