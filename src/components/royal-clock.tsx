"use client";

import { useEffect, useState, type CSSProperties } from "react";

const numerals = ["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];
const labels = {
  fa: { title: "ساعت محلی", live: "زنده", solar: "تاریخ شمسی", gregorian: "تاریخ میلادی", day: "روز هفته", zone: "منطقه زمانی" },
  en: { title: "Local time", live: "Live", solar: "Persian date", gregorian: "Gregorian date", day: "Day of week", zone: "Time zone" }
};

function Dial({ offset }: { offset: number | null }) {
  const style = { "--clock-offset": `-${offset ?? 0}s` } as CSSProperties;
  return <svg className="royal-dial" viewBox="0 0 240 240" aria-hidden="true">
    <defs>
      <linearGradient id="fr-bezel" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#fff0b0"/><stop offset=".25" stopColor="#a96924"/><stop offset=".5" stopColor="#f8d37a"/><stop offset=".78" stopColor="#654018"/><stop offset="1" stopColor="#f3c771"/>
      </linearGradient>
      <radialGradient id="fr-dial-face"><stop stopColor="#29241a"/><stop offset=".7" stopColor="#15130f"/><stop offset="1" stopColor="#080907"/></radialGradient>
    </defs>
    <circle cx="120" cy="120" r="118" fill="url(#fr-bezel)"/>
    <circle cx="120" cy="120" r="112" fill="#23180d" stroke="#ffe0a0" strokeWidth="1"/>
    <circle cx="120" cy="120" r="108" fill="url(#fr-dial-face)" stroke="#b88a43" strokeWidth="2"/>
    <circle cx="120" cy="120" r="76" fill="none" stroke="#725329" strokeWidth=".8"/>
    {Array.from({ length: 60 }, (_, i) => <line key={i} x1="120" y1="15" x2="120" y2={i % 5 === 0 ? 21 : 18} transform={`rotate(${i * 6} 120 120)`} stroke="#e9c678" strokeWidth={i % 5 === 0 ? 2 : .8}/>)}
    {numerals.map((n, i) => {
      const a = i * Math.PI / 6;
      return <text key={n} x={120 + 88 * Math.sin(a)} y={120 - 88 * Math.cos(a)} textAnchor="middle" dominantBaseline="central" fill="#f3d18a" fontFamily="Georgia, serif" fontSize="16">{n}</text>;
    })}
    <image href="/brand/fatemeh-rostami.webp" x="101" y="98" width="38" height="37" preserveAspectRatio="xMidYMid meet"/>
    {offset !== null && <g style={style}>
      <g className="clock-hand clock-hour"><path d="M117 123 L116 88 L120 62 L124 88 L123 123 Z" fill="url(#fr-bezel)" stroke="#ffe1a0" strokeWidth=".6"/></g>
      <g className="clock-hand clock-minute"><path d="M118 125 L117.5 67 L120 38 L122.5 67 L122 125 Z" fill="url(#fr-bezel)" stroke="#ffe1a0" strokeWidth=".6"/></g>
      <g className="clock-hand clock-second"><line x1="120" y1="136" x2="120" y2="29" stroke="#f4c46c" strokeWidth="1.3"/></g>
    </g>}
    <circle cx="120" cy="120" r="4" fill="url(#fr-bezel)" stroke="#ffe0a0"/>
  </svg>;
}

export function RoyalClock({ locale }: { locale: "fa" | "en" }) {
  const [now, setNow] = useState<Date | null>(null);
  const [sync, setSync] = useState<Date | null>(null);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const date = new Date();
      setNow(date);
      timer = setTimeout(tick, 1000 - Date.now() % 1000);
    };
    const resync = () => {
      if (document.hidden) return;
      clearTimeout(timer);
      setSync(new Date());
      tick();
    };
    resync();
    document.addEventListener("visibilitychange", resync);
    return () => { clearTimeout(timer); document.removeEventListener("visibilitychange", resync); };
  }, []);
  const t = labels[locale];
  const offset = sync ? (sync.getHours() % 12) * 3600 + sync.getMinutes() * 60 + sync.getSeconds() + sync.getMilliseconds() / 1000 : null;
  const time = now ? [now.getHours(), now.getMinutes(), now.getSeconds()].map(v => String(v).padStart(2, "0")).join(":") : "--:--:--";
  const solar = now ? new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year:"numeric", month:"long", day:"numeric" }).format(now) : "—";
  const gregorian = now ? new Intl.DateTimeFormat(locale === "fa" ? "fa-IR-u-ca-gregory" : "en-GB-u-ca-gregory", { year:"numeric", month:"long", day:"numeric" }).format(now) : "—";
  const day = now ? new Intl.DateTimeFormat("fa-IR", { weekday:"long" }).format(now) + " · " + new Intl.DateTimeFormat("en", { weekday:"long" }).format(now) : "—";
  const zone = now ? Intl.DateTimeFormat().resolvedOptions().timeZone : "—";
  const utc = now ? new Intl.DateTimeFormat("en", { timeZoneName:"shortOffset" }).formatToParts(now).find(p => p.type === "timeZoneName")?.value : "";
  return <section className="royal-clock" dir={locale === "fa" ? "rtl" : "ltr"} aria-label={t.title}>
    <div className="clock-face-block">
      <Dial key={sync?.getTime() ?? "initial"} offset={offset}/>
      <div className="clock-digital" dir="ltr"><span className="clock-live"><i/> LIVE</span><time dateTime={now?.toISOString()}>{time}</time></div>
    </div>
    <div className="clock-details">
      <h2>{t.title}</h2>
      <dl>
        <div><dt>{t.solar}</dt><dd lang="fa">{solar}</dd></div>
        <div><dt>{t.gregorian}</dt><dd>{gregorian}</dd></div>
        <div><dt>{t.day}</dt><dd>{day}</dd></div>
        <div><dt>{t.zone}</dt><dd dir="ltr">{zone}{utc ? ` · ${utc}` : ""}</dd></div>
      </dl>
    </div>
  </section>;
}
