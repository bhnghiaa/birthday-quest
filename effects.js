// =========================================================================
// HIỆU ỨNG PIXEL: BẦU TRỜI SAO LẤP LÁNH & PHÁO HOA PIXEL
// =========================================================================
window.PixelEffects = (function () {
  const COLORS = ['#ffd166', '#ff5c77', '#4ecdc4', '#fff4d6', '#a29bfe'];
  let canvas = null;
  let ctx = null;
  let particles = [];
  let animRunning = false;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function tickParticles() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(function (p) {
      return p.life > 0;
    });

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.09;
      p.life--;
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }

    if (particles.length > 0) {
      requestAnimationFrame(tickParticles);
    } else {
      animRunning = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function spawnBurst(x, y, count) {
    const total = count || 26;
    for (let i = 0; i < total; i++) {
      const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.4;
      const speed = 1.8 + Math.random() * 4.2;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        size: Math.random() > 0.5 ? 6 : 4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        life: 45 + Math.floor(Math.random() * 25)
      });
    }

    if (!animRunning) {
      animRunning = true;
      requestAnimationFrame(tickParticles);
    }
  }

  return {
    initStarfield: function (containerEl, count) {
      if (!containerEl) return;
      const total = count || 28;
      for (let i = 0; i < total; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.floor(Math.random() * 96 + 2) + '%';
        star.style.top = Math.floor(Math.random() * 96 + 2) + '%';
        star.style.animationDelay = (Math.random() * 2).toFixed(2) + 's';
        star.style.opacity = (0.3 + Math.random() * 0.7).toFixed(2);
        containerEl.appendChild(star);
      }
    },
    initFireworks: function (canvasEl) {
      canvas = canvasEl;
      if (!canvas) return;
      ctx = canvas.getContext('2d');
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);
    },
    spawnBurst: spawnBurst,
    launchFireworks: function () {
      if (!canvas) return;
      const w = canvas.width;
      const h = canvas.height;
      [0, 260, 520, 820].forEach(function (delay) {
        setTimeout(function () {
          spawnBurst(
            w * (0.25 + Math.random() * 0.5),
            h * (0.2 + Math.random() * 0.35),
            32
          );
        }, delay);
      });
    }
  };
})();
