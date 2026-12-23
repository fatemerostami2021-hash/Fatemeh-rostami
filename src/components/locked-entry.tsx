"use client";
import { useState, type FormEvent } from "react";
import type { CmsTranslation } from "@/lib/cms-types";

type Content = CmsTranslation & { image: string; url: string };
export function LockedEntry({ id, title, locale }: { id: string; title: string; locale: "fa" | "en" }) {
  const fa = locale === "fa";
  const [content, setContent] = useState<Content | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  async function open(e: FormEvent) {
    e.preventDefault(); setError("");
    const r = await fetch("/api/unlock", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, password, locale }) }).catch(() => null);
    if (r?.ok) return setContent(await r.json());
    setError(r?.status === 429 ? (fa ? "تلاش زیاد بود؛ ۱۵ دقیقه دیگر." : "Too many attempts.") : (fa ? "باز نشد؛ رمز را بررسی کنید." : "Could not open. Check the password."));
  }
  return <div className="admin-box"><h3>🔒 {title}</h3>
    {!content ? <form onSubmit={open}><label>{fa ? "رمز" : "Password"} <input type="password" required value={password} onChange={e => setPassword(e.target.value)}/></label> <button type="submit">{fa ? "باز کردن" : "Open"}</button><p role="status">{error}</p></form> : <>
      {content.image && <img src={content.image} alt="" style={{ maxWidth: "100%" }}/>}
      <p>{content.summary}</p>
      {content.sections.map((s, i) => <div key={i}><h4>{s.heading}</h4><p style={{ whiteSpace: "pre-wrap" }}>{s.body}</p></div>)}
      {content.url.includes("kind=video") ? <video controls src={content.url} style={{ width: "100%" }}/> : content.url.includes("kind=audio") ? <audio controls src={content.url}/> : content.url ? <a href={content.url} target="_blank" rel="noopener noreferrer">{fa ? "باز کردن لینک ↗" : "Open link ↗"}</a> : null}
    </>}
  </div>;
}
