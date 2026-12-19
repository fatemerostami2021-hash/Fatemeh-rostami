"use client";
import { useEffect, useState, type FormEvent } from "react";
import { Star } from "lucide-react";

type Comment = { id: string; name: string; message: string; createdAt: string };
type Feedback = { average: number; count: number; own: number; comments: Comment[] };

export function ArticleFeedback({ slug, locale }: { slug: string; locale: "fa" | "en" }) {
  const fa = locale === "fa";
  const [data, setData] = useState<Feedback | null>(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  async function load() {
    const response = await fetch("/api/article-feedback?slug=" + encodeURIComponent(slug), { cache: "no-store" });
    if (!response.ok) throw new Error();
    setData(await response.json());
  }
  useEffect(() => {
    let active = true;
    fetch("/api/article-feedback?slug=" + encodeURIComponent(slug), { cache: "no-store" })
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(d => { if (active) setData(d); })
      .catch(() => { if (active) setStatus(fa ? "دریافت نظرات ممکن نشد." : "Feedback could not be loaded."); });
    return () => { active = false; };
  }, [slug, fa]);
  async function send(payload: object, comment = false) {
    setBusy(true); setStatus("");
    try {
      const r = await fetch("/api/article-feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, slug }) });
      if (r.status === 409) { setStatus(fa ? "نظر شما قبلاً ثبت شده است." : "You have already submitted a comment."); return; }
      if (!r.ok) throw new Error();
      if (comment) { setName(""); setMessage(""); }
      setStatus(comment ? (fa ? "نظر شما برای بررسی ارسال شد." : "Your comment was submitted for review.") : (fa ? "امتیاز شما ثبت شد." : "Your rating was saved."));
      await load();
    } catch { setStatus(fa ? "ثبت یا دریافت اطلاعات ممکن نشد. دوباره تلاش کنید." : "Unable to save or load feedback. Please try again."); }
    finally { setBusy(false); }
  }
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); void send({ type: "comment", name, message }, true); };
  return <section className="article-feedback" aria-labelledby="feedback-title">
    <h2 id="feedback-title">{fa ? "نظر شما درباره مقاله" : "Your feedback"}</h2>
    <p>{fa ? "به این مقاله امتیاز بدهید یا تجربه خود را بنویسید." : "Rate this article or share your experience."}</p>
    <div className="rating-stars" role="group" aria-label={fa ? "امتیاز مقاله" : "Article rating"}>
      {[1,2,3,4,5].map(n => <button key={n} type="button" disabled={busy || !data} aria-label={fa ? `${n} ستاره` : `${n} stars`} aria-pressed={data?.own === n} onClick={() => void send({ type: "rating", stars: n })}><Star size={24} fill={n <= (data?.own ?? 0) ? "currentColor" : "none"} /></button>)}
    </div>
    {data && <p className="rating-summary">{data.count ? `${data.average.toFixed(1)} / 5 · ${data.count} ${fa ? "امتیاز" : "ratings"}` : (fa ? "هنوز امتیازی ثبت نشده است." : "No ratings yet.")}</p>}
    <form onSubmit={submit}>
      <label>{fa ? "نام" : "Name"}<input required minLength={2} maxLength={80} value={name} onChange={e => setName(e.target.value)} /></label>
      <label>{fa ? "نظر شما" : "Your comment"}<textarea required minLength={5} maxLength={2000} rows={4} value={message} onChange={e => setMessage(e.target.value)} /></label>
      <button className="button" type="submit" disabled={busy || !data}>{fa ? "ارسال نظر" : "Submit comment"}</button>
    </form>
    <p role="status" aria-live="polite">{status}</p>
    {!!data?.comments.length && <ul className="feedback-comments">{data.comments.map(c => <li key={c.id}><strong>{c.name}</strong><p>{c.message}</p><time dateTime={c.createdAt}>{new Intl.DateTimeFormat(fa ? "fa-IR" : "en", { dateStyle: "medium" }).format(new Date(c.createdAt))}</time></li>)}</ul>}
  </section>;
}
