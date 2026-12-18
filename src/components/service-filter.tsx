"use client";
import { useState } from "react";
import Link from "next/link";
import { MessageCircle, BadgeDollarSign } from "lucide-react";
import { Globe, Smartphone, Bot, PenTool, Search, ShieldCheck, Gauge } from "lucide-react";
import { PHONE, services, serviceCats, svcCatLabels } from "@/lib/services";

const icons = [Globe, Smartphone, Bot, PenTool, Search, ShieldCheck, Gauge];
export function ServiceFilter({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa", base = fa ? "" : "/en";
  const [cat, setCat] = useState<"all" | "build" | "design" | "growth">("all");
  const labels = svcCatLabels(fa);
  const grid = <div className="service-grid">{services.map((item, i) => { if (cat !== "all" && serviceCats[item.slug] !== cat) return null; const Icon = icons[i]; return <article key={item.slug}><span>0{i + 1}</span><Icon className="service-icon" aria-hidden="true" /><h3><Link href={`${base}/services/${item.slug}`}>{item[locale].name}</Link></h3><p>{item[locale].text}</p></article>; })}</div>;
  return <div className="showcase-layout">
    <aside className="showcase-side" aria-label={fa ? "فیلتر خدمات" : "Filter services"}>
      <p className="dlg-title">{fa ? "فیلتر خدمات" : "Filter services"}</p>
      <div className="side-chips">{(Object.keys(labels) as (keyof typeof labels)[]).map(k => <button type="button" key={k} aria-pressed={cat === k} onClick={() => setCat(k)}>{labels[k]}</button>)}</div>
      <a className="side-link" href={`https://wa.me/${PHONE.slice(1)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> {fa ? "مشاوره در واتساپ" : "Consult on WhatsApp"}</a>
      <Link className="side-link" href={`${base}/pricing`}><BadgeDollarSign size={16} /> {fa ? "تعرفه‌ها" : "Pricing"}</Link>
    </aside>{grid}</div>;
}
