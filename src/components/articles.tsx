import { ReadingSpotlight } from "./reading-spotlight";
import { RichText } from "@/components/rich-text";
import { When } from "@/components/when";
import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticleFeedback } from "@/components/article-feedback";
import Image from "next/image";
import { articleCover } from "@/lib/article-cover";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { ArticlesIndex } from "@/components/articles-index";
import { posts, postCats } from "@/lib/posts";
import { getPublicContent } from "@/lib/cms";
import { publicArticles } from "@/lib/public-articles";
import { SITE_URL } from "@/lib/services";
import { services } from "@/lib/services";
import { guideDetails } from "@/lib/guide-details";

type L = "fa" | "en";
export type Props = { params: Promise<{ slug: string }> };
export const postParams = () => posts.map(p => ({ slug: p.slug }));
const alt = (l: L, path: string) => ({ canonical: l === "fa" ? path : `/en${path}`, languages: { "fa-IR": path, en: `/en${path}`, "x-default": path } });
export const listMeta = (l: L): Metadata => withSeo({ title: l === "fa" ? "مقالات طراحی سایت، سئو و اتوماسیون" : "Articles on websites, SEO and automation | Fatemeh Rostami", description: l === "fa" ? "راهنماهای کاربردی درباره طراحی سایت، فروشگاه، رستوران، کلینیک، سئو و اتوماسیون." : "Practical guides on websites, stores, restaurants, clinics, SEO and automation.", alternates: alt(l, "/articles") }, l, "/articles");
export async function postMeta(params: Props["params"], l: L): Promise<Metadata> {
  const { slug } = await params, p = publicArticles(await getPublicContent()).find(x => x.slug === slug);
  return p ? withSeo({ title: p[l].title, description: p[l].body[0] }, l, `/articles/${slug}`, p.image || articleCover(slug)) : {};
}
export async function ArticlesPage({ locale, category = "all" }: { locale: L; category?: string }) {
  return <main className="pf" dir={locale === "fa" ? "rtl" : "ltr"}><SiteHeader locale={locale} path="/articles" /><ArticlesIndex key={category} locale={locale} category={category} posts={publicArticles(await getPublicContent())} /></main>;
}
export async function Article({ params, locale }: { params: Props["params"]; locale: L }) {
  const { slug } = await params, allPosts = publicArticles(await getPublicContent()), p = allPosts.find(x => x.slug === slug);
  if (!p) notFound();
  const fa = locale === "fa", base = fa ? "" : "/en", cats = postCats(fa), d = p[locale];
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: d.title, description: d.body[0], inLanguage: fa ? "fa-IR" : "en", author: { "@type": "Person", name: "Fatemeh Rostami", url: SITE_URL }, image: `${SITE_URL}${p.image || articleCover(slug)}`, mainEntityOfPage: `${SITE_URL}${base}/articles/${slug}` };
  const detail = guideDetails[slug], service = detail && services.find(s => s.slug === detail.service);
  const rel = allPosts.filter(x => x.slug !== slug && x.cat === p.cat).concat(allPosts.filter(x => x.slug !== slug && x.cat !== p.cat)).slice(0, 3);
  return <main className="pf" dir={fa ? "rtl" : "ltr"}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} /><SiteHeader locale={locale} path={`/articles/${slug}`} />
    <article className="wrap service-page article"><ReadingSpotlight /><p className="art-meta"><span>{cats[p.cat]}</span> · {p.min} {fa ? "دقیقه مطالعه" : "min read"}</p><When iso={p.date} locale={locale} /><h1>{d.title}</h1><p className="art-lead">{d.body[0]}</p><div className="article-cover"><Image src={p.image || articleCover(slug)} alt="" fill sizes="(max-width: 760px) 100vw, 900px" preload /></div>
      {d.sections.map(([h, t]) => <section key={h}>{h && <h2>{h}</h2>}<RichText text={t} /></section>)}
      {p.keys?.[locale] && <ul className="art-keys">{p.keys[locale]!.split(/[,،]/).map(k => k.trim()).filter(Boolean).map(k => <li key={k}>{k}</li>)}</ul>}
      {detail && <section><h2>{fa ? "منابع و مطالعه بیشتر" : "Sources and further reading"}</h2><ul className="art-rel">{detail.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} ↗</a></li>)}</ul></section>}
      {service && <p><Link href={base + "/services/" + service.slug}>{fa ? "مشاهده خدمت مرتبط" : "Explore the related service"} · {service[locale].name} ↗</Link></p>}
      <Link className="button" href={`${base}/contact`}><span>{fa ? "درباره پروژه‌تان گفت‌وگو کنیم" : "Discuss your project"}</span></Link>
      <ArticleFeedback slug={slug} locale={locale} /><section className="related-articles"><h2>{fa ? "مقاله‌های مرتبط" : "Related articles"}</h2><ul>{rel.map(x => <li key={x.slug}><Link href={`${base}/articles/${x.slug}`}>{x[locale].title} ↗</Link></li>)}</ul></section><Link className="article-back" href={`${base}/articles`}>{fa ? "بازگشت به مقالات →" : "← Back to articles"}</Link></article></main>;
}
