"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { SeoScoreboard, hasScoreboard } from "./seo-scoreboard";
import { StageExperience } from "./stage-experience";
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers3, X, ZoomIn } from "lucide-react";
import { seoSites } from "@/lib/seo-sites";
import { seoCases, type SeoCaseId } from "@/lib/seo-cases";

export function SeoCaseView({ locale, id }: { locale: "fa" | "en"; id: SeoCaseId }) {
  const fa = locale === "fa", data = seoCases[id], base = fa ? "" : "/en";
  const evidence: Record<string, string> = data.evidence;
  const images = Object.keys(evidence);
  const [active, setActive] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const galleryStages = useMemo(() => data.stages.map(stage => ({
    title: stage.title[locale], images: stage.images.map(name => "/work/cases/" + name + ".webp")
  })), [data, locale]);
  function openImage(name: string) {
    setImageIndex(images.indexOf(name));
    viewer.current?.showModal();
  }
  function move(delta: number) {
    setImageIndex(i => (i + delta + images.length) % images.length);
  }
  return <div className="seo-case-wrap wrap">
    <Link className="seo-back" href={base + "/projects?category=seo"}>← {fa ? "بازگشت به پروژه‌های سئو" : "Back to SEO projects"}</Link>
    <div className="seo-case-hero">
      <div className="seo-case-kicker"><Layers3 size={18}/> {fa ? "مطالعه موردی سئو" : "SEO case study"}</div>
      <h1>{data.name[locale]}</h1>
      <p>{data.intro[locale]}</p>
      <figure className="seo-site-shot">
        <Image src={seoSites[id].image} alt={(fa ? "صفحه اصلی وب‌سایت " : "Home page of ") + seoSites[id].domain} width={1200} height={620} sizes="(max-width:900px) 90vw, 900px" priority/>
        <figcaption>{fa ? "وب‌سایت این مطالعه موردی:" : "Website in this case study:"} <bdi dir="ltr">{seoSites[id].domain}</bdi></figcaption>
      </figure>
      <div className="seo-hero-actions">
        <a href="#seo-process">{fa ? "مشاهده مراحل" : "Explore the process"} ↓</a>
        <a href={data.url} target="_blank" rel="noopener noreferrer">{fa ? "بازدید وب‌سایت" : "Visit website"} <ArrowUpRight size={17}/></a>
      </div>
    </div>
    {hasScoreboard(id) && <SeoScoreboard id={id} locale={locale} onOpen={openImage}/>}
    <div id="seo-process" className="seo-process">
      <h2>{fa ? "مسیر بهینه‌سازی" : "Optimization process"}</h2>
      <p>{fa ? "هر مرحله را انتخاب کنید. برای دیدن جزئیات گزارش، روی تصویر یا دکمه بزرگ‌نمایی بزنید." : "Choose a stage. Select an image or its zoom button to inspect the report."}</p>
      <nav className="seo-stage-nav" aria-label={fa ? "مراحل سئو" : "SEO stages"}>
        {data.stages.map((s, i) => <a key={s.title.en} href={"#stage-" + i} aria-current={active === i ? "step" : undefined} onClick={() => setActive(i)}>
          <span>{String(i + 1).padStart(2, "0")}</span>{s.title[locale]}
        </a>)}
      </nav>
      <StageExperience locale={locale} stages={galleryStages} onActiveChange={setActive}>
        {data.stages.map((stage, i) => <section key={stage.title.en} id={"stage-" + i} className="seo-stage">
          <div className="seo-stage-copy">
            <span className="seo-stage-number">{fa ? "مرحله" : "Stage"} {String(i + 1).padStart(2, "0")}</span>
            <h3>{stage.title[locale]}</h3><p>{stage.text[locale]}</p>
          </div>
          {stage.images.length > 0 && <div className="seo-evidence-deck">
            {stage.images.map((name, j) => <button key={name} type="button" className={"seo-evidence-card" + (j === 0 ? " featured" : "")} onClick={() => openImage(name)} aria-label={(fa ? "بزرگ‌نمایی گزارش " : "Enlarge report ") + evidence[name]}>
              <Image src={"/work/cases/" + name + ".webp"} alt="" width={1000} height={600} loading="lazy"/>
              <span><b dir="ltr">{evidence[name]}</b><span><ZoomIn size={16}/> {fa ? "بزرگ‌نمایی" : "Enlarge"}</span></span>
            </button>)}
          </div>}
        </section>)}
      </StageExperience>
      <p className="seo-note">{fa ? "امتیازهای آزمایشگاهی ممکن است تغییر کنند. تفاوت امتیازها به‌تنهایی اثر یک تغییر مشخص را اثبات نمی‌کند." : "Lab scores can vary. Score differences alone do not prove the effect of a specific change."}</p>
    </div>
    <dialog ref={viewer} className="seo-image-viewer" aria-label={fa ? "نمایش گزارش سئو" : "SEO report viewer"} onClick={e => { if (e.target === viewer.current) viewer.current.close(); }} onKeyDown={e => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}>
      <div className="seo-viewer-head"><b dir="ltr">{evidence[images[imageIndex]]}</b><button type="button" onClick={() => viewer.current?.close()} aria-label={fa ? "بستن" : "Close"}><X size={20}/></button></div>
      <Image src={"/work/cases/" + images[imageIndex] + ".webp"} alt={fa ? "گزارش تصویری سئو" : "SEO audit report"} width={1280} height={800}/>
      <div className="seo-viewer-nav">
        <button type="button" onClick={() => move(-1)}><ChevronLeft size={18}/> {fa ? "قبلی" : "Previous"}</button>
        <span dir="ltr">{imageIndex + 1} / {images.length}</span>
        <button type="button" onClick={() => move(1)}>{fa ? "بعدی" : "Next"} <ChevronRight size={18}/></button>
      </div>
    </dialog>
  </div>;
}

