// camera.jsx — fullscreen "review your model on a Nikon" modal.
// Opens when a project card is clicked. The camera image is a photo; we
// overlay the LCD screen content and clickable button hotspots on top.

function CameraModal({ project, onClose }) {
  const [slide, setSlide] = React.useState(0);
  const [dial, setDial] = React.useState(50); // 0–100, mapped to project.param
  const slides = ['preview', 'inference', 'training', 'tracks', 'notes'];
  const slideLabels = {
    preview:   'PREVIEW',
    inference: 'INFERENCE',
    training:  'TRAINING',
    tracks:    'TRACKLIST',
    notes:     'NOTES',
  };
  const next = () => setSlide(s => (s + 1) % slides.length);
  const prev = () => setSlide(s => (s - 1 + slides.length) % slides.length);
  const up   = (step = 5) => setDial(d => Math.min(100, d + step));
  const down = (step = 5) => setDial(d => Math.max(0,   d - step));

  // keyboard
  React.useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape')      onClose();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft')  prev();
      else if (e.key === 'ArrowUp')    { up(); e.preventDefault(); }
      else if (e.key === 'ArrowDown')  { down(); e.preventDefault(); }
      else if (e.key === 'Enter')      next();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  // lock body scroll while open
  React.useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  return (
    <div className="cam-modal" role="dialog" aria-label={`${project.title} — camera review`}>
      <button className="cam-backdrop" onClick={onClose} aria-label="Close" />

      <FloatingStickers />

      <div className="cam-stage">
        <div className="cam-body">
          <img className="cam-img" src="assets/camera.png" alt="" draggable={false} />

          {/* LCD screen content — positioned to align with the camera's screen */}
          <div className="cam-screen">
            <CamScreen
              project={project}
              slide={slides[slide]}
              slideIdx={slide}
              slideLabels={slideLabels}
              total={slides.length}
              dial={dial}
            />
          </div>

          {/* Clickable button hotspots — only the 5 essentials, in grey. */}
          <button className="cam-btn cam-btn-up"      onClick={() => up(10)}   aria-label="Dial up"><span className="cam-btn-face">▲</span></button>
          <button className="cam-btn cam-btn-down"    onClick={() => down(10)} aria-label="Dial down"><span className="cam-btn-face">▼</span></button>
          <button className="cam-btn cam-btn-left"    onClick={prev}           aria-label="Previous slide"><span className="cam-btn-face">◀</span></button>
          <button className="cam-btn cam-btn-right"   onClick={next}           aria-label="Next slide"><span className="cam-btn-face">▶</span></button>
          <button className="cam-btn cam-btn-trash"   onClick={onClose}        aria-label="Exit"><span className="cam-btn-face">✕</span></button>
        </div>

        {/* Control legend below the camera */}
        <div className="cam-legend">
          <span><kbd>◀ ▶</kbd> prev / next slide</span>
          <span><kbd>▲ ▼</kbd> dial up / down</span>
          <span><kbd>✕</kbd> exit</span>
          <span><kbd>ESC</kbd> close</span>
        </div>
      </div>

      <button className="cam-close-pill" onClick={onClose}>
        <span className="mono uppr" style={{ fontSize:10, letterSpacing:'.24em' }}>ESC · close</span>
      </button>
    </div>
  );
}

// ── LCD screen content ───────────────────────────────────────────────────────

function CamScreen({ project, slide, slideIdx, slideLabels, total, dial }) {
  const p = project.param || { label: 'PARAM', min: 0, max: 100, unit: '', decimals: 0 };
  const v = (p.min + (p.max - p.min) * (dial / 100));
  const dialVal = (p.decimals ? v.toFixed(p.decimals) : Math.round(v).toString()) + (p.unit || '');

  return (
    <div className="cam-screen-inner">
      {/* status bar */}
      <div className="cam-hud cam-hud-top">
        <span>● REC</span>
        <span>{project.cat} · SIDE {project.side}</span>
        <span>{slideIdx + 1}/{total}</span>
      </div>

      {/* main viewport */}
      <div className="cam-view">
        {slide === 'preview'   && <PreviewSlide   p={project} />}
        {slide === 'inference' && <InferenceSlide p={project} dial={dial} dialVal={dialVal} />}
        {slide === 'training'  && <TrainingSlide  p={project} dial={dial} dialVal={dialVal} />}
        {slide === 'tracks'    && <TracksSlide    p={project} />}
        {slide === 'notes'     && <NotesSlide     p={project} />}
        {/* scanlines */}
        <div className="cam-scanlines" />
      </div>

      {/* bottom bar */}
      <div className="cam-hud cam-hud-bot">
        <span>{p.label}</span>
        <span className="cam-dial-readout">{dialVal}</span>
        <span>{slideLabels[slide]}</span>
      </div>
    </div>
  );
}

