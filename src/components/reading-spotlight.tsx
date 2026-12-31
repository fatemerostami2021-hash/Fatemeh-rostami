"use client";
import { useEffect } from "react";

// Text below the reading line stays dim and lights up as the reader scrolls.
export function ReadingSpotlight() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const article = document.querySelector("article.article");
    if (!article) return;
    const blocks = Array.from(article.querySelectorAll<HTMLElement>("p, h2, h3, li, blockquote"))
      .filter(el => !el.closest(".related-articles, .art-keys, .art-meta, form") && !el.querySelector("p, li"));
    blocks.forEach(el => el.classList.add("read-dim"));
    let frame = 0;
    const paint = () => {
      frame = 0;
      const line = window.innerHeight * 0.65;
      // At the end of the page everything must be readable.
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const tops = blocks.map(el => el.getBoundingClientRect().top);
      blocks.forEach((el, i) => el.style.setProperty("--read", `${Math.round(end ? 9999 : line - tops[i])}px`));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      blocks.forEach(el => el.classList.remove("read-dim"));
    };
  }, []);
  return null;
}
