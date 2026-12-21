import { getPublicContent } from "@/lib/cms";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { Showcase } from "@/components/showcase";

export const projectsMeta = (l: "fa" | "en"): Metadata => ({ title: l === "fa" ? "نمونه‌کارها و پروژه‌ها" : "Projects | Fatemeh Rostami", description: l === "fa" ? "وب‌سایت‌ها و فروشگاه‌های طراحی‌شده توسط فاطمه رستمی؛ فروشگاه، کلینیک، رستوران و شرکتی." : "Websites and stores designed by Fatemeh Rostami: shops, clinics, restaurants and corporate sites.", alternates: { canonical: l === "fa" ? "/projects" : "/en/projects", languages: { "fa-IR": "/projects", en: "/en/projects", "x-default": "/projects" } } });
export async function ProjectsPage({ locale, category = "all" }: { locale: "fa" | "en"; category?: string }) {
  const fa = locale === "fa";
  return <main className="pf" dir={fa ? "rtl" : "ltr"}><SiteHeader locale={locale} path="/projects" />
    <div className="wrap service-page"><h1>{fa ? "پروژه‌ها و نمونه‌کارها" : "Projects"}</h1><Showcase key={category} locale={locale} initialCategory={category} initialContent={await getPublicContent()} /></div>
    </main>;
}