function PreviewSlide({ p }) {
  return (
    <div className="cam-slide cam-slide-preview">
      <img src={p.cover} alt={p.title} />
      <div className="cam-title-overlay">
        <div className="serif" style={{ fontStyle:'italic', fontSize:'clamp(18px, 2.2vw, 30px)', lineHeight:1, color:'#f5ecd9' }}>
          {p.title}
        </div>
        <div className="mono uppr" style={{ fontSize:9, color:'rgba(245,236,217,0.75)', marginTop:6 }}>
          {p.sub}
        </div>
      </div>
    </div>
  );
}

function InferenceSlide({ p, dial, dialVal }) {
  // Tint + filter the cover image based on dial — feels like changing a model knob.
  const hue = -20 + (dial / 100) * 80;
  const sat = 0.6 + (dial / 100) * 0.9;
  const contrast = 0.9 + (dial / 100) * 0.5;
  return (
    <div className="cam-slide cam-slide-inference">
      <img
        src={p.cover}
        alt=""
        style={{ filter: `hue-rotate(${hue}deg) saturate(${sat}) contrast(${contrast})` }}
      />
      <div className="cam-pill">{p.param?.label || 'PARAM'} = {dialVal}</div>
      <div className="cam-marker">▲ samples drift as you rotate</div>
    </div>
  );
}

function TrainingSlide({ p, dial, dialVal }) {
  // Synthetic loss curve. Shape depends on dial — higher dial = lower final loss.
  const W = 240, H = 100;
  const points = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    // loss curve: high start, decays exponentially. dial controls decay aggressiveness
    const decay = 1.4 + (dial / 100) * 3.2;
    const noise = (Math.sin(i * 1.7 + p.cat.length) * 0.05);
    const y = Math.exp(-t * decay) * 0.9 + 0.05 + noise * (1 - t);
    points.push(`${(t * W).toFixed(1)},${(H - y * H).toFixed(1)}`);
  }
  const finalLoss = (Math.exp(-(1.4 + (dial / 100) * 3.2)) * 0.9 + 0.05).toFixed(4);
  const accuracy = (94 + (dial / 100) * 5.5).toFixed(2);
  return (
    <div className="cam-slide cam-slide-training">
      <div className="cam-stat-row">
        <div><span className="cam-stat-lbl">LOSS</span><span className="cam-stat-val">{finalLoss}</span></div>
        <div><span className="cam-stat-lbl">ACC</span> <span className="cam-stat-val">{accuracy}%</span></div>
        <div><span className="cam-stat-lbl">EPOCH</span><span className="cam-stat-val">{Math.round(20 + dial / 5)}</span></div>
      </div>
      <svg className="cam-chart" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        {/* grid */}
        <g stroke="rgba(120,200,140,0.18)" strokeWidth="0.5">
          <line x1="0" y1="25"  x2={W} y2="25" />
          <line x1="0" y1="50"  x2={W} y2="50" />
          <line x1="0" y1="75"  x2={W} y2="75" />
        </g>
        <polyline points={points.join(' ')} fill="none" stroke="rgba(170,255,180,0.95)" strokeWidth="1.4" />
        <polyline points={points.join(' ')} fill="none" stroke="rgba(170,255,180,0.35)" strokeWidth="3.2" />
      </svg>
      <div className="cam-axis">0 — 60 EPOCHS</div>
    </div>
  );
}

function TracksSlide({ p }) {
  return (
    <div className="cam-slide cam-slide-tracks">
      <ol>
        {p.tracks.map((t, i) => (
          <li key={i}>
            <span className="cam-track-no">{String(i + 1).padStart(2, '0')}</span>
            <span className="cam-track-name">{t}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function NotesSlide({ p }) {
  return (
    <div className="cam-slide cam-slide-notes">
      <div className="cam-notes-h">{p.title}</div>
      <p className="cam-notes-p">{p.summary}</p>
      <div className="cam-notes-meta">
        <span>{p.year}</span>
        <span>·</span>
        <span>{p.runtime}</span>
        <span>·</span>
        <span>{p.tags.join(' / ')}</span>
      </div>
    </div>
  );
}

// ── Floating stickers ────────────────────────────────────────────────────────

function FloatingStickers() {
  const stickers = [
    { src: 'assets/sticker-disco.png',     size: 130, x: '6%',  y: '12%',  anim: 'sk1', rot:-12 },
    { src: 'assets/sticker-lightning.jpg', size: 160, x: '88%', y: '8%',   anim: 'sk2', rot: 14 },
    { src: 'assets/sticker-star.jpg',      size: 95,  x: '3%',  y: '68%',  anim: 'sk3', rot: -8 },
    { src: 'assets/sticker-coca.jpg',      size: 110, x: '90%', y: '64%',  anim: 'sk4', rot: 22 },
    { src: 'assets/sticker-die.jpg',       size: 100, x: '50%', y: '90%',  anim: 'sk5', rot: -18 },
  ];
  return (
    <div className="cam-stickers" aria-hidden="true">
      {stickers.map((s, i) => (
        <img
          key={i}
          src={s.src}
          alt=""
          className={`cam-sticker cam-sticker-${s.anim}`}
          style={{
            width: s.size, height: s.size,
            left: s.x, top: s.y,
            '--rot': `${s.rot}deg`,
          }}
        />
      ))}
    </div>
  );
}

Object.assign(window, { CameraModal });
