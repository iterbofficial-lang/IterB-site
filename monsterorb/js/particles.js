(() => {
  const canvas = document.getElementById("orb-canvas");
  if (!canvas) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const ctx = canvas.getContext("2d");
  const colors = ["#ff6b4a", "#4eb6ff", "#6dce6a", "#ffd45a", "#8fd0ff", "#e2b34a"];
  let particles = [];
  let width = 0;
  let height = 0;
  let raf = 0;
  let running = true;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.floor(Math.min(70, width / 18));
    particles = Array.from({ length: count }, () => spawn(true));
  }

  function spawn(randomY) {
    const size = 1.5 + Math.random() * 3.5;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 20,
      r: size,
      vy: -0.15 - Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.35,
      a: 0.25 + Math.random() * 0.55,
      color: colors[(Math.random() * colors.length) | 0],
      pulse: Math.random() * Math.PI * 2,
    };
  }

  function tick() {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.pulse += 0.02;
      p.x += p.vx + Math.sin(p.pulse) * 0.15;
      p.y += p.vy;
      if (p.y < -20 || p.x < -30 || p.x > width + 30) {
        Object.assign(p, spawn(false));
      }

      const glow = p.r * (1.6 + Math.sin(p.pulse) * 0.35);
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glow);
      grad.addColorStop(0, p.color);
      grad.addColorStop(1, "transparent");
      ctx.globalAlpha = p.a;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, glow, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(tick);
  }

  const io = new IntersectionObserver(
    ([entry]) => {
      running = entry.isIntersecting;
      if (running) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
      }
    },
    { threshold: 0.05 }
  );

  io.observe(canvas);
  window.addEventListener("resize", resize, { passive: true });
  resize();
  raf = requestAnimationFrame(tick);
})();
