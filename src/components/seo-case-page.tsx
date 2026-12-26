import { notFound, redirect } from "next/navigation";
import { SiteHeader } from "./site-header";
import { SeoCaseView } from "./seo-case-view";
import { seoCases, type SeoCaseId } from "@/lib/seo-cases";
import { getPublicContent } from "@/lib/cms";
import { withSeo } from "@/lib/seo";

export function isSeoCaseId(value: string): value is SeoCaseId {
  return Object.hasOwn(seoCases, value);
}
export function caseMetadata(locale: "fa" | "en", slug: string) {
  if (!isSeoCaseId(slug)) return {};
  const data = seoCases[slug];
  return withSeo({ title: data.name[locale], description: data.intro[locale] }, locale, "/projects/seo/" + slug);
}
export async function SeoCasePage({ locale, slug }: { locale: "fa" | "en"; slug: string }) {
  if (!isSeoCaseId(slug)) notFound();
  const content = await getPublicContent();
  const original = slug === "kabab-dagh" ? "kabab-seo" : slug === "portfolio-site" ? "portfolio-seo" : slug === "luxora-store" ? "luxora-seo" : "apple-seo";
  if (content.hidden.some(e => e.type === "project" && e.slug === original)) notFound();
  if (content.entries.some(e => e.type === "project" && e.slug === original))
    redirect((locale === "fa" ? "" : "/en") + "/projects/" + original);
  return <main className="pf" dir={locale === "fa" ? "rtl" : "ltr"}>
    <SiteHeader locale={locale} path={"/projects/seo/" + slug}/>
    <SeoCaseView locale={locale} id={slug}/>
  </main>;
}

