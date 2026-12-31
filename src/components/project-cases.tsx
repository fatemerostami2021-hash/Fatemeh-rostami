"use client";
import Image from "next/image";
import Link from "next/link";
import { seoSites } from "@/lib/seo-sites";
import { caseStudies } from "@/lib/case-studies";

export function ProjectCases({ locale, category, excluded = [] }: { locale: "fa" | "en"; category: string; excluded?: string[] }) {
  const fa = locale === "fa", base = fa ? "" : "/en";
  const items = caseStudies.filter(c => !excluded.includes(c.id) && (category === "all" || category === c.category));
  // SEO cases first, then automation, each in its own grid so rows size independently.
  const groups = [items.filter(c => c.category === "seo"), items.filter(c => c.category !== "seo")].filter(g => g.length);
  return <>{groups.map(group => <ul key={group[0].category} className="showcase-grid case-grid">{group.map(c => {
    const slug = c.id === "kabab-seo" ? "kabab-dagh" : c.id === "portfolio-seo" ? "portfolio-site" : c.id === "luxora-seo" ? "luxora-store" : "apple-store";
    const site = c.category === "seo" ? seoSites[slug] : null;
    const href = c.category === "seo"
      ? base + "/projects/seo/" + slug
      : base + "/projects/automation/" + c.id;
    return <li key={c.id}><Link className="site-card case-card" href={href}>
      <div className="card-info"><small>{c[locale].kind}</small><p className="card-description">{c[locale].desc}</p></div>
      {site && <span className="case-site">
        <Image src={site.image} alt={(fa ? "تصویر وب‌سایت " : "Website: ") + site.domain} width={760} height={400} sizes="(max-width:600px) 90vw, 320px" loading="lazy"/>
        <bdi dir="ltr">{site.domain}</bdi>
        <span>{fa ? "گزارش سئوی این سایت ↓" : "SEO report for this site ↓"}</span>
      </span>}
      <Image src={"/work/cases/" + c.image + ".webp"} alt="" width={1000} height={500} sizes="(max-width:600px) 90vw, 320px" loading="lazy"/>
      <div className="card-name"><h3>{c[locale].name}</h3>
        <span className="case-open-hint">{fa ? "مشاهده مراحل و تصاویر ←" : "Explore stages and reports →"}</span></div>
    </Link></li>;
  })}</ul>)}</>;
}
