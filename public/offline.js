// Synapse explosion: linked dots burst from the centre, then keep drifting.
(() => {
  const c = document.getElementById("fx"), x = c.getContext("2d");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const size = () => { c.width = innerWidth; c.height = innerHeight; };
  size(); addEventListener("resize", size);
  const dots = Array.from({ length: 80 }, (_, i) => { const a = i * 2.39996, v = 3 + Math.random() * 9; return { x: innerWidth / 2, y: innerHeight * 0.4, vx: Math.cos(a) * v, vy: Math.sin(a) * v }; });
  const draw = () => {
    x.clearRect(0, 0, c.width, c.height);
    for (const d of dots) {
      d.x += d.vx; d.y += d.vy;
      if (Math.hypot(d.vx, d.vy) > 0.35) { d.vx *= 0.96; d.vy *= 0.96; }
      if (d.x < 0 || d.x > c.width) d.vx *= -1;
      if (d.y < 0 || d.y > c.height) d.vy *= -1;
    }
    for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
      const a = dots[i], b = dots[j], n = Math.hypot(a.x - b.x, a.y - b.y);
      if (n < 110) { x.strokeStyle = `rgba(79,220,164,${0.45 * (1 - n / 110)})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
    }
    x.fillStyle = "#f0bd52";
    for (const d of dots) { x.beginPath(); x.arc(d.x, d.y, 2.4, 0, 7); x.fill(); }
    requestAnimationFrame(draw);
  };
  draw();
})();
