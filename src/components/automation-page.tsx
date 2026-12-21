import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./site-header";
import { caseStudies } from "@/lib/case-studies";
import { getPublicContent } from "@/lib/cms";
import { withSeo } from "@/lib/seo";

export function automationMeta(locale: "fa" | "en", slug: string) {
  const c = caseStudies.find(c => c.id === slug && c.category === "automation");
  return c ? withSeo({ title: c[locale].name, description: c[locale].desc }, locale, "/projects/automation/" + slug) : {};
}
export async function AutomationPage({ locale, slug }: { locale: "fa" | "en"; slug: string }) {
  const c = caseStudies.find(c => c.id === slug && c.category === "automation");
  if (!c) notFound();
  const content = await getPublicContent(), fa = locale === "fa";
  if (content.hidden.some(e => e.type === "project" && e.slug === slug)) notFound();
  if (content.entries.some(e => e.type === "project" && e.slug === slug))
    redirect((fa ? "" : "/en") + "/projects/" + slug);
  return <main className="pf" dir={fa ? "rtl" : "ltr"}><SiteHeader locale={locale} path={"/projects/automation/" + slug}/>
    <div className="wrap seo-case-wrap">
      <Link className="seo-back" href={(fa ? "" : "/en") + "/projects?category=automation"}>← {fa ? "بازگشت به اتوماسیون‌ها" : "Back to automations"}</Link>
      <div className="seo-case-hero"><h1>{c[locale].name}</h1><p>{c[locale].desc}</p></div>
      <section className="seo-process"><h2>{fa ? "مراحل اجرا" : "Workflow stages"}</h2>
        <div className="seo-stages"><div className="seo-stage"><div className="seo-stage-copy"><ol>{c[locale].steps.map(s => <li key={s}>{s}</li>)}</ol></div>
          <a href={"/work/cases/" + c.image + ".webp"} target="_blank" rel="noopener noreferrer">
            <Image className="cms-stage-image" src={"/work/cases/" + c.image + ".webp"} alt={fa ? "بزرگ‌نمایی نمودار" : "Enlarge workflow diagram"} width={1280} height={700}/>
            {fa ? "مشاهده تصویر بزرگ ←" : "Enlarge image →"}</a></div></div>
      </section>
      <section className="seo-process"><h2>{fa ? "نمونه کد آموزشی" : "Illustrative code"}</h2>
        <pre className="cms-code" dir="ltr"><code>{c.code}</code></pre>
        <p>{fa ? "برای اجرا ورودی‌ها و اتصال سرویس‌ها را در n8n تنظیم کنید." : "Configure inputs and service credentials in n8n before running."}</p>
      </section>
    </div>
  </main>;
}
