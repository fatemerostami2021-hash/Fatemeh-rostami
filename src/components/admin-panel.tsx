"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Plus, Upload, Trash2, Save, LogOut } from "lucide-react";
import { CHUNK, MAX_MEDIA, mediaTypes } from "@/lib/media";
import "./admin-light.css";
import { EditorTools } from "./editor-tools";
import { AdminStats } from "./admin-stats";
import { services } from "@/lib/services";
import { articleCategories, projectCategories, emptyCmsData, cmsHref, type CmsData, type CmsEntry, type CmsLocale } from "@/lib/cms-types";

type Draft = Omit<CmsEntry, "id" | "updatedAt"> & { id?: string };
const fresh = (type: Draft["type"] = "project"): Draft => ({
  type, slug: "", category: type === "project" ? "website" : "guide", published: false, data: emptyCmsData()
});
const categoryNames: Record<string, string> = { website: "وب‌سایت", automation: "اتوماسیون", seo: "سئو", guide: "راهنما", shop: "فروشگاه", food: "رستوران", medical: "پزشکی", auto: "اتوماسیون", "personal-notes": "یادداشت شخصی", "personal-books": "کتاب‌های من", "personal-voice": "صدای من", "personal-music": "آهنگ‌های من", "personal-life": "ورزش و سبک زندگی", "personal-youtube": "خلاصه یوتیوب" };
const views = [["home", "نمای کلی"], ["project", "پروژه‌ها"], ["article", "مقاله‌ها"], ["personal-notes", "دل‌نوشته‌ها"], ["personal-music", "موسیقی"], ["personal-books", "کتاب‌ها"], ["personal-voice", "وویس‌ها"], ["personal-youtube", "یوتیوب"], ["personal-life", "سبک زندگی"], ["services", "خدمات"], ["inbox", "پیام‌ها"]] as const;
// Each personal section gets its own wording instead of the article labels.
const kinds: Record<string, { name: string; body: string; url: string }> = {
  "personal-notes": { name: "دل‌نوشته", body: "متن دل‌نوشته", url: "لینک (اختیاری)" },
  "personal-music": { name: "آهنگ", body: "متن ترانه یا توضیح", url: "نشانی آهنگ (بعد از آپلود خودکار پر می‌شود)" },
  "personal-books": { name: "کتاب", body: "درباره‌ی کتاب", url: "لینک کتاب (اختیاری)" },
  "personal-voice": { name: "وویس", body: "توضیح وویس", url: "نشانی وویس (بعد از آپلود خودکار پر می‌شود)" },
  "personal-youtube": { name: "ویدیو", body: "توضیح ویدیو", url: "لینک یوتیوب" },
  "personal-life": { name: "مطلب سبک زندگی", body: "متن مطلب", url: "لینک (اختیاری)" },
};
const inView = (e: CmsEntry, view: string) => view === "home" || (view === "project" ? e.type === "project" : view === "article" ? e.type === "article" && !e.category.startsWith("personal-") : e.category === view);

type Message = { id: string; name: string; email: string; message: string; date: string };

