"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ExternalLink, X, MessageCircle, BadgeDollarSign } from "lucide-react";
import { sites, siteCats, catLabels } from "@/lib/sites";
import { PHONE } from "@/lib/services";

function Typed({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let id: ReturnType<typeof setInterval>;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      el.closest(".site-card")?.classList.add("in");
      id = setInterval(() => setN(v => { if (v >= text.length) { clearInterval(id); return v; } return v + 1; }), 24);
    }, { threshold: .4 });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(id); };
  }, [text]);
  return <p ref={ref} className={n < text.length ? "typed typing" : "typed"}><span className="typed-full">{text}</span><span className="typed-part" aria-hidden="true">{text.slice(0, n)}</span></p>;
}

export function Showcase({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa", base = fa ? "" : "/en";
  const ref = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState(sites[0]);
  const [cat, setCat] = useState<keyof ReturnType<typeof catLabels>>("all");
  const labels = catLabels(fa);
  const list = sites.filter(s => cat === "all" || siteCats[s.id] === cat);
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - .5) * 16}deg`);
    e.currentTarget.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - .5) * 16}deg`);
  };
  const reset = (e: PointerEvent<HTMLDivElement>) => { e.currentTarget.style.setProperty("--ry", "0deg"); e.currentTarget.style.setProperty("--rx", "0deg"); };
  const d = cur[locale];
  return <>
    <figure className="showcase-hero"><Image src="/work/hero.webp" alt={fa ? "نمونه‌ای از وب‌سایت‌های طراحی‌شده توسط فاطمه رستمی" : "Websites designed and built by Fatemeh Rostami"} width={1400} height={788} sizes="(max-width:900px) 100vw, 1100px" /></figure>
    <div className="showcase-layout">
      <aside className="showcase-side" aria-label={fa ? "فیلتر پروژه‌ها" : "Filter projects"}>
        <p className="dlg-title">{fa ? "فیلتر پروژه‌ها" : "Filter projects"}</p>
        <div className="side-chips">{(Object.keys(labels) as (keyof typeof labels)[]).map(k => <button type="button" key={k} aria-pressed={cat === k} onClick={() => setCat(k)}>{labels[k]}</button>)}</div>
        <p className="search-count" aria-live="polite">{list.length} {fa ? "پروژه" : "projects"}</p>
        <a className="side-link" href={`https://wa.me/${PHONE.slice(1)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> {fa ? "مشاوره در واتساپ" : "Consult on WhatsApp"}</a>
        <Link className="side-link" href={`${base}/pricing`}><BadgeDollarSign size={16} /> {fa ? "تعرفه‌ها" : "Pricing"}</Link>
      </aside>
      <ul className="showcase-grid">{list.map((s, i) => <li key={s.id} style={{ animationDelay: `${-i * .6}s` }}>
        <div className="site-card" onPointerMove={tilt} onPointerLeave={reset}>
          <div className="card-info"><small>{s[locale].kind}</small><Typed text={s[locale].desc} /></div>
          <Image src={`/work/${s.id}.webp`} alt="" width={760} height={400} sizes="(max-width:600px) 90vw, 320px" loading="lazy" />
          <span><h3><button type="button" className="card-btn" onClick={() => { setCur(s); ref.current?.showModal(); }}>{s[locale].name}</button></h3></span>
        </div></li>)}</ul>
    </div>
    <dialog ref={ref} className="search-dialog site-modal" dir={fa ? "rtl" : "ltr"} aria-label={d.name} onClick={e => e.target === ref.current && ref.current?.close()}>
      <div className="search-head"><p className="dlg-title">{d.name}</p><button type="button" onClick={() => ref.current?.close()} aria-label={fa ? "بستن" : "Close"}><X size={16} /></button></div>
      <Image src={`/work/${cur.id}.webp`} alt={d.name} width={760} height={400} className="modal-shot" />
      <p><small>{d.kind}</small></p><p>{d.desc}</p>
      <ul className="modal-feats">{d.feats.map(f => <li key={f}>✓ {f}</li>)}</ul>
      {cur.url ? <a className="button" href={cur.url} target="_blank" rel="noopener noreferrer"><span>{fa ? "مشاهده سایت" : "Visit site"}</span> <ExternalLink size={16} /></a> : null}
    </dialog></>;
}
