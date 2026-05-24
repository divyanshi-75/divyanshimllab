'use client';

import React from 'react';
import { Project, PROJECTS } from '@/lib/data';

// ── Textures ──────────────────────────────────────────────────────────────────

const TEX: Record<string, React.CSSProperties> = {
  leopard: {
    background: '#2a1c0c',
    backgroundImage: [
      'radial-gradient(ellipse 18px 13px at 18% 22%, #120a02 0 60%, transparent 62%)',
      'radial-gradient(ellipse 11px 9px  at 22% 18%, #d8b868 0 50%, transparent 60%)',
      'radial-gradient(ellipse 16px 12px at 64% 30%, #120a02 0 60%, transparent 62%)',
      'radial-gradient(ellipse 9px 7px   at 60% 26%, #e8c97a 0 50%, transparent 60%)',
      'radial-gradient(ellipse 20px 14px at 78% 70%, #120a02 0 60%, transparent 62%)',
      'radial-gradient(ellipse 12px 9px  at 74% 66%, #d8b868 0 50%, transparent 60%)',
      'radial-gradient(ellipse 17px 12px at 30% 78%, #120a02 0 60%, transparent 62%)',
      'radial-gradient(ellipse 11px 8px  at 26% 74%, #e8c97a 0 50%, transparent 60%)',
      'radial-gradient(circle at 50% 50%, #6a4a18 0%, #2a1c0c 70%)',
    ].join(','),
    backgroundSize: '140px 140px, 140px 140px, 140px 140px, 140px 140px, 140px 140px, 140px 140px, 140px 140px, 140px 140px, 100% 100%',
  } as React.CSSProperties,
  crimson: {
    background: '#3a0a0a',
    backgroundImage: [
      'radial-gradient(ellipse at 30% 30%, #c8302e 0 18%, transparent 60%)',
      'radial-gradient(ellipse at 70% 60%, #8b1a1a 0 20%, transparent 65%)',
      'radial-gradient(ellipse 18px 12px at 25% 70%, #f0ede6 0 60%, transparent 62%)',
      'radial-gradient(ellipse 14px 10px at 65% 25%, #ebe5d6 0 60%, transparent 62%)',
      'radial-gradient(ellipse 12px 8px  at 80% 80%, #f0ede6 0 60%, transparent 62%)',
      'radial-gradient(circle at 50% 50%, #5b1414 0%, #2a0808 90%)',
    ].join(','),
    backgroundSize: '100% 100%, 100% 100%, 130px 130px, 130px 130px, 130px 130px, 100% 100%',
  } as React.CSSProperties,
  gold: {
    background: '#3a2a08',
    backgroundImage: [
      'radial-gradient(ellipse at 30% 30%, #f0d898 0 14%, transparent 55%)',
      'radial-gradient(ellipse at 70% 65%, #c8a454 0 18%, transparent 60%)',
      'radial-gradient(circle 3px at 22% 60%, #fff6d8 0 100%, transparent)',
      'radial-gradient(circle 2px at 68% 30%, #fff6d8 0 100%, transparent)',
      'radial-gradient(circle 2px at 78% 80%, #fff6d8 0 100%, transparent)',
      'radial-gradient(circle 2px at 12% 86%, #fff6d8 0 100%, transparent)',
      'radial-gradient(circle at 50% 50%, #8a6430 0%, #2a1c0c 90%)',
    ].join(','),
  } as React.CSSProperties,
};

function texFor(p: Project): React.CSSProperties {
  return TEX[p.palette] || TEX.leopard;
}

function cardOuter(dim: boolean): React.CSSProperties {
  return {
    position: 'relative',
    transition: 'opacity .55s ease, filter .55s ease, transform .55s cubic-bezier(.2,.7,.2,1)',
    opacity: dim ? 0.32 : 1,
    filter: dim ? 'blur(2.5px) saturate(.7)' : 'none',
    transform: dim ? 'scale(0.985)' : 'scale(1)',
    willChange: 'transform, filter',
    cursor: 'none',
  };
}

// ── CardMeta ──────────────────────────────────────────────────────────────────

function CardMeta({ p }: { p: Project }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 14, gap: 12 }}>
      <div style={{ minWidth: 0 }}>
        <div className="serif" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: 20, lineHeight: 1.1, color: 'var(--ink)', letterSpacing: '-0.005em' }}>
          {p.title}
        </div>
        <div className="mono uppr" style={{ fontSize: 9, color: 'var(--ink-dim)', marginTop: 6, lineHeight: 1.4 }}>
          {p.sub}
        </div>
      </div>
      <div className="mono" style={{ fontSize: 10, color: 'var(--ink-mute)', textAlign: 'right', whiteSpace: 'nowrap' }}>
        <div>{p.cat}</div>
        <div style={{ color: 'var(--ink-dim)' }}>{p.runtime}</div>
      </div>
    </div>
  );
}

