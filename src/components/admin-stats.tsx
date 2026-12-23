import type { CmsEntry } from "@/lib/cms-types";

const num = (n: number) => n.toLocaleString("fa-IR");
export function AdminStats({ entries, services, messages }: { entries: CmsEntry[]; services: number; messages: number }) {
  const total = entries.length || 1;
  const published = entries.filter(e => e.published).length;
  const locked = entries.filter(e => e.data.passwordHash).length;
  const percent = Math.round(published / total * 100);
  const bars = [
    ["پروژه‌ها", entries.filter(e => e.type === "project").length],
    ["مقاله‌ها", entries.filter(e => e.type === "article" && !e.category.startsWith("personal-")).length],
    ["شخصی", entries.filter(e => e.category.startsWith("personal-")).length],
    ["خدمات", services], ["پیام‌ها", messages]
  ] as const;
  const max = Math.max(1, ...bars.map(b => b[1]));
  return <div className="hud">
    <div className="hud-card"><h3>وضعیت انتشار</h3>
      <svg viewBox="0 0 120 120" role="img" aria-label={num(percent) + " درصد منتشرشده"}>
        <circle cx="60" cy="60" r="48" className="hud-track"/>
        <circle cx="60" cy="60" r="48" className="hud-arc" pathLength="100" strokeDasharray={percent + " 100"}/>
        <text x="60" y="67" textAnchor="middle">{num(percent)}٪</text>
      </svg>
      <p>منتشرشده {num(published)} · پیش‌نویس {num(entries.length - published - locked)} · رمزدار {num(locked)}</p></div>
    <div className="hud-globe" aria-hidden><i/><i/><i/><div><b>{num(entries.length)}</b><span>کل مطالب</span></div></div>
    <div className="hud-card"><h3>محتوای سایت</h3><div className="hud-bars">{bars.map(([label, n]) =>
      <div key={label}><b>{num(n)}</b><i style={{ height: Math.max(3, n / max * 100) + "px" }}/><span>{label}</span></div>)}</div></div>
  </div>;
}
