"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";

type Locale = "fa" | "en";
type Props = { locale: Locale };

const content = {
  fa: {
    direction: "rtl", language: "English", languageHref: "/en", navHome: "صفحه اصلی", navServices: "خدمات", navAbout: "درباره ما", navWork: "پروژه‌ها", navSkills: "مهارت‌ها", navContact: "تماس",
    eyebrow: "طراحی و توسعهٔ وب · شیراز، ایران", title: <>تجربه‌های دیجیتال<br />برای <em>رشد کسب‌وکار.</em></>, intro: "من فاطمه رستمی هستم؛ طراح و توسعه‌دهندهٔ وب. به کسب‌وکارها کمک می‌کنم حضوری حرفه‌ای، سریع و قابل‌اعتماد در فضای آنلاین بسازند.", seeWork: "دیدن پروژه‌ها", startProject: "دربارهٔ پروژه‌تان گفت‌وگو کنیم", scroll: "برای آشنایی بیشتر ادامه دهید", aboutLabel: "نگاه ما", about: "وب‌سایت خوب فقط زیبا نیست؛ باید روشن و ساده کار کند، اعتماد بسازد و راه رشد کسب‌وکار را هموارتر کند.", aboutTitle: <>فناوریِ سنجیده،<br />برای تجربه‌ای انسانی.</>, servicesTitle: "خدمات طراحی و توسعهٔ وب", servicesIntro: "از شناخت نیاز تا انتشار؛ هر مرحله با هدف روشن و متناسب با نیاز پروژه پیش می‌رود.",
    bio1: "توسعه‌دهندهٔ فول‌استک و مترجم چندزبانه در شیراز. روی وب‌سایت‌های فروشگاهی، خدماتی و شرکتی کار می‌کنم؛ از طراحی تجربهٔ کاربری تا توسعه، اتصال سرویس‌ها و آماده‌سازی برای رشد.", bio2: "با React، Next.js، Node.js، PostgreSQL و WordPress کار می‌کنم و برای هر پروژه راه‌حلی متناسب با هدف و بودجه انتخاب می‌کنم. فارسی، انگلیسی، عربی و ترکی.", sayHello: "سلام کنید", workTitle: "کارهای منتخب", workNote: "طراحی و توسعهٔ وب برای بازارهای گوناگون", watchDesc: "فروشگاه ساعت لوکس · تجربهٔ سه‌بعدی و فروش آنلاین", restaurantDesc: "رستوران · سفارش آنلاین و منوی دیجیتال", corporateDesc: "ساختمانی · سامانهٔ محتوای دوزبانه", ezoneDesc: "پلتفرم مدیریت گمرک، انبار و تولید", fitDesc: "باشگاه ورزشی · داشبورد مربی و ورزشکار", projectsNote: "برای دیدن جزئیات هر پروژه، سایت زنده را باز کنید.", skillsTitle: "مهارت‌ها و ابزارها", skillsIntro: "برای هر مسئله، ابزار مناسب را انتخاب می‌کنم؛ ساده، سنجیده و متناسب با هدف پروژه.", ctaTitle: <>برای پروژه‌تان ایده‌ای دارید؟<br /><em>بیایید به آن جان بدهیم.</em></>,
    contactTitle: "دربارهٔ پروژه‌تان بنویسید", name: "نام", email: "ایمیل", message: "چند خط دربارهٔ پروژه", send: "ارسال درخواست", sending: "در حال ارسال…", success: "درخواست شما ثبت شد؛ به‌زودی با شما تماس می‌گیرم.", error: "ارسال انجام نشد. کمی بعد دوباره تلاش کنید.", footer: "طراحی و توسعه با دقت در شیراز", visit: "مشاهدهٔ سایت", role: "توسعه‌دهندهٔ فول‌استک · وب تعاملی"
  },
  en: {
    direction: "ltr", language: "فارسی", languageHref: "/", navHome: "Home", navServices: "Services", navAbout: "About", navWork: "Projects", navSkills: "Skills", navContact: "Contact",
    eyebrow: "Web design & development · Shiraz, Iran", title: <>Digital experiences<br />built for <em>business growth.</em></>, intro: "I’m Fatemeh Rostami, a web designer and developer helping businesses build a professional, fast and trusted presence online.", seeWork: "Explore projects", startProject: "Let’s discuss your project", scroll: "Continue to learn more", aboutLabel: "MY APPROACH", about: "A good website does more than look polished. It works clearly, earns trust and gives a business room to grow.", aboutTitle: <>Thoughtful technology,<br />human experiences.</>, servicesTitle: "Web design & development services", servicesIntro: "From understanding the brief to launch, every stage is shaped around a clear purpose and the needs of the project.",
    bio1: "A full-stack developer and multilingual translator based in Shiraz, Iran. I work on e-commerce, service and corporate websites, from user experience and development to integrations and launch readiness.", bio2: "I work with React, Next.js, Node.js, PostgreSQL and WordPress, choosing an approach to fit each project’s goals and budget. Persian, English, Arabic and Turkish.", sayHello: "Say hello", workTitle: "Selected work", workNote: "Web design and development across industries", watchDesc: "Luxury watch store · 3D experience and online sales", restaurantDesc: "Restaurant · Online ordering and digital menu", corporateDesc: "Construction · Bilingual content platform", ezoneDesc: "Customs, warehouse and production platform", fitDesc: "Gym · Coach and member dashboards", projectsNote: "Open each live website to explore the project.", skillsTitle: "Skills & tools", skillsIntro: "I choose practical tools to fit the problem, the project goals and the people who will use it.", ctaTitle: <>Have a project in mind?<br /><em>Let’s make it work.</em></>,
    contactTitle: "Tell me about your project", name: "Name", email: "Email", message: "A few lines about your project", send: "Send inquiry", sending: "Sending…", success: "Your inquiry is in. I’ll be in touch soon.", error: "Could not send this yet. Please try again shortly.", footer: "Designed and developed with care in Shiraz", visit: "Visit website", role: "Full-stack developer · Interactive web"
  }
} as const;

