"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { caseStudies } from "@/lib/case-studies";

const audits = [
  { image: "seo-19", date: "2026-12-05", page: "Homepage · Greadme", score: "Total 76 · Security 20 · Best Practices 30 · Meta 83" },
  { image: "seo-18", date: "2026-12-05", page: "Homepage · Greadme", score: "Total 90 · Security 40 · Meta 98" },
  { image: "seo-15", date: "2026-12-06", page: "Homepage · PageSpeed mobile", score: "Performance 99 · Accessibility 100 · Best Practices 100 · SEO 100" },
  { image: "seo-10", date: "2026-12-09", page: "Homepage · PageSpeed mobile", score: "Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100" },
  { image: "seo-9", date: "2026-12-14", page: "Homepage · Greadme", score: "Total 99 · Performance 96 · Meta 98 · Security 100" },
  { image: "seo-7", date: "2026-12-15", page: "/menu · PageSpeed mobile", score: "Performance 79 · Accessibility 95 · Best Practices 100 · SEO 100" },
  { image: "seo-6", date: "2026-12-15", page: "/menu · PageSpeed mobile", score: "Performance 97 · Accessibility 96 · Best Practices 100 · SEO 100" },
  { image: "seo-5", date: "2026-12-15", page: "Homepage · PageSpeed mobile", score: "Performance 97 · Accessibility 100 · Best Practices 100 · SEO 100" }
];
const roadmap = {
 fa: ["اتصال Search Console و بررسی پوشش ایندکس و خطاهای صفحات", "اندازه‌گیری LCP، INP و CLS با داده کاربران واقعی", "بررسی عنوان، canonical و لینک داخلی صفحات غذا و مقاله", "تکمیل اطلاعات محلی رستوران و هماهنگی نام، نشانی و تلفن", "پایش دوره‌ای رقبا و بررسی انسانی پیشنهادهای هوش مصنوعی"],
 en: ["Connect Search Console and review indexing and page errors", "Measure LCP, INP and CLS using real-user data", "Review titles, canonical URLs and internal links for dishes and articles", "Align local restaurant name, address and phone information", "Monitor competitors periodically and review AI suggestions"]
};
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
      <div className="card-name"><h3><button className="card-btn" type="button" onClick={() => { setSelected(c); dialog.current?.showModal(); }}>{c[locale].name}</button></h3></div>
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
      {selected.id === "kabab-seo" && <>
        <h3>{fa ? "تغییرات ثبت‌شده در مخزن" : "Changes recorded in Git"}</h3>
        <ul>{(fa ? ["0319866: افزودن WebSite و WebPage و CSP دارای nonce", "e6f06b0: اصلاح منو در حضور Trusted Types و پیش‌بارگذاری تصویر", "333be92: اصلاح Twitter metadata، کنتراست و تصاویر schema و پیش‌بارگذاری منو"] : ["0319866: Added WebSite and WebPage schema and nonce-based CSP", "e6f06b0: Fixed menu under Trusted Types and preloaded the image", "333be92: Updated Twitter metadata, contrast, schema images and menu preload"]).map(s => <li key={s}>{s}</li>)}</ul>
        <h3>{fa ? "گزارش‌های تصویری و امتیازها" : "Audit evidence and scores"}</h3>
        <p>{fa ? "آزمون‌ها از ابزارها، صفحات و زمان‌های متفاوت‌اند. امتیاز آزمایشگاهی متغیر است و رابطه علت و معلولی را ثابت نمی‌کند." : "Tests cover different tools, pages and times. Lab scores vary and do not establish causation."}</p>
        <div className="audit-list">{audits.map(a => <figure key={a.image}>
          <a href={`/work/cases/${a.image}.webp`} target="_blank" rel="noopener noreferrer"><Image src={`/work/cases/${a.image}.webp`} alt="" width={640} height={400} loading="lazy"/></a>
          <figcaption><b>{a.date} · {a.page}</b><br/>{a.score}</figcaption>
        </figure>)}</div>
        <h3>{fa ? "پیشنهادهای مرحله بعد" : "Proposed next steps"}</h3>
        <ol>{roadmap[locale].map(s => <li key={s}>{s}</li>)}</ol>
        <a href="https://kababdagh.com" target="_blank" rel="noopener noreferrer">{fa ? "بازدید سایت کباب داغ" : "Visit Kabab Dagh"}</a>
      </>}
    </dialog>
  </>;
}

