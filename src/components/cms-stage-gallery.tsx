"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";

export function CmsStageGallery({ images, locale, title }: { images: string[]; locale: "fa" | "en"; title: string }) {
  const fa = locale === "fa", dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const files = [...new Set(images.filter(Boolean))];
  if (!files.length) return null;
  const move = (n: number) => setIndex(i => (i + n + files.length) % files.length);
  return <div className="seo-evidence-deck">
    {files.map((src, i) => <button key={src} type="button" className={"seo-evidence-card" + (i === 0 ? " featured" : "")}
      onClick={() => { setIndex(i); dialog.current?.showModal(); }} aria-label={(fa ? "بزرگ‌نمایی تصویر " : "Enlarge image ") + (i + 1)}>
      <Image src={src} alt="" width={1000} height={600}/><span><b>{title} · {i + 1}</b><span><ZoomIn size={16}/> {fa ? "بزرگ‌نمایی" : "Enlarge"}</span></span>
    </button>)}
    <dialog ref={dialog} className="seo-image-viewer" aria-label={fa ? "نمایش تصویر" : "Image viewer"}
      onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      <div className="seo-viewer-head"><b>{title}</b><button type="button" onClick={() => dialog.current?.close()} aria-label={fa ? "بستن" : "Close"}><X size={20}/></button></div>
      <Image src={files[index]} alt={title} width={1280} height={800}/>
      <div className="seo-viewer-nav"><button type="button" onClick={() => move(-1)}><ChevronLeft size={18}/>{fa ? "قبلی" : "Previous"}</button>
        <span dir="ltr">{index + 1} / {files.length}</span><button type="button" onClick={() => move(1)}>{fa ? "بعدی" : "Next"}<ChevronRight size={18}/></button></div>
    </dialog>
  </div>;
}
