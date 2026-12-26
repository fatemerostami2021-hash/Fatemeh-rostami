import type { Metadata } from "next";
import { SITE_URL } from "@/lib/services";

export function withSeo(meta: Metadata, locale: "fa" | "en", path: string, image = "/brand/social-preview.jpg"): Metadata {
  const fa = path === "/" ? "/" : path;
  const en = path === "/" ? "/en" : "/en" + path;
  const canonical = locale === "fa" ? fa : en;
  const title = typeof meta.title === "string" ? meta.title : "Fatemeh Rostami";
  const description = typeof meta.description === "string" ? meta.description : "";
  return { ...meta, authors: [{ name: "Fatemeh Rostami", url: SITE_URL }], creator: "Fatemeh Rostami", publisher: "Fatemeh Rostami",
    alternates: { canonical, languages: { "fa-IR": fa, en, "x-default": fa } },
    openGraph: { type: "website", siteName: "Fatemeh Rostami", locale: locale === "fa" ? "fa_IR" : "en_US", url: canonical, title, description, images: [{ url: image, alt: "Fatemeh Rostami portfolio" }] },
    keywords: meta.keywords ?? (locale === "fa" ? ["طراحی سایت در شیراز", "فاطمه رستمی", "توسعه وب", "سئو", "اتوماسیون", "Synaptic Web"] : ["web design Shiraz", "Fatemeh Rostami", "web development", "SEO", "automation", "Synaptic Web"]),
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt: "Fatemeh Rostami portfolio" }] } };
}
