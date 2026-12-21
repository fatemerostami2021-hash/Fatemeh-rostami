"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Code2, Bot, Search } from "lucide-react";

export function GalaxyExplorer({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa";
  const path = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = requestAnimationFrame(() => setVisible(true));
    const timer = setTimeout(() => setVisible(false), 700);
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
  }, [path]);

  if (!visible) return null;
  const items = fa
    ? ["طراحی وب", "اتوماسیون", "ساخت ربات تلگرام", "سئو و بهینه‌سازی سایت"]
    : ["Web design", "Automation", "Telegram bots", "SEO & optimization"];
  return <div className="galaxy-explorer" aria-hidden="true">
    <div className="galaxy-stars"/><div className="galaxy-orbit galaxy-orbit-one"/><div className="galaxy-orbit galaxy-orbit-two"/>
    <div className="galaxy-center"><div className="galaxy-mark"><Code2 size={26}/></div>
      <small>GALAXY EXPLORER</small><strong>{fa ? "فاطمه رستمی" : "Fatemeh Rostami"}</strong>
      <span>{fa ? "توسعه‌دهنده فول‌استک" : "Full-Stack Developer"}</span>
      <div className="galaxy-topics">{[Code2, Bot, Bot, Search].map((Icon, i) => <span key={i}><Icon size={13}/> {items[i]}</span>)}</div>
    </div>
  </div>;
}
