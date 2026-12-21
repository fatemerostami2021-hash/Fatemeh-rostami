"use client";
import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { buildItems, kindLabels, type Kind } from "./search-data";
import { useCmsContent } from "./use-cms-content";
import { projectCategories } from "@/lib/cms-types";

const normalize = (s: string) => s.toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\u200c/g, " ");
export function SiteSearch({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa", ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState(""), [kind, setKind] = useState<"all" | Kind>("all");
  const [category, setCategory] = useState("all"), [open, setOpen] = useState(false);
  const content = useCmsContent(open);
  const items = useMemo(() => buildItems(locale, content), [locale, content]);
  const labels = kindLabels(fa), term = normalize(q.trim());
  const found = items.filter(i => (kind === "all" || i.kind === kind) &&
    (kind !== "project" || category === "all" || i.projectCategory === category) &&
    normalize(i.title + " " + i.text + " " + i.keys).includes(term));
  const close = () => ref.current?.close();
  const cats: Record<string,string> = { all: fa ? "همه" : "All", website: fa ? "وب‌سایت" : "Websites", automation: fa ? "اتوماسیون" : "Automation", seo: "SEO" };
  return <>
    <button type="button" className="search-btn" onClick={() => { setOpen(true); ref.current?.showModal(); }} aria-label={fa ? "جست‌وجو" : "Search"}><Search size={15}/> <span>{fa ? "جست‌وجو" : "Search"}</span></button>
    <dialog ref={ref} className="search-dialog" dir={fa ? "rtl" : "ltr"} aria-label={fa ? "جست‌وجو در سایت" : "Search the site"} onClose={() => setOpen(false)} onClick={e => e.target === ref.current && close()}>
      <div className="search-head"><p className="dlg-title">{fa ? "جست‌وجو در همه بخش‌های سایت" : "Search everything"}</p><button type="button" onClick={close} aria-label={fa ? "بستن" : "Close"}><X size={16}/></button></div>
      <input type="search" autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder={fa ? "مثلاً سئو، اتوماسیون یا مقاله" : "Try SEO, automation or articles"} aria-label={fa ? "عبارت جست‌وجو" : "Search term"}/>
      <div className="search-chips">{(Object.keys(labels) as ("all" | Kind)[]).map(k => <button type="button" key={k} aria-pressed={kind === k} onClick={() => { setKind(k); setCategory("all"); }}>{labels[k]}</button>)}</div>
      {kind === "project" && <div className="search-chips" aria-label={fa ? "دسته پروژه" : "Project category"}>{["all", ...projectCategories].map(k => <button type="button" key={k} aria-pressed={category === k} onClick={() => setCategory(k)}>{cats[k]}</button>)}</div>}
      <p className="search-count" aria-live="polite">{found.length} {fa ? "نتیجه" : "results"}</p>
      <ul>{found.map(i => <li key={i.kind + i.href + i.title}><Link href={i.href} onClick={close} target={i.ext ? "_blank" : undefined} rel={i.ext ? "noopener noreferrer" : undefined} className="result">
        {i.img && <Image src={i.img} alt="" width={96} height={54} loading="lazy"/>}
        <span><small>{labels[i.kind]}{i.projectCategory ? " · " + cats[i.projectCategory] : ""}</small><b>{i.title}</b><em>{i.text}</em></span>
      </Link></li>)}</ul>
      {!found.length && <p>{fa ? "نتیجه‌ای پیدا نشد." : "No results."}</p>}
    </dialog>
  </>;
}
