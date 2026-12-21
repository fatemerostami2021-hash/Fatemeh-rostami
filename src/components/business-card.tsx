import Image from "next/image";
import { businessCardPayments } from "@/lib/business-card-payments";
import { CopyCardNumber } from "./copy-card-number";
import Link from "next/link";
import { Download, MessageCircle, Phone, Globe, FolderOpen } from "lucide-react";
import { SITE_URL, PHONE, PHONE_LABEL } from "@/lib/services";
import { SiteHeader } from "./site-header";
import { BusinessCardActions } from "./business-card-actions";

export default function BusinessCard({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa";
  const url = SITE_URL.replace(/\/$/, "") + "/business-card";
  return <main className="bc-page" dir={fa ? "rtl" : "ltr"}>
    <SiteHeader locale={locale} path="/business-card/details" />
    <div className="bc-wrap">
      <section className="bc-hero">
        <div className="bc-monogram"><Image src="/brand/fatemeh-rostami.webp" alt={fa ? "لوگوی فاطمه رستمی" : "Fatemeh Rostami logo"} width={130} height={124} priority /></div>
        <div><p className="bc-kicker" dir="ltr">DIGITAL BUSINESS CARD</p>
        <h1>{fa ? "فاطمه رستمی" : "Fatemeh Rostami"}</h1>
        <p className="bc-role">{fa ? "توسعه‌دهنده فول‌استک و متخصص اتوماسیون" : "Full-Stack Developer & Automation Specialist"}</p>
        <p>{fa ? "طراحی و توسعه وب‌سایت، بهینه‌سازی برای موتورهای جست‌وجو و ساخت گردش‌کارهای هوشمند برای کسب‌وکارها." : "Web development, search optimization and intelligent workflows for businesses."}</p>
        <div className="bc-tags" dir="ltr">{["React","Next.js","Node.js","n8n","SEO"].map(t => <span key={t}>{t}</span>)}</div></div>
      </section>
      <nav className="bc-links" aria-label={fa ? "راه‌های ارتباط" : "Quick links"}>
        <Link href={fa ? "/projects" : "/en/projects"}><FolderOpen size={19}/>{fa ? "نمونه‌کارها" : "Portfolio"}</Link>
        <Link href={fa ? "/#services" : "/en#services"}><Globe size={19}/>{fa ? "خدمات" : "Services"}</Link>
        <a href={"tel:" + PHONE}><Phone size={19}/><bdi>{PHONE_LABEL}</bdi></a>
        <a href={"https://wa.me/" + PHONE.replace(/\D/g,"")} target="_blank" rel="noopener noreferrer"><MessageCircle size={19}/>WhatsApp</a>
        <Link href={fa ? "/contact" : "/en/contact"}>{fa ? "فرم تماس" : "Contact form"} ↗</Link>
      </nav>
      <section className="bc-qr"><div><h2>{fa ? "اشتراک‌گذاری کارت" : "Share this card"}</h2>
        <p>{fa ? "کد را اسکن کنید تا گزینه‌های سایت و پرداخت باز شوند. برای چاپ، نسخه SVG را دانلود کنید." : "Scan to choose the website, payment details or digital card. Download the SVG for printing."}</p>
        <a className="bc-download" href="/business-card-qr.svg" download="fatemeh-rostami-qr.svg"><Download size={18}/>{fa ? "دانلود QR" : "Download QR"}</a>
        <a className="bc-site-address" href={url} dir="ltr">{url}</a><BusinessCardActions url={url} locale={locale}/></div>
        {/* Plain image keeps the vector QR sharp at any print size. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/business-card-qr.svg" width="180" height="180" alt={fa ? "کد QR کارت دیجیتال" : "Digital business card QR code"}/>
      </section>
      <section className="bc-payment" id="payments"><h2>{fa ? "اطلاعات پرداخت" : "Payment information"}</h2>{businessCardPayments.length > 0 ? <div className="bc-payment-list">{businessCardPayments.map((card, index) => <article className="bc-bank-card" id={"bank-" + card.id} key={index}><div className="bc-bank-heading"><Image src="/brand/fatemeh-rostami.webp" alt="" width={38} height={36} /><h3>{card.bank}</h3></div><bdi dir="ltr">{card.number.replace(/(.{4})/g, "$1 ").trim()}</bdi><p>{card.owner}</p><CopyCardNumber number={card.number} locale={locale}/></article>)}</div> : <p>{fa ? "برای دریافت اطلاعات پرداخت با من تماس بگیرید." : "Please contact me for payment details."}</p>}<Link href={fa ? "/contact" : "/en/contact"}>{fa ? "درخواست اطلاعات پرداخت" : "Request payment details"} ↗</Link></section>

      <section className="bc-print-sheet" dir={fa ? "rtl" : "ltr"}>
        <div className="bc-print-heading"><Image src="/brand/fatemeh-rostami.webp" alt="" width={54} height={52}/><div><h2>{fa ? "فاطمه رستمی" : "Fatemeh Rostami"}</h2><p>Full-Stack Developer</p></div></div>
        <div className="bc-print-content">
          <div className="bc-print-qr">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/business-card-qr.svg" width="140" height="140" alt="QR"/><span dir="ltr">{url.replace(/^https?:\/\//, "")}</span></div>
          <div className="bc-print-payments">{businessCardPayments.map((card, i) => <div key={i}><strong>{card.bank}</strong><span>{card.owner}</span><bdi dir="ltr">{card.number.replace(/(.{4})/g, "$1 ").trim()}</bdi></div>)}</div>
        </div>
      </section>
    </div>
  </main>;
}

