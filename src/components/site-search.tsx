"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { services } from "@/lib/services";

export function SiteSearch({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa", base = fa ? "" : "/en";
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");
  const types = { all: fa ? "همه" : "All", service: fa ? "خدمات" : "Services", page: fa ? "صفحه‌ها" : "Pages" };
  const items = [
    ...services.map(s => ({ type: "service", href: `${base}/services/${s.slug}`, title: s[locale].name, text: s[locale].text, keys: `${s.fa.name} ${s.en.name}` })),
    { type: "page", href: `${base}/about`, title: fa ? "درباره من" : "About", text: fa ? "تجربه و رویکرد کاری" : "Experience and approach", keys: "about درباره" },
    { type: "page", href: `${base}/contact`, title: fa ? "تماس" : "Contact", text: fa ? "ارسال درخواست پروژه" : "Send a project inquiry", keys: "contact تماس" },
    { type: "page", href: `${base || "/"}#work`, title: fa ? "پروژه‌ها" : "Projects", text: "VÉRION · Kabab Dagh · Bonyan Sazeh · E-ZONE · FitZone", keys: "portfolio work نمونه کار" },
  ];
  const term = q.trim().toLowerCase();
  const found = items.filter(i => (type === "all" || i.type === type) && `${i.title} ${i.text} ${i.keys}`.toLowerCase().includes(term));
  const close = () => ref.current?.close();
  return <>
    <button type="button" className="search-btn" onClick={() => ref.current?.showModal()} aria-label={fa ? "جست‌وجو" : "Search"}>⌕ <span>{fa ? "جست‌وجو" : "Search"}</span></button>
    <dialog ref={ref} className="search-dialog" dir={fa ? "rtl" : "ltr"} aria-label={fa ? "جست‌وجو در سایت" : "Search the site"}>
      <div className="search-head"><h2>{fa ? "جست‌وجو در سایت" : "Search the site"}</h2><button type="button" onClick={close} aria-label={fa ? "بستن" : "Close"}>✕</button></div>
      <input type="search" autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder={fa ? "مثلاً «سئو» یا «اپلیکیشن»" : "Try “SEO” or “app”"} aria-label={fa ? "عبارت جست‌وجو" : "Search term"} />
      <div className="search-chips">{Object.entries(types).map(([k, v]) => <button type="button" key={k} aria-pressed={type === k} onClick={() => setType(k)}>{v}</button>)}</div>
      <ul>{found.map(i => <li key={i.href}><Link href={i.href} onClick={close}><small>{types[i.type as keyof typeof types]}</small><b>{i.title}</b><p>{i.text}</p></Link></li>)}</ul>
      {!found.length && <p>{fa ? "نتیجه‌ای پیدا نشد." : "No results."}</p>}
    </dialog>
  </>;
}
