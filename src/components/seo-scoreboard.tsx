import Image from "next/image";
import "./seo-scoreboard.css";

// [image, fa date, en date, total, security, schema, meta, performance]
const reports = [
  ["audit-20261216-clean", "۱۶ دسامبر", "16 Dec", 80, 20, 74, 80, 95],
  ["audit-20261221-clean", "۲۱ دسامبر", "21 Dec", 92, 70, 88, 93, 98],
  ["audit-20261223-clean", "۲۳ دسامبر", "23 Dec", 92, 70, 88, 93, 96],
  ["audit-20261226-a", "۲۶ دسامبر، ۱۰:۵۰", "26 Dec, 10:50", 97, 90, 99, 93, 95],
  ["audit-20261226-b", "۲۶ دسامبر، ۱۱:۴۶", "26 Dec, 11:46", 95, 70, 99, 98, 95],
  ["audit-20261226-c", "۲۶ دسامبر، ۱۲:۰۹", "26 Dec, 12:09", 98, 90, 99, 98, 98],
] as const;
const metrics = { fa: ["امنیت", "اسکیما", "متا تگ", "سرعت"], en: ["Security", "Schema", "Meta tags", "Performance"] };

export function SeoScoreboard({ locale, onOpen }: { locale: "fa" | "en"; onOpen: (name: string) => void }) {
  const fa = locale === "fa", first = reports[0], best = reports[5];
  const n = (v: number) => v.toLocaleString(fa ? "fa-IR" : "en-US");
  const diff = (d: number) => <bdi dir="ltr" className={d > 0 ? "up" : d < 0 ? "down" : ""}>{d > 0 ? "+" : d < 0 ? "−" : "±"}{n(Math.abs(d))}</bdi>;
  const sorted = [...reports].sort((a, b) => a[3] - b[3]);
  return <section className="scoreboard" aria-labelledby="scoreboard-title">
    <h2 id="scoreboard-title">{fa ? "از کمترین تا بیشترین امتیاز" : "From lowest to highest score"}</h2>
    <p>{fa ? "گزارش‌های موبایل Greadme به ترتیب امتیاز کل چیده شده‌اند، نه زمان. عدد رنگی، تغییر نسبت به اولین گزارش (۱۶ دسامبر) است." : "Mobile Greadme reports ordered by total score, not by time. Colored numbers show the change from the first report (16 Dec)."}</p>
    <ul className="score-summary">
      {[fa ? "امتیاز کل" : "Total", ...metrics[locale]].map((label, i) => <li key={label}><span>{label}</span><b>{n(first[i + 3] as number)} {fa ? "←" : "→"} {n(best[i + 3] as number)}</b>{diff((best[i + 3] as number) - (first[i + 3] as number))}</li>)}
    </ul>
    <ol className="score-grid">
      {sorted.map(r => <li key={r[0]}>
        <button type="button" onClick={() => onOpen("portfolio-" + r[0])}>
          <span className="score-top"><strong>{n(r[3])}</strong><span>{fa ? r[1] : r[2]}</span>{diff(r[3] - first[3])}</span>
          <Image src={"/work/cases/portfolio-" + r[0] + ".webp"} alt={(fa ? "گزارش Greadme، " + r[1] : "Greadme report, " + r[2])} width={640} height={400}/>
          <span className="score-metrics">{metrics[locale].map((label, i) => <span key={label}><span>{label}</span><b>{n(r[i + 4] as number)}</b>{diff((r[i + 4] as number) - (first[i + 4] as number))}</span>)}</span>
        </button>
      </li>)}
    </ol>
    <p className="score-speed">{fa ? "PageSpeed سرعت موبایل، از کم به زیاد: ۸۸ (۲۶ دسامبر، ۱۱:۴۶) ← ۹۴ (۲۶ دسامبر، ۱۰:۴۹) ← ۹۵ (۲۱ دسامبر) ← ۹۶ (۲۶ دسامبر، ۱۲:۰۸)" : "PageSpeed mobile performance, low to high: 88 (26 Dec, 11:46) → 94 (26 Dec, 10:49) → 95 (21 Dec) → 96 (26 Dec, 12:08)"}</p>
  </section>;
}
