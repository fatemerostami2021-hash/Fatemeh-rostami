"use client";
import Image from "next/image";
import { NewYearBanner } from "./new-year";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { SlidersHorizontal, X, Sun, Moon, Bot, Instagram, LayoutDashboard, ContactRound } from "lucide-react";
import { WaveLabel } from "./wave-label";
import { GalaxyExplorer } from "./galaxy-explorer";
import { TopBar } from "./top-bar";
import { SiteSearch } from "./site-search";
import { MegaMenu } from "./mega-menu";

const PortfolioMotion = dynamic(() => import("./portfolio-motion").then(m => m.PortfolioMotion), { ssr: false });
const SiteChat = dynamic(() => import("./site-chat").then(m => m.SiteChat), { ssr: false });

export function SiteHeader({ locale, isAbout = false, isContact = false, service, path }: {
  path?: string; service?: string; locale: "fa" | "en"; isAbout?: boolean; isContact?: boolean;
}) {
  const fa = locale === "fa";
  const home = fa ? "/" : "/en";
  const about = fa ? "/about" : "/en/about";
  const contact = fa ? "/contact" : "/en/contact";
  const langHref = path ? (fa ? "/en" + path : path)
    : service ? (fa ? "/en" : "") + "/services/" + service
    : isAbout ? (fa ? "/en/about" : "/about")
    : isContact ? (fa ? "/en/contact" : "/contact")
    : fa ? "/en" : "/";
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menu, setMenu] = useState(false);
  const [chat, setChat] = useState(false);
  const [ever, setEver] = useState(false);
  const [filter, setFilter] = useState(false);
  const [filterReturn, setFilterReturn] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const matches = sessionStorage.getItem("portfolio-filter-destination") === pathname;
    const frame = requestAnimationFrame(() => setFilterReturn(matches));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  function rememberFilter(href: string, scroll: number) {
    sessionStorage.setItem("portfolio-filter-destination", new URL(href, location.origin).pathname);
    sessionStorage.setItem("portfolio-filter-scroll", String(scroll));
    setFilterReturn(true); setFilter(false);
  }
  function dismissFilterReturn() {
    sessionStorage.removeItem("portfolio-filter-destination");
    sessionStorage.removeItem("portfolio-filter-scroll");
    setFilterReturn(false);
  }

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    const next = saved === "light" || saved === "dark" ? saved : matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    requestAnimationFrame(() => setTheme(next));
  }, []);
  useEffect(() => {
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
    setTheme(next);
  }
  function openChat() { setEver(true); setChat(true); setMenu(false); setFilter(false); }
  const themeLabel = fa ? "تغییر تم روشن و تیره" : "Toggle light and dark theme";
  const flag = <Image src={fa ? "/brand/flags/gb.svg" : "/brand/flags/ir.svg"} alt="" aria-hidden width={22} height={15} />;
  return <>
    <PortfolioMotion />
    <GalaxyExplorer locale={locale}/>
    <TopBar fa={fa}/>
    <header className="topbar">
      <div className="brand-wrap">
        <a className="brand-logo" href={home} aria-label="Fatemeh Rostami"><Image src="/brand/fatemeh-rostami.webp" alt="" width={210} height={200} sizes="(max-width: 760px) 70px, 90px" priority/></a>
        <a className="brand-name" href={home}><b>{fa ? "فاطمه رستمی" : "Fatemeh Rostami"}</b><span>{fa ? "طراحی و توسعه وب در شیراز" : "Web development in Shiraz"}</span></a>
      </div>
      <nav id="main-navigation" className={menu ? "open" : ""} aria-label={fa ? "پیمایش اصلی" : "Main navigation"}>
        <a href={home} onClick={() => setMenu(false)}><WaveLabel>{fa ? "صفحه اصلی" : "Home"}</WaveLabel></a>
        <a href={home + "#services"} onClick={() => setMenu(false)}><WaveLabel>{fa ? "خدمات" : "Services"}</WaveLabel></a>
        <a href={fa ? "/projects" : "/en/projects"} onClick={() => setMenu(false)}><WaveLabel>{fa ? "پروژه‌ها" : "Projects"}</WaveLabel></a>
        <a href={fa ? "/pricing" : "/en/pricing"} onClick={() => setMenu(false)}><WaveLabel>{fa ? "تعرفه‌ها" : "Pricing"}</WaveLabel></a>
        <a href={home + "#skills"} onClick={() => setMenu(false)}><WaveLabel>{fa ? "مهارت‌ها" : "Skills"}</WaveLabel></a>
        <a href={about} onClick={() => setMenu(false)}><WaveLabel>{fa ? "درباره ما" : "About"}</WaveLabel></a>
        <a href={fa ? "/articles" : "/en/articles"} onClick={() => setMenu(false)}><WaveLabel>{fa ? "مقالات" : "Articles"}</WaveLabel></a>
        <div className="mobile-nav-actions">
          <a href={contact}><WaveLabel>{fa ? "تماس" : "Contact"}</WaveLabel></a>
          <a href={langHref}>{flag} <WaveLabel>{fa ? "English" : "فارسی"}</WaveLabel></a>
          <button type="button" onClick={toggleTheme}>{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>} {themeLabel}</button>
        </div>
        <a href={fa ? "/personal" : "/en/personal"} onClick={() => setMenu(false)}><WaveLabel>{fa ? "صفحه اختصاصی من" : "Personal space"}</WaveLabel></a>
      </nav>
      <div className="head-actions"><a className="dashboard-link" href="/admin">{fa ? "پنل مدیریت" : "Dashboard"}</a>
        <SiteSearch locale={locale}/>
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={themeLabel}>{theme === "dark" ? "☼" : "◐"}</button>
        <a className="lang" href={langHref}>{flag}<span>{fa ? "English" : "فارسی"}</span></a>
        <a className="contact-link" href={contact}>{fa ? "تماس" : "Contact"} ↗</a>
      </div>
      <button type="button" className="burger" onClick={() => setMenu(v => !v)} aria-controls="main-navigation" aria-expanded={menu} aria-label={fa ? "منو" : "Menu"}>
        {menu ? <X size={24}/> : <><i/><i/><i/></>}
      </button>
    </header>
    <NewYearBanner locale={locale}/>
    <MegaMenu locale={locale} open={filter} setOpen={setFilter} onNavigate={rememberFilter} />
    {filterReturn && !filter && <div className="filter-return-bar">
      <button type="button" onClick={() => { setFilter(true); setMenu(false); setChat(false); }}>{fa ? "بازگشت به فیلتر و انتخاب موضوع دیگر" : "Back to filter and choose another topic"}</button>
      <button type="button" onClick={dismissFilterReturn} aria-label={fa ? "بستن بازگشت" : "Dismiss return"}><X size={18}/></button>
    </div>}
    <div className="dock" role="toolbar" aria-label={fa ? "میان‌بر" : "Shortcuts"}><a className="dock-business-card" href={fa ? "/business-card/details" : "/en/business-card/details"} title={fa ? "کارت ویزیت دیجیتال" : "Digital business card"}><ContactRound size={20} aria-hidden="true"/><span>{fa ? "کارت ویزیت" : "Business card"}</span></a><a href="/admin" aria-label={fa ? "پنل مدیریت و داشبورد" : "Admin dashboard"} title={fa ? "پنل مدیریت" : "Dashboard"}><LayoutDashboard size={20}/></a>
      <button type="button" onClick={toggleTheme} aria-label={themeLabel}>{theme === "dark" ? <Sun size={20}/> : <Moon size={20}/>}</button>
      <button type="button" onClick={() => { setFilter(v => !v); setMenu(false); setChat(false); }} aria-expanded={filter} aria-label={fa ? "فیلتر" : "Filter"}><SlidersHorizontal size={20}/></button>
      <a href="https://wa.me/989177892994" className="dock-main" target="_blank" rel="noopener noreferrer" aria-label={fa ? "مشاوره در واتساپ" : "Consult via WhatsApp"} title={fa ? "مشاوره در واتساپ" : "Consult via WhatsApp"}>
        <span className="dock-consult-label" aria-hidden="true">{fa ? "مشاوره" : "Consult"}</span>
        <svg viewBox="0 0 32 32" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="16" cy="12" r="6"/><path d="M5 28c1-5 5-8 11-8s10 3 11 8M7 13v-2a9 9 0 0 1 18 0v5c0 3-2 5-5 5"/>
          <rect x="5" y="12" width="4" height="6" rx="2"/><rect x="23" y="12" width="4" height="6" rx="2"/>
        </svg><i className="dock-consult-light" aria-hidden="true"/>
      </a>
      <button type="button" onClick={openChat} aria-label={fa ? "دستیار آنلاین" : "Assistant"} className="bot"><Bot size={20}/><i className="live-dot"/></button>
      <a href={langHref} aria-label={fa ? "English" : "فارسی"}>{flag}</a>
      <a className="dock-instagram" href="https://www.instagram.com/f.rostamii_web/" target="_blank" rel="noopener noreferrer" aria-label={fa ? "اینستاگرام فاطمه رستمی" : "Fatemeh Rostami on Instagram"}><Instagram size={20} aria-hidden="true"/></a>
    </div>
    {ever && <SiteChat locale={locale} open={chat} onClose={() => setChat(false)}/>}
  </>;
}
