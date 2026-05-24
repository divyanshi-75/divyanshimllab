'use client';

import React from 'react';

export interface TweakValues {
  palette: string;
  cardStyle: string;
  bgMotion: string;
  leopardImage: string;
  showCursor: boolean;
  showMarquee: boolean;
}

const DEFAULTS: TweakValues = {
  palette: 'oxblood',
  cardStyle: 'cd',
  bgMotion: 'grain',
  leopardImage: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTA1suqTvxAmAFA3ht1r6JhbU5Xrip7Bod3nDc5H6TiqBnqWChA',
  showCursor: true,
  showMarquee: true,
};

export function useTweaks(): [TweakValues, (key: keyof TweakValues, val: TweakValues[keyof TweakValues]) => void] {
  const [values, setValues] = React.useState<TweakValues>(DEFAULTS);
  const setTweak = React.useCallback((key: keyof TweakValues, val: TweakValues[keyof TweakValues]) => {
    setValues(prev => ({ ...prev, [key]: val }));
  }, []);
  return [values, setTweak];
}

interface TweaksProps {
  t: TweakValues;
  setTweak: (key: keyof TweakValues, val: TweakValues[keyof TweakValues]) => void;
  onReplay: () => void;
}

export function TweaksPanel({ t, setTweak, onReplay }: TweaksProps) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef<HTMLDivElement>(null);
  const offsetRef = React.useRef({ x: 16, y: 16 });
  const PAD = 16;

  const clamp = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth, h = panel.offsetHeight;
    offsetRef.current = {
      x: Math.min(Math.max(PAD, window.innerWidth  - w - PAD), Math.max(PAD, offsetRef.current.x)),
      y: Math.min(Math.max(PAD, window.innerHeight - h - PAD), Math.max(PAD, offsetRef.current.y)),
    };
    panel.style.right  = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);

  React.useEffect(() => {
    if (!open) return;
    clamp();
    window.addEventListener('resize', clamp);
    return () => window.removeEventListener('resize', clamp);
  }, [open, clamp]);

  const onDragStart = (e: React.MouseEvent) => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX, sy = e.clientY;
    const startRight  = window.innerWidth  - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = (ev: MouseEvent) => {
      offsetRef.current = { x: startRight - (ev.clientX - sx), y: startBottom - (ev.clientY - sy) };
      clamp();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };

  const PALETTES_OPTS = [
    { value: 'oxblood', label: 'Oxblood' },
    { value: 'midnight', label: 'Midnight Gold' },
    { value: 'bone', label: 'Bone & Ink' },
  ];

  return (
    <>
      {!open && (
        <button className="twk-open-btn" onClick={() => setOpen(true)} title="Open tweaks">
          ⚙
        </button>
      )}
      {open && (
        <div ref={dragRef} className="twk-panel" style={{ right: offsetRef.current.x, bottom: offsetRef.current.y }}>
          <div className="twk-hd" onMouseDown={onDragStart}>
            <b>Tweaks</b>
            <button className="twk-x" onMouseDown={e => e.stopPropagation()} onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="twk-body">
            <div className="twk-sect">Aesthetic</div>

            <div className="twk-row">
              <div className="twk-lbl"><span>Palette</span></div>
              <select className="twk-field" value={t.palette} onChange={e => setTweak('palette', e.target.value)}>
                {PALETTES_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            <div className="twk-row">
              <div className="twk-lbl"><span>Card style</span></div>
              <select className="twk-field" value={t.cardStyle} onChange={e => setTweak('cardStyle', e.target.value)}>
                <option value="cd">CD jewel-case</option>
                <option value="cassette">Cassette tape</option>
                <option value="stamp">Stamp</option>
                <option value="mag">Magazine cover</option>
              </select>
            </div>

            <SegControl
              label="Background"
              value={t.bgMotion}
              options={[{ value:'mesh', label:'Mesh' }, { value:'grain', label:'Grain' }, { value:'off', label:'Off' }]}
              onChange={v => setTweak('bgMotion', v)}
            />

            <div className="twk-sect">Hero</div>
            <div className="twk-row">
              <div className="twk-lbl"><span>Leopard image URL</span></div>
              <input
                className="twk-field"
                type="text"
                placeholder="(uses CSS pattern if blank)"
                value={t.leopardImage}
                onChange={e => setTweak('leopardImage', e.target.value)}
              />
            </div>

            <div className="twk-sect">Chrome</div>
            <ToggleRow label="Custom cursor" value={t.showCursor} onChange={v => setTweak('showCursor', v)} />
            <ToggleRow label="Ticker marquee" value={t.showMarquee} onChange={v => setTweak('showMarquee', v)} />

            <div className="twk-sect">Replay</div>
            <button className="twk-btn" onClick={onReplay}>Replay hero</button>
          </div>
        </div>
      )}
    </>
  );
}

function ToggleRow({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="twk-row twk-row-h">
      <div className="twk-lbl"><span>{label}</span></div>
      <button
        type="button"
        className="twk-toggle"
        data-on={value ? '1' : '0'}
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
      >
        <i />
      </button>
    </div>
  );
}

function SegControl({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  const n = options.length;
  const idx = Math.max(0, options.findIndex(o => o.value === value));
  return (
    <div className="twk-row">
      <div className="twk-lbl"><span>{label}</span></div>
      <div className="twk-seg">
        <div
          className="twk-seg-thumb"
          style={{ left: `calc(2px + ${idx} * (100% - 4px) / ${n})`, width: `calc((100% - 4px) / ${n})` }}
        />
        {options.map(o => (
          <button key={o.value} type="button" role="radio" aria-checked={o.value === value} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
