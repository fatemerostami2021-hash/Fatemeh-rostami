"use client";
import { useEffect, useState } from "react";
import "./pwa-install.css";

type InstallEvent = Event & { prompt: () => Promise<void> };
const KEY = "install-dismissed";

export function PwaInstall({ locale }: { locale: "fa" | "en" }) {
  const [mode, setMode] = useState<"" | "button" | "ios">("");
  const fa = locale === "fa";
  useEffect(() => {
    let dismissed = false;
    try { dismissed = localStorage.getItem(KEY) === "1"; } catch {}
    if (dismissed || matchMedia("(display-mode: standalone)").matches) return;
    const w = window as unknown as { installEvent?: InstallEvent };
    const show = () => { if (w.installEvent) setMode("button"); else if (/iphone|ipad|ipod/i.test(navigator.userAgent)) setMode("ios"); };
    const timer = setTimeout(show, 4000);
    window.addEventListener("install-ready", show);
    return () => { clearTimeout(timer); window.removeEventListener("install-ready", show); };
  }, []);
  const close = () => { setMode(""); try { localStorage.setItem(KEY, "1"); } catch {} };
  const install = async () => { const w = window as unknown as { installEvent?: InstallEvent }; await w.installEvent?.prompt(); w.installEvent = undefined; close(); };
  if (!mode) return null;
  return <aside className="pwa-card" dir={fa ? "rtl" : "ltr"} aria-label={fa ? "نصب اپلیکیشن" : "Install app"}>
    <img src="/icons/icon-192.png" alt="" width={44} height={44} />
    <p><b>Synaptic Web</b><span>{mode === "ios"
      ? (fa ? "برای نصب: دکمه Share و سپس Add to Home Screen" : "To install: tap Share, then Add to Home Screen")
      : (fa ? "سایت را مثل اپلیکیشن نصب کنید" : "Install this site as an app")}</span></p>
    {mode === "button" && <button type="button" className="pwa-go" onClick={install}>{fa ? "نصب" : "Install"}</button>}
    <button type="button" className="pwa-x" onClick={close} aria-label={fa ? "بستن" : "Close"}>×</button>
  </aside>;
}
