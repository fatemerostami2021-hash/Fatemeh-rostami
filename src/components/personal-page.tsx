import { NotebookPen, BookOpen, Headphones, Music, Dumbbell, SquarePlay } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "./site-header";
import { getPublicContent, listCms } from "@/lib/cms";
import { LockedEntry } from "./locked-entry";
import Image from "next/image";

export async function PersonalPage({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa";
  const labels = fa ? ["یادداشت‌ها", "کتاب‌های من", "صدای من", "آهنگ‌های من", "ورزش و سبک زندگی", "خلاصه‌های یوتیوب"] : ["Notes", "My books", "My voice", "My music", "Sport & lifestyle", "YouTube notes"];
  const categories = ["personal-notes", "personal-books", "personal-voice", "personal-music", "personal-life", "personal-youtube"];
  const entries = (await getPublicContent()).entries.filter(e => e.type === "article" && categories.includes(e.category));
  const locked = (await listCms(false).catch(() => [])).filter(e => !e.published && e.data.passwordHash && categories.includes(e.category));
  const icons = [NotebookPen, BookOpen, Headphones, Music, Dumbbell, SquarePlay];
  const count = (c: string) => [...entries, ...locked].filter(e => e.category === c).length;
  const visibleCategories = categories.filter(category => count(category) > 0);
  const num = (n: number) => n.toLocaleString(fa ? "fa-IR" : "en-US");
  return <main className="pf ps" dir={fa ? "rtl" : "ltr"}><SiteHeader locale={locale} path="/personal"/>
    <div className="wrap ps-body">
      <header className="ps-hero">
        <div className="ps-intro"><p className="ps-kicker">{fa ? "فضای شخصی · SYNACTIC WEB" : "PERSONAL SPACE · SYNAPTIC WEB"}</p><h1>{fa ? "صفحهٔ شخصی فاطمه رستمی" : "Fatemeh Rostami’s personal space"}</h1>
          <p>{fa ? "جایی برای کتاب‌ها، یادداشت‌ها و تجربه‌هایی که دوست دارم با شما به اشتراک بگذارم." : "A place for books, notes and moments I choose to share."}</p>
          {visibleCategories.length > 0 && <nav className="ps-cards" aria-label={fa ? "دسته‌های دارای محتوا" : "Available sections"}>{visibleCategories.map(c => { const i = categories.indexOf(c); const Icon = icons[i]; return <a key={c} href={"#" + c}><Icon size={21} aria-hidden/><span><b>{labels[i]}</b><small>{num(count(c))} {fa ? "مطلب" : "entries"}</small></span></a>; })}</nav>}
        </div>
      </header>
      {visibleCategories.map(category => { const i = categories.indexOf(category); const Icon = icons[i]; return <section className="ps-section" id={category} key={category}><h2><Icon size={22} aria-hidden/> {labels[i]}</h2><div className="ps-grid">
        {entries.filter(e => e.category === category).map(e => <article className="admin-box" key={e.id}>
          {e.data.image && <Image src={e.data.image} alt="" width={500} height={280} style={{width:"100%",height:"auto"}}/>}
          <h3>{e.data[locale].title}</h3><p>{e.data[locale].summary}</p>
          {e.data[locale].sections.map((s, j) => <div key={j}><h4>{s.heading}</h4><p>{s.body}</p></div>)}
          {e.data.url && <div>
            {e.data.url.includes("kind=video") ? <video controls preload="metadata" src={e.data.url} style={{width:"100%"}}/> :
             e.data.url.includes("kind=audio") || /\.(mp3|m4a|wav|ogg)(\?|$)/i.test(e.data.url) ? <audio controls preload="none" src={e.data.url} style={{width:"100%"}}/> : null}
            <a href={e.data.url} download={e.data.url.startsWith("/api/recordings/") || undefined} target={e.data.url.startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer">{fa ? "دریافت یا باز کردن رسانه ↗" : "Download or open media ↗"}</a>
          </div>}
        </article>)}
        {locked.filter(e => e.category === category).map(e => <LockedEntry key={e.id} id={e.id} title={e.data[locale].title} locale={locale}/>)}
      </div></section>; })}
      {!visibleCategories.length && <section className="ps-empty-panel"><p>{fa ? "هنوز محتوایی برای نمایش منتشر نشده است." : "There’s no personal content to show yet."}</p></section>}
      <Link href="/admin">{fa ? "پنل مدیریت" : "Manage content"}</Link>
    </div></main>;
}
