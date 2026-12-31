"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { X, MessageCircle, BadgeDollarSign, SlidersHorizontal } from "lucide-react";
import { ProjectArcs } from "./project-arcs";
import { sites, catLabels } from "@/lib/sites";
import { VisitSiteButton } from "./visit-site-button";
import { ProjectCases } from "./project-cases";
import { caseStudies } from "@/lib/case-studies";
import { useCmsContent } from "./use-cms-content";
import { CmsProjectCards } from "./cms-project-cards";
import type { PublicContent } from "@/lib/cms";
import { matchesProject } from "@/lib/project-filter";
import { PHONE } from "@/lib/services";

export function Showcase({ locale, compact = false, initialCategory = "all", initialContent }: { locale: "fa" | "en"; compact?: boolean; initialCategory?: string; initialContent?: PublicContent }) {
  const fa = locale === "fa", base = fa ? "" : "/en";
  const ref = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState(sites[0]);
  const [cat, setCat] = useState<keyof ReturnType<typeof catLabels>>(() => Object.hasOwn(catLabels(fa), initialCategory) ? initialCategory as keyof ReturnType<typeof catLabels> : "all");
  const labels = catLabels(fa);
  const content = useCmsContent(true, initialContent);
  const projects = content.entries.filter(e => e.type === "project");
  const excluded = [...projects.map(e => e.slug), ...content.hidden.filter(e => e.type === "project").map(e => e.slug)];
  const list = sites.filter(s => !excluded.includes(s.id) && matchesProject(s.id, "website", cat));
  const count = list.length + projects.filter(e => matchesProject(e.slug, e.category, cat)).length
    + caseStudies.filter(c => !excluded.includes(c.id) && (cat === "all" || c.category === cat)).length;
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - .5) * 16}deg`);
    e.currentTarget.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - .5) * 16}deg`);
  };
  const reset = (e: PointerEvent<HTMLDivElement>) => { e.currentTarget.style.setProperty("--ry", "0deg"); e.currentTarget.style.setProperty("--rx", "0deg"); };
  const d = cur[locale];
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  const total = (k: keyof typeof labels) => sites.filter(s => !excluded.includes(s.id) && matchesProject(s.id, "website", k)).length
    + projects.filter(e => matchesProject(e.slug, e.category, k)).length
    + caseStudies.filter(c => !excluded.includes(c.id) && (k === "all" || c.category === k)).length;
  return <>
    {!compact && <figure className="showcase-hero"><Image src="/work/hero.webp" alt={fa ? "نمونه‌ای از وب‌سایت‌های طراحی‌شده توسط فاطمه رستمی" : "Websites designed and built by Fatemeh Rostami"} width={1400} height={788} sizes="(max-width:900px) 100vw, 1100px" /></figure>}
    <ProjectArcs locale={locale} onSelect={site => { setCur(site); ref.current?.showModal(); }} />
    <div className="pj-layout">
      <button type="button" className="pj-toggle" aria-expanded={open} aria-controls="pj-side" onClick={() => setOpen(true)}><SlidersHorizontal size={18} /> {fa ? "فیلتر و اطلاعات" : "Filters & info"} · {labels[cat]} ({count})</button>
      {open && <button type="button" className="pj-backdrop" aria-label={fa ? "بستن" : "Close"} onClick={() => setOpen(false)} />}
      <aside id="pj-side" className={open ? "pj-side open" : "pj-side"} data-lenis-prevent aria-label={fa ? "فیلتر پروژه‌ها" : "Filter projects"}>
        <button type="button" className="pj-close" onClick={() => setOpen(false)} aria-label={fa ? "بستن" : "Close"}><X size={18} /></button>
        <p className="pj-title">{fa ? "دسته‌بندی" : "Categories"}</p>
        <div className="pj-filters">{(Object.keys(labels) as (keyof typeof labels)[]).filter(k => !compact || ["all","website","automation","seo","telegram","video","logo"].includes(k)).map(k => <button type="button" key={k} aria-pressed={cat === k} onClick={() => { setCat(k); setOpen(false); }}><span>{labels[k]}</span><b>{total(k)}</b></button>)}</div>
        <p className="pj-count" aria-live="polite">{count} {fa ? "پروژه" : "projects"}</p>
        <a className="pj-link" href={`https://wa.me/${PHONE.slice(1)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> {fa ? "مشاوره در واتساپ" : "Consult on WhatsApp"}</a>
        <Link className="pj-link" href={`${base}/pricing`}><BadgeDollarSign size={16} /> {fa ? "تعرفه‌ها" : "Pricing"}</Link>
      </aside>
      <div className="pj-main">
      <ul className="showcase-grid">{list.map(s => <li key={s.id}>
        <div className="site-card" onPointerMove={tilt} onPointerLeave={reset}>
          <div className="card-info"><small>{s[locale].kind}</small><p className="card-description">{s[locale].desc}</p></div>
          <Image src={`/work/${s.id}.webp`} alt="" width={760} height={400} sizes="(max-width:600px) 90vw, 320px" loading="lazy" />
          <div className="card-name"><h3>{s[locale].name}</h3></div>
          <button type="button" className="project-card-hit" aria-label={(fa ? "مشاهده پروژه " : "Explore project ") + s[locale].name} onClick={() => { setCur(s); ref.current?.showModal(); }} />
        </div></li>)}</ul>
    {count === 0 && <p className="filter-empty">{fa ? "نمونه‌کار این بخش به‌زودی اضافه می‌شود." : "Samples for this service are coming soon."} <a href={`https://wa.me/${PHONE.slice(1)}`} target="_blank" rel="noopener noreferrer">{fa ? "سفارش در واتساپ" : "Order on WhatsApp"}</a></p>}
    <ProjectCases locale={locale} category={cat} excluded={excluded}/>
    <CmsProjectCards entries={projects} locale={locale} category={cat}/>
      </div>
    </div>
    <dialog ref={ref} className="search-dialog site-modal" dir={fa ? "rtl" : "ltr"} aria-label={d.name} onClick={e => e.target === ref.current && ref.current?.close()}>
      <div className="search-head"><p className="dlg-title">{d.name}</p><button type="button" onClick={() => ref.current?.close()} aria-label={fa ? "بستن" : "Close"}><X size={16} /></button></div>
      {cur.url ? <a className="modal-shot-link" href={cur.url} target="_blank" rel="noopener noreferrer" aria-label={fa ? `مشاهده سایت ${d.name} در زبانه جدید` : `Visit ${d.name} in a new tab`}><Image src={`/work/${cur.id}.webp`} alt="" width={760} height={400} className="modal-shot" /></a> : <Image src={`/work/${cur.id}.webp`} alt={d.name} width={760} height={400} className="modal-shot" />}
      <p><small>{d.kind}</small></p><p>{d.desc}</p>
      <ul className="modal-feats">{d.feats.map(f => <li key={f}>✓ {f}</li>)}</ul>
      {cur.url ? <VisitSiteButton href={cur.url} locale={locale} /> : null}
    </dialog></>;
}
