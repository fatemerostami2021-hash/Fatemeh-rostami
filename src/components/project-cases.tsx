"use client";
import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/lib/case-studies";

export function ProjectCases({ locale, category, excluded = [] }: { locale: "fa" | "en"; category: string; excluded?: string[] }) {
  const fa = locale === "fa", base = fa ? "" : "/en";
  const items = caseStudies.filter(c => !excluded.includes(c.id) && (category === "all" || category === c.category));
  return <ul className="showcase-grid case-grid">{items.map(c => {
    const href = c.category === "seo"
      ? base + "/projects/seo/" + (c.id === "kabab-seo" ? "kabab-dagh" : c.id === "portfolio-seo" ? "portfolio-site" : "apple-store")
      : base + "/projects/automation/" + c.id;
    return <li key={c.id}><div className="site-card case-card">
      <div className="card-info"><small>{c[locale].kind}</small><p className="card-description">{c[locale].desc}</p></div>
      <Image src={"/work/cases/" + c.image + ".webp"} alt="" width={1000} height={500} sizes="(max-width:600px) 90vw, 320px" loading="lazy"/>
      <div className="card-name"><h3><Link className="card-btn" href={href}>{c[locale].name}</Link></h3>
        <span className="case-open-hint">{fa ? "مشاهده مراحل و تصاویر ←" : "Explore stages and reports →"}</span></div>
    </div></li>;
  })}</ul>;
}
