"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Globe, Smartphone, Bot, PenTool, Search, ShieldCheck, Gauge } from "lucide-react";
import { services, serviceCats, svcCatLabels } from "@/lib/services";
import { posts } from "@/lib/posts";
import { sites, siteCats, catLabels } from "@/lib/sites";

const icons = [Globe, Smartphone, Bot, PenTool, Search, ShieldCheck, Gauge];
export function MegaMenu({ locale, open, setOpen }: { locale: "fa" | "en"; open: boolean; setOpen: (v: boolean) => void }) {
  const fa = locale === "fa", base = fa ? "" : "/en";
  const [f, setF] = useState<"all" | "service" | "project" | "article">("all");
  const [sc, setSc] = useState<"all" | "build" | "design" | "growth">("all");
  const [pc, setPc] = useState<"all" | "shop" | "corp" | "medical" | "food" | "cars">("all");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const out = (e: MouseEvent) => { const t = e.target as Element; if (!box.current?.contains(t) && !t.closest(".dock")) setOpen(false); };
    addEventListener("keydown", key); addEventListener("mousedown", out);
    return () => { removeEventListener("keydown", key); removeEventListener("mousedown", out); };
  }, [open, setOpen]);
  const show = (k: string) => f === "all" || f === k;
  const chips = { all: fa ? "همه" : "All", service: fa ? "خدمات" : "Services", project: fa ? "پروژه‌ها" : "Projects", article: fa ? "مقاله‌ها" : "Articles" };
  return <div ref={box} className="mega-host">
        {open && <div id="mega-panel" className="mega" dir={fa ? "rtl" : "ltr"} onClick={() => setOpen(false)}>
      <button type="button" className="mega-close" onClick={() => setOpen(false)} aria-label={fa ? "بستن" : "Close"}><X size={18} /></button>
      <div className="search-chips" onClick={e => e.stopPropagation()}>{(Object.keys(chips) as (keyof typeof chips)[]).map(k => <button type="button" key={k} aria-pressed={f === k} onClick={() => setF(k)}>{chips[k]}</button>)}</div>
      {show("service") && <div className="search-chips" onClick={e => e.stopPropagation()}><b>{fa ? "خدمات:" : "Services:"}</b>{(Object.entries(svcCatLabels(fa)) as ["all" | "build" | "design" | "growth", string][]).map(([k, v]) => <button type="button" key={k} aria-pressed={sc === k} onClick={() => setSc(k)}>{v}</button>)}</div>}
      {show("project") && <div className="search-chips" onClick={e => e.stopPropagation()}><b>{fa ? "پروژه‌ها:" : "Projects:"}</b>{(Object.entries(catLabels(fa)) as ["all" | "shop" | "corp" | "medical" | "food" | "cars", string][]).map(([k, v]) => <button type="button" key={k} aria-pressed={pc === k} onClick={() => setPc(k)}>{v}</button>)}</div>}
      <div className="mega-cols">
        {show("service") && <nav aria-label={fa ? "خدمات" : "Services"}><p className="mega-h">{fa ? "خدمات" : "Services"}</p>{services.map((s, i) => { if (sc !== "all" && serviceCats[s.slug] !== sc) return null; const I = icons[i]; return <Link key={s.slug} href={`${base}/services/${s.slug}`}><I size={16} aria-hidden="true" /> {s[locale].name}</Link>; })}</nav>}
        {show("project") && <div className="mega-projects"><p className="mega-h">{fa ? "پروژه‌ها" : "Projects"}</p><ul>{sites.filter(s => pc === "all" || siteCats[s.id] === pc).map(s => <li key={s.id}><Link href={s.url ?? `${base}/projects`} target={s.url ? "_blank" : undefined} rel={s.url ? "noopener noreferrer" : undefined}><Image src={`/work/${s.id}.webp`} alt="" width={160} height={90} loading="lazy" /><span>{s[locale].name}</span></Link></li>)}</ul></div>}
        {show("article") && <nav aria-label={fa ? "مقاله‌ها" : "Articles"}><p className="mega-h">{fa ? "مقاله‌ها" : "Articles"}</p>{posts.map(p => <Link key={p.slug} href={`${base}/articles/${p.slug}`}>{p[locale].title}</Link>)}<Link href={`${base}/pricing`}>{fa ? "تعرفه‌ها" : "Pricing"}</Link><Link href={`${base}/contact`} className="mega-cta">{fa ? "درخواست پروژه ↗" : "Start a project ↗"}</Link></nav>}
      </div></div>}
  </div>;
}
