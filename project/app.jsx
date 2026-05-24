// app.jsx — root app, tweaks wiring, scroll reveals

function applyPalette(paletteKey) {
  const pal = PALETTES[paletteKey] || PALETTES.oxblood;
  const r = document.documentElement;
  Object.entries(pal.vars).forEach(([k, v]) => r.style.setProperty(k, v));
}

function useScrollReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

function App() {
  const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS);
  const [played, setPlayed] = React.useState(false);
  const [openProject, setOpenProject] = React.useState(null);

  // Apply palette
  React.useEffect(() => { applyPalette(t.palette); }, [t.palette]);

  // Re-observe reveals each time content changes
  useScrollReveal();

  // Body cursor lock while not played
  React.useEffect(() => {
    // body overflow gating: hidden until first play, then auto
    document.documentElement.style.overflow = played ? 'auto' : 'hidden';
    document.body.style.overflow = played ? 'auto' : 'hidden';
    return () => {
      document.documentElement.style.overflow = 'auto';
      document.body.style.overflow = 'auto';
    };
  }, [played]);

  // Re-trigger reveals after card style change so re-rendered cards animate in
  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    els.forEach(el => el.classList.remove('in'));
    requestAnimationFrame(() => {
      els.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in');
      });
    });
  }, [t.cardStyle]);

  return (
    <React.Fragment>
      <Cursor enabled={t.showCursor} />
      <Background mode={t.bgMotion} />

      <NavBar playedOnce={played} />

      <main style={{ position:'relative', zIndex:2 }}>
        <Hero leopardImage={t.leopardImage} onPlay={() => setPlayed(true)} />

        {/* sections after hero — body overflow gates scrolling until play */}
        <div>
          {t.showMarquee && (
            <Marquee
              items={[
                'PLAY IT AGAIN',
                'CAT. NO. 008',
                'EST. MMXXVI',
                'MONASH — CS / DATA SCI',
                'VOL. 01',
                'A DISCOGRAPHY',
                'ML LAB',
                '★',
              ]}
            />
          )}

          {/* Intro slab */}
          <section id="about" style={{ position:'relative', padding:'120px 28px 80px', display:'grid', gridTemplateColumns:'1.1fr 1fr', gap:64 }}>
            <div className="reveal">
              <div className="mono uppr" style={{ fontSize:10, color:'var(--ink-dim)', marginBottom:18 }}>§01 — Liner Notes</div>
              <h1 className="serif" style={{
                fontStyle:'italic', fontWeight:400,
                fontSize:'clamp(40px, 5.4vw, 76px)',
                lineHeight:1.02, margin:0, letterSpacing:'-0.015em',
                color:'var(--ink)', textWrap:'pretty',
              }}>
                A working diary of <em style={{ fontWeight:700, color:'var(--accent-2)' }}>machine learning</em> models — pressed, sleeved, &amp; <span style={{ color:'var(--crimson-2)' }}>filed</span> as I learn.
              </h1>
            </div>
            <div className="reveal reveal-d2" style={{ alignSelf:'end', display:'flex', flexDirection:'column', gap:18, maxWidth:420 }}>
              <p style={{ fontSize:15, lineHeight:1.55, margin:0, color:'var(--ink-mute)' }}>
                Each release is a model I built end-to-end: data, training notes, the weight file, and a short essay on what surprised me. Some are serious. Some are jokes that converged.
              </p>
              <p style={{ fontSize:15, lineHeight:1.55, margin:0, color:'var(--ink-mute)' }}>
                The aesthetic — leopard, crimson, antique gold — is on purpose. Math feels better when it's dressed up.
              </p>
              <div className="mono uppr" style={{ marginTop:10, fontSize:9, color:'var(--ink-dim)', display:'flex', justifyContent:'space-between' }}>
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

      <TweaksPanel title="Tweaks">
        <TweakSection label="Aesthetic" />
        <TweakSelect
          label="Palette"
          value={t.palette}
          options={Object.keys(PALETTES).map(k => ({ value: k, label: PALETTES[k].label }))}
          onChange={(v) => setTweak('palette', v)}
        />
        <TweakSelect
          label="Card style"
          value={t.cardStyle}
          options={[
            { value:'cd',       label:'CD jewel-case' },
            { value:'cassette', label:'Cassette tape' },
            { value:'stamp',    label:'Stamp' },
            { value:'mag',      label:'Magazine cover' },
          ]}
          onChange={(v) => setTweak('cardStyle', v)}
        />
        <TweakRadio
          label="Background"
          value={t.bgMotion}
          options={[
            { value:'mesh',  label:'Mesh' },
            { value:'grain', label:'Grain' },
            { value:'off',   label:'Off' },
          ]}
          onChange={(v) => setTweak('bgMotion', v)}
        />

        <TweakSection label="Hero" />
        <TweakText
          label="Leopard image URL"
          placeholder="(uses CSS pattern if blank)"
          value={t.leopardImage}
          onChange={(v) => setTweak('leopardImage', v)}
        />

        <TweakSection label="Chrome" />
        <TweakToggle
          label="Custom cursor"
          value={t.showCursor}
          onChange={(v) => setTweak('showCursor', v)}
        />
        <TweakToggle
          label="Ticker marquee"
          value={t.showMarquee}
          onChange={(v) => setTweak('showMarquee', v)}
        />

        <TweakSection label="Replay" />
        <TweakButton
          label="Replay hero"
          onClick={() => { window.scrollTo({ top:0, behavior:'smooth' }); setPlayed(false); setTimeout(()=>window.location.reload(), 400); }}
        />
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
