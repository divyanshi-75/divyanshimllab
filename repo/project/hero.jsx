// hero.jsx — play-button gate, staggered Bodoni reveal, leopard fill

function Hero({ onPlay, leopardImage }) {
  const [played, setPlayed] = React.useState(false);
  const [revealing, setRevealing] = React.useState(false);
  const btnRef = React.useRef(null);
  const stageRef = React.useRef(null);

  const chars = [
    { letter: 'D', leopard: true  },
    { letter: 'I', leopard: true  },
    { letter: 'V', leopard: true  },
    { letter: 'Y', leopard: false },
    { letter: 'A', leopard: true  },
    { letter: 'N', leopard: false },
    { letter: 'S', leopard: false },
    { letter: 'H', leopard: false },
    { letter: 'I', leopard: false },
  ];

  // magnetic pull on the play button
  React.useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;
    const move = (e) => {
      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width/2, cy = r.top + r.height/2;
      const dx = e.clientX - cx, dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const pull = Math.max(0, 1 - dist / 220);
      btn.style.transform = `translate(${dx*pull*0.35}px, ${dy*pull*0.35}px)`;
    };
    const out = () => { btn.style.transform = ''; };
    window.addEventListener('mousemove', move);
    btn.addEventListener('mouseleave', out);
    return () => {
      window.removeEventListener('mousemove', move);
      btn.removeEventListener('mouseleave', out);
    };
  }, [played]);

  const handlePlay = () => {
    if (played) return;
    setPlayed(true);
    setRevealing(true);
    onPlay && onPlay();
  };

  // Leopard fill — image if provided, else procedural pattern
  const leopardStyle = leopardImage
    ? {
        backgroundImage: `url("${leopardImage}")`,
        backgroundSize: 'auto 110%',
        backgroundPosition: 'center 30%',
      }
    : {
        backgroundColor: '#2a1c0c',
        backgroundImage: [
          'radial-gradient(ellipse 18px 13px at 18% 22%, #120a02 0 60%, transparent 62%)',
          'radial-gradient(ellipse 11px 9px  at 22% 18%, #d8b868 0 50%, transparent 60%)',
          'radial-gradient(ellipse 16px 12px at 64% 30%, #120a02 0 60%, transparent 62%)',
          'radial-gradient(ellipse 9px 7px   at 60% 26%, #e8c97a 0 50%, transparent 60%)',
          'radial-gradient(ellipse 20px 14px at 78% 70%, #120a02 0 60%, transparent 62%)',
          'radial-gradient(ellipse 12px 9px  at 74% 66%, #d8b868 0 50%, transparent 60%)',
          'radial-gradient(ellipse 17px 12px at 30% 78%, #120a02 0 60%, transparent 62%)',
          'radial-gradient(ellipse 11px 8px  at 26% 74%, #e8c97a 0 50%, transparent 60%)',
          'radial-gradient(ellipse 14px 10px at 48% 50%, #120a02 0 60%, transparent 62%)',
          'radial-gradient(ellipse 8px 6px   at 44% 46%, #d8b868 0 50%, transparent 60%)',
          'radial-gradient(circle at 50% 50%, #6a4a18 0%, #2a1c0c 70%)',
        ].join(','),
        backgroundSize: '140px 140px, 140px 140px, 140px 140px, 140px 140px, 140px 140px, 140px 140px, 140px 140px, 140px 140px, 140px 140px, 140px 140px, 100% 100%',
      };

  return (
    <section className="hero-stage" style={{
      position:'relative', width:'100%', height:'100vh',
      overflow:'hidden',
      display:'flex', alignItems:'center', justifyContent:'center',
      zIndex: 2,
    }}>
      {/* corner ticks — top-left + bottom corners */}
      <div className="mono uppr" style={cornerS('top','left')}>
        no. 01 / 26
      </div>
      <div className="mono uppr" style={cornerS('top','right')}>
        side a · play it again
      </div>
      <div className="mono uppr" style={cornerS('bottom','left')}>
        cat. divyanshi · vol. 01
      </div>
      <div className="mono uppr" style={cornerS('bottom','right')}>
        {Array.from({length:14}).map((_,i)=> <span key={i} style={{ display:'inline-block', width:2, height: 8 + (i%4)*2, background:'var(--ink-mute)', marginRight:2, verticalAlign:'middle' }}/>)}
        {' '}9 780000 000001
      </div>

      {/* radial highlight up top — handled by .hero-stage gradient */}

      {/* play state */}
      {!played && (
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:22, zIndex:10 }}>
          <button
            ref={btnRef}
            data-magnetic
            onClick={handlePlay}
            aria-label="Play"
            style={{
              width:104, height:104, borderRadius:'50%',
              border:'1px solid color-mix(in oklab, var(--accent) 70%, transparent)',
              background:'color-mix(in oklab, var(--accent) 8%, transparent)',
              display:'flex', alignItems:'center', justifyContent:'center',
              cursor:'none', outline:'none', position:'relative',
              transition:'transform .25s cubic-bezier(.2,.7,.2,1), background-color .3s',
              boxShadow:'inset 0 0 30px color-mix(in oklab, var(--accent) 10%, transparent)',
            }}
          >
            <span style={{
              position:'absolute', inset:-6, borderRadius:'50%',
              border:'0.5px dashed color-mix(in oklab, var(--accent) 50%, transparent)',
              animation:'spin 18s linear infinite',
            }}/>
            <div style={{
              width:0, height:0,
              borderTop:'14px solid transparent',
              borderBottom:'14px solid transparent',
              borderLeft:'22px solid var(--accent)',
              marginLeft:6,
            }}/>
          </button>
          <span className="mono uppr" style={{ fontSize:10, color:'var(--ink-mute)' }}>
            press play
          </span>
        </div>
      )}

      {/* reveal state */}
      {revealing && (
        <div ref={stageRef} className="staged" style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:24, zIndex:10 }}>
          <div className="mono uppr hero-fade-1" style={{
            fontSize:10, color:'var(--ink-dim)',
          }}>
            Cat. No. 01 — A Discography
          </div>

          <div style={{ position:'relative', display:'flex', alignItems:'baseline' }}>
            <div className="hero-halo" aria-hidden="true" />
            {chars.map((c, i) => (
              <span
                key={i}
                className="hero-script hero-char"
                style={{
                  fontWeight: 700,
                  fontSize:'clamp(74px, 13vw, 168px)',
                  letterSpacing:'-0.01em',
                  lineHeight:1,
                  ...(c.leopard
                    ? {
                        ...leopardStyle,
                        WebkitBackgroundClip:'text',
                        backgroundClip:'text',
                        color:'transparent',
                        textShadow: '0 0 22px color-mix(in oklab, var(--accent) 38%, transparent)',
                        filter:'drop-shadow(0 1px 0 rgba(0,0,0,.4))',
                      }
                    : {
                        color:'var(--ink)',
                        textShadow:'0 0 8px color-mix(in oklab, var(--ink) 18%, transparent)',
                      })
                }}
              >
                {c.letter}
              </span>
            ))}
          </div>

          <div className="mono uppr hero-fade-2" style={{
            fontSize:11, letterSpacing:'.32em',
            color:'var(--ink-mute)',
          }}>
            CS · Data Science · Monash
          </div>

          <div className="hero-fade-3" style={{
            marginTop:18,
            display:'flex', flexDirection:'column', alignItems:'center', gap:8,
          }}>
            <span className="mono uppr" style={{ fontSize:9, color:'var(--ink-dim)' }}>scroll · the catalog</span>
            <div style={{ width:1, height:48, background:'linear-gradient(to bottom, var(--accent), transparent)' }} />
          </div>
        </div>
      )}
    </section>
  );
}

function cornerS(v, h) {
  const base = {
    position:'absolute', zIndex:5,
    fontSize:9, color:'var(--ink-dim)',
  };
  base[v] = 20;
  base[h] = 28;
  return base;
}

Object.assign(window, { Hero });
