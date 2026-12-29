import { z } from "zod";
import { articleCategories, projectCategories } from "./cms-types";

const translation = z.object({
  title: z.string().trim().min(2).max(180),
  summary: z.string().trim().min(2).max(5000),
  keywords: z.string().max(400).optional(),
  sections: z.array(z.object({ heading: z.string().max(180), body: z.string().max(15000) })).max(40)
});
const media = z.string().max(100).regex(/^(|\/api\/media\/[0-9a-f-]{36}|\/(work|articles\/covers)\/[a-zA-Z0-9_/-]+\.(webp|png|jpg))$/);
const url = z.string().max(2048).refine(v => {
  if (!v || /^\/api\/recordings\/[0-9a-f-]{36}\?kind=(audio|video)$/.test(v)) return true;
  try { return new URL(v).protocol === "https:"; } catch { return false; }
});
export const entryInput = z.object({
  type: z.enum(["project", "article"]),
  slug: z.string().trim().min(2).max(150).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  category: z.string(), published: z.boolean(),
  data: z.object({
    fa: translation, en: translation, publishedAt: z.string().max(40).optional(), image: media, url, code: z.string().max(30000).optional(), passwordHash: z.string().regex(/^(|scrypt:[a-f0-9]{32}:[a-f0-9]{128})$/).optional(),
    stages: z.array(z.object({ fa: z.string().max(180), en: z.string().max(180),
      faText: z.string().max(5000), enText: z.string().max(5000), image: media, images: z.array(media).max(12).optional() })).max(30)
  })
}).refine(v => (v.type === "project" ? [...projectCategories] : [...articleCategories]).includes(v.category as never), { message: "Invalid category" });


