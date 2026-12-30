import type { ReactNode } from "react";
import "./rich-text.css";

// Safe formatting: builds React elements only, never raw HTML.
// Bare https links are clickable too; the address stops at the first non-ASCII letter.
const TOKEN = /(==.+?==|\*\*.+?\*\*|\[[^\]\n]+\]\(https:\/\/[^\s)]+\)|https:\/\/[A-Za-z0-9\-._~:\/?#@!$&*+,;=%]+[A-Za-z0-9\/#=_\-])/;
const link = (href: string, label: ReactNode, key: number) => <a key={key} href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
function inline(text: string): ReactNode[] {
  return text.split(TOKEN).map((part, i) => {
    if (/^==.+==$/.test(part)) return <mark key={i}>{inline(part.slice(2, -2))}</mark>;
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    const named = /^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/.exec(part);
    if (named) return link(named[2], named[1], i);
    return /^https:\/\//.test(part) ? link(part, <bdi dir="ltr">{part}</bdi>, i) : part;
  });
}
const IMAGE = /^!\[([^\]]*)\]\((\/api\/media\/[0-9a-f-]{36})\)$/;
const VIDEO = /^@\[video\]\((\/api\/recordings\/[0-9a-f-]{36}|https:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)[\w-]{11}\S*)\)$/;
function media(line: string, key: number): ReactNode {
  const image = IMAGE.exec(line);
  if (image) return <figure key={key}><img src={image[2]} alt={image[1]} loading="lazy" />{image[1] && <figcaption>{image[1]}</figcaption>}</figure>;
  const video = VIDEO.exec(line);
  if (!video) return null;
  const id = /(?:v=|shorts\/|youtu\.be\/)([\w-]{11})/.exec(video[1])?.[1];
  return id ? <iframe key={key} src={"https://www.youtube-nocookie.com/embed/" + id} title="video" allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
    : <video key={key} src={video[1]} controls preload="metadata" playsInline />;
}

export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = []; let list: string[] = [], para: string[] = [];
  const flush = () => {
    if (list.length) out.push(<ul key={out.length}>{list.map((x, i) => <li key={i}>{inline(x)}</li>)}</ul>);
    if (para.length) out.push(<p key={out.length}>{inline(para.join("\n"))}</p>);
    list = []; para = [];
  };
  for (const line of text.split("\n")) {
    const block = media(line.trim(), out.length + 1000);
    if (block) { flush(); out.push(block); }
    else if (line.startsWith("## ")) { flush(); out.push(<h3 key={out.length}>{inline(line.slice(3))}</h3>); }
    else if (line.startsWith("- ")) { if (para.length) flush(); list.push(line.slice(2)); }
    else if (!line.trim()) flush();
    else { if (list.length) flush(); para.push(line); }
  }
  flush();
  return <div className="rich-text">{out}</div>;
}
