"use client";
import Image from "next/image";
import Link from "next/link";
import { SynapseScene } from "@/components/synapse-scene";
import "./about-hero.css";
import { SiteHeader } from "@/components/site-header";

const serviceImages = ["videoframe_7917.png","videoframe_3772.png","videoframe_2694.png","videoframe_7363.png","videoframe_6267.png","videoframe_2581.png","videoframe_2369.png","videoframe_0.png","videoframe_7924.png"];
const serviceLinks = ["web-development","app-development","web-development","app-development","ai-automation","ai-automation","app-development","seo","ux-ui-design"];
const extraLinks = ["/services/ai-automation","/contact","/contact","/services/ai-automation","/services/seo","/services/performance"];
const services = [
  "طراحی و توسعه وب‌سایت‌های حرفه‌ای و واکنش‌گرا",
  "توسعه وب‌اپلیکیشن و نرم‌افزارهای اختصاصی",
  "توسعه فرانت‌اند و بک‌اند",
  "طراحی سیستم‌های مدیریتی و داشبوردهای کاربردی",
  "اتوماسیون فرایندهای کسب‌وکار",
  "هوشمندسازی و یکپارچه‌سازی ابزارهای مبتنی بر هوش مصنوعی",
  "طراحی و اتصال API و پایگاه داده",
  "بهینه‌سازی برای موتورهای جست‌وجو (SEO) و موتورهای پاسخ‌گو (GEO)",
  "طراحی رابط و تجربه کاربری (UI/UX)",
];
export default function AboutPage({ locale = "fa" }: { locale?: "fa" | "en" }) {
  const isFa = locale === "fa";
  const base = isFa ? "" : "/en";
  return <main className="about-page" dir={isFa ? "rtl" : "ltr"}>
    <SiteHeader locale={locale} isAbout />
    <section className="ab-hero">
      <div className="ab-stage">
        {/* Served straight from /public so it never depends on the image optimizer. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <figure className="ab-photo"><img src="/brand/about-synaptic.webp" srcSet="/brand/about-synaptic-800.webp 800w, /brand/about-synaptic.webp 1600w" sizes="(max-width:900px) 96vw, 660px" width={1600} height={900} fetchPriority="high" alt={isFa ? "درباره ما، Synaptic Web: توسعه، طراحی، انیمیشن سه‌بعدی و نوآوری" : "About Synaptic Web: development, design, 3D animation and innovation"} /></figure>
        <SynapseScene locale={locale} />
      </div>
      <div className="ab-head"><h1><bdi dir="ltr">Synaptic Web</bdi> · {isFa ? "راهکارهای دیجیتال برای رشد کسب‌وکارها" : "Digital solutions for business growth"}</h1></div>
      <div className="ab-text"><p>{isFa ? "فاطمه رستمی · طراح و توسعه‌دهنده وب در شیراز" : "Fatemeh Rostami · web developer in Shiraz"}</p><div><a className="ab-go" href="#services">{isFa ? "خدمات ما" : "Our services"}</a><Link href={base + "/contact"}>{isFa ? "گفت‌وگو درباره پروژه" : "Discuss your project"}</Link></div></div>
    </section>
    <section className="about-intro"><span>{isFa ? "درباره ما" : "ABOUT"}</span><h2>{isFa ? "فناوری را به راهکاری روشن و قابل اتکا تبدیل می‌کنیم." : "Turning technology into clear, dependable solutions."}</h2>{(isFa ? ['من فاطمه رستمی هستم؛ توسعه\u200cدهنده فول\u200cاستک و مترجم چندزبانه در شیراز. برای کسب\u200cوکارها سایت شرکتی، فروشگاه اینترنتی، وب\u200cاپلیکیشن و اتوماسیون اختصاصی می\u200cسازم.', 'از شناخت نیاز و طراحی تجربه کاربری تا کدنویسی، پایگاه داده، اتصال سرویس\u200cها و انتشار کنار شما هستم.', 'پس از انتشار هم روی سئو، سرعت و بهینه\u200cسازی سایت کار می\u200cکنم تا بهتر دیده شود.'] : ['I’m Fatemeh Rostami, a full-stack developer and multilingual translator in Shiraz. I build business websites, online stores, web apps and custom automation.', 'I cover the whole path: understanding the need, UX design, code, database, integrations and launch.', 'After launch I work on SEO, speed and optimization so your site is easier to find.']).map(t => <p key={t}>{t}</p>)}</section>
    <section className="about-services" id="services"><span>{isFa ? "خدمات ما" : "WHAT WE DO"}</span><h2>{isFa ? "از ایده تا محصول دیجیتال" : "From idea to digital product"}</h2><div>{services.map((service,i)=><article key={service}><Link className="ab-card" href={`${base}/services/${serviceLinks[i]}`}><Image src={`/brand/${serviceImages[i]}`} alt="" width={640} height={400} /><b>0{i+1}</b><h3>{isFa ? service : ["Professional responsive websites","Custom web applications and software","Frontend and backend development","Management systems and dashboards","Business process automation","AI-powered tools and integrations","API and database design","SEO and GEO optimization","UI/UX design"][i]}</h3><i>↗</i></Link></article>)}</div></section>
    <section className="about-extra"><h2>{isFa ? "خدمات تکمیلی" : "More services"}</h2><ul>{(isFa ? ["ساخت ربات تلگرام", "طراحی لوگو", "ویدیوی تبلیغاتی اینستاگرام", "اتوماسیون", "سئو", "بهینه‌سازی سایت"] : ["Telegram bots", "Logo design", "Instagram promo videos", "Automation", "SEO", "Site optimization"]).map((x, i) => <li key={x}><Link href={base + extraLinks[i]}>{x}</Link></li>)}</ul></section>
    <section className="about-approach"><span>{isFa ? "روش همکاری" : "HOW WE WORK"}</span><h2>{isFa ? "مهندسی دقیق، با مسئولیت انسانی" : "Thoughtful engineering, human accountability"}</h2><p>{isFa ? "ابزارهای نو از جمله هوش مصنوعی می‌توانند کار را سریع‌تر کنند؛ اما شناخت مسئله، معماری، بازبینی و مسئولیت نتیجه همچنان با متخصص انسانی است. راهکارها را متناسب با امنیت، بودجه و مسیر رشد هر پروژه انتخاب می‌کنیم." : "Modern tools, including AI, can accelerate delivery. People remain responsible for understanding the problem, architecture, reviews and outcomes. We choose technology to fit each project’s security, budget and growth path."}</p></section>
    <footer id="contact"><a href="mailto:fatimarostami963369@gmail.com">{isFa ? "برای گفت‌وگو درباره پروژه‌تان پیام دهید" : "Let’s talk about your project"} · fatimarostami963369@gmail.com ↗</a></footer>
  </main>;
}
