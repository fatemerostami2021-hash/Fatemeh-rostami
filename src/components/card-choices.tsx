import { PHONE } from "@/lib/services";
import Link from "next/link";
import Image from "next/image";
import { Globe, MessageCircle, ContactRound, ArrowUpRight } from "lucide-react";
export default function CardChoices({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa";
  const base = fa ? "" : "/en";
  const choices = [
    { href: fa ? "/" : "/en", icon: Globe, title: fa ? "بازدید وب‌سایت" : "Visit Website", description: fa ? "نمونه‌کارها و خدمات فاطمه رستمی" : "Explore projects and services" },
    { href: base + "/business-card/details", icon: ContactRound, title: fa ? "کارت ویزیت دیجیتال" : "Visit Card", description: fa ? "معرفی و راه‌های تماس" : "Introduction and contact options" },
    { href: "https://wa.me/" + PHONE.replace(/\D/g,"") + "?text=" + encodeURIComponent(fa ? "سلام، لطفاً اطلاعات پرداخت را ارسال کنید." : "Hello, could you please send me the payment details?"), icon: MessageCircle, title: fa ? "درخواست اطلاعات پرداخت" : "Request Payment Details", description: fa ? "درخواست شماره کارت از طریق واتساپ" : "Request payment details via WhatsApp" },
  ];
  return <main className="bc-choice-page" dir={fa ? "rtl" : "ltr"}>
    <section className="bc-choice-panel">
      <Image src="/brand/synaptic-web-orbital.webp" alt="" width={84} height={77} priority/>
      <p className="bc-kicker" dir="ltr">DIGITAL BUSINESS CARD</p>
      <h1>{fa ? "فاطمه رستمی" : "Fatemeh Rostami"}</h1>
      <p>{fa ? "برای ادامه یک گزینه را انتخاب کنید." : "Choose where you’d like to go."}</p>
      <nav className="bc-choice-links" aria-label={fa ? "انتخاب مقصد" : "Choose destination"}>
        {choices.map(({ href, icon: Icon, title, description }) => <Link key={href} href={href}><Icon size={24} aria-hidden="true"/><span><strong>{title}</strong><small>{description}</small></span><ArrowUpRight size={17} aria-hidden="true"/></Link>)}
      </nav>
      <Link className="bc-choice-language" href={fa ? "/en/business-card" : "/business-card"}>{fa ? "English" : "فارسی"}</Link>
    </section>
  </main>;
}
