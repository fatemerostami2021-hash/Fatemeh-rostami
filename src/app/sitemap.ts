import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { seoCases } from "@/lib/seo-cases";
import { services } from "@/lib/services";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://fatemeh-rostami.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/about", "/projects", "/en/projects", "/pricing", "/en/pricing", "/articles", "/en/articles", ...posts.flatMap(p => [`/articles/${p.slug}`, `/en/articles/${p.slug}`]), "/contact", "/en/about", "/en/contact", ...Object.keys(seoCases).flatMap(slug => [`/projects/seo/${slug}`, `/en/projects/seo/${slug}`]), ...services.flatMap(s => [`/services/${s.slug}`, `/en/services/${s.slug}`])].map(path => ({ url: base + path })),
    { url: base, alternates: { languages: { fa: base, en: `${base}/en` } }, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/en`, alternates: { languages: { fa: base, en: `${base}/en` } }, changeFrequency: "monthly", priority: 0.8 },
  ];
}
