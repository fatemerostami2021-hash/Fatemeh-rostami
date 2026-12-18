"use client";
import { useRef, useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { services, PHONE } from "@/lib/services";
import { entries, serviceKeys, serviceOrder } from "@/lib/faq";

type Msg = { me?: boolean; text: string; href?: string; chips?: string[]; wa?: string };
const norm = (s: string) => s.toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\u200c]/g, " ").replace(/[^\p{L}\p{N} ]/gu, " ").replace(/\s+/g, " ").trim();
const has = (t: string, keys: string) => keys.split(",").some(k => { const n = norm(k); return n && (n.length <= 2 ? ` ${t} `.includes(` ${n} `) : t.includes(n)); });
const intents: [string, string][] = [["price", "قیمت,هزینه,تعرفه,چند,price,cost,how much"], ["time", "زمان,مدت,چقدر طول,تحویل,time,how long,deadline"], ["process", "مراحل,روند,چطور,process,steps"], ["maintenance", "پشتیبانی,نگهداری,support,maintenance"], ["start", "شروع,سفارش,start,order"]];
const alias: Record<string, string> = { speed: "mobile", seo: "google", automation: "whatsappint", app: "admin", web: "wordpress", support: "maintenance" };
const hard = "قرارداد,تخفیف,فوری,اضطراری,مناقصه,contract,discount,urgent,asap,tender";

export function SiteChat({ locale, open, onClose }: { locale: "fa" | "en"; open: boolean; onClose: () => void }) {
  const fa = locale === "fa", L = fa ? 0 : 1, base = fa ? "" : "/en";
  const wa = (q?: string) => `https://wa.me/${PHONE.slice(1)}${q ? `?text=${encodeURIComponent((fa ? "سلام، سؤالم این است: " : "Hello, my question: ") + q)}` : ""}`;
  const hello = entries.hello;
  const [msgs, setMsgs] = useState<Msg[]>([{ text: hello.a[L], chips: hello.next }]);
  const [q, setQ] = useState(""); const miss = useRef(0); const end = useRef<HTMLDivElement>(null);
  const show = (id0: string): Msg => { const id = alias[id0] ?? id0; return { text: entries[id].a[L], chips: entries[id].next, href: id === "contact" ? wa() : id === "pricing" || id === "plans" || id === "price" ? `${base}/pricing` : id === "form" ? `${base}/contact` : id === "portfolio" ? `${base}/projects` : undefined }; };
  const chipLabel = (id0: string) => { const id = alias[id0] ?? id0; return id === "services" ? (fa ? "خدمات چیست؟" : "What services?") : entries[id]?.q[L] ?? id; };
  function reply(raw: string): Msg {
    const t = norm(raw), svcSlug = serviceOrder.find(s => has(t, serviceKeys.find(k => k[0] === s)![1]));
    const intent = intents.find(i => has(t, i[1]))?.[0];
    if (hard && has(t, hard) || t.length > 140) { miss.current = 0; return { text: fa ? "این موضوع جزئیات خاصی دارد؛ بهتر است مستقیم در مشاوره بررسی شود. سؤالتان را با یک کلیک در واتساپ بفرستید." : "This needs a closer look; best handled directly in a consultation. Send your question on WhatsApp in one click.", wa: wa(raw) }; }
    if (svcSlug && intent && (intent === "price" || intent === "time")) { const s = services.find(x => x.slug === svcSlug)!; miss.current = 0; return { text: (fa ? `${s.fa.name}: ` : `${s.en.name}: `) + entries[intent].a[L], chips: ["start", "contact"], wa: wa(raw) }; }
    if (svcSlug && !intent) { const s = services.find(x => x.slug === svcSlug)!; miss.current = 0; return { text: s[locale].text, href: `${base}/services/${svcSlug}`, chips: ["price", "time", "portfolio"] }; }
    const hit = Object.entries(entries).map(([id, e]) => [id, e.k.split(",").filter(k => has(t, k)).reduce((n, k) => n + norm(k).length, 0)] as const).sort((a, b) => b[1] - a[1])[0];
    if (hit && hit[1] >= 3) { miss.current = 0; return show(hit[0]); }
    miss.current++;
    return miss.current >= 2 ? { text: fa ? "پاسخ دقیقی ندارم. بهتر است سؤالتان را مستقیم در واتساپ بپرسید تا پاسخ کامل بگیرید." : "I don't have an exact answer. Please ask directly on WhatsApp for a full reply.", wa: wa(raw) } : { text: fa ? "متوجه نشدم. می‌توانید یکی از گزینه‌ها را انتخاب کنید یا سؤال را دقیق‌تر بنویسید." : "I didn't get that. Pick an option or rephrase your question.", chips: ["services", "price", "portfolio", "contact"] };
  }
  const push = (me: string, r: Msg) => { setMsgs(m => [...m, { me: true, text: me }, r]); setTimeout(() => end.current?.scrollIntoView({ block: "end" }), 30); };
  const chip = (id0: string) => { const id = alias[id0] ?? id0; return id === "services" ? push(chipLabel(id), { text: fa ? "خدمات: وب‌سایت، اپلیکیشن، هوش مصنوعی و اتوماسیون، UX/UI، سئو، امنیت و بهینه‌سازی. کدام را بیشتر بدانید؟" : "Services: websites, apps, AI & automation, UX/UI, SEO, security and optimization. Which one?", chips: ["shop", "google", "ai", "price"] }) : push(chipLabel(id), show(id)); };
  function send(e: React.FormEvent) { e.preventDefault(); const text = q.trim(); if (!text) return; setQ(""); push(text, reply(text)); }
  if (!open) return null;
  return <section className="chat-panel" role="dialog" aria-label={fa ? "دستیار آنلاین" : "Online assistant"} dir={fa ? "rtl" : "ltr"}>
    <header><b><Bot size={16} /> {fa ? "دستیار آنلاین" : "Online assistant"}</b><button type="button" onClick={onClose} aria-label={fa ? "بستن" : "Close"}><X size={16} /></button></header>
    <div className="chat-log" role="log" aria-live="polite">{msgs.map((m, i) => <div key={i} className={m.me ? "me" : ""}><p className={m.me ? "me" : ""}>{m.text}{m.href && <a href={m.href} target={m.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"> {fa ? "مشاهده ↗" : "Open ↗"}</a>}</p>
      {m.wa && <a className="chat-wa" href={m.wa} target="_blank" rel="noopener noreferrer">{fa ? "ادامه در واتساپ ↗" : "Continue on WhatsApp ↗"}</a>}
      {m.chips && i === msgs.length - 1 && <div className="chat-chips">{m.chips.map(c => <button type="button" key={c} onClick={() => chip(c)}>{chipLabel(c)}</button>)}</div>}</div>)}<div ref={end} /></div>
    <form onSubmit={send}><input value={q} onChange={e => setQ(e.target.value)} maxLength={300} placeholder={fa ? "سؤال خود را بنویسید…" : "Type your question…"} aria-label={fa ? "سؤال" : "Question"} /><button type="submit" aria-label={fa ? "ارسال" : "Send"}><Send size={16} /></button></form>
  </section>;
}
