"use client";
import { useRef, useState } from "react";
import { uploadMedia } from "@/lib/upload-media";
import { RichText } from "./rich-text";

// Textarea with formatting buttons and a live preview.
export function EditorTools({ lang, value, onChange }: { lang: "fa" | "en"; value: string; onChange: (v: string) => void }) {
  const box = useRef<HTMLTextAreaElement>(null), fa = lang === "fa";
  const [note, setNote] = useState("");
  const insert = (block: string) => { const at = box.current!.selectionEnd; onChange(value.slice(0, at) + "\n" + block + "\n" + value.slice(at)); };
  const addLink = () => {
    const url = window.prompt(fa ? "آدرس لینک را بچسبانید (با https://)" : "Paste the link (https://)", "https://")?.trim();
    if (url?.startsWith("https://")) wrap("[", "](" + url.replace(/[()\s]/g, encodeURIComponent) + ")", fa ? "متن لینک" : "link text");
  };
  const addImage = async (file: File) => {
    try {
      setNote("در حال بارگذاری عکس…");
      const form = new FormData(); form.set("file", file);
      const response = await fetch("/api/admin/media", { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "بارگذاری عکس ناموفق بود.");
      insert(`![${window.prompt(fa ? "توضیح کوتاه عکس" : "Short image description") || ""}](${result.url})`); setNote("");
    } catch (e) { setNote(e instanceof Error ? e.message : "خطا"); }
  };
  const addVideo = async (file: File) => {
    try { insert(`@[video](${await uploadMedia(file, (n) => setNote(`در حال بارگذاری ویدیو: ${n}٪`))})`); setNote(""); }
    catch (e) { setNote(e instanceof Error ? e.message : "خطا"); }
  };
  const addYoutube = () => { const url = window.prompt("YouTube link")?.trim(); if (url?.startsWith("https://")) insert(`@[video](${url})`); };
  const wrap = (before: string, after: string, fallback: string) => {
    const t = box.current!; const a = t.selectionStart, b = t.selectionEnd;
    onChange(value.slice(0, a) + before + (value.slice(a, b) || fallback) + after + value.slice(b));
    t.focus();
  };
  const tools: [string, string, string, string][] = [[fa ? "هایلایت" : "Highlight", "==", "==", fa ? "متن" : "text"], [fa ? "پررنگ" : "Bold", "**", "**", fa ? "متن" : "text"], [fa ? "زیرتیتر" : "Subheading", "\n## ", "\n", fa ? "تیتر" : "heading"], [fa ? "فهرست" : "List", "\n- ", "", fa ? "مورد" : "item"]];
  return <div className="editor-tools">
    <div className="editor-bar">{tools.map(([name, b, a, f]) => <button type="button" key={name} onClick={() => wrap(b, a, f)}>{name}</button>)}
      <button type="button" onClick={addLink}>{fa ? "🔗 لینک" : "🔗 Link"}</button>
      <label>{fa ? "🖼 عکس" : "🖼 Image"}<input type="file" hidden accept="image/jpeg,image/png,image/webp" onChange={(e) => { const f = e.target.files?.[0]; if (f) void addImage(f); e.target.value = ""; }} /></label>
      <label>{fa ? "🎬 ویدیو از گوشی" : "🎬 Video file"}<input type="file" hidden accept="video/mp4,video/webm,video/quicktime" onChange={(e) => { const f = e.target.files?.[0]; if (f) void addVideo(f); e.target.value = ""; }} /></label>
      <button type="button" onClick={addYoutube}>{fa ? "▶ یوتیوب" : "▶ YouTube"}</button></div>
    {note && <p role="status">{note}</p>}
    <textarea ref={box} rows={16} aria-label={fa ? "متن" : "Text"} value={value} onChange={(e) => onChange(e.target.value)} />
    {value && <div className="editor-preview"><RichText text={value} /></div>}
  </div>;
}
