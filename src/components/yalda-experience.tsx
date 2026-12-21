"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, BookOpen, Sparkles, Volume2, VolumeX } from "lucide-react";
import { yaldaPoems } from "@/lib/yalda-poems";
import YaldaReading from "./yalda-reading";

function Watermelon({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 170 140" aria-hidden="true">
    <defs>
      <linearGradient id="melon-rind" x2=".8" y2="1"><stop stopColor="#92bb60"/><stop offset=".5" stopColor="#386b35"/><stop offset="1" stopColor="#133d26"/></linearGradient>
      <radialGradient id="melon-flesh" cx=".35" cy=".2" r=".9"><stop stopColor="#ff8b79"/><stop offset=".55" stopColor="#e53e49"/><stop offset="1" stopColor="#a01836"/></radialGradient>
    </defs>
    <path d="M12 30 L145 9 Q166 86 98 128 Q38 121 12 30Z" fill="url(#melon-rind)" stroke="#b3bf71" strokeWidth="1.5"/>
    <path d="M15 31 L143 12 Q159 81 96 118 Q43 111 15 31Z" fill="#e1cf8c"/>
    <path d="M17 31 L142 13 Q154 75 94 109 Q47 103 17 31Z" fill="url(#melon-flesh)"/>
    {[[51,43,-35],[76,37,-20],[104,31,20],[127,37,35],[64,65,-40],[91,60,-15],[118,64,30],[87,86,-30],[105,83,10]].map(([x,y,r],i)=><ellipse key={i} cx={x} cy={y} rx="2.7" ry="5.3" transform={`rotate(${r} ${x} ${y})`} fill="#54202b"/>)}
  </svg>;
}
function Pomegranate({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 120 130" aria-hidden="true">
    <defs><radialGradient id="pomegranate-red" cx=".28" cy=".2" r=".8"><stop stopColor="#ff9681"/><stop offset=".32" stopColor="#db3443"/><stop offset=".75" stopColor="#89172d"/><stop offset="1" stopColor="#4a1725"/></radialGradient></defs>
    <path d="M48 30 L40 9 55 18 63 4 70 19 83 11 74 34" fill="#a92a39" stroke="#dc7858" strokeWidth="2"/>
    <path d="M59 27 C23 22 9 51 15 79 C20 108 38 122 60 123 C85 123 106 103 109 76 C113 49 91 23 72 27Z" fill="url(#pomegranate-red)" stroke="#de6c55" strokeWidth="1.5"/>
    <ellipse cx="39" cy="49" rx="8" ry="15" fill="#ffb5a0" opacity=".22" transform="rotate(32 39 49)"/>
  </svg>;
}
function BookCover() {
  return <svg viewBox="0 0 220 310" className="yalda-cover-art" aria-hidden="true">
    <defs>
      <linearGradient id="cover-leather" x1="0" x2="1" y2="1"><stop stopColor="#812a36"/><stop offset=".48" stopColor="#481c29"/><stop offset="1" stopColor="#260f1b"/></linearGradient>
      <linearGradient id="cover-gold" x1="0" x2="1" y2="1"><stop stopColor="#f9de98"/><stop offset=".5" stopColor="#b98841"/><stop offset="1" stopColor="#e6c77e"/></linearGradient>
      <pattern id="cover-pattern" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M9 1Q17 9 9 17Q1 9 9 1Z M1 9Q9 1 17 9Q9 17 1 9Z" fill="none" stroke="#e0b56d" strokeWidth=".65" opacity=".35"/></pattern>
    </defs>
    <rect x="1" y="1" width="218" height="308" rx="9" fill="url(#cover-leather)" stroke="#b88749" strokeWidth="2"/>
    <rect x="12" y="9" width="197" height="292" rx="3" fill="url(#cover-pattern)"/>
    <path d="M15 2V308 M20 12H205V298H20Z M26 19H199V291H26Z M32 26H193V284H32Z" fill="none" stroke="url(#cover-gold)" strokeWidth="1.4"/>
    {[ [38,34,0],[187,34,90],[187,277,180],[38,277,270] ].map(([x,y,r],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${r})`} fill="none" stroke="#d8ae68" strokeWidth="1.5"><path d="M0 25Q0 0 25 0 M3 18Q16 17 15 4 M7 12Q18 7 20 12Q15 18 7 12Z"/><circle cx="4" cy="4" r="2"/></g>)}
    <path d="M112 51 Q123 75 146 82 Q169 97 169 130 Q184 155 169 180 Q169 213 146 228 Q123 235 112 259 Q100 235 77 228 Q54 213 54 180 Q39 155 54 130 Q54 97 77 82 Q100 75 112 51Z" fill="#391622" stroke="url(#cover-gold)" strokeWidth="2"/>
    <ellipse cx="112" cy="155" rx="46" ry="65" fill="none" stroke="#cda461" strokeWidth="1" strokeDasharray="2 3"/>
    <text x="112" y="148" textAnchor="middle" fill="#f3d48f" fontFamily="serif" fontSize="27">دیوان</text>
    <text x="112" y="180" textAnchor="middle" fill="#f3d48f" fontFamily="serif" fontSize="32">حافظ</text>
    <path d="M93 198Q112 207 131 198 M97 108Q112 98 127 108" fill="none" stroke="#d9b469"/>
  </svg>;
}

export default function YaldaExperience({ expiresAt }: { expiresAt: string }) {
  const [intro, setIntro] = useState(true);
  const [burst, setBurst] = useState(false);
  const [sound, setSound] = useState(false);
  const [poemIndex, setPoemIndex] = useState<number | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const burstTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => window.location.replace("/"), Math.max(0, Date.parse(expiresAt) - Date.now()));
    return () => { clearTimeout(timer); if (burstTimer.current) clearTimeout(burstTimer.current); };
  }, [expiresAt]);
  function finishIntro() {
    setIntro(false); setBurst(true);
    burstTimer.current = setTimeout(() => setBurst(false), 1600);
  }
  function toggleSound() {
    if (!video.current) return;
    video.current.muted = sound; setSound(!sound);
    void video.current.play().catch(() => {});
  }
  function drawPoem() {
    setPoemIndex(previous => previous === null ? Math.floor(Math.random() * yaldaPoems.length) :
      (previous + 1 + Math.floor(Math.random() * (yaldaPoems.length - 1))) % yaldaPoems.length);
  }
  const poem = poemIndex === null ? null : yaldaPoems[poemIndex];
  return <main className="yalda-page" dir="rtl">
    <div className="yalda-stars" aria-hidden="true"/>
    <header className="yalda-header"><span dir="ltr">Fatemeh Rostami Platform</span><a href="/"><ArrowLeft size={16}/> ورود به وبسایت</a></header>
    <Watermelon className="yalda-fruit yalda-melon-one"/><Watermelon className="yalda-fruit yalda-melon-two"/>
    <Pomegranate className="yalda-fruit yalda-pom-one"/><Pomegranate className="yalda-fruit yalda-pom-two"/>
    <section className="yalda-content">
      <div className="yalda-eyebrow"><span/> شب یلدا <span/></div>
      <h1>شب یلدا برای همه مبارک</h1>
      <div className={"yalda-book-stage" + (poem ? " is-open" : "")}>
        <div className="yalda-book-spread" aria-hidden={!poem}>
          <div className="yalda-book-page yalda-page-left">
            {poem && <div className="yalda-verse"><span className="yalda-page-flower">✺</span><p>{poem.lines[1]}</p>
              <a href={"https://ganjoor.net/hafez/ghazal/sh"+poem.id} target="_blank" rel="noopener noreferrer">متن کامل غزل ↗</a></div>}
          </div>
          <div className="yalda-book-page yalda-page-right">
            {poem && <div aria-live="polite" className="yalda-verse"><small>غزل {poem.id.toLocaleString("fa-IR")}</small><p>{poem.lines[0]}</p><span className="yalda-page-flower">✦</span></div>}
          </div>
        </div>
        <button type="button" className="yalda-book-cover" onClick={drawPoem} aria-label="باز کردن دیوان حافظ" tabIndex={poem ? -1 : 0} aria-hidden={!!poem}>
          <BookCover/>
        </button>
      </div>
      <p className="yalda-message">امشب رو مهمون حافظ باش. نیت کن فالت را بگیر و ببین حافظ امشب چه حرفی برات داره.</p>
      <button type="button" className="yalda-fortune" onClick={drawPoem}>{poem ? <BookOpen size={20}/> : <Sparkles size={20}/>} {poem ? "یک فال دیگر بگیر" : "نیت کن، فالت رو بگیر"}</button>
      <a className="yalda-home" href="/">ورود به وبسایت <ArrowLeft size={17}/></a>
    </section>
    <YaldaReading/>
    {intro && <section className="yalda-intro" aria-label="ویدیوی یلدا">
      <video ref={video} autoPlay muted={!sound} playsInline preload="auto" onEnded={finishIntro} onError={finishIntro} src="/video-yalda/video_2026-12-21_20-37-56.mp4"/>
      <div className="yalda-video-actions"><button type="button" onClick={toggleSound}>{sound ? <VolumeX size={18}/> : <Volume2 size={18}/>} {sound ? "قطع صدا" : "پخش صدا"}</button><button type="button" onClick={finishIntro}>رد کردن ویدیو ←</button></div>
    </section>}
    {burst && <div className="yalda-burst" aria-hidden="true">{Array.from({ length: 28 }, (_, i)=><i key={i} style={{ "--angle": (i*360/28)+"deg", "--distance": (110+(i%5)*55)+"px" } as React.CSSProperties}/>)}</div>}
  </main>;
}

