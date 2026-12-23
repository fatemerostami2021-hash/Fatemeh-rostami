"use client";

import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

// Tehran time, with an exclusive end at the start of January 8.
export const NEW_YEAR_START = Date.parse("2026-12-31T00:00:00+03:30");
export const NEW_YEAR_END = Date.parse("2027-01-08T00:00:00+03:30");
const Celebration = createContext({ active: false, paused: false, toggle: () => {} });
const bursts = [
  [5, 23, 120, 0], [91, 24, 145, 1.4], [12, 72, 100, 2.8],
  [85, 77, 125, .7], [47, 11, 80, 3.5], [96, 48, 85, 2.1]
];

function Fireworks({ paused }: { paused: boolean }) {
  return <div className={"new-year-fireworks" + (paused ? " is-paused" : "")} aria-hidden="true">
    {bursts.map(([x, y, size, delay], i) => <svg key={i} className="new-year-burst" viewBox="0 0 120 120"
      style={{ left: x + "%", top: y + "%", width: size, "--burst-delay": delay + "s" } as CSSProperties}>
      {Array.from({ length: 24 }, (_, n) => <g key={n} transform={`rotate(${n * 15} 60 60)`}>
        <path d="M60 49 Q57 33 60 12" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
        <circle cx="60" cy="8" r="1.8" fill="currentColor"/>
      </g>)}
    </svg>)}
    {Array.from({ length: 24 }, (_, i) => <i key={i} className="new-year-spark" style={{
      left: ((i * 37 + 7) % 98) + "%", top: ((i * 53 + 13) % 96) + "%",
      "--burst-delay": -(i % 7) * .6 + "s"
    } as CSSProperties}/>)}
  </div>;
}

export function NewYearProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      clearTimeout(timer);
      const now = Date.now();
      setActive(now >= NEW_YEAR_START && now < NEW_YEAR_END);
      const next = now < NEW_YEAR_START ? NEW_YEAR_START : now < NEW_YEAR_END ? NEW_YEAR_END : null;
      if (next !== null) timer = setTimeout(update, Math.min(next - now + 20, 2147483647));
    };
    try { setPaused(localStorage.getItem("fr-new-year-paused") === "1"); } catch {}
    update();
    document.addEventListener("visibilitychange", update);
    return () => { clearTimeout(timer); document.removeEventListener("visibilitychange", update); };
  }, []);
  const toggle = () => setPaused(previous => {
    const next = !previous;
    try { localStorage.setItem("fr-new-year-paused", next ? "1" : "0"); } catch {}
    return next;
  });
  const enabled = active && !/^\/(en\/)?admin(?:\/|$)/.test(pathname);
  return <Celebration.Provider value={{ active: enabled, paused, toggle }}>
    {enabled && <Fireworks paused={paused}/>}
    {children}
  </Celebration.Provider>;
}

export function NewYearBanner({ locale }: { locale: "fa" | "en" }) {
  const { active, paused, toggle } = useContext(Celebration);
  if (!active) return null;
  const fa = locale === "fa";
  return <aside className="new-year-banner" dir={fa ? "rtl" : "ltr"} aria-label={fa ? "جشن سال نو" : "New Year celebration"}>
    <Image src="/brand/new-year-2027.webp" alt="" width={480} height={853} unoptimized className="new-year-art"/>
    <div className="new-year-message">
      <span className="new-year-kicker">FR · CELEBRATION</span>
      <p dir="ltr">Happy New Year <strong>2027</strong></p>
      <span>{fa ? "سال نو میلادی مبارک" : "Wishing you a bright new year"}</span>
    </div>
    <button type="button" className="new-year-toggle" onClick={toggle} aria-pressed={paused}>
      {paused ? (fa ? "پخش حرکت" : "Resume motion") : (fa ? "توقف حرکت" : "Pause motion")}
    </button>
  </aside>;
}