// ── CardCD ────────────────────────────────────────────────────────────────────

function CardCD({ p, idx, dim, onHover, onOpen }: CardProps) {
  return (
    <div
      onClick={() => onOpen(p)}
      onMouseEnter={() => onHover(idx)}
      onMouseLeave={() => onHover(-1)}
      data-magnetic=""
      style={cardOuter(dim)}
    >
      {p.cover ? (
        <div style={{ position: 'relative', aspectRatio: '1 / 1', borderRadius: 6, overflow: 'hidden', background: '#0d0a08', boxShadow: '0 12px 32px rgba(0,0,0,0.5)' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.cover} alt={p.title} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.06) 45%, transparent 58%)' }} />
        </div>
      ) : (
        <div style={{ position: 'relative', aspectRatio: '1 / 1', background: 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02) 40%, rgba(255,255,255,0.06) 80%)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 6, overflow: 'hidden', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(0,0,0,0.4), 0 12px 32px rgba(0,0,0,0.45)' }}>
          <div style={{ position: 'absolute', top: 8, left: 8,  width: 14, height: 14, borderRadius: 3, border: '1px solid rgba(255,255,255,0.18)' }} />
          <div style={{ position: 'absolute', top: 8, right: 8, width: 14, height: 14, borderRadius: 3, border: '1px solid rgba(255,255,255,0.18)' }} />
          <div style={{ position: 'absolute', inset: '10% 10% 10% 10%', borderRadius: '50%', ...texFor(p), boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.35), 0 8px 24px rgba(0,0,0,0.5)' }}>
            <div style={{ position: 'absolute', inset: '18%', borderRadius: '50%', border: '1px dashed rgba(0,0,0,0.35)' }} />
            <div style={{ position: 'absolute', inset: '34%', borderRadius: '50%', border: '1px solid rgba(0,0,0,0.5)' }} />
            <div style={{ position: 'absolute', top: '50%', left: '50%', width: '14%', height: '14%', transform: 'translate(-50%,-50%)', borderRadius: '50%', background: 'var(--bg)', boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.18)' }} />
            <div className="mono" style={{ position: 'absolute', bottom: '6%', left: 0, right: 0, textAlign: 'center', fontSize: 9, color: 'rgba(0,0,0,0.6)', letterSpacing: '.3em' }}>
              DIV—{p.cat} · SIDE {p.side}
            </div>
          </div>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.10) 45%, transparent 55%)' }} />
        </div>
      )}
      <CardMeta p={p} />
    </div>
  );
}

// ── CardCassette ──────────────────────────────────────────────────────────────

function Reel() {
  return (
    <div style={{ width: '24%', aspectRatio: '1 / 1', borderRadius: '50%', background: 'radial-gradient(circle at 50% 50%, #2a1c0c 0 30%, #1a1208 32%, #1a1208 100%)', position: 'relative', border: '1px solid rgba(200,164,84,0.18)' }}>
      {[0,1,2,3,4,5].map(i => (
        <div key={i} style={{ position: 'absolute', top: '50%', left: '50%', width: 1.5, height: '30%', background: 'rgba(200,164,84,0.35)', transform: `translate(-50%, -100%) rotate(${i * 60}deg)`, transformOrigin: 'bottom center' }} />
      ))}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '18%', aspectRatio: '1/1', borderRadius: '50%', background: 'var(--bg)' }} />
    </div>
  );
}

