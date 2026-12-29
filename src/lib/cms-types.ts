export const projectCategories = ["website", "automation", "seo"] as const;
export const articleCategories = ["guide", "seo", "shop", "food", "medical", "auto", "personal-notes", "personal-books", "personal-voice", "personal-music", "personal-life", "personal-youtube"] as const;
export type CmsLocale = "fa" | "en";
export type CmsSection = { heading: string; body: string };
export type CmsTranslation = { title: string; summary: string; sections: CmsSection[]; keywords?: string };
export type CmsStage = { fa: string; en: string; faText: string; enText: string; image: string; images?: string[] };
export type CmsData = {
  fa: CmsTranslation; en: CmsTranslation;
  image: string; url: string; stages: CmsStage[]; code?: string; passwordHash?: string; publishedAt?: string;
};
export type CmsEntry = {
  id: string; type: "project" | "article"; slug: string; category: string;
  published: boolean; data: CmsData; updatedAt: string;
};
export const emptyCmsData = (): CmsData => ({
  fa: { title: "", summary: "", sections: [] },
  en: { title: "", summary: "", sections: [] },
  image: "", url: "", stages: [], code: ""
});
export const cmsHref = (entry: Pick<CmsEntry, "type" | "slug">, locale: CmsLocale) =>
  (locale === "fa" ? "" : "/en") + (entry.type === "project" ? "/projects/" : "/articles/") + entry.slug;

