import { notFound } from "next/navigation";
import { SiteHeader } from "./site-header";
import { SeoCaseView } from "./seo-case-view";
import { seoCases, type SeoCaseId } from "@/lib/seo-cases";
import { withSeo } from "@/lib/seo";

export function isSeoCaseId(value: string): value is SeoCaseId {
  return Object.hasOwn(seoCases, value);
}
export function caseMetadata(locale: "fa" | "en", slug: string) {
  if (!isSeoCaseId(slug)) return {};
  const data = seoCases[slug];
  return withSeo({ title: data.name[locale], description: data.intro[locale] }, locale, "/projects/seo/" + slug);
}
export function SeoCasePage({ locale, slug }: { locale: "fa" | "en"; slug: string }) {
  if (!isSeoCaseId(slug)) notFound();
  return <main className="pf" dir={locale === "fa" ? "rtl" : "ltr"}>
    <SiteHeader locale={locale} path={"/projects/seo/" + slug}/>
    <SeoCaseView locale={locale} id={slug}/>
  </main>;
}

