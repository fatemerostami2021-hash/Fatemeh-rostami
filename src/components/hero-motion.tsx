"use client";

import { useEffect, useRef, useState } from "react";

/** Decorative, progressively enhanced hero artwork. All controls remain outside this layer. */
export function HeroMotion() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [webgl, setWebgl] = useState(false);

  useEffect(() => {
    const host = root.current, surface = canvas.current;
    if (!host || !surface) return;
    if (matchMedia("(max-width: 760px)").matches) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false, started = false, visible = false;
    let cleanup = () => {};
    let pause = () => {};

    const start = async () => {
      if (started || disposed || reduced.matches) return;
      started = true;
      try {
        const [{ gsap }, THREE] = await Promise.all([import("gsap"), import("three")]);
        if (disposed || reduced.matches) return;
        const motion = gsap.context(() => {
          gsap.fromTo(".hero-motion-chip",
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: .7, stagger: .09, ease: "power2.out" });
        }, host);
        const floats = gsap.to(host.querySelectorAll(".hero-motion-chip"), {
          y: (i: number) => i % 2 ? 5 : -5, rotation: (i: number) => i % 2 ? 2 : -2,
          duration: 2.8, stagger: { each: .28 }, repeat: -1, yoyo: true, ease: "sine.inOut", delay: .8
        });
        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({ canvas: surface, alpha: true, antialias: true, powerPreference: "low-power" });
        } catch {
          cleanup = () => { floats.kill(); motion.revert(); };
          pause = () => { floats.paused(!visible || document.hidden || reduced.matches); };
          pause();
          return;
        }
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, 1, .1, 50);
        camera.position.z = 4;
        const model = new THREE.Group();
        const shape = new THREE.IcosahedronGeometry(.83, 1);
        const edges = new THREE.EdgesGeometry(shape);
        const line = new THREE.LineBasicMaterial({ color: 0xf0c890, transparent: true, opacity: .9 });
        const core = new THREE.MeshStandardMaterial({ color: 0x438d68, metalness: .48, roughness: .28, transparent: true, opacity: .64 });
        model.add(new THREE.Mesh(shape, core), new THREE.LineSegments(edges, line));
        const ringGeo = new THREE.TorusGeometry(1.02, .014, 8, 64);
        const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xf0c890, transparent: true, opacity: .8 });
        const ring = new THREE.Mesh(ringGeo, ringMaterial);
        ring.rotation.x = Math.PI / 2.7;
        model.add(ring);
        scene.add(model, new THREE.AmbientLight(0xffe6bd, 2));
        const light = new THREE.DirectionalLight(0xffcf87, 3);
        light.position.set(3, 4, 5);
        scene.add(light);
        renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
        const resize = () => {
          const w = surface.clientWidth, h = surface.clientHeight;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.render(scene, camera);
        };
        const observer = new ResizeObserver(resize);
        observer.observe(surface);
        resize();
        const spin = gsap.to(model.rotation, { x: Math.PI * 2, y: Math.PI * 2, duration: 22, ease: "none", repeat: -1 });
        let lastFrame = 0;
        const tick = (time: number) => {
          if (time - lastFrame < 1 / 30) return;
          lastFrame = time; renderer.render(scene, camera);
        };
        let ticking = false;
        pause = () => {
          const run = visible && !document.hidden && !reduced.matches;
          spin.paused(!run); floats.paused(!run);
          if (run && !ticking) { gsap.ticker.add(tick); ticking = true; }
          if (!run && ticking) { gsap.ticker.remove(tick); ticking = false; }
        };
        cleanup = () => {
          if (ticking) gsap.ticker.remove(tick);
          spin.kill(); floats.kill(); motion.revert(); observer.disconnect();
          shape.dispose(); edges.dispose(); line.dispose(); core.dispose(); ringGeo.dispose(); ringMaterial.dispose(); renderer.dispose();
        };
        if (disposed) { cleanup(); return; }
        setWebgl(true);
        pause();
      } catch {
        // The CSS artwork remains available when WebGL or a dynamic import is unavailable.
      }
    };
    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      if (started || idle !== undefined || timer !== undefined) return;
      const run = () => { idle = undefined; timer = undefined; if (visible && !disposed) void start(); };
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(run, { timeout: 3500 });
      else timer = setTimeout(run, 1200);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      pause();
    }, { rootMargin: "80px" });
    observer.observe(host);
    const visibility = () => pause();
    const preference = () => {
      if (reduced.matches) {
        cleanup(); cleanup = () => {}; pause = () => {}; started = false; setWebgl(false);
      } else if (visible) void start();
    };
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", preference);
    return () => {
      disposed = true; observer.disconnect(); cleanup();
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) clearTimeout(timer);
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", preference);
    };
  }, []);

  return <div ref={root} className={"hero-motion" + (webgl ? " has-webgl" : "")} aria-hidden="true">
    <svg className="hero-trajectory" viewBox="0 0 600 360" preserveAspectRatio="none">
      <ellipse cx="300" cy="180" rx="286" ry="145" transform="rotate(-9 300 180)" />
      <ellipse cx="300" cy="180" rx="290" ry="155" transform="rotate(10 300 180)" />
    </svg>
    <div className="hero-webgl">
      <span className="hero-geometry-fallback">◇</span>
      <canvas ref={canvas}/>
    </div>
    <div className="hero-motion-chip hero-chip-react"><b>⚛</b> React</div>
    <div className="hero-motion-chip hero-chip-next"><b>N</b> Next.js</div>
    <div className="hero-motion-chip hero-chip-db"><b>▤</b> PostgreSQL</div>
  </div>;
}
