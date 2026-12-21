"use client";
import { useEffect, useState } from "react";
import type { PublicContent } from "@/lib/cms";
const empty: PublicContent = { entries: [], hidden: [] };
export function useCmsContent(enabled = true, initial: PublicContent = empty) {
  const [content, setContent] = useState<PublicContent>(initial);
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    fetch("/api/content", { signal: controller.signal, cache: "no-store" })
      .then(r => r.ok ? r.json() : empty).then(setContent).catch(() => {});
    return () => controller.abort();
  }, [enabled]);
  return content;
}
