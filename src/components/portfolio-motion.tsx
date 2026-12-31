"use client";

import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function PortfolioMotion() {
  const pathname = usePathname();

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        smoothWheel: true,
        syncTouch: false,
        anchors: { offset: -80 },
        stopInertiaOnNavigate: true,
        prevent: node => !!node.closest("dialog, .mega, .admin-shell, textarea, [data-lenis-prevent]")
      });
      const updateScroll = () => ScrollTrigger.update();
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", updateScroll);
      gsap.ticker.add(tick);
      const scenes = new Map<Element, gsap.Context>();
      const mobile = window.matchMedia("(max-width: 760px)").matches;
      let frame = 0;

      function scan() {
        const elements = document.querySelectorAll(
          "main :is(h1,h2,h3,p), .showcase-grid > li, .seo-stage-copy, .seo-evidence-deck"
        );
        const present = new Set(elements);
        for (const [element, scene] of scenes) {
          if (!present.has(element)) {
            scene.revert();
            scenes.delete(element);
          }
        }
        elements.forEach(element => {
          if (scenes.has(element) || !element.getClientRects().length ||
              element.closest("header, nav, dialog, .admin-shell, article.article")) return;
          const card = element.matches(".showcase-grid > li, .seo-evidence-deck");
          const scene = gsap.context(() => {
            const direction = getComputedStyle(element).direction === "rtl" ? 1 : -1;
            const reveal = gsap.fromTo(element,
              { y: card ? (mobile ? 32 : 56) : mobile ? 10 : 14, x: card ? direction * (mobile ? 4 : 12) : 0,
                opacity: card ? 0.25 : 0.72, ...(card ? { rotationX: mobile ? 6 : 12, scale: 0.92 } : {}) },
              { y: 0, x: 0, opacity: 1, ...(card ? { rotationX: 0, scale: 1 } : {}),
                duration: card ? (mobile ? 0.55 : 0.75) : mobile ? 0.42 : 0.6, ease: card ? "back.out(1.3)" : "power2.out",
                // Cards in one row arrive one after another.
                delay: card && !mobile ? (Array.prototype.indexOf.call(element.parentElement?.children ?? [], element) % 4) * 0.09 : 0,
                paused: true }
            );
            ScrollTrigger.create({
              trigger: element,
              start: "top 88%",
              end: "bottom top",
              onEnter: () => reveal.play(),
              onEnterBack: () => reveal.play(),
              onLeave: () => reveal.reverse(),
              onLeaveBack: () => reveal.reverse(),
              invalidateOnRefresh: true
            });
          });
          scenes.set(element, scene);
        });
      }

      function scheduleScan() {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(scan);
      }

      const observer = new MutationObserver(scheduleScan);
      observer.observe(document.body, { childList: true, subtree: true });
      scheduleScan();

      const wave = (event: Event) => {
        if (!(event.target instanceof Element)) return;
        const link = event.target.closest(".topbar nav a");
        if (!link) return;
        if (event instanceof MouseEvent && event.type === "pointerover" &&
            event.relatedTarget instanceof Node && link.contains(event.relatedTarget)) return;
        const parts = link.querySelectorAll(".wave-part");
        if (!parts.length) return;
        gsap.killTweensOf(parts);
        gsap.timeline({ defaults: { overwrite: "auto" } })
          .to(parts, {
            y: (i: number) => i % 2 ? -5 : 5,
            rotation: (i: number) => i % 2 ? -7 : 7,
            duration: 0.18, stagger: 0.018, ease: "power1.out"
          })
          .to(parts, { y: 0, rotation: 0, duration: 0.3, stagger: 0.012, ease: "back.out(1.7)" }, "-=0.08");
      };
      document.addEventListener("pointerover", wave);
      document.addEventListener("pointerdown", wave);
      document.addEventListener("focusin", wave);

      return () => {
        gsap.ticker.remove(tick);
        lenis.off("scroll", updateScroll);
        lenis.destroy();
        observer.disconnect();
        cancelAnimationFrame(frame);
        document.removeEventListener("pointerover", wave);
        document.removeEventListener("pointerdown", wave);
        document.removeEventListener("focusin", wave);
        const parts = document.querySelectorAll(".topbar nav .wave-part");
        gsap.killTweensOf(parts);
        gsap.set(parts, { clearProps: "transform" });
        scenes.forEach(scene => scene.revert());
      };
    });
    return () => media.revert();
  }, { dependencies: [pathname], revertOnUpdate: true });

  return null;
}
