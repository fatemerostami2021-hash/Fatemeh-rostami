import type { ReactNode } from "react";
import "./rich-text.css";

// Safe formatting: builds React elements only, never raw HTML.
function inline(text: string): ReactNode[] {
  return text.split(/(==[^=\n]+==|\*\*[^*\n]+\*\*|\[[^\]\n]+\]\(https:\/\/[^\s)]+\))/).map((part, i) => {
    if (/^==.+==$/.test(part)) return <mark key={i}>{part.slice(2, -2)}</mark>;
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = /^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/.exec(part);
    return link ? <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a> : part;
  });
}

export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = []; let list: string[] = [], para: string[] = [];
  const flush = () => {
    if (list.length) out.push(<ul key={out.length}>{list.map((x, i) => <li key={i}>{inline(x)}</li>)}</ul>);
    if (para.length) out.push(<p key={out.length}>{inline(para.join("\n"))}</p>);
    list = []; para = [];
  };
  for (const line of text.split("\n")) {
    if (line.startsWith("## ")) { flush(); out.push(<h3 key={out.length}>{inline(line.slice(3))}</h3>); }
    else if (line.startsWith("- ")) { if (para.length) flush(); list.push(line.slice(2)); }
    else if (!line.trim()) flush();
    else { if (list.length) flush(); para.push(line); }
  }
  flush();
  return <div className="rich-text">{out}</div>;
}
