import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { StageExperience } from "./stage-experience";
import { CmsStageGallery } from "./cms-stage-gallery";
import { SiteHeader } from "./site-header";
import { getPublicContent } from "@/lib/cms";
import { withSeo } from "@/lib/seo";

export async function cmsProjectMeta(locale: "fa" | "en", slug: string) {
  const entry = (await getPublicContent()).entries.find(e => e.type === "project" && e.slug === slug);
  return entry ? withSeo({ title: entry.data[locale].title, description: entry.data[locale].summary }, locale, "/projects/" + slug) : {};
}
export async function CmsProjectPage({ locale, slug }: { locale: "fa" | "en"; slug: string }) {
  const entry = (await getPublicContent()).entries.find(e => e.type === "project" && e.slug === slug);
  if (!entry) notFound();
  const fa = locale === "fa", base = fa ? "" : "/en", data = entry.data, t = data[locale];
  const reportImage = "/work/cases/portfolio-audit-20261223-clean.webp";
  const stages = slug === "portfolio-seo" && !data.stages.some(s => s.image === reportImage || s.images?.includes(reportImage))
    ? [...data.stages, {
      fa: "گزارش ۲۳ دسامبر", en: "December 23 report",
      faText: "گزارش موبایل Greadme امتیاز کل ۹۲، عملکرد ۹۶، دسترس‌پذیری ۱۰۰، متادیتا ۹۳ و داده ساختاریافته ۸۸ را نشان می‌دهد. زمان شروع پاسخ حدود ۹۳۴ میلی‌ثانیه گزارش شده است.",
      enText: "The mobile Greadme report shows 92 overall, 96 performance, 100 accessibility, 93 metadata and 88 structured data. Time to first byte was reported at about 934 ms.",
      image: reportImage, images: []
    }] : data.stages;
  return <main className="pf" dir={fa ? "rtl" : "ltr"}><SiteHeader locale={locale} path={"/projects/" + slug}/>
    <div className="wrap seo-case-wrap">
      <Link className="seo-back" href={base + "/projects?category=" + entry.category}>← {fa ? "بازگشت به پروژه‌ها" : "Back to projects"}</Link>
      <div className="seo-case-hero"><h1>{t.title}</h1><p>{t.summary}</p>
        {data.url && <div className="seo-hero-actions"><a href={data.url} target="_blank" rel="noopener noreferrer">{fa ? "بازدید وب‌سایت" : "Visit website"} ↗</a></div>}
      </div>
      {data.image && <Image className="cms-project-cover" src={data.image} alt={t.title} width={1100} height={550}/>}
      {t.sections.map((s, i) => <section className="seo-process" key={i}><h2>{s.heading}</h2><p>{s.body}</p></section>)}
      {!!stages.length && <div className="seo-process"><h2>{fa ? "مراحل پروژه" : "Project stages"}</h2>
        <StageExperience locale={locale} stages={stages.map(s => ({ title: s[locale], images: [s.image, ...(s.images ?? [])].filter(Boolean) }))}>{stages.map((s, i) => <section className="seo-stage" key={i}>
          <div className="seo-stage-copy"><span className="seo-stage-number">{fa ? "مرحله" : "Stage"} {i + 1}</span><h3>{s[locale]}</h3><p>{fa ? s.faText : s.enText}</p></div>
          <CmsStageGallery images={[s.image, ...(s.images ?? [])]} locale={locale} title={s[locale]}/>
        </section>)}</StageExperience></div>}
      {data.code && <section className="seo-process"><h2>{fa ? "نمونه کد" : "Example code"}</h2><pre className="cms-code" dir="ltr"><code>{data.code}</code></pre></section>}
    </div>
  </main>;
}
