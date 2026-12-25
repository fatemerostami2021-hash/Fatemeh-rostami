"use client";
import { useEffect } from "react";
import { Playfair_Display } from "next/font/google";
import "./enhance.css";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-playfair", display: "swap" });
const below = (el: Element) => el.getBoundingClientRect().top > innerHeight * 0.92 && !el.closest("dialog");

export function EnhanceFX() {
  useEffect(() => {
    document.documentElement.classList.add(playfair.variable);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dead = false;
    const cleanups: (() => void)[] = [];
    const timer = setTimeout(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        // A quiet 3D GSAP orbit around the Synaptic Web mark.
        const logo = document.querySelector<HTMLElement>(".topbar .brand-logo");
        if (logo) {
          const rings = gsap.utils.toArray<HTMLElement>(".brand-orbit-ring", logo);
          rings.forEach((ring, index) => {
            gsap.set(ring, { transformPerspective: 180, rotationX: index === 0 ? 66 : 52, rotationY: index === 0 ? 14 : -22, rotation: index === 0 ? -18 : 42, transformOrigin: "50% 50%" });
            gsap.to(ring, { rotation: "+=360", duration: index === 0 ? 18 : 24, repeat: -1, ease: "none" });
          });
          gsap.to(".brand-orbit-symbol", { scale: 1.16, opacity: 0.72, duration: 1.7, repeat: -1, yoyo: true, stagger: 0.45, ease: "sine.inOut" });
        }
        // Text reveal on scroll (no DOM mutation, safe for Persian letter joining)
        gsap.utils.toArray<HTMLElement>("main h1:not([data-type]), main h2:not([data-type]):not(.sr-only), .art-lead").filter(below).forEach(el =>
          gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)", y: 28, opacity: 0 }, { clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1, duration: 0.9, ease: "power3.out", onComplete: () => { gsap.set(el, { clearProps: "clipPath" }); }, scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
        // 3D card entrance
        const cards = gsap.utils.toArray<HTMLElement>(".art-grid li, .tier, .showcase-side").filter(below);
        if (cards.length) ScrollTrigger.batch(cards, { start: "top 90%", once: true, onEnter: b => gsap.from(b, { rotationX: -22, y: 44, opacity: 0, transformPerspective: 900, transformOrigin: "50% 100%", duration: 0.9, stagger: 0.12, ease: "power3.out" }) });
        gsap.utils.toArray<HTMLElement>(".showcase-hero img").forEach(img => gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } }));
      });
      cleanups.push(() => ctx.revert());

      // Three.js network background behind the hero
      const hero = document.querySelector<HTMLElement>(".hero");
      if (!hero) return;
      const THREE = await import("three");
      if (dead) return;
      const canvas = document.createElement("canvas");
      canvas.className = "net-canvas"; canvas.setAttribute("aria-hidden", "true");
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch { return; }
      hero.prepend(canvas);
      const small = innerWidth < 760, N = small ? 34 : 64, LINK = small ? 110 : 150;
      const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
      cam.position.z = 5;
      let W = 1, H = 1;
      const pos = new Float32Array(N * 3), vel = Array.from({ length: N }, () => [(Math.random() - 0.5) * 0.35, (Math.random() - 0.5) * 0.35]);
      const pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const pm = new THREE.PointsMaterial({ size: 6, sizeAttenuation: false, transparent: true, opacity: 0.9 });
      const maxSeg = (N * (N - 1)) / 2, lpos = new Float32Array(maxSeg * 6);
      const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.BufferAttribute(lpos, 3)); lg.setDrawRange(0, 0);
      const lm = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.35 });
      const group = new THREE.Group(); group.add(new THREE.Points(pg, pm), new THREE.LineSegments(lg, lm)); scene.add(group);
      const theme = () => { const light = document.documentElement.dataset.theme !== "dark"; pm.color.set(light ? 0xc3943a : 0xe9bf69); lm.color.set(light ? 0x0f5a3f : 0xe9bf69); lm.opacity = light ? 0.36 : 0.24; };
      theme();
      const mo = new MutationObserver(theme); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      const resize = () => {
        W = canvas.clientWidth || 1; H = canvas.clientHeight || 1;
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); renderer.setSize(W, H, false);
        cam.left = -W / 2; cam.right = W / 2; cam.top = H / 2; cam.bottom = -H / 2; cam.updateProjectionMatrix();
        for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * W; pos[i * 3 + 1] = (Math.random() - 0.5) * H; }
      };
      const ro = new ResizeObserver(resize); ro.observe(canvas); resize();
      let mx = 0, my = 0;
      const move = (e: PointerEvent) => { mx = (e.clientX / innerWidth - 0.5) * 24; my = (e.clientY / innerHeight - 0.5) * -24; };
      hero.addEventListener("pointermove", move);
      const frame = () => {
        let s = 0;
        for (let i = 0; i < N; i++) {
          pos[i * 3] += vel[i][0]; pos[i * 3 + 1] += vel[i][1];
          if (Math.abs(pos[i * 3]) > W / 2) vel[i][0] *= -1; if (Math.abs(pos[i * 3 + 1]) > H / 2) vel[i][1] *= -1;
        }
        for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
          const dx = pos[i * 3] - pos[j * 3], dy = pos[i * 3 + 1] - pos[j * 3 + 1];
          if (dx * dx + dy * dy < LINK * LINK) { lpos.set([pos[i * 3], pos[i * 3 + 1], 0, pos[j * 3], pos[j * 3 + 1], 0], s * 6); s++; }
        }
        pg.attributes.position.needsUpdate = true; lg.attributes.position.needsUpdate = true; lg.setDrawRange(0, s * 2);
        group.position.x += (mx - group.position.x) * 0.05; group.position.y += (my - group.position.y) * 0.05;
        renderer.render(scene, cam);
      };
      const io = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null)); io.observe(hero);
      cleanups.push(() => { io.disconnect(); ro.disconnect(); mo.disconnect(); hero.removeEventListener("pointermove", move); renderer.setAnimationLoop(null); pg.dispose(); lg.dispose(); pm.dispose(); lm.dispose(); renderer.dispose(); canvas.remove(); });
    }, 700);
    return () => { dead = true; clearTimeout(timer); cleanups.forEach(f => f()); };
  }, []);
  return null;
}
