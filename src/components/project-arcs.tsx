"use client";
import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { sites } from "@/lib/sites";

// Cards per ring: outer, middle, inner.
const RINGS = [18, 14, 9];

export function ProjectArcs({ locale, onSelect }: { locale: "fa" | "en"; onSelect: (site: (typeof sites)[number]) => void }) {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let timer = 0;
    // Stop while the page is scrolling, then carry on.
    const onScroll = () => {
      el.classList.add("is-scrolling");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => el.classList.remove("is-scrolling"), 250);
    };
    const seen = new IntersectionObserver(([e]) => el.classList.toggle("is-offscreen", !e.isIntersecting));
    seen.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearTimeout(timer); seen.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
  // Decorative shortcut: every project is also in the accessible grid below.
  return <div ref={stage} className="arcs is-offscreen" aria-hidden="true">
    <div className="arcs-stage">{RINGS.map((n, ring) => <div key={ring} className={`arc arc-${ring + 1}`}>
      {Array.from({ length: n }, (_, i) => {
        const site = sites[(i + ring * 3) % sites.length];
        return <button type="button" tabIndex={-1} key={i} className="arc-card" title={site[locale].name} style={{ "--a": `${(360 / n) * i}deg` } as CSSProperties} onClick={() => onSelect(site)}>
          <Image src={`/work/${site.id}.webp`} alt="" width={320} height={200} sizes="(max-width:760px) 20vw, 140px" loading="lazy" />
        </button>;
      })}
    </div>)}</div>
  </div>;
}
