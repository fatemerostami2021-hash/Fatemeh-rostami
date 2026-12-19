import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { services, SITE_URL } from "@/lib/services";
import { posts } from "@/lib/posts";
import { guideDetails } from "@/lib/guide-details";

export type Props = { params: Promise<{ slug: string }> };
export const serviceParams = () => services.map(s => ({ slug: s.slug }));
export async function serviceMeta(params: Props["params"], locale: "fa" | "en"): Promise<Metadata> {
  const { slug } = await params, s = services.find(x => x.slug === slug);
  if (!s) return {};
  const fa = `/services/${slug}`, en = `/en/services/${slug}`;
  return withSeo({ title: locale === "fa" ? `${s.fa.name} در شیراز` : `${s.en.name} in Shiraz | Fatemeh Rostami`, description: s[locale].text, alternates: { canonical: locale === "fa" ? fa : en, languages: { "fa-IR": fa, en, "x-default": fa } } }, locale, "/services/" + slug);
}
export async function ServicePage({ params, locale }: { params: Props["params"]; locale: "fa" | "en" }) {
  const { slug } = await params, s = services.find(x => x.slug === slug);
  if (!s) notFound();
  const fa = locale === "fa";
  const guides = posts.filter(p => guideDetails[p.slug]?.service === slug);
  const ld = { "@context": "https://schema.org", "@type": "Service", name: s[locale].name, description: s[locale].text, areaServed: "IR", provider: { "@type": "Person", name: "Fatemeh Rostami", url: SITE_URL } };
  return <main className="pf" dir={fa ? "rtl" : "ltr"}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    <SiteHeader locale={locale} service={slug} />
    <article className="wrap service-page"><h1>{s[locale].name}</h1><p>{s[locale].text}</p>
      <Link className="button" href={fa ? "/contact" : "/en/contact"}>{fa ? "درباره پروژه‌تان گفت‌وگو کنیم" : "Discuss your project"}</Link>
      {guides.length > 0 && <section><h2>{fa ? "مقاله‌های مرتبط" : "Related guides"}</h2><ul>{guides.map(p => <li key={p.slug}><Link href={(fa ? "" : "/en") + "/articles/" + p.slug}>{p[locale].title}</Link></li>)}</ul></section>}
      <h2>{fa ? "خدمات دیگر" : "Other services"}</h2>
      <ul>{services.filter(x => x.slug !== slug).map(x => <li key={x.slug}><Link href={`${fa ? "" : "/en"}/services/${x.slug}`}>{x[locale].name}</Link></li>)}</ul>
    </article>
  </main>;
}
