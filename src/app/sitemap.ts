import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, alternates: { languages: { fa: base, en: `${base}/en` } }, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/en`, alternates: { languages: { fa: base, en: `${base}/en` } }, changeFrequency: "monthly", priority: 0.8 },
  ];
}
