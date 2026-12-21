"use client";
import { useRef, useState } from "react";
import { BookOpen, ChevronLeft } from "lucide-react";

const introduction = [
  "شاید یلدا بیش از آنکه طولانی‌ترین شب سال باشد، فرصتی است برای اندیشیدن به مفهوم تاریکی و روشنایی؛ به لحظه‌هایی که زمان انگار آهسته‌تر می‌گذرد و آدمی، در سکوت یک شب بلند، بیشتر از همیشه به خودش، گذشته‌اش و فردایش فکر می‌کند.",
  "یلدا یادآور یک حقیقت ساده اما عمیق است. هیچ شبی، هرقدر طولانی، نمی‌تواند مانع آمدن صبح شود.",
  "و شاید به همین دلیل است که در چنین شبی، دستمان به سوی دیوان حافظ می‌رود؛ شاعری که گویی زبان ناگفته‌های انسان را می‌شناسد.",
];
const topics = [
  { title: "چرا در شب یلدا حافظ می‌خوانیم؟", paragraphs: ["چون حافظ فقط شعر نمی‌گوید؛ از پیچیدگی‌های انسان سخن می‌گوید. از امید در دل ناامیدی، عشق در میان دلتنگی و رهایی در روزگار محدودیت. شاید هرکس در شعر او، بخشی از خودش را پیدا می‌کند."] },
  { title: "فال حافظ از چه زمانی وارد شب یلدا شد؟", paragraphs: ["زمان دقیق پیدایش این رسم مشخص نیست؛ اما تفأل به دیوان حافظ در فرهنگ ایرانی ریشه‌ای دیرینه دارد و به‌تدریج با آیین شب چله پیوند خورده است."] },
  { title: "شب چله در شیراز چه معنایی دارد؟", paragraphs: ["در شیراز، حافظ تنها نام یک شاعر نیست؛ بخشی از حافظه و هویت شهر است. اینجا حتی سکوت شب هم گاهی بوی شعر می‌دهد. شاید برای همین، شب یلدا در زادگاه حافظ، حال‌وهوایی متفاوت دارد؛ گویی مردم به دیدار کسی می‌روند که قرن‌هاست حرف دلشان را می‌داند."] },
  { title: "آیا حافظ از شب یلدا گفته است؟", paragraphs: ["بله. حافظ بارها از شب، تاریکی و انتظار روشنایی سخن گفته است. نام یلدا نیز در شعر او آمده و چه زیبا که این شب را بهانه‌ای برای جست‌وجوی نور می‌کند."] },
  { title: "اگر به پیشگویی باور نداشته باشیم، فال حافظ چه معنایی دارد؟", paragraphs: ["شاید فال حافظ قرار نیست آینده را به ما نشان دهد؛ شاید قرار است لحظه‌ای ما را با خودمان روبه‌رو کند. گاهی یک بیت، پاسخی نیست که از بیرون به ما داده شود، بلکه حقیقتی است که مدت‌ها در درونمان پنهان مانده است."] },
  { title: "و اما یلدا...", paragraphs: [
    "شاید راز زیبایی یلدا در طولانی بودنش نباشد؛ در این باشد که ما انسان‌ها هنوز برای عبور از تاریکی، بهانه‌ای برای کنار هم نشستن پیدا می‌کنیم.",
    "در جهانی که همه‌چیز با شتاب می‌گذرد، یک شب را به مکث اختصاص می‌دهیم؛ اناری را می‌شکافیم، شعری می‌خوانیم، خاطره‌ای را زنده می‌کنیم و به فردایی فکر می‌کنیم که هنوز نیامده است.",
    "از شیراز، شهر حافظ، چه هدیه‌ای زیباتر از یک غزل؟",
    "یلدایتان سرشار از لحظه‌هایی که ارزش به خاطر سپردن دارند؛ و فردایتان روشن‌تر از تمام شب‌هایی که پشت سر گذاشته‌اید.",
  ] },
];

export default function YaldaReading() {
  const [selected, setSelected] = useState<number | "all">(0);
  const reader = useRef<HTMLElement>(null);
  function choose(index: number | "all") {
    setSelected(index);
    if (window.matchMedia("(max-width: 720px)").matches) {
      requestAnimationFrame(() => reader.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "start",
      }));
    }
  }
  return <section className="yalda-reading" aria-labelledby="yalda-reading-title">
    <div className="yalda-reading-intro">
      <div className="yalda-reading-label"><BookOpen size={17}/> خواندنی یلدا</div>
      <h2 id="yalda-reading-title">یلدا؛ گفت‌وگوی تاریکی با روشنایی، به روایت حافظ</h2>
      <blockquote>«صحبتِ حُکّام، ظلمتِ شبِ یلداست<br/>نور ز خورشید جوی، بو که برآید»</blockquote>
      {introduction.map(p=><p key={p}>{p}</p>)}
    </div>
    <div className="yalda-reading-layout">
      <nav className="yalda-topic-nav" aria-label="موضوع‌های مطلب">
        <h3>موضوع‌های این نوشته</h3>
        {topics.map((topic,i)=><button type="button" key={topic.title} aria-pressed={selected === i} onClick={()=>choose(i)}>
          <span>{topic.title}</span><ChevronLeft size={16} aria-hidden="true"/>
        </button>)}
        <button type="button" aria-pressed={selected === "all"} onClick={()=>choose("all")}><span>خواندن همه متن</span><BookOpen size={16} aria-hidden="true"/></button>
      </nav>
      <article ref={reader} className="yalda-topic-reader" aria-live="polite">
        {selected === "all" ? topics.map(topic=><section key={topic.title}><h3>{topic.title}</h3>{topic.paragraphs.map(p=><p key={p}>{p}</p>)}</section>) :
          <section><h3>{topics[selected].title}</h3>{topics[selected].paragraphs.map(p=><p key={p}>{p}</p>)}</section>}
      </article>
    </div>
  </section>;
}

