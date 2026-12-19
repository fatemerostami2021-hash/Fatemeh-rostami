"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowUpRight } from "lucide-react";

export function VisitSiteButton({ href, locale }: { href: string; locale: "fa" | "en" }) {
  const button = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = button.current;
    if (!el) return;
    const trace = el.querySelector(".visit-trace");
    const icon = el.querySelector(".visit-icon");
    const arrow = el.querySelector(".visit-arrow");
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const loop = gsap.to(trace, { attr: { "stroke-dashoffset": -100 }, duration: 5, repeat: -1, ease: "none" });
      const enter = () => {
        gsap.to(arrow, { x: 2, y: -2, duration: .25, overwrite: true });
        gsap.to(icon, { scale: 1.08, duration: .25, overwrite: true });
        gsap.to(loop, { timeScale: 2, duration: .3, overwrite: true });
      };
      const leave = () => {
        gsap.to(arrow, { x: 0, y: 0, duration: .3, overwrite: true });
        gsap.to(icon, { scale: 1, duration: .3, overwrite: true });
        gsap.to(el, { scale: 1, duration: .2, overwrite: true });
        gsap.to(loop, { timeScale: 1, duration: .4, overwrite: true });
      };
      const over = (e: PointerEvent) => { if (e.pointerType === "mouse") enter(); };
      const down = () => gsap.to(el, { scale: .985, duration: .12, overwrite: true });
      const up = () => gsap.to(el, { scale: 1, duration: .2, overwrite: true });
      el.addEventListener("pointerenter", over);
      el.addEventListener("pointerleave", leave);
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", leave);
      el.addEventListener("focus", enter);
      el.addEventListener("blur", leave);
      return () => {
        el.removeEventListener("pointerenter", over);
        el.removeEventListener("pointerleave", leave);
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", leave);
        el.removeEventListener("focus", enter);
        el.removeEventListener("blur", leave);
        loop.kill();
        gsap.killTweensOf([el, icon, arrow, loop]);
        gsap.set([el, icon, arrow], { clearProps: "transform" });
      };
    });
    return () => media.revert();
  }, []);
  return <a ref={button} className="button visit-site-button" href={href} target="_blank" rel="noopener noreferrer">
    <svg className="visit-outline" viewBox="0 0 360 52" preserveAspectRatio="none" aria-hidden="true">
      <rect x="1" y="1" width="358" height="50" rx="12" fill="none" stroke="#f4cf85" strokeWidth="1.5" pathLength="100" strokeDasharray="13 87" strokeDashoffset="0" className="visit-trace" />
    </svg>
    <span>{locale === "fa" ? "مشاهده سایت" : "Visit site"}</span>
    <span className="visit-icon" aria-hidden="true"><ArrowUpRight className="visit-arrow" size={18} strokeWidth={1.7} /></span>
  </a>;
}
