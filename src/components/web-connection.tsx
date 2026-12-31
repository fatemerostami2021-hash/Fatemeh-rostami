"use client";
import { useEffect, useRef } from "react";

// A moving 3D mesh connects the portfolio and services sections.
export function WebConnection() {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = host.current, surface = canvas.current;
    if (!element || !surface) return;
    if (matchMedia("(max-width: 760px)").matches) return;
    let cancelled = false, started = false;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup = () => {};
    const start = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || preference.matches || document.hidden || started) return;
      started = true;
      start.disconnect();
      try {
        const [THREE, { gsap }, { ScrollTrigger }] = await Promise.all([
          import("three"), import("gsap"), import("gsap/ScrollTrigger")
        ]);
        if (cancelled) return;
        const renderer = new THREE.WebGLRenderer({ canvas: surface, alpha: true, antialias: true, powerPreference: "low-power" });
        gsap.registerPlugin(ScrollTrigger);
        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-6, 6, 1, -1, .1, 50);
        camera.position.z = 8;
        const group = new THREE.Group();
        scene.add(group);
        const cols = 42, rows = 5, count = cols * rows;
        const positions = new Float32Array(count * 3);
        const indices: number[] = [];
        for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          if (x + 1 < cols) indices.push(i, i + 1);
          if (y + 1 < rows) indices.push(i, i + cols);
          if (x + 1 < cols && y + 1 < rows) indices.push(i, i + cols + 1);
        }
        const geometry = new THREE.BufferGeometry();
        const position = new THREE.BufferAttribute(positions, 3);
        geometry.setAttribute("position", position);
        geometry.setIndex(indices);
        const lines = new THREE.LineBasicMaterial({ color: 0xe9b663, transparent: true, opacity: .7 });
        const dots = new THREE.PointsMaterial({ color: 0xffd995, size: .035, transparent: true, opacity: .95 });
        group.add(new THREE.LineSegments(geometry, lines), new THREE.Points(geometry, dots));
        const reduced = matchMedia("(prefers-reduced-motion: reduce)");
        let visible = true;
        const draw = (time: number) => {
          for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
            const i = (y * cols + x) * 3, u = x / (cols - 1), v = y / (rows - 1);
            positions[i] = (u - .5) * 11.6;
            positions[i + 1] = (v - .5) * .85 + Math.sin(u * 8 + time * .0012 + v * 1.8) * .24;
            positions[i + 2] = Math.cos(u * 7 + time * .001 + v * 2) * .35;
          }
          position.needsUpdate = true;
          renderer.render(scene, camera);
        };
        const resize = () => {
          const w = surface.clientWidth, h = surface.clientHeight;
          if (!w || !h) return;
          renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
          renderer.setSize(w, h, false);
          const half = Math.max(.85, 6 * h / w);
          camera.left = -6; camera.right = 6; camera.top = half; camera.bottom = -half;
          camera.updateProjectionMatrix(); draw(0);
        };
        const update = () => {
          renderer.setAnimationLoop(visible && !document.hidden && !reduced.matches ? draw : null);
          if (reduced.matches) draw(0);
        };
        const motion = gsap.context(() => {
          if (!reduced.matches) gsap.fromTo(group.rotation, { x: -.2, y: -.12 }, {
            x: .25, y: .12, ease: "none",
            scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: true }
          });
        }, element);
        const size = new ResizeObserver(resize);
        const visibility = new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); });
        size.observe(surface); visibility.observe(surface);
        reduced.addEventListener("change", update);
        document.addEventListener("visibilitychange", update);
        resize(); update();
        element.classList.add("connection-ready");
        cleanup = () => {
          size.disconnect(); visibility.disconnect(); motion.revert();
          reduced.removeEventListener("change", update);
          document.removeEventListener("visibilitychange", update);
          renderer.setAnimationLoop(null); geometry.dispose(); lines.dispose(); dots.dispose(); renderer.dispose();
        };
      } catch {
        // Keep the static SVG visible when WebGL is unavailable.
      }
    }, { rootMargin: "150px" });
    const retry = () => { if (!started && !preference.matches && !document.hidden) start.observe(element); };
    preference.addEventListener("change", retry);
    document.addEventListener("visibilitychange", retry);
    start.observe(element);
    return () => { cancelled = true; start.disconnect(); cleanup(); preference.removeEventListener("change", retry); document.removeEventListener("visibilitychange", retry); };
  }, []);
  return <div ref={host} className="web-connection" aria-hidden="true">
    <svg className="connection-fallback" viewBox="0 0 600 90" preserveAspectRatio="none" fill="none">
      <path d="M0 50 Q75 0 150 40 T300 45 T450 30 T600 40 M0 62 Q75 12 150 52 T300 57 T450 42 T600 52 M0 74 Q75 24 150 64 T300 69 T450 54 T600 64" />
    </svg>
    <canvas ref={canvas} />
  </div>;
}
