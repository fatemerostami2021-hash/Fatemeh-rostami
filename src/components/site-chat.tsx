"use client";
import { useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { services, PHONE } from "@/lib/services";
import { posts } from "@/lib/posts";

const norm = (s: string) => s.toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک");
export function SiteChat({ locale, open, onClose }: { locale: "fa" | "en"; open: boolean; onClose: () => void }) {
  const fa = locale === "fa", base = fa ? "" : "/en";
  const [msgs, setMsgs] = useState<{ me?: boolean; text: string; href?: string }[]>([{ text: fa ? "سلام! دربارهٔ خدمات، سئو، قیمت یا نمونه‌کارها بپرسید." : "Hi! Ask about services, SEO, pricing or past work." }]);
  const [q, setQ] = useState("");
  const wa = `https://wa.me/${PHONE.slice(1)}`;
  function reply(text: string) {
    const t = norm(text);
    const svc = services.find(s => s.slug.split("-").some(k => k.length > 2 && t.includes(k)) || t.includes(norm(s.fa.name).split(" ")[1] || "§") || t.includes(norm(s.en.name).split(" ")[0]));
    const post = posts.find(p => p.slug.split("-").some(k => k.length > 3 && t.includes(k)));
    if (/قیمت|هزینه|price|cost|quote/.test(t)) return { text: fa ? "قیمت به نوع و امکانات پروژه بستگی دارد. برای برآورد دقیق، پروژه‌تان را در واتساپ بفرستید." : "Pricing depends on scope and features. Send your project on WhatsApp for an estimate.", href: wa };
    if (/سلام|hello|hi\b/.test(t)) return { text: fa ? "سلام! چه کمکی از من برمی‌آید؟" : "Hello! How can I help?" };
    if (svc) return { text: svc[locale].text, href: `${base}/services/${svc.slug}` };
    if (post) return { text: post[locale].title, href: `${base}/blog/${post.slug}` };
    if (/نمونه|پروژه|work|project|portfolio/.test(t)) return { text: fa ? "نمونه‌کارها را در بخش پروژه‌ها ببینید." : "See the Projects section.", href: `${base || "/"}#work` };
    return { text: fa ? "پاسخ دقیقی ندارم؛ این دستیار از محتوای سایت جواب می‌دهد و هوش مصنوعی مولد نیست. مستقیم در واتساپ بپرسید." : "I don't have a precise answer; this assistant answers from the site's content and isn't generative AI. Ask directly on WhatsApp.", href: wa };
  }
  function send(e: React.FormEvent) { e.preventDefault(); const text = q.trim(); if (!text) return; setQ(""); setMsgs(m => [...m, { me: true, text }, reply(text)]); }
  if (!open) return null;
  return <section className="chat-panel" role="dialog" aria-label={fa ? "دستیار آنلاین" : "Online assistant"} dir={fa ? "rtl" : "ltr"}>
    <header><b><Bot size={16} /> {fa ? "دستیار آنلاین" : "Online assistant"}</b><button type="button" onClick={onClose} aria-label={fa ? "بستن" : "Close"}><X size={16} /></button></header>
    <div className="chat-log" role="log" aria-live="polite">{msgs.map((m, i) => <p key={i} className={m.me ? "me" : ""}>{m.text}{m.href && <a href={m.href} target={m.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"> {fa ? "مشاهده ↗" : "Open ↗"}</a>}</p>)}</div>
    <form onSubmit={send}><input value={q} onChange={e => setQ(e.target.value)} maxLength={200} placeholder={fa ? "سؤال خود را بنویسید…" : "Type your question…"} aria-label={fa ? "سؤال" : "Question"} /><button type="submit" aria-label={fa ? "ارسال" : "Send"}><Send size={16} /></button></form>
  </section>;
}
