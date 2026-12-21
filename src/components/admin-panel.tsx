"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Plus, Upload, Trash2, Save, LogOut } from "lucide-react";
import { articleCategories, projectCategories, emptyCmsData, cmsHref, type CmsData, type CmsEntry, type CmsLocale } from "@/lib/cms-types";

type Draft = Omit<CmsEntry, "id" | "updatedAt"> & { id?: string };
const fresh = (type: Draft["type"] = "project"): Draft => ({
  type, slug: "", category: type === "project" ? "website" : "guide", published: false, data: emptyCmsData()
});
const categoryNames: Record<string, string> = { website: "وب‌سایت", automation: "اتوماسیون", seo: "سئو", guide: "راهنما", shop: "فروشگاه", food: "رستوران", medical: "پزشکی", auto: "اتوماسیون", "personal-notes": "یادداشت شخصی", "personal-books": "کتاب‌های من", "personal-voice": "صدای من", "personal-music": "آهنگ‌های من", "personal-life": "ورزش و سبک زندگی" };

export function AdminPanel({ authenticated, initial, unavailable }: { authenticated: boolean; initial: CmsEntry[]; unavailable: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [entries, setEntries] = useState(initial);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [lang, setLang] = useState<CmsLocale>("fa");
  const [filter, setFilter] = useState<"all" | Draft["type"]>("all");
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
      const form = new FormData(); form.set("file", file);
      const response = await fetch("/api/admin/recordings", { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "بارگذاری ناموفق بود.");
      changeData(d => ({ ...d, url: result.url + "?kind=" + (file.type.startsWith("video/") ? "video" : "audio") }));
      setStatus("رسانه بارگذاری شد. محتوا را ذخیره کنید.");
    });
  }
  async function save(e: FormEvent) {
    e.preventDefault(); if (!draft) return;
    await action(async () => {
      await request("/api/admin/entries" + (draft.id ? "?id=" + draft.id : ""), draft.id ? "PUT" : "POST", draft);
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
  function updateTranslation(field: "title" | "summary", value: string) {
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
    {draft && translation ? <form className="admin-editor" onSubmit={save}>
      <div className="admin-toolbar"><h2>{draft.id ? "ویرایش محتوا" : "محتوای جدید"}</h2><button type="button" onClick={() => setDraft(null)}>بازگشت به فهرست</button></div>
      <div className="admin-fields">
        <label>نوع محتوا<select value={draft.type} disabled={!!draft.id} onChange={e => setDraft(fresh(e.target.value as Draft["type"]))}><option value="project">پروژه</option><option value="article">مقاله</option></select></label>
        <label>دسته<select value={draft.category} onChange={e => setDraft({ ...draft, category: e.target.value })}>
          {(draft.type === "project" ? projectCategories : articleCategories).map(c => <option key={c} value={c}>{categoryNames[c]}</option>)}</select></label>
        <label>نشانی انگلیسی<input dir="ltr" required readOnly={!!draft.id} pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={150} value={draft.slug} onChange={e => setDraft({ ...draft, slug: e.target.value })}/></label>
        <label>نشانی وب‌سایت (اختیاری)<input dir="ltr" type="text" value={draft.data.url} onChange={e => changeData(d => ({ ...d, url: e.target.value }))}/></label>
      </div>
      {draft.type === "article" && draft.category.startsWith("personal-") && <label className="admin-upload"><Upload size={16}/> بارگذاری ویس، آهنگ یا ویدیو (تا ۴ مگابایت)
        <input type="file" accept="audio/*,video/mp4,video/webm,video/quicktime" disabled={busy} onChange={e => { const f = e.target.files?.[0]; if (f) void uploadRecording(f); e.target.value = ""; }}/></label>}
      <div className="admin-toolbar"><h3>تصویر اصلی</h3>{uploader("cover")}</div>
      {draft.data.image && <Image className="admin-preview" src={draft.data.image} alt="پیش‌نمایش" width={240} height={140} unoptimized/>}
      <div className="admin-tabs" role="group" aria-label="زبان محتوا">{(["fa","en"] as const).map(l => <button type="button" key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l === "fa" ? "فارسی" : "English"}</button>)}</div>
      <div dir={lang === "fa" ? "rtl" : "ltr"} className="admin-fields">
        <label>{lang === "fa" ? "عنوان" : "Title"}<input required value={translation.title} onChange={e => updateTranslation("title", e.target.value)}/></label>
        <label>{lang === "fa" ? "خلاصه" : "Summary"}<textarea required rows={3} value={translation.summary} onChange={e => updateTranslation("summary", e.target.value)}/></label>
        <h3>{lang === "fa" ? "بخش‌های متن" : "Text sections"}</h3>
        {translation.sections.map((section, i) => <div className="admin-box" key={i}>
          <label>{lang === "fa" ? "تیتر" : "Heading"}<input value={section.heading} onChange={e => updateSection(i, "heading", e.target.value)}/></label>
          <label>{lang === "fa" ? "متن" : "Text"}<textarea rows={5} value={section.body} onChange={e => updateSection(i, "body", e.target.value)}/></label>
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
      <label className="admin-check"><input type="checkbox" checked={draft.published} onChange={e => setDraft({ ...draft, published: e.target.checked })}/> انتشار عمومی</label>
      <button disabled={busy} type="submit"><Save size={17}/> ذخیره</button>
    </form> : <>
      <div className="admin-toolbar"><button onClick={() => setDraft(fresh("project"))}><Plus size={16}/> پروژه جدید</button>
        <button onClick={() => setDraft(fresh("article"))}><Plus size={16}/> مقاله جدید</button>
        <button disabled={busy} onClick={() => void action(async () => { const r = await request("/api/admin/import", "POST"); await refresh(); setStatus(r.imported + " مورد وارد شد."); })}>وارد کردن محتوای فعلی</button></div>
      <div className="admin-tabs">{(["all","project","article"] as const).map(k => <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>{{ all: "همه", project: "پروژه‌ها", article: "مقاله‌ها" }[k]}</button>)}</div>
      <ul className="admin-list">{entries.filter(e => filter === "all" || e.type === filter).map(e => <li key={e.id}>
        <div><b>{e.data.fa.title}</b><small>{categoryNames[e.category]} · {e.published ? "منتشرشده" : "پیش‌نویس"}</small></div>
        <button onClick={() => { setDraft(e); setLang("fa"); }}>ویرایش</button>
        {e.published && <Link href={cmsHref(e, "fa")}>مشاهده</Link>}
        <button disabled={busy} onClick={() => { if (confirm("این محتوا حذف شود؟")) void action(async () => { await request("/api/admin/entries?id=" + e.id, "DELETE"); await refresh(); setStatus("حذف شد."); }); }}><Trash2 size={16}/> حذف</button>
      </li>)}</ul>
    </>}
  </div>;
}

