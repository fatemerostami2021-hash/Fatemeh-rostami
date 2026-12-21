"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { gsap } from "gsap";
import { ArrowLeft, BookOpen, Sparkles, Volume2, VolumeX } from "lucide-react";
import { yaldaPoems } from "@/lib/yalda-poems";
import YaldaReading from "./yalda-reading";

const YaldaScene = dynamic(() => import("./yalda-scene"), { ssr:false });

export default function YaldaExperience({ expiresAt }: { expiresAt: string }) {
  const [intro,setIntro]=useState(true);
  const [sound,setSound]=useState(false);
  const [videoRatio,setVideoRatio]=useState(9/16);
  const [poemIndex,setPoemIndex]=useState<number|null>(null);
  const [burst,setBurst]=useState(false);
  const video=useRef<HTMLVideoElement>(null);
  const stage=useRef<HTMLDivElement>(null);
  const fortuneButton=useRef<HTMLButtonElement>(null);
  const burstTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const isOpen=poemIndex!==null;
  useLayoutEffect(()=>{
    const root=document.documentElement;
    if(intro){
      const previousOverflow=root.style.overflow;
      root.style.overflow="hidden";
      window.scrollTo({top:0,left:0,behavior:"instant"});
      return ()=>{root.style.overflow=previousOverflow;};
    }
    window.scrollTo({top:0,left:0,behavior:"instant"});
  },[intro]);
  useEffect(()=>{
    const timer=setTimeout(()=>window.location.replace("/"),Math.max(0,Date.parse(expiresAt)-Date.now()));
    return ()=>{clearTimeout(timer); if(burstTimer.current) clearTimeout(burstTimer.current);};
  },[expiresAt]);
  useLayoutEffect(()=>{
    if(!isOpen || !stage.current) return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx=gsap.context(()=>{
      if(reduced) return;
      const timeline=gsap.timeline();
      timeline.fromTo(".yalda-book-cover",
        {left:"25%",rotationY:-9,rotationZ:-2,opacity:1},
        {left:"50%",rotationY:175,rotationZ:0,opacity:0,duration:.85,ease:"power2.inOut"});
      timeline.fromTo(".yalda-book-spread",{opacity:0,scale:.94},{opacity:1,scale:1,duration:.55,ease:"power2.out"},.25);
    },stage);
    return ()=>ctx.revert();
  },[isOpen]);
  function finishIntro(){
    setIntro(false); setBurst(true);
    burstTimer.current=setTimeout(()=>setBurst(false),1600);
  }
  function toggleSound(){
    if(!video.current) return;
    video.current.muted=sound; setSound(!sound);
    void video.current.play().catch(()=>{});
  }
  function drawPoem(){
    setPoemIndex(previous=>previous===null ? Math.floor(Math.random()*yaldaPoems.length) :
      (previous+1+Math.floor(Math.random()*(yaldaPoems.length-1)))%yaldaPoems.length);
  }
  function openFortuneFromVideo(){
    finishIntro();
    drawPoem();
    requestAnimationFrame(()=>fortuneButton.current?.focus({preventScroll:true}));
  }
  const poem=poemIndex===null?null:yaldaPoems[poemIndex];
  return <main className="yalda-page" dir="rtl">
    <div className="yalda-stars" aria-hidden="true"/>
    <div className="yalda-hero">
      <YaldaScene/>
      <header className="yalda-header"><span dir="ltr">Fatemeh Rostami Platform</span><a href="/"><ArrowLeft size={16}/> ورود به وبسایت</a></header>
      <section className="yalda-content">
        <div className="yalda-eyebrow"><span/> شب یلدا <span/></div>
        <h1>شب <mark>یلدا</mark> برای همه مبارک</h1>
        <div ref={stage} className={"yalda-book-stage"+(poem?" is-open":"")}>
          <div className="yalda-book-spread" aria-hidden={!poem}>
            <div className="yalda-book-page yalda-page-left">
              {poem && <div className="yalda-verse"><span className="yalda-page-flower">✺</span><p>{poem.lines[1]}</p>
                <a href={"https://ganjoor.net/hafez/ghazal/sh"+poem.id} target="_blank" rel="noopener noreferrer">متن کامل غزل ↗</a></div>}
            </div>
            <div className="yalda-book-page yalda-page-right">
              {poem && <div aria-live="polite" className="yalda-verse"><small>غزل {poem.id.toLocaleString("fa-IR")}</small><p>{poem.lines[0]}</p><span className="yalda-page-flower">✦</span></div>}
            </div>
          </div>
          <button type="button" className="yalda-book-cover" onClick={()=>{drawPoem(); requestAnimationFrame(()=>fortuneButton.current?.focus());}}
            aria-label="باز کردن دیوان حافظ" tabIndex={poem?-1:0} aria-hidden={!!poem}>
            <span className="yalda-cover-spine"/>
            <Image src="/yalda-media/divan.webp" alt="" fill sizes="(max-width: 600px) 170px, 230px" priority/>
          </button>
        </div>
        <p className="yalda-message">امشب رو مهمون حافظ باش. <strong>نیت کن فالت را بگیر</strong> و ببین حافظ امشب چه حرفی برات داره.</p>
        <button ref={fortuneButton} type="button" className="yalda-fortune" onClick={drawPoem}>
          {poem?<BookOpen size={20}/>:<Sparkles size={20}/>} {poem?"یک فال دیگر بگیر":"نیت کن، فالت رو بگیر"}
        </button>
        <a className="yalda-home" href="/">ورود به وبسایت <ArrowLeft size={17}/></a>
      </section>
    </div>
    <YaldaReading/>
    {intro && <section className="yalda-intro" aria-label="ویدیوی یلدا">
      <div className="yalda-video-stage" style={{"--video-ratio":videoRatio} as React.CSSProperties}>
      <video ref={video} onLoadedMetadata={event=>{const v=event.currentTarget;if(v.videoWidth && v.videoHeight) setVideoRatio(v.videoWidth/v.videoHeight);}} autoPlay muted={!sound} playsInline preload="metadata" onEnded={finishIntro} onError={finishIntro}
        poster="/yalda-media/glass-pomegranate.webp" src="/video-yalda/video_2026-12-21_21-16-32.mp4"/>
      <div className="yalda-video-greeting">
        <strong>یلدا مبارک؛</strong>
        <p>باشد که سپیده‌دم روزهای پیشِ رو، با روشناییِ آگاهی، گرمای عشق و آرامشِ جان همراه باشد.</p>
        <span>فاطمه رستمی</span>
      </div>
      <div className="yalda-video-actions">
        <button type="button" onClick={toggleSound}>{sound?<VolumeX size={18}/>:<Volume2 size={18}/>} {sound?"قطع صدا":"پخش صدا"}</button>
        <button type="button" className="yalda-video-fortune" onClick={openFortuneFromVideo}><Sparkles size={18}/> نیت کن و فالت رو بگیر با حافظ</button>
        <button type="button" onClick={finishIntro}>رد کردن ویدیو <ArrowLeft size={16}/></button>
      </div>
      </div>
    </section>}
    {burst && <div className="yalda-burst" aria-hidden="true">{Array.from({length:28},(_,i)=>
      <i key={i} style={{"--angle":(i*360/28)+"deg","--distance":(110+(i%5)*55)+"px"} as React.CSSProperties}/>)}</div>}
  </main>;
}

