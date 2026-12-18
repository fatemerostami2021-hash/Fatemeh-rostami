"use client";
import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { ExternalLink, X } from "lucide-react";
import { sites } from "@/lib/sites";

export function Showcase({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa";
  const ref = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState(sites[0]);
  const tilt = (e: PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - .5) * 16}deg`);
    e.currentTarget.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - .5) * 16}deg`);
  };
  const reset = (e: PointerEvent<HTMLButtonElement>) => { e.currentTarget.style.setProperty("--ry", "0deg"); e.currentTarget.style.setProperty("--rx", "0deg"); };
  const d = cur[locale];
  return <>
    <figure className="showcase-hero"><Image src="/work/hero.webp" alt={fa ? "نمونه‌ای از وب‌سایت‌های طراحی‌شده توسط فاطمه رستمی" : "Websites designed and built by Fatemeh Rostami"} width={1400} height={788} sizes="(max-width:900px) 100vw, 1100px" /></figure>
    <ul className="showcase-grid">{sites.map((s, i) => <li key={s.id} style={{ animationDelay: `${-i * .6}s` }}>
      <button type="button" className="site-card" onPointerMove={tilt} onPointerLeave={reset} onClick={() => { setCur(s); ref.current?.showModal(); }} aria-label={`${s[locale].name} — ${fa ? "جزئیات" : "details"}`}>
        <Image src={`/work/${s.id}.webp`} alt="" width={760} height={400} sizes="(max-width:600px) 90vw, 320px" loading="lazy" />
        <span><small>{s[locale].kind}</small><b>{s[locale].name}</b></span>
      </button></li>)}</ul>
    <dialog ref={ref} className="search-dialog site-modal" dir={fa ? "rtl" : "ltr"} aria-label={d.name} onClick={e => e.target === ref.current && ref.current?.close()}>
      <div className="search-head"><h2>{d.name}</h2><button type="button" onClick={() => ref.current?.close()} aria-label={fa ? "بستن" : "Close"}><X size={16} /></button></div>
      <Image src={`/work/${cur.id}.webp`} alt={d.name} width={760} height={400} className="modal-shot" />
      <p><small>{d.kind}</small></p><p>{d.desc}</p>
      <ul className="modal-feats">{d.feats.map(f => <li key={f}>✓ {f}</li>)}</ul>
      {cur.url ? <a className="button" href={cur.url} target="_blank" rel="noopener noreferrer"><span>{fa ? "مشاهدهٔ سایت" : "Visit site"}</span> <ExternalLink size={16} /></a> : null}
    </dialog></>;
}
