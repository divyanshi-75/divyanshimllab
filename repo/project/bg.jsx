// bg.jsx — drifting mesh background, floema-inspired. canvas2d.
// Three modes via tweaks: 'mesh' (color blobs that drift), 'grain' (subtle particles + sparkles), 'off'.

function Background({ mode = 'mesh' }) {
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (mode === 'off') return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let running = true;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // read current css var
    const cssVar = (name, fb) => {
      const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || fb;
    };

    if (mode === 'mesh') {
      // Slow-drifting big radial blobs — like floema's mesh
      const blobs = [
        { x: 0.18, y: 0.20, r: 0.55, vx: 0.00009, vy: 0.00007, color: () => cssVar('--crimson', '#8b1a1a'), a: 0.45 },
        { x: 0.82, y: 0.30, r: 0.48, vx: -0.00007, vy: 0.00010, color: () => cssVar('--accent-3', '#8a6430'), a: 0.38 },
        { x: 0.50, y: 0.85, r: 0.62, vx: 0.00010, vy: -0.00008, color: () => cssVar('--accent', '#c8a454'), a: 0.22 },
        { x: 0.30, y: 0.65, r: 0.40, vx: -0.00011, vy: -0.00005, color: () => cssVar('--crimson-2', '#b22222'), a: 0.18 },
        { x: 0.75, y: 0.75, r: 0.50, vx: 0.00006, vy: 0.00009, color: () => cssVar('--accent-2', '#e8c97a'), a: 0.10 },
      ];
      let last = performance.now();
      const draw = (t) => {
        if (!running) return;
        const dt = t - last; last = t;
        const W = window.innerWidth, H = window.innerHeight;
        ctx.clearRect(0, 0, W, H);

        // base wash
        ctx.fillStyle = cssVar('--bg', '#0a0807');
        ctx.fillRect(0, 0, W, H);

        ctx.globalCompositeOperation = 'lighter';
        blobs.forEach(b => {
          b.x += b.vx * dt; b.y += b.vy * dt;
          if (b.x < -0.1) b.vx = Math.abs(b.vx);
          if (b.x > 1.1) b.vx = -Math.abs(b.vx);
          if (b.y < -0.1) b.vy = Math.abs(b.vy);
          if (b.y > 1.1) b.vy = -Math.abs(b.vy);
          const cx = b.x * W, cy = b.y * H, rad = b.r * Math.max(W, H);
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
          const col = b.color();
          g.addColorStop(0, hexA(col, b.a));
          g.addColorStop(0.55, hexA(col, b.a * 0.35));
          g.addColorStop(1, hexA(col, 0));
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, W, H);
        });
        ctx.globalCompositeOperation = 'source-over';

        // top vignette darken
        const vg = ctx.createRadialGradient(W*.5, H*.5, Math.min(W,H)*.2, W*.5, H*.5, Math.max(W,H)*.85);
        vg.addColorStop(0, 'rgba(0,0,0,0)');
        vg.addColorStop(1, 'rgba(0,0,0,0.55)');
        ctx.fillStyle = vg;
        ctx.fillRect(0, 0, W, H);

        raf = requestAnimationFrame(draw);
      };
      raf = requestAnimationFrame(draw);
    } else if (mode === 'grain') {
      // particle + sparkle field (closer to original hero canvas)
      const W0 = window.innerWidth, H0 = window.innerHeight;
      const particles = Array.from({ length: 70 }, () => ({
        x: Math.random() * W0,
        y: Math.random() * H0,
        r: Math.random() * 1.6 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.3 + 0.08,
        drift: (Math.random() - 0.5) * 0.2,
        vy: -(Math.random() * 0.22 + 0.06),
      }));
      const sparkles = Array.from({ length: 18 }, () => ({
        x: Math.random() * W0, y: Math.random() * H0,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.5 + 0.2,
        size: Math.random() * 3 + 1,
      }));
      const draw = (tRaw) => {
        if (!running) return;
        const t = tRaw / 1000;
        const W = window.innerWidth, H = window.innerHeight;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = cssVar('--bg', '#0a0807');
        ctx.fillRect(0, 0, W, H);

        const accent = cssVar('--accent', '#c8a454');
        particles.forEach(p => {
          p.y += p.vy; p.x += p.drift;
          if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; }
          if (p.x < -4) p.x = W + 4;
          if (p.x > W + 4) p.x = -4;
          const pulse = 0.1 + 0.7 * (0.5 + 0.5 * Math.sin(t * p.speed + p.phase));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = hexA(accent, pulse * 0.7);
          ctx.fill();
        });
        sparkles.forEach(s => {
          const pulse = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
          if (pulse < 0.3) return;
          const sz = s.size * pulse;
          ctx.strokeStyle = hexA(cssVar('--accent-2', '#e8c97a'), pulse * 0.85);
          ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(s.x - sz, s.y); ctx.lineTo(s.x + sz, s.y); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(s.x, s.y - sz); ctx.lineTo(s.x, s.y + sz); ctx.stroke();
        });
        raf = requestAnimationFrame(draw);
      };
      raf = requestAnimationFrame(draw);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [mode]);

  if (mode === 'off') return null;
  return <canvas ref={ref} style={{ position:'fixed', inset:0, zIndex:0, pointerEvents:'none' }} />;
}

// hex -> rgba with alpha
function hexA(hex, a) {
  hex = (hex || '').trim();
  if (hex.startsWith('rgb')) {
    return hex.replace(/rgba?\(([^)]+)\)/, (_, inner) => {
      const parts = inner.split(',').map(s => s.trim());
      if (parts.length === 4) parts[3] = String(a);
      else parts.push(String(a));
      return `rgba(${parts.join(',')})`;
    });
  }
  let h = hex.replace('#','');
  if (h.length === 3) h = h.split('').map(c=>c+c).join('');
  const r = parseInt(h.slice(0,2),16) || 0;
  const g = parseInt(h.slice(2,4),16) || 0;
  const b = parseInt(h.slice(4,6),16) || 0;
  return `rgba(${r},${g},${b},${a})`;
}

Object.assign(window, { Background, hexA });