const projects = [
  { name: "VÉRION", url: "https://luxrious-watches-orcin.vercel.app", art: "watch-art", tag: "E-COMMERCE · 3D", desc: "watchDesc" },
  { name: "Kabab Dagh Nan Dagh", url: "https://kababdagh.com", art: "restaurant-art", tag: "HOSPITALITY · WEB", desc: "restaurantDesc" },
  { name: "Bonyan Sazeh", url: "https://construction-website-eosin.vercel.app", art: "corporate-art", tag: "CORPORATE · WEB", desc: "corporateDesc" },
  { name: "E-ZONE", url: "https://e-zone-app.vercel.app", art: "ezone-art", tag: "OPERATIONS · REACT", desc: "ezoneDesc" },
  { name: "FitZone", url: "https://gym-website-rvhj.vercel.app", art: "fit-art", tag: "FITNESS · DASHBOARD", desc: "fitDesc" },
] as const;

export function Portfolio({ locale }: Props) {
  const t = content[locale];
  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    const preferred = saved === "light" || saved === "dark" ? saved : (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    document.documentElement.dataset.theme = preferred;
  }, []);
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
  }
  const schema = { "@context": "https://schema.org", "@type": "Person", name: "Fatemeh Rostami", alternateName: "فاطمه رستمی", jobTitle: "Full-Stack Web Developer", url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000", email: "fatimarostami963369@gmail.com", address: { "@type": "PostalAddress", addressLocality: "Shiraz", addressRegion: "Fars", addressCountry: "IR" }, knowsAbout: ["Web development", "React", "Next.js", "E-commerce", "WordPress", "PostgreSQL"] };
  return <main className="pf" dir={t.direction}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <header className="topbar"><a className="brand-logo" href={locale === "fa" ? "/" : "/en"} aria-label="Fatemeh Rostami"><Image src="/brand/fatemeh-rostami.webp" alt="Fatemeh Rostami FR logo" width={210} height={200} priority /></a><nav aria-label="Main navigation"><a href="#home">{t.navHome}</a><a href="#services">{t.navServices}</a><a href="#work">{t.navWork}</a><a href="#skills">{t.navSkills}</a><a href={locale === "fa" ? "/about" : "/en/about"}>{t.navAbout}</a></nav><div className="head-actions"><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={locale === "fa" ? "تغییر تم روشن و تیره" : "Toggle light and dark theme"}>◐</button><a className="lang" href={t.languageHref}><Image src={locale === "fa" ? "/brand/flags/gb.svg" : "/brand/flags/ir.svg"} alt="" aria-hidden width={22} height={15}/><span>{t.language}</span></a><a className="contact-link" href="#contact">{t.navContact} <span>↗</span></a></div></header>
    <section className="hero wrap" id="home"><div className="hero-copy"><p className="eyebrow"><i />{t.eyebrow}</p><h1>{t.title}</h1><p className="intro">{t.intro}</p><div className="hero-links"><a className="button" href="#work"><span>{t.seeWork}</span><b>↙</b></a><a className="quiet-link" href="#contact">{t.startProject} <b>↗</b></a></div></div><div className="hero-art" aria-label="Abstract web development illustration">
      <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
      <div className="portrait-frame"><Image src="/brand/fatemeh-workspace-wide.webp" alt={locale === "fa" ? "فاطمه رستمی، طراح و توسعه‌دهندهٔ وب" : "Fatemeh Rostami, web designer and developer"} fill priority sizes="(max-width: 760px) 96vw, (max-width: 1180px) 52vw, 620px" /></div>
      <div className="skill-chip chip-react" aria-hidden="true"><b>⚛</b> React</div>
      <div className="skill-chip chip-next" aria-hidden="true"><b>N</b> Next.js</div>
      <div className="skill-chip chip-db" aria-hidden="true"><b>▤</b> PostgreSQL</div>
      <div className="skill-chip chip-seo" aria-hidden="true"><b>⌕</b> SEO · GEO</div>
      <div className="code-cube" aria-hidden="true"><span className="cube-face cube-front">&lt;/&gt;</span><span className="cube-face cube-back">&#123; &#125;</span><span className="cube-face cube-right">API</span><span className="cube-face cube-left">UI</span><span className="cube-face cube-top">01</span><span className="cube-face cube-bottom">WEB</span></div>
    </div><div className="hero-foot"><span>{t.scroll}</span><span className="mono">29.5918° N &nbsp; 52.5837° E</span></div></section>
    <section className="services-section" id="services"><div className="wrap"><div className="services-heading"><span className="section-index">{locale === "fa" ? "خدمات" : "SERVICES"}</span><h2>{t.servicesTitle}</h2><p>{t.servicesIntro}</p></div><div className="service-grid"><article><span>01</span><h3>{locale === "fa" ? "طراحی تجربهٔ کاربری" : "User experience design"}</h3><p>{locale === "fa" ? "ساختاردهی محتوا و مسیرهای کاربر برای دسترسی آسان و تجربه‌ای روشن." : "Clear content structure and user journeys that make information easy to find."}</p></article><article><span>02</span><h3>{locale === "fa" ? "توسعهٔ وب‌سایت" : "Website development"}</h3><p>{locale === "fa" ? "وب‌سایت‌های واکنش‌گرا، سریع و قابل‌گسترش برای معرفی خدمات یا فروش آنلاین." : "Responsive, fast and maintainable websites for services, brands and online sales."}</p></article><article><span>03</span><h3>{locale === "fa" ? "فروشگاه و سامانه‌های اختصاصی" : "Commerce & custom platforms"}</h3><p>{locale === "fa" ? "پیاده‌سازی فروشگاه، داشبورد و اتصال سرویس‌ها بر پایهٔ نیاز واقعی کسب‌وکار." : "Practical storefronts, dashboards and integrations shaped around your operations."}</p></article></div></div></section>
    <section className="work-section" id="work"><div className="wrap"><div className="section-heading work-heading"><div><span className="section-index">{locale === "fa" ? "پروژه‌ها" : "SELECTED WORK"}</span><h2>{t.workTitle}</h2></div><span className="heading-note">{t.workNote}</span></div><div className="projects">{projects.map((project,index)=><article className={`project ${index===0?"project-wide":""}`} key={project.name}><a className={`project-image ${project.art}`} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${t.visit}: ${project.name}`}><ProjectArt kind={project.art}/><span className="image-tag">{project.tag}</span><span className="open-mark">↗</span></a><div className="project-meta"><div><h3>{project.name}</h3><p>{t[project.desc]}</p></div><span className="project-kind">0{index+1} — 2025</span></div></article>)}</div><p className="projects-note">{t.projectsNote}</p></div></section>
    <section className="section wrap skills" id="skills"><div className="section-heading"><span className="section-index">{locale === "fa" ? "مهارت‌ها" : "SKILLS & TOOLS"}</span><h2>{t.skillsTitle}</h2></div><div className="skills-content"><p>{t.skillsIntro}</p><div className="skill-list"><div><span>01</span><b>Frontend</b><p>React · Next.js · Responsive UI · Three.js</p></div><div><span>02</span><b>Backend & Data</b><p>Node.js · PostgreSQL · Drizzle ORM</p></div><div><span>03</span><b>Commerce & CMS</b><p>WordPress · WooCommerce · Headless CMS</p></div><div><span>04</span><b>Automation</b><p>n8n · API integrations · Workflow design</p></div></div></div></section>
    <section className="intro-band"><div className="wrap band-inner"><span className="section-index">01 / {t.aboutLabel}</span><p>{t.about}</p><span className="band-star">✳</span></div></section>
    <section className="section wrap about" id="about"><div className="section-heading"><span className="section-index">{locale === "fa" ? "دربارهٔ من" : "ABOUT"}</span><h2>{t.aboutTitle}</h2></div><div className="about-body"><p>{t.bio1}</p><p>{t.bio2}</p><a className="text-arrow" href="#contact">{t.sayHello} <span>↗</span></a></div></section>
    <section className="cta" id="contact"><div className="wrap cta-inner"><span className="section-index">{locale === "fa" ? "تماس با من" : "START A PROJECT"}</span><h2>{t.ctaTitle}</h2><a href="mailto:fatimarostami963369@gmail.com" className="cta-button">fatimarostami963369@gmail.com <span>↗</span></a><div className="cta-orb">✳</div><ContactForm t={t}/></div></section>
    <footer className="footer wrap"><a className="brand-logo footer-logo" href={locale === "fa" ? "/" : "/en"} aria-label="Fatemeh Rostami"><Image src="/brand/fatemeh-rostami.webp" alt="Fatemeh Rostami FR logo" width={120} height={115}/></a><span>{t.footer}</span><div className="socials"><a href="https://github.com/fatemerostami2021-hash" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="mailto:fatimarostami963369@gmail.com">Email ↗</a></div><span className="mono">© {new Date().getFullYear()} FATEMEH ROSTAMI</span></footer>
  </main>;
}

function ProjectArt({kind}:{kind:string}) {
  if(kind==="watch-art") return <><div className="watch-glow"/><div className="watch-face"><i/><span>V</span><small>VÉRION</small></div></>;
  if(kind==="restaurant-art") return <div className="plate"><span>کباب داغ<br/>نان داغ</span><i>✳</i></div>;
  if(kind==="corporate-art") return <div className="building"><span/><span/><span/><span/><span/></div>;
  if(kind==="ezone-art") return <div className="e-tiles"><span>E</span><span>Z</span><span>↗</span><span>01</span></div>;
  return <div className="fit-mark">FIT<span>ZONE</span><i>+</i></div>;
}

function ContactForm({t}:{t:typeof content[Locale]}) {
  const [status,setStatus]=useState<"idle"|"sending"|"success"|"error">("idle");
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("sending");
    const target=event.currentTarget;
    const form=new FormData(target);
    try {
      const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:form.get("name"),email:form.get("email"),message:form.get("message")})});
      if(!response.ok) throw new Error("request failed");
      target.reset(); setStatus("success");
    } catch { setStatus("error"); }
  }
  return <form className="contact-form" onSubmit={submit}><h3>{t.contactTitle}</h3><label>{t.name}<input name="name" autoComplete="name" minLength={2} maxLength={120} required /></label><label>{t.email}<input name="email" type="email" autoComplete="email" maxLength={320} required /></label><label>{t.message}<textarea name="message" minLength={10} maxLength={5000} rows={4} required /></label><button className="button" type="submit" disabled={status==="sending"}>{status==="sending"?t.sending:t.send} <b>↗</b></button>{status==="success"&&<p role="status" className="form-success">{t.success}</p>}{status==="error"&&<p role="alert" className="form-error">{t.error}</p>}</form>;
}



