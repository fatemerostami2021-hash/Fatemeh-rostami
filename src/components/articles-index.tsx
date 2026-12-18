"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Clock } from "lucide-react";
import { posts, postCats } from "@/lib/posts";

export function ArticlesIndex({ locale, category = "all" }: { locale: "fa" | "en"; category?: string }) {
  const fa = locale === "fa", base = fa ? "" : "/en", cats = postCats(fa);
  const [cat, setCat] = useState(() => Object.hasOwn(cats, category) ? category : "all"), [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const list = posts.filter(p => (cat === "all" || p.cat === cat) && `${p[locale].title} ${p[locale].body[0]}`.toLowerCase().includes(term));
  return <>
    <section className="articles-hero"><div className="wrap"><p className="art-meta">{fa ? "مرکز دانش" : "Knowledge hub"}</p>
      <h1>{fa ? "مقالات طراحی سایت، سئو و اتوماسیون" : "Articles on websites, SEO and automation"}</h1>
      <p className="art-lead">{fa ? "راهنماهای کاربردی درباره انواع پروژه‌ها و سؤال‌هایی که کارفرماها بیشتر می‌پرسند." : "Practical guides on project types and the questions clients ask most."}</p>
      <label className="art-search"><Search size={18} aria-hidden="true" /><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder={fa ? "جست‌وجو در مقالات…" : "Search articles…"} aria-label={fa ? "جست‌وجو در مقالات" : "Search articles"} /></label></div></section>
    <div className="wrap art-body">
      <div className="search-chips" role="group" aria-label={fa ? "فیلتر موضوع" : "Filter by topic"}>{Object.entries(cats).map(([k, v]) => <button type="button" key={k} aria-pressed={cat === k} onClick={() => setCat(k)}>{v}</button>)}</div>
      <p className="search-count" aria-live="polite">{list.length} {fa ? "مقاله" : "articles"}</p>
      <ul className="art-grid">{list.map(p => <li key={p.slug}><Link href={`${base}/articles/${p.slug}`}><small>{cats[p.cat]} · <Clock size={12} aria-hidden="true" /> {p.min} {fa ? "دقیقه" : "min"}</small><h2>{p[locale].title}</h2><p>{p[locale].body[0]}</p><span>{fa ? "خواندن مقاله ←" : "Read article →"}</span></Link></li>)}</ul>
      {!list.length && <p>{fa ? "مقاله‌ای پیدا نشد." : "No articles found."}</p>}
    </div></>;
}
