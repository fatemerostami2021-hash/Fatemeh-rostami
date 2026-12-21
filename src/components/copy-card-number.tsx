"use client";
import { useState } from "react";
export function CopyCardNumber({ number, locale }: { number: string; locale: "fa" | "en" }) {
  const [status, setStatus] = useState("");
  const fa = locale === "fa";
  async function copy() {
    try { await navigator.clipboard.writeText(number); setStatus(fa ? "کپی شد" : "Copied"); }
    catch { setStatus(fa ? "کپی ممکن نشد؛ شماره را انتخاب کنید." : "Please select and copy the number."); }
  }
  return <div className="bc-actions"><button type="button" onClick={copy}>{fa ? "کپی شماره" : "Copy number"}</button><span role="status">{status}</span></div>;
}
