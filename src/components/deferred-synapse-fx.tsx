"use client";

import { useEffect, useState } from "react";

type Locale = "fa" | "en";

export function DeferredSynapseFx({ locale }: { locale: Locale }) {
  const [Effect, setEffect] = useState<React.ComponentType<{ locale: Locale }> | null>(null);

  useEffect(() => {
    let active = true;
    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      void import("./synapse-fx").then((module) => {
        if (active) setEffect(() => module.SynapseFx);
      }).catch(() => {});
    };
    const run = () => {
      idle = undefined;
      timer = undefined;
      load();
    };
    const onInteraction = () => load();
    window.addEventListener("pointerdown", onInteraction, { once: true, passive: true });
    window.addEventListener("keydown", onInteraction, { once: true, passive: true });
    if ("requestIdleCallback" in window) idle = window.requestIdleCallback(run, { timeout: 10000 });
    else timer = setTimeout(run, 10000);
    return () => {
      active = false;
      window.removeEventListener("pointerdown", onInteraction);
      window.removeEventListener("keydown", onInteraction);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) clearTimeout(timer);
    };
  }, []);

  return Effect ? <Effect locale={locale} /> : null;
}
