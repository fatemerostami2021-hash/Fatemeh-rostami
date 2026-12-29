import { RichText } from "./rich-text";
import { When } from "./when";
import { NotebookPen, BookOpen, Headphones, Music, Dumbbell, SquarePlay } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "./site-header";
import { getPublicContent, listCms } from "@/lib/cms";
import { LockedEntry } from "./locked-entry";
import Image from "next/image";

export async function PersonalPage({ locale }: { locale: "fa" | "en" }) {
  const fa = locale === "fa";
  const labels = fa
    ? ["یادداشت‌ها", "کتاب‌های من", "صدای من", "آهنگ‌های من", "ورزش و سبک زندگی", "خلاصه‌های یوتیوب"]
    : ["Notes", "My books", "My voice", "My music", "Sport & lifestyle", "YouTube notes"];
  const categories = ["personal-notes", "personal-books", "personal-voice", "personal-music", "personal-life", "personal-youtube"];
  const entries = (await getPublicContent()).entries.filter(e => e.type === "article" && categories.includes(e.category));
  const locked = (await listCms(false).catch(() => [])).filter(e => !e.published && e.data.passwordHash && categories.includes(e.category));
  const icons = [NotebookPen, BookOpen, Headphones, Music, Dumbbell, SquarePlay];
  const count = (category: string) => [...entries, ...locked].filter(entry => entry.category === category).length;
  const num = (n: number) => n.toLocaleString(fa ? "fa-IR" : "en-US");
  return <main className="pf ps" dir={fa ? "rtl" : "ltr"}>
    <SiteHeader locale={locale} path="/personal" />
    <div className="wrap ps-body">
      <header className="ps-hero">
        <div className="ps-intro">
          <p className="ps-kicker">{fa ? "فضای شخصی · SYNAPTIC WEB" : "PERSONAL SPACE · SYNAPTIC WEB"}</p>
          <h1>{fa ? "صفحه شخصی فاطمه رستمی" : "Fatemeh Rostami’s personal space"}</h1>
          <p>{fa ? "جایی برای کتاب‌ها، یادداشت‌ها و تجربه‌هایی که دوست دارم با شما به اشتراک بگذارم." : "A place for books, notes and moments I choose to share."}</p>
          <nav className="ps-cards" aria-label={fa ? "فهرست بخش‌های صفحه شخصی" : "Personal page sections"}>
            {categories.map((category, index) => {
              const Icon = icons[index];
              return <a key={category} href={`#${category}`}>
                <Icon size={21} aria-hidden="true" />
                <span><b>{labels[index]}</b><small>{num(count(category))} {fa ? "مطلب" : "entries"}</small></span>
              </a>;
            })}
          </nav>
        </div>
      </header>
      {categories.map((category, index) => {
        const Icon = icons[index];
        const categoryEntries = entries.filter(entry => entry.category === category);
        const categoryLocked = locked.filter(entry => entry.category === category);
        return <section className="ps-section" id={category} key={category}>
          <h2><Icon size={22} aria-hidden="true" /> {labels[index]}</h2>
          <div className="ps-grid">
            {categoryEntries.map(entry => <article className="admin-box" key={entry.id}>
              {entry.data.image && <Image src={entry.data.image} alt="" width={500} height={280} style={{ width: "100%", height: "auto" }} />}
              <h3>{entry.data[locale].title}</h3>
              <When iso={entry.data.publishedAt || entry.updatedAt} locale={locale} />
              <p>{entry.data[locale].summary}</p>
              {entry.data[locale].sections.map((section, sectionIndex) => <div key={sectionIndex}>
                <h4>{section.heading}</h4><RichText text={section.body} />
              </div>)}
              {entry.data.url && <div>
                {entry.data.url.includes("kind=video") ? <video controls preload="metadata" src={entry.data.url} style={{ width: "100%" }} /> :
                  entry.data.url.includes("kind=audio") || /\.(mp3|m4a|wav|ogg)(\?|$)/i.test(entry.data.url) ? <audio controls preload="none" src={entry.data.url} style={{ width: "100%" }} /> : null}
                <a href={entry.data.url} download={entry.data.url.startsWith("/api/recordings/") || undefined} target={entry.data.url.startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer">
                  {fa ? "دریافت یا باز کردن رسانه ↗" : "Download or open media ↗"}
                </a>
              </div>}
            </article>)}
            {categoryLocked.map(entry => <LockedEntry key={entry.id} id={entry.id} title={entry.data[locale].title} locale={locale} />)}
            {!categoryEntries.length && !categoryLocked.length && <p className="ps-empty-panel">
              {fa ? "هنوز مطلبی در این بخش منتشر نشده است." : "No entries in this section yet."}
            </p>}
          </div>
        </section>;
      })}
      <Link href="/admin">{fa ? "پنل مدیریت" : "Manage content"}</Link>
    </div>
  </main>;
}