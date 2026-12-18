"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LayoutGrid, X, Globe, Smartphone, Bot, PenTool, Search, ShieldCheck, Gauge } from "lucide-react";
import { services } from "@/lib/services";
import { posts } from "@/lib/posts";
import { sites } from "@/lib/sites";

const icons = [Globe, Smartphone, Bot, PenTool, Search, ShieldCheck, Gauge];
export function MegaMenu({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa", base = fa ? "" : "/en";
  const [open, setOpen] = useState(false);
  const [f, setF] = useState<"all" | "service" | "project" | "article">("all");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const out = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    addEventListener("keydown", key); addEventListener("mousedown", out);
    return () => { removeEventListener("keydown", key); removeEventListener("mousedown", out); };
  }, [open]);
  const show = (k: string) => f === "all" || f === k;
  const chips = { all: fa ? "همه" : "All", service: fa ? "خدمات" : "Services", project: fa ? "پروژه‌ها" : "Projects", article: fa ? "مقاله‌ها" : "Articles" };
  return <div ref={box} className="mega-wrap">
    <button type="button" className="mega-btn" aria-expanded={open} aria-controls="mega-panel" onClick={() => setOpen(!open)}>{open ? <X size={15} /> : <LayoutGrid size={15} />} <span>{fa ? "منو" : "Menu"}</span></button>
    {open && <div id="mega-panel" className="mega" dir={fa ? "rtl" : "ltr"} onClick={() => setOpen(false)}>
      <div className="search-chips" onClick={e => e.stopPropagation()}>{(Object.keys(chips) as (keyof typeof chips)[]).map(k => <button type="button" key={k} aria-pressed={f === k} onClick={() => setF(k)}>{chips[k]}</button>)}</div>
      <div className="mega-cols">
        {show("service") && <nav aria-label={fa ? "خدمات" : "Services"}><p className="mega-h">{fa ? "خدمات" : "Services"}</p>{services.map((s, i) => { const I = icons[i]; return <Link key={s.slug} href={`${base}/services/${s.slug}`}><I size={16} aria-hidden="true" /> {s[locale].name}</Link>; })}</nav>}
        {show("project") && <div className="mega-projects"><p className="mega-h">{fa ? "پروژه‌ها" : "Projects"}</p><ul>{sites.map(s => <li key={s.id}><Link href={s.url ?? `${base || "/"}#work`} target={s.url ? "_blank" : undefined} rel={s.url ? "noopener noreferrer" : undefined}><Image src={`/work/${s.id}.webp`} alt="" width={160} height={90} loading="lazy" /><span>{s[locale].name}</span></Link></li>)}</ul></div>}
        {show("article") && <nav aria-label={fa ? "مقاله‌ها" : "Articles"}><p className="mega-h">{fa ? "مقاله‌ها" : "Articles"}</p>{posts.map(p => <Link key={p.slug} href={`${base}/blog/${p.slug}`}>{p[locale].title}</Link>)}<Link href={`${base}/contact`} className="mega-cta">{fa ? "درخواست پروژه ↗" : "Start a project ↗"}</Link></nav>}
      </div></div>}
  </div>;
}
