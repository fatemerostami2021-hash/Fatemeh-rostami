"use client";
import { useEffect, useRef } from "react";

// Split by words only: splitting letters would break Persian letter joining.
export function Words({ text }: { text: string }) {
  return <>{text.split(" ").map((w, i) => <span key={i}><span className="word">{w}</span> </span>)}</>;
}

export function ScrollFX() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dead = false;
    const cleanups: (() => void)[] = [];
    (async () => {
      await new Promise(r => setTimeout(r, 800));
      if (dead) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-type]").forEach(h => gsap.fromTo(h.querySelectorAll(".word"), { opacity: .12, y: 14 }, { opacity: 1, y: 0, stagger: .1, scrollTrigger: { trigger: h, start: "top 90%", end: "top 45%", scrub: true } }));
        gsap.from(".service-grid article", { y: 50, opacity: 0, stagger: .08, scrollTrigger: { trigger: ".service-grid", start: "top 85%" } });
      });
      cleanups.push(() => ctx.revert());
    })();
    const io = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const THREE = await import("three");
      if (dead) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try { renderer = new THREE.WebGLRenderer({ canvas: el, alpha: true, antialias: true }); } catch { return; }
      const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(50, 1, .1, 100);
      camera.position.z = 7;
      const geo = new THREE.IcosahedronGeometry(3, 2);
      const mat = new THREE.MeshBasicMaterial({ color: 0xd8a84e, wireframe: true, transparent: true, opacity: .16 });
      const dotMat = new THREE.PointsMaterial({ color: 0xf8e088, size: .06 });
      const ball = new THREE.Group();
      ball.add(new THREE.Mesh(geo, mat), new THREE.Points(geo, dotMat));
      scene.add(ball);
      const resize = () => {
        const { clientWidth: w, clientHeight: h } = el;
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
        renderer.setSize(w, h, false);
        camera.aspect = w / h; camera.updateProjectionMatrix();
      };
      resize(); addEventListener("resize", resize);
      const see = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? (t) => {
        ball.rotation.set(scrollY * .0007, t * .00015, 0);
        renderer.render(scene, camera);
      } : null));
      see.observe(el);
      cleanups.push(() => { see.disconnect(); removeEventListener("resize", resize); renderer.setAnimationLoop(null); geo.dispose(); mat.dispose(); dotMat.dispose(); renderer.dispose(); });
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => { dead = true; io.disconnect(); cleanups.forEach(f => f()); };
  }, []);
  return <canvas ref={canvas} className="fx-canvas" aria-hidden="true" />;
}
