"use client";
import { useEffect, useState } from "react";
import { Clapperboard, Globe, PenTool, Search, Send, Workflow } from "lucide-react";
import "./synapse-fx.css";

const icons = [Search, Workflow, Globe, Send, Clapperboard, PenTool];
const services = { fa: ["سئو", "اتوماسیون و هوشمندسازی", "طراحی سایت", "ربات تلگرام", "ویدیو تبلیغاتی", "ساخت لوگو"], en: ["SEO", "Automation & AI", "Web design", "Telegram bots", "Promo videos", "Logo design"] };
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// A short burst of linked "synapses" from one point. The canvas removes itself.
function burst(px: number, py: number, count: number, ms: number) {
  if (calm()) return;
  const c = document.createElement("canvas"), x = c.getContext("2d");
  if (!x) return;
  c.className = "syn-burst"; c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
  const dots = Array.from({ length: count }, (_, i) => { const a = i * 2.39996, v = (2 + Math.random() * 7) * (count > 40 ? 1.6 : 1); return { x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v }; });
  const start = performance.now();
  const draw = (now: number) => {
    const left = 1 - (now - start) / ms;
    if (left <= 0) { c.remove(); return; }
    x.clearRect(0, 0, c.width, c.height);
    for (const d of dots) { d.x += d.vx; d.y += d.vy; d.vx *= 0.95; d.vy *= 0.95; }
    x.lineWidth = 1; x.strokeStyle = `rgba(79,220,164,${left * 0.7})`;
    for (let i = 0; i < dots.length; i++) { const a = dots[i], b = dots[(i + 5) % dots.length]; x.beginPath(); x.moveTo(px, py); x.lineTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
    x.fillStyle = `rgba(240,189,82,${left})`;
    for (const d of dots) { x.beginPath(); x.arc(d.x, d.y, 2.5, 0, 7); x.fill(); }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

export function SynapseFx({ locale }: { locale: "fa" | "en" }) {
  const [welcome, setWelcome] = useState(false);
  const fa = locale === "fa";

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const hit = (e.target as Element).closest?.("header nav a, .search-btn, .burger, .side-chips button, .dock button, .dock a, .ab-web button");
      if (!hit) return;
      const r = hit.getBoundingClientRect();
      burst(e.clientX || r.x + r.width / 2, e.clientY || r.y + r.height / 2, 26, 700);
    };
    document.addEventListener("click", onClick, true);

    // New Year welcome: home page only, once per visit, until the end of January 2027.
    let timer = 0;
    const home = location.pathname === "/" || location.pathname === "/en";
    let seen = false;
    try { seen = sessionStorage.getItem("ny2027") === "1"; } catch {}
    if (home && !seen && Date.now() < Date.UTC(2027, 1, 1)) {
      timer = window.setTimeout(() => {
        try { sessionStorage.setItem("ny2027", "1"); } catch {}
        setWelcome(true);
        burst(innerWidth / 2, innerHeight / 2, 90, 1400);
      }, 300);
    }
    return () => { document.removeEventListener("click", onClick, true); clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (!welcome) return;
    const timer = setTimeout(() => setWelcome(false), 7000);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setWelcome(false); };
    addEventListener("keydown", key);
    return () => { clearTimeout(timer); removeEventListener("keydown", key); };
  }, [welcome]);

  if (!welcome) return null;
  return <div className="ny-back" onClick={() => setWelcome(false)}>
    <div className="ny-card" role="dialog" aria-modal="true" aria-label={fa ? "تبریک سال نو" : "Happy New Year"} dir={fa ? "rtl" : "ltr"} onClick={(e) => e.stopPropagation()}>
      <p className="ny-title">{fa ? "سال نو ۲۰۲۷ مبارک" : "Happy New Year 2027"}</p>
      <p className="ny-brand" dir="ltr">SYNAPTIC <b>WEB</b></p>
      <div className="ny-orbit">
        <img className="ny-core" src="/icons/icon-192.png" alt="" width={84} height={84} />
        <ul>{services[locale].map((s, i) => { const Icon = icons[i]; return <li key={s} style={{ ["--a" as string]: `${i * 60}deg` }}><span style={{ animationDelay: `0s, ${i * 0.1}s` }}><Icon size={20} aria-hidden="true" />{s}</span></li>; })}</ul>
      </div>
      <button type="button" autoFocus onClick={() => setWelcome(false)}>{fa ? "ورود به سایت" : "Enter site"}</button>
    </div>
  </div>;
}
