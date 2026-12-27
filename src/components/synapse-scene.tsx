"use client";
import { useEffect, useRef, useState } from "react";

const items = [["سئو", "SEO"], ["اتوماسیون و هوشمندسازی", "Automation & AI"], ["طراحی سایت", "Web design"], ["ربات تلگرام", "Telegram bots"], ["ویدیو تبلیغاتی", "Promo videos"], ["ساخت لوگو", "Logo design"]];

// A 3D "synaptic web": service nodes linked to a core, with signals travelling between them.
export function SynapseScene({ locale }: { locale: "fa" | "en" }) {
  const box = useRef<HTMLDivElement>(null);
  const selected = useRef(-1);
  const [active, setActive] = useState(-1);
  const fa = locale === "fa";

  useEffect(() => {
    const host = box.current;
    if (!host) return;
    let stop = () => {}, cancelled = false;
    const start = async () => {
      const THREE = await import("three");
      if (cancelled) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
      host.appendChild(renderer.domElement);
      const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50), web = new THREE.Group();
      camera.position.z = 7.2; scene.add(web);
      const line = (pts: InstanceType<typeof THREE.Vector3>[], color: number, opacity: number) => web.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: true, opacity })));
      const cloud = Array.from({ length: 90 }, (_, i) => { const y = 1 - (i / 89) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(2.6); });
      const links = cloud.flatMap((p, i) => cloud.slice(i + 1).filter((q) => p.distanceTo(q) < 0.95).flatMap((q) => [p, q]));
      line(links, 0x4fdca4, 0.22);
      web.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(cloud), new THREE.PointsMaterial({ color: 0x9ff3cf, size: 0.05 })));
      const ball = (r: number, color: number) => new THREE.Mesh(new THREE.SphereGeometry(r, 20, 20), new THREE.MeshBasicMaterial({ color }));
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 1), new THREE.MeshBasicMaterial({ color: 0xf0bd52, wireframe: true }));
      web.add(core, ball(0.32, 0xf0bd52));
      const nodes = items.map((_, i) => { const a = (i / items.length) * Math.PI * 2, n = ball(0.19, 0xf0bd52); n.position.set(Math.cos(a) * 2.2, i % 2 ? 1 : -1, Math.sin(a) * 2.2); web.add(n); return n; });
      line(nodes.flatMap((n) => [new THREE.Vector3(), n.position]), 0xf0bd52, 0.55);
      const pulses = nodes.map(() => { const d = ball(0.07, 0xffffff); web.add(d); return d; });
      const size = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.position.z = w < h * 1.2 ? 8.6 : 7.2; camera.updateProjectionMatrix(); };
      size();
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let frame = 0, visible = true, drag = 0, lastX: number | null = null;
      const draw = (t: number) => {
        const s = t / 1000, pick = selected.current;
        web.rotation.y = (still ? 0.4 : s * 0.18) + drag; web.rotation.x = 0.18; core.rotation.y = -s * 0.6;
        nodes.forEach((n, i) => { n.scale.setScalar(i === pick ? 1.9 : 1); pulses[i].position.copy(n.position).multiplyScalar(still ? 0.5 : (s * (i === pick ? 1.4 : 0.45) + i / 6) % 1); });
        renderer.render(scene, camera);
      };
      const loop = (t: number) => { draw(t); if (visible && !still) frame = requestAnimationFrame(loop); };
      const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(frame); if (visible) frame = requestAnimationFrame(loop); });
      seen.observe(host);
      const down = (e: PointerEvent) => { lastX = e.clientX; };
      const move = (e: PointerEvent) => { if (lastX === null) return; drag += (e.clientX - lastX) * 0.008; lastX = e.clientX; if (still) draw(performance.now()); };
      const up = () => { lastX = null; };
      host.addEventListener("pointerdown", down); window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up); window.addEventListener("resize", size);
      stop = () => {
        cancelAnimationFrame(frame); seen.disconnect();
        host.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); window.removeEventListener("resize", size);
        scene.traverse((o) => { const m = o as InstanceType<typeof THREE.Mesh>; m.geometry?.dispose(); (m.material as InstanceType<typeof THREE.Material> | undefined)?.dispose(); });
        renderer.dispose(); renderer.domElement.remove();
      };
    };
    // Load three.js only when the section is close to the screen.
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); start(); } }, { rootMargin: "200px" });
    near.observe(host);
    return () => { cancelled = true; near.disconnect(); stop(); };
  }, []);

  return <section className="ab-web">
    <h2>{fa ? "یک شبکه‌ی متصل برای کسب‌وکار شما" : "One connected web for your business"}</h2>
    <p>{fa ? "مثل سیناپس‌ها، خدمات ما به هم وصل‌اند. برای چرخاندن بکشید و یک خدمت را انتخاب کنید." : "Like synapses, our services connect. Drag to rotate and pick a service."}</p>
    <div ref={box} className="ab-canvas" role="img" aria-label={fa ? "شبکه سه‌بعدی خدمات Synaptic Web" : "3D network of Synaptic Web services"} />
    <ul>{items.map((x, i) => <li key={x[1]}><button type="button" aria-pressed={active === i} onClick={() => { const next = active === i ? -1 : i; selected.current = next; setActive(next); }}>{x[fa ? 0 : 1]}</button></li>)}</ul>
  </section>;
}
