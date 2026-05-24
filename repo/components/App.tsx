'use client';

import React from 'react';
import { PALETTES, PROJECTS, Project } from '@/lib/data';
import Background from './Background';
import Hero from './Hero';
import { Cursor, NavBar, Marquee, Colophon } from './Chrome';
import { ProjectIndex } from './Projects';
import CameraModal from './Camera';
import { TweaksPanel, useTweaks } from './TweaksPanel';

function applyPalette(key: string) {
  const pal = PALETTES[key] || PALETTES.oxblood;
  const root = document.documentElement;
  Object.entries(pal.vars).forEach(([k, v]) => root.style.setProperty(k, v));
}

export default function App() {
  const [t, setTweak] = useTweaks();
  const [played, setPlayed] = React.useState(false);
  const [openProject, setOpenProject] = React.useState<Project | null>(null);

  // Apply palette CSS vars
  React.useEffect(() => { applyPalette(t.palette); }, [t.palette]);

  // Body overflow gate
  React.useEffect(() => {
    document.documentElement.style.overflow = played ? 'auto' : 'hidden';
    document.body.style.overflow            = played ? 'auto' : 'hidden';
    return () => {
      document.documentElement.style.overflow = 'auto';
      document.body.style.overflow            = 'auto';
    };
  }, [played]);

  // Scroll reveals
  React.useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => { setPlayed(false); }, 400);
  };

  return (
    <>
      <Cursor enabled={t.showCursor} />
      <Background mode={t.bgMotion} />
      <NavBar playedOnce={played} />

      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero leopardImage={t.leopardImage} onPlay={() => setPlayed(true)} />

        <div>
          {t.showMarquee && (
            <Marquee items={['PLAY IT AGAIN', 'CAT. NO. 008', 'EST. MMXXVI', 'MONASH — CS / DATA SCI', 'VOL. 01', 'A DISCOGRAPHY', 'ML LAB', '★']} />
          )}

          <section id="about" style={{ position: 'relative', padding: '120px 28px 80px', display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 64 }}>
            <div className="reveal">
              <div className="mono uppr" style={{ fontSize: 10, color: 'var(--ink-dim)', marginBottom: 18 }}>§01 — Liner Notes</div>
              <h1 className="serif" style={{ fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(40px, 5.4vw, 76px)', lineHeight: 1.02, margin: 0, letterSpacing: '-0.015em', color: 'var(--ink)' }}>
                A working diary of <em style={{ fontWeight: 700, color: 'var(--accent-2)' }}>machine learning</em> models — pressed, sleeved, &amp; <span style={{ color: 'var(--crimson-2)' }}>filed</span> as I learn.
              </h1>
            </div>
            <div className="reveal reveal-d2" style={{ alignSelf: 'end', display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 420 }}>
              <p style={{ fontSize: 15, lineHeight: 1.55, margin: 0, color: 'var(--ink-mute)' }}>
                Each release is a model I built end-to-end: data, training notes, the weight file, and a short essay on what surprised me. Some are serious. Some are jokes that converged.
              </p>
              <p style={{ fontSize: 15, lineHeight: 1.55, margin: 0, color: 'var(--ink-mute)' }}>
                The aesthetic — leopard, crimson, antique gold — is on purpose. Math feels better when it&apos;s dressed up.
              </p>
              <div className="mono uppr" style={{ marginTop: 10, fontSize: 9, color: 'var(--ink-dim)', display: 'flex', justifyContent: 'space-between' }}>
                <span>Volume 01</span>
                <span>008 tracks</span>
                <span>Catalog open</span>
              </div>
            </div>
          </section>

          <ProjectIndex cardStyle={t.cardStyle} onOpen={setOpenProject} />
          <Colophon />
        </div>
      </main>

      {openProject && (
        <CameraModal project={openProject} onClose={() => setOpenProject(null)} />
      )}

      <TweaksPanel t={t} setTweak={setTweak} onReplay={handleReplay} />
    </>
  );
}
