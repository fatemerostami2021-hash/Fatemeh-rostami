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
              element.closest("header, nav, dialog, .admin-shell")) return;
          const card = element.matches(".showcase-grid > li, .seo-evidence-deck");
          const scene = gsap.context(() => {
            gsap.fromTo(element,
              { y: mobile ? 8 : card ? 18 : 12, ...(card ? { rotationX: mobile ? 2 : 5 } : {}) },
              {
                y: 0, ...(card ? { rotationX: 0 } : {}),
                ease: "none",
                scrollTrigger: {
                  trigger: element,
                  start: "top 98%",
                  end: "top 74%",
                  scrub: 0.45,
                  invalidateOnRefresh: true
                }
              }
            );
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
