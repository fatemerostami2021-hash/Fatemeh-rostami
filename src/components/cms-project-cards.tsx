"use client";
import Image from "next/image";
import Link from "next/link";
import { cmsHref, type CmsEntry } from "@/lib/cms-types";
import { matchesProject } from "@/lib/project-filter";

export function CmsProjectCards({ entries, locale, category }: { entries: CmsEntry[]; locale: "fa" | "en"; category: string }) {
  const fa = locale === "fa";
  return <ul className="showcase-grid case-grid">{entries.filter(e => e.type === "project" && matchesProject(e.slug, e.category, category)).map(e =>
    <li key={e.id}><Link className="site-card case-card" href={cmsHref(e, locale)}>
      <div className="card-info"><small>{({ website: fa ? "وب‌سایت" : "Website", automation: fa ? "اتوماسیون" : "Automation", seo: "SEO" } as Record<string,string>)[e.category]}</small>
        <p className="card-description">{e.data[locale].summary}</p></div>
      {e.data.image && <Image src={e.data.image} alt="" width={760} height={400} sizes="(max-width:600px) 90vw, 320px"/>}
      <div className="card-name"><h3>{e.data[locale].title}</h3>
        <span className="case-open-hint">{fa ? "مشاهده پروژه و مراحل ←" : "Explore project and stages →"}</span></div>
    </Link></li>)}</ul>;
}
