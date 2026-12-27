"use client";
import { useEffect } from "react";

// Keeps each headline line on one row, even where an in-app browser (Instagram) enlarges text.
export function HeadlineFit() {
  useEffect(() => {
    const h1 = document.querySelector<HTMLElement>(".hero h1");
    if (!h1) return;
    const fit = () => {
      h1.classList.remove("fit"); h1.style.removeProperty("--fit");
      if (!matchMedia("(max-width: 760px)").matches) return;
      h1.classList.add("fit");
      let factor = 1;
      for (let i = 0; i < 12 && [...h1.querySelectorAll<HTMLElement>(":scope > span")].some(l => l.scrollWidth > h1.clientWidth); i++) {
        factor *= 0.93; h1.style.setProperty("--fit", String(factor));
      }
    };
    fit(); document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return null;
}