function CardCassette({ p, idx, dim, onHover, onOpen }: CardProps) {
  return (
    <div onClick={() => onOpen(p)} onMouseEnter={() => onHover(idx)} onMouseLeave={() => onHover(-1)} data-magnetic="" style={cardOuter(dim)}>
      <div style={{ position: 'relative', aspectRatio: '1 / 0.65', background: 'linear-gradient(180deg, #1a1310 0%, #0d0a08 100%)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, overflow: 'hidden', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 12px 32px rgba(0,0,0,0.5)' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '40%', ...texFor(p), borderBottom: '1px solid rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px' }}>
          <span className="mono uppr" style={{ fontSize: 9, color: 'rgba(0,0,0,0.7)' }}>SIDE {p.side}</span>
          <span className="serif" style={{ fontStyle: 'italic', fontWeight: 700, fontSize: 13, color: 'rgba(0,0,0,0.85)' }}>{p.title}</span>
          <span className="mono uppr" style={{ fontSize: 9, color: 'rgba(0,0,0,0.7)' }}>{p.runtime}</span>
        </div>
        <div style={{ position: 'absolute', top: '48%', left: '8%', right: '8%', bottom: '14%', background: '#080606', borderRadius: 4, border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
          <Reel />
          <div style={{ flex: 1, height: 6, background: 'linear-gradient(180deg, #2a1c0c, #1a1208)', margin: '0 8px', borderRadius: 1 }} />
          <Reel />
        </div>
        {([[6,6],[6,'calc(100% - 12px)'],['calc(100% - 12px)',6],['calc(100% - 12px)','calc(100% - 12px)']] as [string|number, string|number][]).map((pos, i) => (
          <div key={i} style={{ position: 'absolute', top: pos[1] as number, left: pos[0] as number, width: 6, height: 6, borderRadius: '50%', background: 'radial-gradient(circle at 30% 30%, #555 0%, #111 80%)' }} />
        ))}
      </div>
      <CardMeta p={p} />
    </div>
  );
}

// ── CardStamp ─────────────────────────────────────────────────────────────────

function CardStamp({ p, idx, dim, onHover, onOpen }: CardProps) {
  const perf: React.CSSProperties = {
    backgroundImage: 'radial-gradient(circle 3.5px at center, var(--bg) 0 99%, transparent 100%)',
    backgroundSize: '12px 12px',
    backgroundRepeat: 'repeat',
  };
  return (
    <div onClick={() => onOpen(p)} onMouseEnter={() => onHover(idx)} onMouseLeave={() => onHover(-1)} data-magnetic="" style={cardOuter(dim)}>
      <div style={{ position: 'relative', aspectRatio: '0.82 / 1', padding: 10, ...perf, filter: 'drop-shadow(0 8px 18px rgba(0,0,0,0.5))' }}>
        <div style={{ position: 'relative', height: '100%', width: '100%', background: 'var(--bg-stamp, #ebe5d6)', color: '#1a1612', padding: '14px 14px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div className="mono" style={{ fontSize: 14, fontWeight: 600 }}>{p.cat}</div>
            <div className="mono uppr" style={{ fontSize: 9, color: 'rgba(26,22,18,0.6)' }}>MONASH</div>
          </div>
          <div style={{ margin: '8px 0', flex: 1, ...texFor(p), borderRadius: 0, border: '1px solid rgba(0,0,0,0.45)', position: 'relative', overflow: 'hidden', filter: 'sepia(.2) contrast(1.05)' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.04) 0 1px, transparent 1px 3px)' }} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <div className="serif" style={{ fontStyle: 'italic', fontWeight: 700, fontSize: 18, lineHeight: 1, letterSpacing: '.01em' }}>{p.title}</div>
            <div className="mono uppr" style={{ fontSize: 8, marginTop: 6, color: 'rgba(26,22,18,0.6)' }}>{p.year} · {p.runtime}</div>
          </div>
        </div>
      </div>
      <CardMeta p={p} />
    </div>
  );
}

// ── CardMag ───────────────────────────────────────────────────────────────────

function CardMag({ p, idx, dim, onHover, onOpen }: CardProps) {
  return (
    <div onClick={() => onOpen(p)} onMouseEnter={() => onHover(idx)} onMouseLeave={() => onHover(-1)} data-magnetic="" style={cardOuter(dim)}>
      <div style={{ position: 'relative', aspectRatio: '0.78 / 1', ...texFor(p), borderRadius: 2, overflow: 'hidden', boxShadow: '0 12px 32px rgba(0,0,0,0.5)' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.55) 100%)' }} />
        <div style={{ position: 'absolute', top: 14, left: 14, right: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div className="serif" style={{ fontStyle: 'italic', fontWeight: 900, fontSize: 30, lineHeight: .9, color: '#f0ede6', letterSpacing: '-0.02em', textShadow: '0 2px 8px rgba(0,0,0,0.55)' }}>ML.</div>
          <div className="mono uppr" style={{ fontSize: 9, color: '#f0ede6', textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>Vol. 01 / {p.cat}</div>
        </div>
        <div style={{ position: 'absolute', left: 14, bottom: 50, right: 14 }}>
          <div className="serif" style={{ fontStyle: 'italic', fontWeight: 700, fontSize: 22, lineHeight: 1, color: '#f0ede6', textShadow: '0 2px 10px rgba(0,0,0,0.6)' }}>{p.title}</div>
          <div className="mono uppr" style={{ marginTop: 6, fontSize: 9, color: 'rgba(240,237,230,0.85)' }}>{p.sub}</div>
        </div>
        <div style={{ position: 'absolute', bottom: 12, right: 14, display: 'flex', alignItems: 'flex-end', gap: 1 }}>
          {Array.from({ length: 18 }).map((_, i) => <span key={i} style={{ width: 1, height: 14 + (i % 4) * 2, background: '#f0ede6', opacity: .8 }} />)}
        </div>
        <div className="mono" style={{ position: 'absolute', bottom: 12, left: 14, fontSize: 8, color: '#f0ede6', letterSpacing: '.18em' }}>AU $0 · {p.year}</div>
      </div>
      <CardMeta p={p} />
    </div>
  );
}

// ── TrackPanel ────────────────────────────────────────────────────────────────

function TrackPanel({ p, open }: { p: Project; open: boolean }) {
  const times = React.useMemo(
    () => p.tracks.map(() => `${Math.floor(Math.random() * 3) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`),
    [p.cat] // eslint-disable-line react-hooks/exhaustive-deps
  );
  return (
    <div style={{ overflow: 'hidden', maxHeight: open ? 220 : 0, opacity: open ? 1 : 0, transition: 'max-height .5s cubic-bezier(.2,.7,.2,1), opacity .35s ease, margin-top .35s ease', marginTop: open ? 14 : 0, borderTop: '0.5px solid var(--hair)' }}>
      <div className="mono uppr" style={{ fontSize: 9, color: 'var(--ink-dim)', padding: '10px 0 6px', display: 'flex', justifyContent: 'space-between' }}>
        <span>Tracklist · Side {p.side}</span>
        <span>{p.tags.join(' / ')}</span>
      </div>
      <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
        {p.tracks.map((t, i) => (
          <li key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '0.5px dashed var(--hair)' }}>
            <span className="serif" style={{ fontStyle: 'italic', fontSize: 14, color: 'var(--ink)' }}>
              <span className="mono" style={{ fontStyle: 'normal', color: 'var(--ink-dim)', marginRight: 10, fontSize: 10 }}>{String(i + 1).padStart(2, '0')}</span>
              {t}
            </span>
            <span className="mono" style={{ fontSize: 10, color: 'var(--ink-mute)' }}>{times[i]}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

// ── ProjectIndex ──────────────────────────────────────────────────────────────

interface CardProps {
  p: Project;
  idx: number;
  dim: boolean;
  onHover: (i: number) => void;
  onOpen: (p: Project) => void;
}

const CARD_MAP: Record<string, React.ComponentType<CardProps>> = {
  cd: CardCD,
  cassette: CardCassette,
  stamp: CardStamp,
  mag: CardMag,
};

export function ProjectIndex({ cardStyle = 'cd', onOpen }: { cardStyle: string; onOpen: (p: Project) => void }) {
  const [hover, setHover] = React.useState(-1);
  const Card = CARD_MAP[cardStyle] || CardCD;
  const cols = cardStyle === 'cassette' ? 2 : 4;

  const projects = PROJECTS;

  return (
    <section id="index" style={{ position: 'relative', zIndex: 5, padding: '90px 28px 80px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'end', gap: 32, marginBottom: 48 }}>
        <div className="reveal">
          <div className="mono uppr" style={{ fontSize: 10, color: 'var(--ink-dim)', marginBottom: 14 }}>§02 — The Catalog</div>
          <h2 className="serif" style={{ fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(56px, 8vw, 116px)', lineHeight: .95, margin: 0, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
            Eight models,<br />
            <span style={{ color: 'var(--crimson-2)' }}>one obsession.</span>
          </h2>
        </div>
        <div className="reveal reveal-d2" style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 380, justifySelf: 'end' }}>
          <p className="serif" style={{ fontStyle: 'italic', fontWeight: 400, fontSize: 18, lineHeight: 1.45, margin: 0, color: 'var(--ink-mute)' }}>
            A discography of machine learning models — the working ones, the half-finished ones, the ones that taught me what a loss curve looks like at 3 a.m.
          </p>
          <div className="mono uppr" style={{ fontSize: 9, color: 'var(--ink-dim)', display: 'flex', justifyContent: 'space-between' }}>
            <span>008 tracks</span>
            <span>2024 — 2026</span>
            <span>33⅓ rpm</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: cardStyle === 'cassette' ? 32 : 28 }}>
        {projects.map((p, i) => (
          <div key={p.cat} className={`reveal reveal-d${(i % 4) + 1}`}>
            <Card p={p} idx={i} dim={hover !== -1 && hover !== i} onHover={setHover} onOpen={onOpen} />
            <TrackPanel p={p} open={hover === i} />
          </div>
        ))}
      </div>
    </section>
  );
}
