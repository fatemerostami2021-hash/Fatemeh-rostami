"use client";
import Image from "next/image";
import { Phone } from "lucide-react";
import { PHONE, PHONE_LABEL } from "@/lib/services";
import { useState, type FormEvent } from "react";
import { SiteHeader } from "@/components/site-header";

export default function ContactPage({ locale = "fa" }: { locale?: "fa" | "en" }) {
  const fa = locale === "fa";
  const [phoneShown, setPhoneShown] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "whatsapp" | "gmail">("idle");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value === "whatsapp" ? "whatsapp" : submitter?.value === "gmail" ? "gmail" : "telegram";
    setStatus("sending");
    setWhatsappUrl("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"), email: data.get("email"), message: data.get("message"), locale, channel,
        }),
      });
      const result: { delivery?: string; url?: string; whatsappUrl?: string } = await response.json();
      if (!response.ok) {
        setWhatsappUrl(result.whatsappUrl ?? "");
        setStatus("error");
        return;
      }
      if (result.delivery === "gmail" && result.url) {
        setWhatsappUrl(result.url);
        setStatus("gmail");
      } else if (result.delivery === "whatsapp" && result.url) {
        setWhatsappUrl(result.url);
        setStatus("whatsapp");
      } else if (result.delivery === "telegram") {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return <main className="contact-page" dir={fa ? "rtl" : "ltr"}>
    <SiteHeader locale={locale} isContact />
    <section className="contact-hero">
      <div className="contact-visual">
        <Image src="/brand/contact-support.webp" alt={fa ? "فاطمه رستمی در حال تماس تلفنی" : "Fatemeh Rostami on a phone call"} fill priority sizes="(max-width: 760px) 100vw, 52vw" />
        <div className="contact-image-shade" />
        <button type="button" className="contact-image-trigger" onClick={() => setPhoneShown(v => !v)} aria-expanded={phoneShown} aria-label={fa ? "نمایش شماره تماس" : "Show phone number"}><Phone size={19} /><span>{fa ? "شماره تماس" : "Phone number"}</span></button>
        <div className="contact-image-caption"><span>FATEMEH ROSTAMI · SHIRAZ</span><b>{fa ? "ایده‌تان را به تجربه‌ای دیجیتال تبدیل کنیم" : "Let’s turn your idea into a digital experience"}</b></div>
        {phoneShown && <a className="contact-image-phone" href={"tel:" + PHONE}><Phone size={18} /><bdi dir="ltr">{PHONE_LABEL}</bdi></a>}
        <div className="contact-orbit orbit-one" /><div className="contact-orbit orbit-two" /><span className="contact-float">&lt;/&gt;</span>
      </div>
      <div className="contact-copy">
        <span className="contact-eyebrow">{fa ? "شروع یک همکاری" : "START A CONVERSATION"}</span>
        <h1>{fa ? "درباره پروژه‌تان صحبت کنیم" : "Let’s talk about your project"}</h1>
        <p>{fa ? "چند خط درباره ایده، نیاز یا چالشی که دارید بنویسید. پس از بررسی پیام، برای ادامه گفت‌وگو با شما تماس می‌گیرم." : "Tell me a little about your idea, needs or challenge. I’ll review your message and get back to you to discuss the next steps."}</p>
        <a className="contact-email" href="mailto:fatimarostami963369@gmail.com">fatimarostami963369@gmail.com <span>↗</span></a>
        <form className="contact-page-form" onSubmit={submit}>
          <label>{fa ? "نام شما" : "Your name"}<input name="name" autoComplete="name" minLength={2} maxLength={120} required placeholder={fa ? "مثلاً: سارا احمدی" : "e.g. Alex Morgan"} /></label>
          <label>{fa ? "ایمیل برای پاسخ" : "Email for my reply"}<input name="email" type="email" autoComplete="email" maxLength={320} required placeholder="name@example.com" /></label>
          <label>{fa ? "درباره پروژه‌تان" : "Tell me about the project"}<textarea name="message" minLength={10} maxLength={5000} rows={4} required placeholder={fa ? "هدف پروژه، خدمات موردنیاز و زمان‌بندی تقریبی را بنویسید…" : "Share the goal, the support you need and your approximate timeline…"} /></label>
          <div className="contact-delivery-actions">
            <button type="submit" value="telegram" disabled={status === "sending"}>{status === "sending" ? (fa ? "در حال ارسال…" : "Sending…") : (fa ? "ارسال با تلگرام" : "Send via Telegram")} <b>↗</b></button>
            <button type="submit" value="whatsapp" disabled={status === "sending"}>{fa ? "ارسال با واتساپ" : "Use WhatsApp"}</button>
            <button type="submit" value="gmail" disabled={status === "sending"}>{fa ? "ارسال با جیمیل" : "Use Gmail"}</button>
          </div>
          {status === "success" && <p role="status" className="contact-success">{fa ? "پیامتان به تلگرام ارسال شد." : "Your message was delivered to Telegram."}</p>}
          {status === "whatsapp" && <p role="status">{fa ? "برای تکمیل ارسال، واتساپ را باز کنید و پیام را تأیید کنید." : "Open WhatsApp and confirm the message to send it."}</p>}
          {status === "error" && <p role="alert" className="contact-error">{fa ? "ارسال انجام نشد. دوباره تلاش کنید یا از واتساپ استفاده کنید." : "Delivery failed. Try again or use WhatsApp."}</p>}
          {status === "gmail" && <p role="status">{fa ? "جیمیل را باز کنید و پیام را تأیید و ارسال کنید." : "Open Gmail to review and send your message."}</p>}
          {whatsappUrl && <a className="contact-whatsapp-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">{status === "gmail" ? (fa ? "باز کردن جیمیل" : "Open Gmail") : (fa ? "باز کردن واتساپ" : "Open WhatsApp")} ↗</a>}
        </form>
      </div>
    </section>
    <footer className="contact-page-foot"><span>{fa ? "طراحی و توسعه با دقت در شیراز" : "Designed and developed with care in Shiraz"}</span><a href={fa ? "/about" : "/en/about"}>{fa ? "درباره ما" : "About"} ↗</a></footer>
  </main>;
}
