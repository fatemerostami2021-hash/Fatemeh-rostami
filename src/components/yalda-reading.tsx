"use client";
import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { BookOpen, ChevronLeft } from "lucide-react";

const introduction = [
  "شاید یلدا بیش از آنکه طولانی‌ترین شب سال باشد، فرصتی است برای اندیشیدن به مفهوم تاریکی و روشنایی؛ به لحظه‌هایی که زمان انگار آهسته‌تر می‌گذرد و آدمی، در سکوت یک شب بلند، بیشتر از همیشه به خودش، گذشته‌اش و فردایش فکر می‌کند.",
  "یلدا یادآور یک حقیقت ساده اما عمیق است. هیچ شبی، هرقدر طولانی، نمی‌تواند مانع آمدن صبح شود.",
  "و شاید به همین دلیل است که در چنین شبی، دستمان به سوی دیوان حافظ می‌رود؛ شاعری که گویی زبان ناگفته‌های انسان را می‌شناسد.",
];
const topics = [
  { title:"چرا در شب یلدا حافظ می‌خوانیم؟", highlight:"امید در دل ناامیدی", image:"hafez", alt:"نگاره حافظ شیرازی", paragraphs:["چون حافظ فقط شعر نمی‌گوید؛ از پیچیدگی‌های انسان سخن می‌گوید. از امید در دل ناامیدی، عشق در میان دلتنگی و رهایی در روزگار محدودیت. شاید هرکس در شعر او، بخشی از خودش را پیدا می‌کند."] },
  { title:"فال حافظ از چه زمانی وارد شب یلدا شد؟", highlight:"ریشه‌ای دیرینه", image:"pomegranate-market", alt:"انار و دانه‌های آن در بازار یلدایی", paragraphs:["زمان دقیق پیدایش این رسم مشخص نیست؛ اما تفأل به دیوان حافظ در فرهنگ ایرانی ریشه‌ای دیرینه دارد و به‌تدریج با آیین شب چله پیوند خورده است."] },
  { title:"شب چله در شیراز چه معنایی دارد؟", highlight:"حافظه و هویت شهر", image:"night", alt:"چیدمان شب یلدا با انار، هندوانه و دیوان حافظ", paragraphs:["در شیراز، حافظ تنها نام یک شاعر نیست؛ بخشی از حافظه و هویت شهر است. اینجا حتی سکوت شب هم گاهی بوی شعر می‌دهد. شاید برای همین، شب یلدا در زادگاه حافظ، حال‌وهوایی متفاوت دارد؛ گویی مردم به دیدار کسی می‌روند که قرن‌هاست حرف دلشان را می‌داند."] },
  { title:"آیا حافظ از شب یلدا گفته است؟", highlight:"جست‌وجوی نور", image:"divan", alt:"جلد آراسته دیوان حافظ", paragraphs:["بله. حافظ بارها از شب، تاریکی و انتظار روشنایی سخن گفته است. نام یلدا نیز در شعر او آمده و چه زیبا که این شب را بهانه‌ای برای جست‌وجوی نور می‌کند."] },
  { title:"اگر به پیشگویی باور نداشته باشیم، فال حافظ چه معنایی دارد؟", highlight:"حقیقتی است که مدت‌ها در درونمان پنهان مانده است", image:"ruby-seeds", alt:"دانه‌های سرخ انار در نور", paragraphs:["شاید فال حافظ قرار نیست آینده را به ما نشان دهد؛ شاید قرار است لحظه‌ای ما را با خودمان روبه‌رو کند. گاهی یک بیت، پاسخی نیست که از بیرون به ما داده شود، بلکه حقیقتی است که مدت‌ها در درونمان پنهان مانده است."] },
  { title:"و اما یلدا...", highlight:"کنار هم نشستن", image:"glass-pomegranate", alt:"ظرف شیشه‌ای انار با دانه‌های سرخ", paragraphs:[
    "شاید راز زیبایی یلدا در طولانی بودنش نباشد؛ در این باشد که ما انسان‌ها هنوز برای عبور از تاریکی، بهانه‌ای برای کنار هم نشستن پیدا می‌کنیم.",
    "در جهانی که همه‌چیز با شتاب می‌گذرد، یک شب را به مکث اختصاص می‌دهیم؛ اناری را می‌شکافیم، شعری می‌خوانیم، خاطره‌ای را زنده می‌کنیم و به فردایی فکر می‌کنیم که هنوز نیامده است.",
    "از شیراز، شهر حافظ، چه هدیه‌ای زیباتر از یک غزل؟",
    "یلدایتان سرشار از لحظه‌هایی که ارزش به خاطر سپردن دارند؛ و فردایتان روشن‌تر از تمام شب‌هایی که پشت سر گذاشته‌اید.",
  ] },
];
function Highlight({text, phrase}:{text:string;phrase:string}) {
  const index=text.indexOf(phrase);
  if(index<0) return <>{text}</>;
  return <>{text.slice(0,index)}<mark>{phrase}</mark>{text.slice(index+phrase.length)}</>;
}
function TopicBody({index}:{index:number}) {
  const topic=topics[index];
  return <section className="yalda-topic-body">
    <div className="yalda-topic-image"><Image src={"/yalda-media/"+topic.image+".webp"} alt={topic.alt} fill sizes="(max-width: 720px) 90vw, 460px"/></div>
    <h3>{topic.title}</h3>
    {topic.paragraphs.map(p=><p key={p}><Highlight text={p} phrase={topic.highlight}/></p>)}
  </section>;
}
export default function YaldaReading() {
  const [selected,setSelected]=useState<number|"all">(0);
  const reader=useRef<HTMLElement>(null);
  useLayoutEffect(()=>{
    if(!reader.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx=gsap.context(()=>{
      gsap.fromTo(".yalda-topic-body",{opacity:0,y:12},{opacity:1,y:0,duration:.45,stagger:.07,ease:"power2.out",clearProps:"transform,opacity"});
    },reader);
    return ()=>ctx.revert();
  },[selected]);
  function choose(index:number|"all") {
    setSelected(index);
    if(window.matchMedia("(max-width: 720px)").matches) requestAnimationFrame(()=>reader.current?.scrollIntoView({
      behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start",
    }));
  }
  return <section className="yalda-reading" aria-labelledby="yalda-reading-title">
    <div className="yalda-reading-intro">
      <div className="yalda-intro-art"><Image src="/yalda-media/night.webp" alt="چیدمان شب یلدا با هندوانه، انار و دیوان حافظ" fill sizes="(max-width: 720px) 90vw, 280px"/></div>
      <div className="yalda-intro-text">
        <div className="yalda-reading-label"><BookOpen size={17}/> خواندنی یلدا</div>
        <h2 id="yalda-reading-title">یلدا؛ گفت‌وگوی <mark>تاریکی با روشنایی</mark>، به روایت حافظ</h2>
        <blockquote>«صحبتِ حُکّام، ظلمتِ شبِ یلداست<br/>نور ز خورشید جوی، بو که برآید»</blockquote>
        {introduction.map(p=><p key={p}>{p}</p>)}
      </div>
    </div>
    <div className="yalda-reading-layout">
      <nav className="yalda-topic-nav" aria-label="موضوع‌های مطلب">
        <h3>موضوع‌های این نوشته</h3>
        {topics.map((topic,i)=><button type="button" key={topic.title} aria-pressed={selected===i} onClick={()=>choose(i)}>
          <span>{topic.title}</span><ChevronLeft size={16} aria-hidden="true"/>
        </button>)}
        <button type="button" aria-pressed={selected==="all"} onClick={()=>choose("all")}><span>خواندن همه متن</span><BookOpen size={16} aria-hidden="true"/></button>
      </nav>
      <article ref={reader} className="yalda-topic-reader" aria-live="polite">
        {selected==="all"?topics.map((topic,i)=><TopicBody key={topic.title} index={i}/>):<TopicBody key={selected} index={selected}/>}
      </article>
    </div>
    <footer className="yalda-article-footer">
      <time dateTime="2026-12-21">تاریخ نگارش: ۳۰ آذر ۱۴۰۵</time>
      <a href="/">فاطمه رستمی · توسعه‌دهنده فول‌استک</a>
    </footer>
  </section>;
}

