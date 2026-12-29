"use client";
import { useRef } from "react";
import { RichText } from "./rich-text";

// Textarea with formatting buttons and a live preview.
export function EditorTools({ lang, value, onChange }: { lang: "fa" | "en"; value: string; onChange: (v: string) => void }) {
  const box = useRef<HTMLTextAreaElement>(null), fa = lang === "fa";
  const wrap = (before: string, after: string, fallback: string) => {
    const t = box.current!; const a = t.selectionStart, b = t.selectionEnd;
    onChange(value.slice(0, a) + before + (value.slice(a, b) || fallback) + after + value.slice(b));
    t.focus();
  };
  const tools: [string, string, string, string][] = [[fa ? "هایلایت" : "Highlight", "==", "==", fa ? "متن" : "text"], [fa ? "پررنگ" : "Bold", "**", "**", fa ? "متن" : "text"], [fa ? "زیرتیتر" : "Subheading", "\n## ", "\n", fa ? "تیتر" : "heading"], [fa ? "فهرست" : "List", "\n- ", "", fa ? "مورد" : "item"], [fa ? "لینک" : "Link", "[", "](https://)", fa ? "متن لینک" : "link text"]];
  return <div className="editor-tools">
    <div className="editor-bar">{tools.map(([name, b, a, f]) => <button type="button" key={name} onClick={() => wrap(b, a, f)}>{name}</button>)}</div>
    <textarea ref={box} rows={10} aria-label={fa ? "متن" : "Text"} value={value} onChange={(e) => onChange(e.target.value)} />
    {value && <div className="editor-preview"><RichText text={value} /></div>}
  </div>;
}
