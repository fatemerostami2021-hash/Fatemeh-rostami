"use client";
import { useEffect, useRef } from "react";

export function Words({ text }: { text: string }) {
  return <>{text.split(" ").map((word, i) => <span key={i}><span className="word">{word}</span>{" "}</span>)}</>;
}

// The original rotating network, rendered behind the service content.
export function ScrollFX() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    if (matchMedia("(max-width: 760px)").matches) return;
    let cancelled = false, started = false;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose = () => {};
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || preference.matches || document.hidden || started) return;
      started = true;
      observer.disconnect();
      try {
        const THREE = await import("three");
        if (cancelled) return;
        const renderer = new THREE.WebGLRenderer({ canvas: el, alpha: true, antialias: true });
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, 1, .1, 100);
        camera.position.z = 7;
        const geometry = new THREE.IcosahedronGeometry(3, 2);
        const lines = new THREE.MeshBasicMaterial({ color: 0xe9b663, wireframe: true, transparent: true, opacity: .48 });
        const dots = new THREE.PointsMaterial({ color: 0xffdb91, size: .045, transparent: true, opacity: .85 });
        const globe = new THREE.Group();
        globe.add(new THREE.Mesh(geometry, lines), new THREE.Points(geometry, dots));
        scene.add(globe);
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        let visible = true;
        const render = (time: number) => {
          globe.rotation.set(.18, time * .00015, -.08);
          renderer.render(scene, camera);
        };
        const resize = () => {
          const w = el.clientWidth, h = el.clientHeight;
          if (!w || !h) return;
          renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          render(0);
        };
        const update = () => {
          renderer.setAnimationLoop(visible && !motion.matches && !document.hidden ? render : null);
          if (motion.matches) render(0);
        };
        const visibility = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); });
        const size = new ResizeObserver(resize);
        visibility.observe(el); size.observe(el);
        motion.addEventListener("change", update);
        document.addEventListener("visibilitychange", update);
        resize(); update();
        el.classList.add("network-ready");
        dispose = () => {
          visibility.disconnect(); size.disconnect();
          motion.removeEventListener("change", update);
          document.removeEventListener("visibilitychange", update);
          renderer.setAnimationLoop(null);
          geometry.dispose(); lines.dispose(); dots.dispose(); renderer.dispose();
        };
      } catch {
        // The CSS background remains available when WebGL is unavailable.
      }
    }, { rootMargin: "150px" });
    observer.observe(el);
    return () => { cancelled = true; observer.disconnect(); dispose(); };
  }, []);
  return <canvas ref={canvas} className="services-network" aria-hidden="true" />;
}
