"use client";
import { useState } from "react";
export function BusinessCardActions({ url, locale }: { url: string; locale: "fa" | "en" }) {
  const [message, setMessage] = useState("");
  const fa = locale === "fa";
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage(fa ? "لینک کپی شد" : "Link copied");
    } catch { setMessage(fa ? "کپی انجام نشد؛ از نوار آدرس استفاده کنید." : "Copy unavailable. Please copy the address from your browser."); }
  }
  return <div className="bc-actions"><button type="button" onClick={copy}>{fa ? "کپی لینک" : "Copy link"}</button><button type="button" onClick={() => window.print()}>{fa ? "چاپ کارت و QR" : "Print card and QR"}</button><span role="status">{message}</span></div>;
}

