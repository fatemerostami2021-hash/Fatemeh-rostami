"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { caseStudies } from "@/lib/case-studies";

export function ProjectCases({ locale, category }: { locale: "fa" | "en"; category: string }) {
  const fa = locale === "fa";
  const [selected, setSelected] = useState<(typeof caseStudies)[number]>(caseStudies[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  const items = caseStudies.filter(c => category === "all" || category === c.category);
  const d = selected[locale];
  return <>
    <ul className="showcase-grid case-grid">{items.map(c => <li key={c.id}><div className="site-card case-card">
      <div className="card-info"><small>{c[locale].kind}</small><p className="card-description">{c[locale].desc}</p></div>
      <Image src={`/work/cases/${c.image}.webp`} alt="" width={1000} height={500} sizes="(max-width:600px) 90vw, 320px" loading="lazy"/>
      <div className="card-name">{c.category === "seo" ? <>
        <h3><Link className="card-btn" href={(fa ? "" : "/en") + "/projects/seo/" + (c.id === "kabab-seo" ? "kabab-dagh" : "apple-store")}>{c[locale].name}</Link></h3>
        <span className="case-open-hint">{fa ? "مشاهده مراحل و تصاویر ←" : "Explore stages and reports →"}</span>
      </> : <h3><button className="card-btn" type="button" onClick={() => { setSelected(c); dialog.current?.showModal(); }}>{c[locale].name}</button></h3>}</div>
    </div></li>)}</ul>
    <dialog ref={dialog} className="search-dialog site-modal case-dialog" dir={fa ? "rtl" : "ltr"} aria-label={d.name} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      <div className="search-head"><h2 className="dlg-title">{d.name}</h2><button type="button" onClick={() => dialog.current?.close()} aria-label={fa ? "بستن" : "Close"}><X size={18}/></button></div>
      <p>{d.desc}</p>
      <a href={`/work/cases/${selected.image}.webp`} target="_blank" rel="noopener noreferrer"><Image src={`/work/cases/${selected.image}.webp`} alt={fa ? "تصویر مستندات پروژه" : "Project documentation"} width={1280} height={700} className="case-evidence"/></a>
      <h3>{fa ? "مراحل کار" : "Workflow"}</h3>
      <ol>{d.steps.map(step => <li key={step}>{step}</li>)}</ol>
      {selected.category === "automation" && <>
        <h3>{fa ? "نمونه کد گره Code در n8n" : "Example n8n Code node"}</h3>
        <p>{fa ? "نمونه آموزشی برای همین مرحله است. برای اجرا، ورودی‌ها و اتصال سرویس‌ها را تنظیم کنید." : "Illustrative code for this stage. Configure inputs and service credentials before running."}</p>
        <pre dir="ltr"><code>{selected.code}</code></pre>
        {selected.id === "tech-news" && <p>{fa ? "تصویر ارائه‌شده ساختاری مشابه جریان یوتیوب به لینکدین دارد؛ جزئیات اجرای مستقل تأیید نشده است." : "The supplied diagram resembles the YouTube-to-LinkedIn workflow. Independent execution is unverified."}</p>}
      </>}
    </dialog>
  </>;
}

