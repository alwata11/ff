/* ============================================================
   FEKRA — Hero Canvas (Particle Network)  |  Performance-optimized
   ============================================================ */

(function () {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, particles;
  let mouse = { x: null, y: null };

  /* ── Device capability tiers ─────────────────────────────── */
  const isMobile  = window.innerWidth < 768;
  const isLaptop  = !isMobile && window.matchMedia('(max-width: 1440px)').matches;

  /* Particle count: mobile=20, laptop=30, desktop=60 */
  const PARTICLE_N = isMobile ? 20 : (isLaptop ? 30 : 60);
  /* Connection distance: shorter = fewer lines = cheaper O(n²) */
  const MAX_DIST   = isMobile ? 70 : (isLaptop ? 100 : 130);
  const MAX_DIST_SQ = MAX_DIST * MAX_DIST;
  /* FPS cap: laptop runs at 30fps, desktop at 60fps */
  const TARGET_FPS = isLaptop ? 30 : 60;
  const FRAME_MS   = 1000 / TARGET_FPS;

  let lastTime = 0;
  let animId   = null;
  let paused   = false;

  /* ── Resize ──────────────────────────────────────────────── */
  function resize() {
    W = canvas.width  = canvas.parentElement.offsetWidth;
    H = canvas.height = canvas.parentElement.offsetHeight;
  }

  /* ── Particle ────────────────────────────────────────────── */
  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x     = Math.random() * W;
      this.y     = Math.random() * H;
      this.vx    = (Math.random() - 0.5) * 0.28;
      this.vy    = (Math.random() - 0.5) * 0.28;
      this.r     = Math.random() * 1.4 + 0.4;
      this.alpha = Math.random() * 0.38 + 0.12;
      this.color = Math.random() > 0.5 ? '1,166,81' : '1,251,29';
    }
    update() {
      /* Mouse repulsion — skip on mobile/laptop for perf */
      if (!isMobile && !isLaptop && mouse.x !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 8100) {   /* 90px radius */
          const d = Math.sqrt(d2);
          this.x += dx / d * 0.9;
          this.y += dy / d * 0.9;
        }
      }
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
      ctx.fill();
    }
  }

  /* ── Connection lines ────────────────────────────────────── */
  function drawConnections() {
    /* Single solid color instead of createLinearGradient per line — huge win */
    ctx.lineWidth = 0.5;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d2 = dx * dx + dy * dy;
        if (d2 < MAX_DIST_SQ) {
          /* sqrt only for matched pairs (much fewer than total) */
          const alpha = (1 - Math.sqrt(d2) / MAX_DIST) * 0.14;
          ctx.strokeStyle = `rgba(1,166,81,${alpha})`;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  /* ── Animation loop ──────────────────────────────────────── */
  function animate(ts) {
    if (paused) return;
    animId = requestAnimationFrame(animate);

    /* FPS throttle */
    if (ts - lastTime < FRAME_MS) return;
    lastTime = ts;

    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    drawConnections();
  }

  /* ── Pause when tab is hidden ────────────────────────────── */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      paused = true;
      if (animId) { cancelAnimationFrame(animId); animId = null; }
    } else {
      paused = false;
      lastTime = 0;
      animId = requestAnimationFrame(animate);
    }
  });

  /* ── Mouse tracking (desktop only) ──────────────────────── */
  if (!isMobile) {
    document.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }, { passive: true });
    document.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });
  }

  /* ── Debounced resize ────────────────────────────────────── */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      particles.forEach(p => p.reset());
    }, 200);
  }, { passive: true });

  /* ── Init ────────────────────────────────────────────────── */
  resize();
  particles = Array.from({ length: PARTICLE_N }, () => new Particle());
  animId = requestAnimationFrame(animate);
})();
