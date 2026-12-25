"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { X, Globe, Smartphone, Bot, PenTool, Search, ShieldCheck, Gauge, ShoppingBag } from "lucide-react";
import { services } from "@/lib/services";
import { posts, postCats } from "@/lib/posts";
import { useCmsContent } from "./use-cms-content";
import { cmsHref } from "@/lib/cms-types";
import { catLabels } from "@/lib/sites";

const icons = [Globe, Smartphone, Bot, PenTool, Search, ShieldCheck, Gauge, ShoppingBag];

export function MegaMenu({ locale, open, setOpen, onNavigate }: { locale: "fa" | "en"; open: boolean; setOpen: (v: boolean) => void; onNavigate: (href: string, scroll: number) => void }) {
  const fa = locale === "fa", base = fa ? "" : "/en";
  const box = useRef<HTMLDivElement>(null);
  const content = useCmsContent(open);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const out = (e: PointerEvent) => {
      const t = e.target;
      if (t instanceof Element && !box.current?.contains(t) && !t.closest(".dock")) setOpen(false);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", out);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", out); };
  }, [open, setOpen]);
  useEffect(() => {
    if (!open) return;
    const panel = box.current?.querySelector<HTMLElement>(".mega");
    if (panel) panel.scrollTop = Number(sessionStorage.getItem("portfolio-filter-scroll") || 0);
  }, [open]);
  const close = () => setOpen(false);
  return <div ref={box} className="mega-host">
    {open && <div id="mega-panel" className="mega" onClickCapture={e => {
      const target = e.target;
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !(target instanceof Element)) return;
      const link = target.closest("a");
      if (link) onNavigate(link.getAttribute("href") || "/", e.currentTarget.scrollTop);
    }} dir={fa ? "rtl" : "ltr"} aria-label={fa ? "پیمایش سریع" : "Quick navigation"}>
      <div className="mega-panel-head"><p className="mega-h">{fa ? "دسترسی سریع" : "Quick navigation"}</p>
        <button type="button" className="mega-close" onClick={close} aria-label={fa ? "بستن فیلتر" : "Close filter"}><X size={18}/></button></div>
      <div className="mega-destinations">
        <Link href={base + "/projects"} onClick={close}>{fa ? "همه پروژه‌ها" : "All projects"}</Link>
        <Link href={base + "/articles"} onClick={close}>{fa ? "همه مقاله‌ها" : "All articles"}</Link>`n        <Link href={base + "/pricing"} onClick={close}>{fa ? "تعرفه‌ها" : "Pricing"}</Link>
        <Link href={base + "/contact"} onClick={close}>{fa ? "تماس" : "Contact"}</Link>
        <Link href={base + "/business-card"} onClick={close}>{fa ? "کارت ویزیت دیجیتال" : "Digital business card"}</Link>
        <Link href={base + "/personal"} onClick={close}>{fa ? "صفحه اختصاصی من" : "My personal page"}</Link>
        <Link href="/admin" onClick={close}>{fa ? "پنل مدیریت" : "Admin panel"}</Link>
      </div>
      <div className="mega-cols">
        <nav aria-label={fa ? "خدمات" : "Services"}>
          <p className="mega-h">{fa ? "خدمات" : "Services"}</p>
          {services.map((s, i) => { const Icon = icons[i]; return <Link key={s.slug} href={base + "/services/" + s.slug} onClick={close}><Icon size={16}/> {s[locale].name}</Link>; })}
        </nav>
        <nav aria-label={fa ? "دسته‌های پروژه" : "Project categories"}>
          <p className="mega-h">{fa ? "پروژه‌ها بر اساس دسته" : "Project categories"}</p>
          {content.entries.filter(e => e.type === "project").map(e => <Link key={e.id} href={cmsHref(e, locale)} onClick={close}>{e.data[locale].title} ↗</Link>)}
          {Object.entries(catLabels(fa)).filter(([k]) => k !== "all").map(([k, label]) =>
            <Link key={k} href={base + "/projects?category=" + k} onClick={close}>{label} ↗</Link>)}
        </nav>
        <nav aria-label={fa ? "مقاله‌ها" : "Articles"}>
          <p className="mega-h">{fa ? "مقاله‌ها" : "Articles"}</p>
          {Object.entries(postCats(fa)).filter(([k]) => k !== "all").map(([k, label]) =>
            <Link key={k} href={base + "/articles?category=" + k} onClick={close}>{label} ↗</Link>)}
          {posts.slice(0, 7).map(p => <Link key={p.slug} href={base + "/articles/" + p.slug} onClick={close}>{p[locale].title} ↗</Link>)}
          <Link href={base + "/articles"} onClick={close}>{fa ? "فهرست همه مقاله‌ها" : "Browse all articles"} ↗</Link>
        </nav>
      </div>
    </div>}
  </div>;
}
