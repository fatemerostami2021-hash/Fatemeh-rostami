"use client";
import { useState } from "react";
import Link from "next/link";
import { MessageCircle, BadgeDollarSign, Globe, Smartphone, Bot, PenTool, Search, ShieldCheck, Gauge, ShoppingBag, X } from "lucide-react";
import { PHONE, services, serviceCats, svcCatLabels } from "@/lib/services";
import { guideDetails } from "@/lib/guide-details";

const icons = [Globe, Smartphone, Bot, PenTool, Search, ShieldCheck, Gauge, ShoppingBag];
const guideFor = Object.fromEntries(Object.entries(guideDetails).map(([slug, detail]) => [detail.service, slug]));

export function ServiceFilter({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa", base = fa ? "" : "/en";
  const [cat, setCat] = useState<"all" | "build" | "design" | "growth">("all");
  const labels = svcCatLabels(fa);
  return <div className="showcase-layout">
    <aside className="showcase-side" aria-label={fa ? "فیلتر خدمات" : "Filter services"}>
      <p className="dlg-title">{fa ? "فیلتر خدمات" : "Filter services"}</p>
      <div className="side-chips">{(Object.keys(labels) as (keyof typeof labels)[]).map(k =>
        <button type="button" key={k} aria-pressed={cat === k} onClick={() => setCat(k)}>{labels[k]}</button>)}</div>
      {cat !== "all" && <button className="filter-reset" type="button" onClick={() => setCat("all")}><X size={16}/> {fa ? "بستن فیلتر و نمایش همه" : "Clear filter and show all"}</button>}
      <a className="side-link" href={"https://wa.me/" + PHONE.slice(1)} target="_blank" rel="noopener noreferrer"><MessageCircle size={16}/> {fa ? "مشاوره در واتساپ" : "Consult on WhatsApp"}</a>
      <Link className="side-link" href={base + "/pricing"}><BadgeDollarSign size={16}/> {fa ? "تعرفه‌ها" : "Pricing"}</Link>
    </aside>
    <div className="service-grid">{services.map((item, i) => {
      if (cat !== "all" && serviceCats[item.slug] !== cat) return null;
      const Icon = icons[i], slug = guideFor[item.slug];
      const href = slug ? base + "/articles/" + slug : base + "/services/" + item.slug;
      return <article className="linked-service-card" key={item.slug}>
        <span>0{i + 1}</span><Icon className="service-icon" aria-hidden="true"/>
        <h3><Link className="service-card-link" href={href} aria-label={(fa ? "مطالعه مقاله " : "Read the article on ") + item[locale].name}>{item[locale].name}</Link></h3>
        <p>{item[locale].text}</p>
        <span className="service-read" aria-hidden="true">{fa ? "خواندن مقاله ←" : "Read article →"}</span>
      </article>;
    })}</div>
  </div>;
}
