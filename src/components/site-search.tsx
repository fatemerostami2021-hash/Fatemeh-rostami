"use client";
import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { buildItems, kindLabels, type Kind } from "./search-data";

export function SiteSearch({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa";
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<"all" | Kind>("all");
  const items = useMemo(() => buildItems(locale), [locale]);
  const labels = kindLabels(fa);
  const term = q.trim().toLowerCase().replace(/ي/g, "ی");
  const found = items.filter(i => (kind === "all" || i.kind === kind) && `${i.title} ${i.text} ${i.keys}`.toLowerCase().includes(term));
  const close = () => ref.current?.close();
  return <>
    <button type="button" className="search-btn" onClick={() => ref.current?.showModal()} aria-label={fa ? "جست‌وجو" : "Search"}><Search size={15} /> <span>{fa ? "جست‌وجو" : "Search"}</span></button>
    <dialog ref={ref} className="search-dialog" dir={fa ? "rtl" : "ltr"} aria-label={fa ? "جست‌وجو در سایت" : "Search the site"} onClick={e => e.target === ref.current && close()}>
      <div className="search-head"><p className="dlg-title">{fa ? "جست‌وجو در همهٔ بخش‌های سایت" : "Search everything on the site"}</p><button type="button" onClick={close} aria-label={fa ? "بستن" : "Close"}><X size={16} /></button></div>
      <input type="search" autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder={fa ? "مثلاً «سئو»، «رستوران» یا «کلینیک»" : "Try “SEO”, “restaurant” or “clinic”"} aria-label={fa ? "عبارت جست‌وجو" : "Search term"} />
      <div className="search-chips">{(Object.keys(labels) as ("all" | Kind)[]).map(k => <button type="button" key={k} aria-pressed={kind === k} onClick={() => setKind(k)}>{labels[k]}</button>)}</div>
      <p className="search-count" aria-live="polite">{found.length} {fa ? "نتیجه" : "results"}</p>
      <ul>{found.map(i => <li key={i.kind + i.href + i.title}><Link href={i.href} onClick={close} target={i.ext ? "_blank" : undefined} rel={i.ext ? "noopener noreferrer" : undefined} className="result">
        {i.img && <Image src={i.img} alt="" width={96} height={54} loading="lazy" />}
        <span><small>{labels[i.kind]}</small><b>{i.title}</b><em>{i.text}</em></span></Link></li>)}</ul>
      {!found.length && <p>{fa ? "نتیجه‌ای پیدا نشد." : "No results."}</p>}
    </dialog></>;
}