export function AdminPanel({ authenticated, initial, unavailable, messages }: { authenticated: boolean; initial: CmsEntry[]; unavailable: boolean; messages: Message[] }) {
  const [query, setQuery] = useState("");
  const [lock, setLock] = useState("");
  const [view, setView] = useState<(typeof views)[number][0]>("home");
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [entries, setEntries] = useState(initial);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [lang, setLang] = useState<CmsLocale>("fa");
  const [status, setStatus] = useState(unavailable ? "پایگاه داده در دسترس نیست." : "");
  const [busy, setBusy] = useState(false);
  async function request(url: string, method: string, body?: unknown) {
    const response = await fetch(url, { method, headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "عملیات انجام نشد.");
    return data;
  }
  async function refresh() {
    const response = await fetch("/api/admin/entries", { cache: "no-store" });
    if (!response.ok) throw new Error("دریافت محتوا ممکن نشد.");
    setEntries(await response.json());
  }
  async function action(fn: () => Promise<void>) {
    setBusy(true); setStatus("");
    try { await fn(); } catch (e) { setStatus(e instanceof Error ? e.message : "خطا در ارتباط"); }
    finally { setBusy(false); }
  }
  const login = (e: FormEvent) => { e.preventDefault(); void action(async () => {
    await request("/api/admin/session", "POST", { password }); setPassword(""); router.refresh();
  }); };
  function changeData(fn: (data: CmsData) => CmsData) { setDraft(d => d ? { ...d, data: fn(d.data) } : d); }
  async function upload(file: File, target: "cover" | number | `gallery:${number}`) {
    await action(async () => {
      const form = new FormData(); form.set("file", file);
      const response = await fetch("/api/admin/media", { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "بارگذاری ناموفق بود.");
      changeData(d => target === "cover" ? { ...d, image: result.url } :
        { ...d, stages: d.stages.map((s, i) => target === "gallery:" + i ? { ...s, images: [...(s.images ?? []), result.url] } : i === target ? { ...s, image: result.url } : s) });
      setStatus("تصویر بارگذاری شد.");
    });
  }
  async function uploadRecording(file: File) {
    await action(async () => {
      const ext = file.name.split(".").pop()?.toLowerCase() || "";
      const type = mediaTypes.includes(file.type) ? file.type : ({ mp3: "audio/mpeg", m4a: "audio/mp4", aac: "audio/aac", ogg: "audio/ogg", wav: "audio/wav", mp4: "video/mp4", opus: "audio/ogg", webm: "video/webm", mov: "video/quicktime", "3gp": "audio/3gpp" } as Record<string, string>)[ext] || file.type;
      if (!mediaTypes.includes(type)) throw new Error("این فرمت پشتیبانی نمی‌شود.");
      if (file.size > MAX_MEDIA) throw new Error("حداکثر حجم ۶۰ مگابایت است.");
      const total = Math.ceil(file.size / CHUNK), ids: string[] = new Array(total);
      let next = 0, done = 0;
      const send = async (i: number) => {
        for (let attempt = 1; ; attempt++) {
          try {
            const form = new FormData(); form.set("part", file.slice(i * CHUNK, (i + 1) * CHUNK), "part");
            const response = await fetch("/api/admin/recordings", { method: "POST", body: form });
            if (!response.ok) throw new Error((await response.json().catch(() => null))?.error || "خطای سرور " + response.status);
            ids[i] = (await response.json()).id; return;
          } catch (error) {
            if (attempt >= 4) throw new Error("بارگذاری متوقف شد: " + (error instanceof Error ? error.message : "خطای ارتباط"));
            await new Promise(r => setTimeout(r, attempt * 1500));
          }
        }
      };
      setStatus("در حال بارگذاری: ۰٪");
      await Promise.all([0, 1, 2].map(async () => { while (next < total) { await send(next++); setStatus(`در حال بارگذاری: ${Math.round((++done / total) * 100)}٪`); } }));
      const result = await request("/api/admin/recordings", "POST", { type, size: file.size, ids });
      changeData(d => ({ ...d, url: result.url + "?kind=" + (type.startsWith("video/") ? "video" : "audio") }));
      setStatus("رسانه بارگذاری شد. محتوا را ذخیره کنید.");
    });
  }
  function create() {
    const personal = view.startsWith("personal-");
    const next = fresh(view === "project" ? "project" : "article");
    if (personal) Object.assign(next, { category: view, slug: view.slice(9) + "-" + Date.now() });
    if (next.type === "article" && !personal) for (const l of ["fa", "en"] as const) next.data[l] = { ...next.data[l], sections: [{ heading: "", body: "" }] };
    setDraft(next); setLang("fa"); setLock("");
  }
  async function save(e: FormEvent) {
    e.preventDefault(); if (!draft) return;
    await action(async () => {
      const { fa, en } = draft.data;
      // English, summary and address may be left empty; they are filled from the Persian text.
      const faSummary = fa.summary.trim() || fa.sections.map(s => s.body).join(" ").replace(/!\[[^\]]*\]\([^)]*\)|@\[video\]\([^)]*\)|\]\([^)]*\)|[=*#\[]/g, "").trim().slice(0, 200);
      const enEmpty = !en.sections.some(s => s.body.trim());
      const body = { ...draft, slug: draft.slug.trim() || "post-" + Date.now(), data: { ...draft.data,
        fa: { ...fa, summary: faSummary },
        en: { ...en, title: en.title || fa.title, summary: en.summary || faSummary, sections: enEmpty ? fa.sections : en.sections } } };
      await request("/api/admin/entries" + (draft.id ? "?id=" + draft.id : ""), draft.id ? "PUT" : "POST", { ...body, password: draft.category.startsWith("personal-") ? lock : "" });
      setLock("");
      await refresh(); setDraft(null); setStatus("محتوا ذخیره شد.");
    });
  }
  if (!authenticated) return <div className="admin-login">
    <Link href="/">← بازگشت به سایت</Link><h1>ورود به پنل مدیریت</h1>
    <p>برای مدیریت پروژه‌ها و مقاله‌ها وارد شوید.</p>
    <form onSubmit={login}><label>رمز مدیریت<input type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)}/></label>
      <button disabled={busy}>ورود</button></form><p role="status">{status}</p>
  </div>;
  const translation = draft?.data[lang];
  const kind = draft ? kinds[draft.category] : undefined;
  function updateTranslation(field: "title" | "summary" | "keywords", value: string) {
    changeData(d => ({ ...d, [lang]: { ...d[lang], [field]: value } }));
  }
  function updateSection(index: number, field: "heading" | "body", value: string) {
    changeData(d => ({ ...d, [lang]: { ...d[lang], sections: d[lang].sections.map((s, i) => i === index ? { ...s, [field]: value } : s) } }));
  }
  function updateStage(index: number, field: keyof CmsData["stages"][number], value: string) {
    changeData(d => ({ ...d, stages: d.stages.map((s, i) => i === index ? { ...s, [field]: value } : s) }));
  }
  const uploader = (target: "cover" | number | `gallery:${number}`) => <label className="admin-upload"><Upload size={16}/> بارگذاری تصویر
    <input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e => { const f = e.target.files?.[0]; if (f) void upload(f, target); e.target.value = ""; }}/></label>;
  return <div className="admin-container">
    <header className="admin-head"><div><Link href="/">← بازگشت به سایت</Link><h1>پنل مدیریت محتوا</h1></div>
      <button type="button" disabled={busy} onClick={() => void action(async () => { await request("/api/admin/session", "DELETE"); router.refresh(); })}><LogOut size={17}/> خروج</button></header>
    <p role="status" aria-live="polite">{status}</p>
    <div className="admin-layout"><nav className="admin-side" aria-label="بخش‌های داشبورد">{views.map(([key, label]) => <button type="button" key={key} aria-pressed={view === key} onClick={() => { setView(key); setDraft(null); setQuery(""); setTimeout(() => document.querySelector(".admin-main")?.scrollIntoView({ behavior: "smooth" }), 60); }}><span>{label}</span><small>{(key === "inbox" ? messages.length : key === "services" ? services.length : entries.filter(e => inView(e, key)).length).toLocaleString("fa-IR")}</small></button>)}
      <Link href="/personal">صفحه شخصی من ↗</Link></nav><section className="admin-main">
    {!draft && view === "home" && <AdminStats entries={entries} services={services.length} messages={messages.length}/>}
    {!draft && view === "services" ? <><p>خدمات فعلاً داخل کد هستند؛ اینجا می‌توانید آن‌ها را ببینید.</p><ul className="admin-list">{services.map(s => <li key={s.slug}><div><b>{s.fa.name}</b><small>{s.fa.text}</small></div><Link href={"/services/" + s.slug}>مشاهده</Link></li>)}</ul></> : !draft && view === "inbox" ? <ul className="admin-list">{messages.length === 0 && <li>هنوز پیامی نرسیده است.</li>}{messages.map(m => <li key={m.id}><div><b>{m.name}</b><small dir="ltr">{m.email} · {m.date}</small><p dir="auto">{m.message}</p></div><a href={"mailto:" + m.email}>پاسخ</a></li>)}</ul> : draft && translation ? <form className="admin-editor" onSubmit={save}>
      <div className="admin-toolbar"><h2>{(draft.id ? "ویرایش " : "افزودن ") + (kind?.name ?? (draft.type === "project" ? "پروژه" : "مقاله"))}</h2><button type="button" onClick={() => setDraft(null)}>بازگشت به فهرست</button></div>
      <div className="admin-fields">
        {!kind && <><label>نوع محتوا<select value={draft.type} disabled={!!draft.id} onChange={e => setDraft(fresh(e.target.value as Draft["type"]))}><option value="project">پروژه</option><option value="article">مقاله</option></select></label>
        <label>دسته<select value={draft.category} onChange={e => setDraft({ ...draft, category: e.target.value })}>
          {(draft.type === "project" ? projectCategories : articleCategories).map(c => <option key={c} value={c}>{categoryNames[c]}</option>)}</select></label>
        <label>نشانی انگلیسی<input dir="ltr" placeholder="خالی = خودکار" readOnly={!!draft.id} pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={150} value={draft.slug} onChange={e => setDraft({ ...draft, slug: e.target.value })}/></label></>}
        <label>{kind?.url ?? "نشانی وب‌سایت (اختیاری)"}<input dir="ltr" type="text" value={draft.data.url} onChange={e => changeData(d => ({ ...d, url: e.target.value }))}/></label>
      </div>
      {draft.type === "article" && draft.category.startsWith("personal-") && <label className="admin-upload"><Upload size={16}/> بارگذاری {kind?.name ?? "رسانه"}: صدا یا ویدیو (تا ۶۰ مگابایت)
        <input type="file" accept="audio/*,video/mp4,video/webm,video/quicktime" disabled={busy} onChange={e => { const f = e.target.files?.[0]; if (f) void uploadRecording(f); e.target.value = ""; }}/></label>}
      {kind && status && <p role="status">{status}</p>}
      {draft.data.url.includes("kind=audio") && <audio controls preload="metadata" src={draft.data.url}/>}
      {draft.data.url.includes("kind=video") && <video controls preload="metadata" width={320} src={draft.data.url}/>}
      <div className="admin-toolbar"><h3>تصویر اصلی</h3>{uploader("cover")}</div>
      {draft.data.image && <Image className="admin-preview" src={draft.data.image} alt="پیش‌نمایش" width={240} height={140} unoptimized/>}
      <div className="admin-tabs" role="group" aria-label="زبان محتوا">{(["fa","en"] as const).map(l => <button type="button" key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l === "fa" ? "فارسی" : "English"}</button>)}</div>
      <div dir={lang === "fa" ? "rtl" : "ltr"} className="admin-fields">
        <label>{lang === "fa" ? "عنوان" : "Title"}<input required={lang === "fa"} value={translation.title} onChange={e => updateTranslation("title", e.target.value)}/></label>
        <label>{lang === "fa" ? "خلاصه" : "Summary"}<textarea rows={3} maxLength={260} placeholder={lang === "fa" ? "دو خط کوتاه؛ متن کامل را پایین‌تر بنویسید. خالی هم بماند، خودکار پر می‌شود." : "Two short lines"} value={translation.summary} onChange={e => updateTranslation("summary", e.target.value)}/></label>
        {!kind && <label>{lang === "fa" ? "کلمات کلیدی (با ویرگول جدا کنید)" : "Keywords (comma separated)"}<input maxLength={400} value={translation.keywords || ""} onChange={e => updateTranslation("keywords", e.target.value)}/></label>}
        <h3>{lang === "fa" ? kind?.body ?? "متن کامل" : "Full text"}</h3>
        {translation.sections.map((section, i) => <div className="admin-box" key={i}>
          <label>{lang === "fa" ? "تیتر" : "Heading"}<input value={section.heading} onChange={e => updateSection(i, "heading", e.target.value)}/></label>
          <EditorTools lang={lang} value={section.body} onChange={v => updateSection(i, "body", v)}/>
          <button type="button" onClick={() => changeData(d => ({ ...d, [lang]: { ...d[lang], sections: d[lang].sections.filter((_, n) => n !== i) } }))}>−</button>
        </div>)}
        <button type="button" onClick={() => changeData(d => ({ ...d, [lang]: { ...d[lang], sections: [...d[lang].sections, { heading: "", body: "" }] } }))}><Plus size={16}/> {lang === "fa" ? "افزودن بخش" : "Add section"}</button>
      </div>
      {draft.type === "project" && <section><h3>مراحل پروژه</h3>
        {draft.data.stages.map((stage, i) => <div className="admin-box" key={i}><b>مرحله {i + 1}</b>
          {(["fa","en","faText","enText"] as const).map(k => <label key={k}>{{ fa: "عنوان فارسی", en: "English title", faText: "توضیح فارسی", enText: "English description" }[k]}
            <textarea dir={k.startsWith("en") ? "ltr" : "rtl"} rows={2} value={stage[k]} onChange={e => updateStage(i, k, e.target.value)}/></label>)}
          {stage.image && <Image className="admin-preview" src={stage.image} alt="تصویر مرحله" width={200} height={120} unoptimized/>}
          {uploader(i)}{uploader(("gallery:" + i) as `gallery:${number}`)}
          {(stage.images ?? []).map((image, n) => <div key={image + n}><Image className="admin-preview" src={image} alt="تصویر تکمیلی" width={160} height={90} unoptimized/><button type="button" onClick={() => changeData(d => ({ ...d, stages: d.stages.map((s, j) => j === i ? { ...s, images: s.images?.filter((_, k) => k !== n) } : s) }))}>حذف تصویر</button></div>)}
          <button type="button" onClick={() => changeData(d => ({ ...d, stages: d.stages.filter((_, n) => n !== i) }))}><Trash2 size={16}/> حذف مرحله</button>
        </div>)}
        <button type="button" onClick={() => changeData(d => ({ ...d, stages: [...d.stages, { fa: "", en: "", faText: "", enText: "", image: "" }] }))}><Plus size={16}/> افزودن مرحله</button>
      </section>}
      {draft.type === "project" && draft.category === "automation" && <label>نمونه کد<textarea dir="ltr" rows={6} value={draft.data.code ?? ""} onChange={e => changeData(d => ({ ...d, code: e.target.value }))}/></label>}
      {draft.category.startsWith("personal-") && <label>رمز این مطلب (اختیاری، حداقل ۶ حرف)<input type="password" autoComplete="new-password" minLength={6} maxLength={128} value={lock} placeholder={draft.data.passwordHash ? "قفل است؛ برای تغییر، رمز تازه بنویسید" : "خالی = بدون قفل"} onChange={e => setLock(e.target.value)}/></label>}
      {draft.data.passwordHash && <button type="button" onClick={() => { setLock(""); changeData(d => ({ ...d, passwordHash: "" })); }}>برداشتن قفل</button>}
      <label className="admin-check"><input type="checkbox" checked={draft.published} onChange={e => setDraft({ ...draft, published: e.target.checked })}/> انتشار عمومی</label>
      <button disabled={busy} type="submit"><Save size={17}/> ذخیره</button>
    </form> : <>
      <div className="admin-toolbar"><h2>{views.find(v => v[0] === view)?.[1]}</h2>
        {view !== "home" && <button type="button" onClick={create}><Plus size={16}/> {kinds[view] ? kinds[view].name + " جدید" : view === "project" ? "پروژه جدید" : "مقاله جدید"}</button>}
        {view === "home" && <><button type="button" onClick={create}><Plus size={16}/> مقاله جدید</button></>}</div>
      <input type="search" aria-label="جستجو در محتوا" placeholder="جستجوی عنوان یا نشانی…" value={query} onChange={e => setQuery(e.target.value)}/>
      <ul className="admin-list">{entries.filter(e => inView(e, view) && (e.data.fa.title + e.data.en.title + e.slug).toLowerCase().includes(query.trim().toLowerCase())).map(e => <li key={e.id || e.type + e.slug}>
        <div><b>{e.data.fa.title}</b><small>{categoryNames[e.category]} · {e.data.passwordHash ? "🔒 رمزدار" : e.published ? "منتشرشده" : "پیش‌نویس"}</small></div>
        <button onClick={() => { setDraft(e); setLang("fa"); setLock(""); }}>ویرایش</button>
        {e.published && <Link href={cmsHref(e, "fa")}>مشاهده</Link>}
        {e.id && <button disabled={busy} onClick={() => { if (confirm("این محتوا حذف شود؟")) void action(async () => { await request("/api/admin/entries?id=" + e.id, "DELETE"); await refresh(); setStatus("حذف شد."); }); }}><Trash2 size={16}/> حذف</button>}
      </li>)}</ul>
    </>}
    </section></div>
  </div>;
}

