"use client";
import { useEffect, useState } from "react";

const ID = process.env.NEXT_PUBLIC_GA_ID || "";
const KEY = "analytics-consent";

function load() {
  const w = window as unknown as { dataLayer: unknown[]; gtagLoaded?: boolean };
  if (w.gtagLoaded) return;
  w.gtagLoaded = true;
  w.dataLayer = w.dataLayer || [];
  // gtag.js expects the arguments object itself, not an array.
  function gtag() { w.dataLayer.push(arguments); }
  const call = gtag as (...args: unknown[]) => void;
  call("js", new Date());
  call("config", ID);
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
  document.head.appendChild(script);
}

// Google Analytics starts only after the visitor accepts. Without NEXT_PUBLIC_GA_ID nothing is shown.
export function AnalyticsConsent({ locale }: { locale: "fa" | "en" }) {
  const [ask, setAsk] = useState(false);
  const fa = locale === "fa";
  useEffect(() => {
    if (!/^G-[A-Z0-9]+$/.test(ID) || location.pathname.startsWith("/admin")) return;
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch {}
    if (saved === "yes") load();
    else if (saved !== "no") setAsk(true);
  }, []);
  const answer = (yes: boolean) => {
    try { localStorage.setItem(KEY, yes ? "yes" : "no"); } catch {}
    setAsk(false);
    if (yes) load();
  };
  if (!ask) return null;
  return <aside dir={fa ? "rtl" : "ltr"} aria-label={fa ? "کوکی" : "Cookies"} style={{ position: "fixed", insetInline: 10, bottom: "calc(140px + env(safe-area-inset-bottom,0px))", margin: "0 auto", maxWidth: 420, zIndex: 61, padding: "10px 14px", borderRadius: 16, border: "1px solid #b8913f", background: "#fbf6ea", color: "#12301f", fontSize: 13, lineHeight: 1.8, boxShadow: "0 8px 24px rgb(0 0 0 / .25)" }}>
    <span>{fa ? "برای آمار بازدید از کوکی Google Analytics استفاده کنیم؟" : "May we use Google Analytics cookies to count visits?"}</span>
    <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
      <button type="button" onClick={() => answer(true)} style={{ flex: 1, minHeight: 40, borderRadius: 999, border: 0, background: "#f0bd52", fontWeight: 800, cursor: "pointer" }}>{fa ? "قبول" : "Accept"}</button>
      <button type="button" onClick={() => answer(false)} style={{ flex: 1, minHeight: 40, borderRadius: 999, border: "1px solid #b8913f", background: "transparent", color: "#12301f", cursor: "pointer" }}>{fa ? "نه" : "Decline"}</button>
    </div>
  </aside>;
}
