import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { tiers, features } from "@/lib/pricing";
import { PHONE } from "@/lib/services";

export const pricingMeta = (l: "fa" | "en"): Metadata => ({ title: l === "fa" ? "تعرفه طراحی سایت" : "Pricing | Fatemeh Rostami", description: l === "fa" ? "مقایسه پلن‌های پایه، حرفه‌ای و پیشرفته برای طراحی سایت و فروشگاه." : "Compare Basic, Professional and Advanced plans for websites and stores.", alternates: { canonical: l === "fa" ? "/pricing" : "/en/pricing", languages: { "fa-IR": "/pricing", en: "/en/pricing", "x-default": "/pricing" } } });
export function PricingPage({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa";
  return <main className="pf" dir={fa ? "rtl" : "ltr"}><SiteHeader locale={locale} path="/pricing" />
    <div className="wrap service-page"><h1>{fa ? "تعرفه‌ها" : "Pricing"}</h1>
      <p>{fa ? "قیمت نهایی بر اساس نوع پروژه، تعداد صفحه‌ها و امکانات مشخص می‌شود. برای برآورد دقیق، پلن موردنظر را در واتساپ بفرستید." : "Final pricing depends on project type, pages and features. Send your plan on WhatsApp for an exact estimate."}</p>
      <div className="tiers">{tiers.map((t, i) => <article key={t.id} className={i === 1 ? "tier hot" : "tier"}>
        <small>{t[locale].tag}</small><h2>{t[locale].name}</h2>
        <p className="tier-price">{t.price ? t.price[locale] : fa ? "پس از مشاوره" : "After consultation"}</p>
        <ul>{features.map(f => <li key={f.en} className={f.t[i] ? "yes" : "no"}>{f.t[i] ? <Check size={16} aria-label={fa ? "شامل" : "Included"} /> : <X size={16} aria-label={fa ? "شامل نیست" : "Not included"} />} {fa ? f.fa : f.en}</li>)}</ul>
        <a className="button" href={`https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent((fa ? "سلام، برآورد " : "Hello, I'd like an estimate for the ") + t[locale].name)}`} target="_blank" rel="noopener noreferrer"><span>{fa ? "درخواست برآورد" : "Request estimate"}</span></a>
      </article>)}</div></div></main>;
}
