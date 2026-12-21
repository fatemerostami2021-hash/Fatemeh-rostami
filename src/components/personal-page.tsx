import Link from "next/link";
import { SiteHeader } from "./site-header";
import { getPublicContent } from "@/lib/cms";
import Image from "next/image";

export async function PersonalPage({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa";
  const labels = fa ? ["یادداشت‌ها", "کتاب‌های من", "صدای من", "آهنگ‌های من", "ورزش و سبک زندگی"] : ["Notes", "My books", "My voice", "My music", "Sport & lifestyle"];
  const categories = ["personal-notes", "personal-books", "personal-voice", "personal-music", "personal-life"];
  const entries = (await getPublicContent()).entries.filter(e => e.type === "article" && categories.includes(e.category));
  return <main className="pf" dir={fa ? "rtl" : "ltr"}><SiteHeader locale={locale} path="/personal"/>
    <article className="wrap service-page"><h1>{fa ? "صفحه اختصاصی من" : "My personal space"}</h1>
      <p>{fa ? "یادداشت‌ها، کتاب‌ها، صداها و روایت‌های روزمره فاطمه رستمی." : "Notes, books, recordings and everyday stories by Fatemeh Rostami."}</p>
      {categories.map((category, i) => <section key={category}><h2>{labels[i]}</h2>
        {entries.filter(e => e.category === category).map(e => <div className="admin-box" key={e.id}>
          {e.data.image && <Image src={e.data.image} alt="" width={500} height={280} style={{width:"100%",height:"auto"}}/>}
          <h3>{e.data[locale].title}</h3><p>{e.data[locale].summary}</p>
          {e.data[locale].sections.map((s, j) => <div key={j}><h4>{s.heading}</h4><p>{s.body}</p></div>)}
          {e.data.url && <div>
            {e.data.url.includes("kind=video") ? <video controls preload="metadata" src={e.data.url} style={{width:"100%"}}/> :
             e.data.url.includes("kind=audio") || /\.(mp3|m4a|wav|ogg)(\?|$)/i.test(e.data.url) ? <audio controls preload="none" src={e.data.url}/> : null}
            <a href={e.data.url} download={e.data.url.startsWith("/api/recordings/") || undefined} target={e.data.url.startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer">{fa ? "دریافت یا باز کردن رسانه ↗" : "Download or open media ↗"}</a>
          </div>}
        </div>)}
        {!entries.some(e => e.category === category) && <p>{fa ? "هنوز محتوایی منتشر نشده است." : "No entries published yet."}</p>}
      </section>)}
      <Link href="/admin">{fa ? "پنل مدیریت" : "Manage content"}</Link>
    </article></main>;
}
