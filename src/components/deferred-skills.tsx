"use client";
import { useEffect, useRef, useState, type ReactNode, type ComponentType } from "react";
export function DeferredSkills({ locale, fallback }: { locale: "fa" | "en"; fallback: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [Panel, setPanel] = useState<ComponentType<{ locale: "fa" | "en" }> | null>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let active = true;
    const load = () => { import("./skills-panel").then(m => { if (active) setPanel(() => m.SkillsPanel); }).catch(() => {}); };
    if (!("IntersectionObserver" in window)) { load(); return () => { active = false; }; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { observer.disconnect(); load(); }
    }, { rootMargin: "250px" });
    observer.observe(el);
    return () => { active = false; observer.disconnect(); };
  }, []);
  return <div ref={host} className="deferred-skills">{Panel ? <Panel locale={locale} /> : fallback}</div>;
}