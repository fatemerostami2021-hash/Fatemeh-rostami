"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, Images, X, ZoomIn } from "lucide-react";

gsap.registerPlugin(useGSAP);

type Stage = { title: string; images: string[] };

export function StageExperience({ locale, stages, children, onActiveChange }: {
  locale: "fa" | "en"; stages: Stage[]; children: ReactNode; onActiveChange?: (index: number) => void;
}) {
  const fa = locale === "fa";
  const list = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [selection, setSelection] = useState({ stage: 0, image: 0 });
  const stage = stages[active];
  const files = stage?.images.filter(Boolean) ?? [];
  const selected = selection.stage === active ? Math.min(selection.image, Math.max(0, files.length - 1)) : 0;

  useEffect(() => {
    const sections = Array.from(list.current?.children ?? []);
    const observer = new IntersectionObserver(entries => {
      const current = entries.filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!current) return;
      const index = sections.indexOf(current.target);
      if (index >= 0) { setActive(index); onActiveChange?.(index); }
    }, { rootMargin: "-30% 0px -45% 0px", threshold: 0 });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [onActiveChange, stages]);

  useGSAP(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && preview.current) {
      gsap.fromTo(preview.current, { opacity: 0.5, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
    }
  }, { scope: preview, dependencies: [active, selected], revertOnUpdate: true });

  function select(index: number) { setSelection({ stage: active, image: index }); }
  function move(delta: number) { if (files.length) select((selected + delta + files.length) % files.length); }

  if (!stages.some(s => s.images.some(Boolean))) return <div className="seo-stages">{children}</div>;

  return <div className="stage-experience">
    <div className="seo-stages" ref={list}>{children}</div>
    <aside className="stage-preview" aria-label={fa ? "پیش‌نمایش مرحله جاری" : "Current stage preview"}>
      <div className="stage-preview-head"><Images size={17}/><span>{fa ? "گالری مراحل" : "Stage gallery"}</span><b dir="ltr">{active + 1} / {stages.length}</b></div>
      <div ref={preview} className="stage-preview-content">
        <h3>{stage?.title}</h3>
        {files.length ? <button className="stage-preview-image" type="button" onClick={() => dialog.current?.showModal()}>
          <Image src={files[selected]} alt={stage.title} width={1000} height={600}/>
          <span><ZoomIn size={16}/> {fa ? "بزرگ‌نمایی گزارش" : "Enlarge report"}</span>
        </button> : <p>{fa ? "برای این مرحله تصویری ثبت نشده است." : "No image is recorded for this stage."}</p>}
      </div>
      {files.length > 1 && <div className="stage-preview-controls">
        <button type="button" onClick={() => move(-1)} aria-label={fa ? "تصویر قبلی" : "Previous image"}><ChevronLeft size={18}/></button>
        <span dir="ltr">{selected + 1} / {files.length}</span>
        <button type="button" onClick={() => move(1)} aria-label={fa ? "تصویر بعدی" : "Next image"}><ChevronRight size={18}/></button>
      </div>}
      {files.length > 0 && <dialog ref={dialog} className="seo-image-viewer" aria-label={fa ? "نمایش گزارش" : "Report viewer"}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <div className="seo-viewer-head"><b>{stage.title}</b><button type="button" onClick={() => dialog.current?.close()} aria-label={fa ? "بستن" : "Close"}><X size={20}/></button></div>
        <Image src={files[selected]} alt={stage.title} width={1280} height={800}/>
        {files.length > 1 && <div className="seo-viewer-nav">
          <button type="button" onClick={() => move(-1)}>{fa ? "قبلی" : "Previous"}</button>
          <span dir="ltr">{selected + 1} / {files.length}</span>
          <button type="button" onClick={() => move(1)}>{fa ? "بعدی" : "Next"}</button>
        </div>}
      </dialog>}
    </aside>
  </div>;
}
