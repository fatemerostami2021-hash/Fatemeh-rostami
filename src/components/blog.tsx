import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { posts } from "@/lib/posts";

type L = "fa" | "en";
export type Props = { params: Promise<{ slug: string }> };
export const postParams = () => posts.map(p => ({ slug: p.slug }));
const alt = (l: L, path: string) => ({ canonical: l === "fa" ? path : `/en${path}`, languages: { "fa-IR": path, en: `/en${path}`, "x-default": path } });
export const listMeta = (l: L): Metadata => ({ title: l === "fa" ? "بلاگ" : "Blog | Fatemeh Rostami", description: l === "fa" ? "مقاله‌هایی دربارهٔ طراحی سایت، سئو و اتوماسیون." : "Articles on websites, SEO and automation.", alternates: alt(l, "/blog") });
export async function postMeta(params: Props["params"], l: L): Promise<Metadata> {
  const { slug } = await params, p = posts.find(x => x.slug === slug);
  return p ? { title: p[l].title, description: p[l].body[0], alternates: alt(l, `/blog/${slug}`) } : {};
}
export function BlogList({ locale }: { locale: L }) {
  const base = locale === "fa" ? "" : "/en";
  return <main className="pf" dir={locale === "fa" ? "rtl" : "ltr"}><SiteHeader locale={locale} path="/blog" />
    <div className="wrap service-page"><h1>{locale === "fa" ? "بلاگ" : "Blog"}</h1>
      {posts.map(p => <article key={p.slug} className="post-card"><h2><Link href={`${base}/blog/${p.slug}`}>{p[locale].title}</Link></h2><p>{p[locale].body[0]}</p></article>)}
    </div></main>;
}
export async function Post({ params, locale }: { params: Props["params"]; locale: L }) {
  const { slug } = await params, p = posts.find(x => x.slug === slug);
  if (!p) notFound();
  return <main className="pf" dir={locale === "fa" ? "rtl" : "ltr"}><SiteHeader locale={locale} path={`/blog/${slug}`} />
    <article className="wrap service-page"><h1>{p[locale].title}</h1>{p[locale].body.map(x => <p key={x}>{x}</p>)}
      <Link className="button" href={locale === "fa" ? "/blog" : "/en/blog"}>{locale === "fa" ? "همهٔ مقاله‌ها" : "All articles"}</Link></article></main>;
}
