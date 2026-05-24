'use client';

import React from 'react';

// ── Cursor ────────────────────────────────────────────────────────────────────

function spawnDust(x: number, y: number) {
  const dustCount = parseInt((document.body.dataset.dustCount as string) || '0');
  if (dustCount > 120) return;
  const p = document.createElement('span');
  p.className = 'cursor-dust';
  const ox = (Math.random() - 0.5) * 16;
  const oy = (Math.random() - 0.5) * 16 + 4;
  const dx = (Math.random() - 0.5) * 30;
  const dy = 22 + Math.random() * 30;
  const size = 2 + Math.random() * 3.5;
  const color = Math.random() < 0.3 ? '#ffe7a8' : Math.random() < 0.5 ? '#e8c97a' : '#c8a454';
  p.style.left = (x + ox) + 'px';
  p.style.top  = (y + oy) + 'px';
  p.style.width  = size + 'px';
  p.style.height = size + 'px';
  p.style.setProperty('--dx', dx + 'px');
  p.style.setProperty('--dy', dy + 'px');
  p.style.background = `radial-gradient(circle, ${color} 0%, ${color}cc 30%, transparent 70%)`;
  document.body.appendChild(p);
  document.body.dataset.dustCount = String(dustCount + 1);
  p.addEventListener('animationend', () => {
    p.remove();
    document.body.dataset.dustCount = String(Math.max(0, parseInt((document.body.dataset.dustCount as string) || '1') - 1));
  });
}

export function Cursor({ enabled }: { enabled: boolean }) {
  const starRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!enabled) return;
    let rx = 0, ry = 0, tx = 0, ty = 0, lastDust = 0, t = 0, raf: number;

    const mm = (e: MouseEvent) => {
      tx = e.clientX; ty = e.clientY;
      const now = performance.now();
      if (now - lastDust > 28) { lastDust = now; spawnDust(tx, ty); }
    };
    const enter = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('[data-magnetic]')) document.body.classList.add('cursor-big');
    };
    const leave = (e: MouseEvent) => {
      if ((e.target as Element).closest?.('[data-magnetic]')) document.body.classList.remove('cursor-big');
    };
    const loop = () => {
      rx += (tx - rx) * 0.22;
      ry += (ty - ry) * 0.22;
      t += 1;
      if (starRef.current) {
        const rot = Math.sin(t * 0.04) * 8;
        starRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) rotate(${rot}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener('mousemove', mm);
    document.addEventListener('mouseover', enter);
    document.addEventListener('mouseout',  leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', mm);
      document.removeEventListener('mouseover', enter);
      document.removeEventListener('mouseout',  leave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <div ref={starRef} className="cursor-star" aria-hidden="true" />;
}

// ── NavBar ────────────────────────────────────────────────────────────────────

export function NavBar({ playedOnce }: { playedOnce: boolean }) {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60,
      display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center',
      padding: '14px 28px',
      borderBottom: '0.5px solid var(--hair)',
      background: 'color-mix(in oklab, var(--bg) 78%, transparent)',
      backdropFilter: 'blur(14px) saturate(160%)',
      WebkitBackdropFilter: 'blur(14px) saturate(160%)',
      transition: 'opacity .6s ease',
      opacity: playedOnce ? 1 : 0,
      pointerEvents: playedOnce ? 'auto' : 'none',
    }}>
      <div className="mono uppr" style={{ fontSize: 10, color: 'var(--ink-mute)', display: 'flex', gap: 14 }}>
        <span>ML LAB</span>
        <span style={{ color: 'var(--ink-dim)' }}>VOL. 01</span>
      </div>
      <div className="serif" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: 14, letterSpacing: '.02em', color: 'var(--ink)' }}>
        Divyanshi
      </div>
      <div className="mono uppr" style={{ fontSize: 10, color: 'var(--ink-mute)', display: 'flex', gap: 14, justifyContent: 'flex-end' }}>
        <a data-magnetic="" href="#index" style={navLink}>index</a>
        <a data-magnetic="" href="#colophon" style={navLink}>colophon</a>
        <span style={{ color: 'var(--ink-dim)' }}>EST. 2026</span>
      </div>
    </nav>
  );
}

const navLink: React.CSSProperties = { color: 'inherit', textDecoration: 'none', borderBottom: '1px solid transparent', paddingBottom: 2 };

// ── Marquee ───────────────────────────────────────────────────────────────────

export function Marquee({ items, speed = 50 }: { items: string[]; speed?: number }) {
  const seq = [...items, ...items, ...items];
  return (
    <div style={{ borderTop: '0.5px solid var(--hair)', borderBottom: '0.5px solid var(--hair)', overflow: 'hidden', padding: '14px 0', background: 'color-mix(in oklab, var(--bg) 85%, transparent)' }}>
      <div style={{ display: 'inline-flex', whiteSpace: 'nowrap', animation: `marquee ${speed}s linear infinite`, gap: 48 }}>
        {seq.map((it, i) => (
          <span key={i} className="mono uppr" style={{ fontSize: 11, color: 'var(--ink-mute)' }}>
            {it} <span style={{ color: 'var(--accent)' }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Colophon ──────────────────────────────────────────────────────────────────

export function Colophon() {
  return (
    <footer id="colophon" style={{ position: 'relative', zIndex: 5, padding: '80px 28px 60px', borderTop: '0.5px solid var(--hair)', display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 48 }}>
      <div>
        <div className="mono uppr" style={{ fontSize: 10, color: 'var(--ink-dim)', marginBottom: 18 }}>Colophon</div>
        <p className="serif" style={{ fontStyle: 'italic', fontWeight: 400, fontSize: 28, lineHeight: 1.2, margin: 0, maxWidth: 520, color: 'var(--ink)' }}>
          Hand-set in Bodoni Moda &amp; Space Grotesk. Built between commits, between coffees, on a Friday that ran long. The whole site is a love letter to the models I broke first.
        </p>
      </div>
      <div className="mono" style={{ fontSize: 11, color: 'var(--ink-mute)', lineHeight: 1.9 }}>
        <div className="uppr" style={{ color: 'var(--ink-dim)', fontSize: 10, marginBottom: 10 }}>Find me</div>
        <div><a data-magnetic="" href="#" style={footLink}>github / divyanshi →</a></div>
        <div><a data-magnetic="" href="#" style={footLink}>linkedin →</a></div>
        <div><a data-magnetic="" href="#" style={footLink}>email →</a></div>
        <div><a data-magnetic="" href="#" style={footLink}>are.na →</a></div>
      </div>
      <div className="mono" style={{ fontSize: 11, color: 'var(--ink-mute)', lineHeight: 1.9, textAlign: 'right' }}>
        <div className="uppr" style={{ color: 'var(--ink-dim)', fontSize: 10, marginBottom: 10 }}>Catalog</div>
        <div>Vol. 01 / 008 models</div>
        <div>Pressed: Monash, AU</div>
        <div>© MMXXVI Divyanshi</div>
        <div style={{ marginTop: 18, fontSize: 9, letterSpacing: '.3em' }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} style={{ display: 'inline-block', width: 2, height: 14 + (i % 5) * 2, background: 'var(--ink)', marginRight: i % 3 ? 2 : 4, verticalAlign: 'middle', opacity: .7 }} />
          ))}
        </div>
      </div>
    </footer>
  );
}

const footLink: React.CSSProperties = { color: 'var(--ink)', textDecoration: 'none', borderBottom: '1px solid var(--hair)' };
