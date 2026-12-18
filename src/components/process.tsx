import { Search, PenTool, Code2, Rocket } from "lucide-react";
const steps = [[Search, "شناخت نیاز", "Discovery", "هدف، مخاطب و امکانات ضروری را مشخص می‌کنیم.", "We define the goal, audience and must-have features."], [PenTool, "طراحی", "Design", "ساختار صفحه‌ها و رابط کاربری را طراحی می‌کنیم.", "We design page structure and interface."], [Code2, "توسعه", "Build", "کدنویسی، یکپارچه‌سازی و تست روی موبایل و دسکتاپ.", "Coding, integrations and testing on mobile and desktop."], [Rocket, "انتشار و پشتیبانی", "Launch & support", "انتشار، سئوی پایه و پشتیبانی پس از تحویل.", "Launch, baseline SEO and post-launch support."]] as const;
export function Process({ fa }: { fa: boolean }) {
  return <section className="section wrap process" aria-label={fa ? "مراحل کار" : "How I work"}><ol>{steps.map(([I, f, e, df, de], i) => <li key={e}><I className="service-icon" aria-hidden="true" /><small>0{i + 1}</small><h3>{fa ? f : e}</h3><p>{fa ? df : de}</p></li>)}</ol></section>;
}
