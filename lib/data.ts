export interface Param {
  label: string;
  min: number;
  max: number;
  unit: string;
  decimals: number;
}

export interface Project {
  cat: string;
  side: string;
  title: string;
  sub: string;
  year: string;
  runtime: string;
  tags: string[];
  palette: 'leopard' | 'crimson' | 'gold';
  cover: string;
  param: Param;
  summary: string;
  tracks: string[];
}

export interface PaletteConfig {
  label: string;
  swatch: string[];
  vars: Record<string, string>;
}

export const PALETTES: Record<string, PaletteConfig> = {
  oxblood: {
    label: 'Oxblood',
    swatch: ['#0a0807', '#8b1a1a', '#c8a454'],
    vars: {
      '--bg':        '#0a0807',
      '--ink':       '#f0ede6',
      '--ink-mute':  'rgba(240,237,230,0.55)',
      '--ink-dim':   'rgba(240,237,230,0.32)',
      '--accent':    '#c8a454',
      '--accent-2':  '#e8c97a',
      '--accent-3':  '#8a6430',
      '--crimson':   '#8b1a1a',
      '--crimson-2': '#b22222',
      '--hair':      'rgba(240,237,230,0.08)',
      '--tape':      'rgba(200,164,84,0.12)',
    },
  },
  midnight: {
    label: 'Midnight Gold',
    swatch: ['#080808', '#c8a454', '#1a1a1a'],
    vars: {
      '--bg':        '#070605',
      '--ink':       '#f3efe5',
      '--ink-mute':  'rgba(243,239,229,0.55)',
      '--ink-dim':   'rgba(243,239,229,0.32)',
      '--accent':    '#d8b868',
      '--accent-2':  '#f0d898',
      '--accent-3':  '#8a6430',
      '--crimson':   '#5b1414',
      '--crimson-2': '#7a1a1a',
      '--hair':      'rgba(243,239,229,0.08)',
      '--tape':      'rgba(216,184,104,0.12)',
    },
  },
  bone: {
    label: 'Bone & Ink',
    swatch: ['#ebe5d6', '#1a1612', '#8b1a1a'],
    vars: {
      '--bg':        '#ebe5d6',
      '--ink':       '#1a1612',
      '--ink-mute':  'rgba(26,22,18,0.62)',
      '--ink-dim':   'rgba(26,22,18,0.4)',
      '--accent':    '#8a6430',
      '--accent-2':  '#c8a454',
      '--accent-3':  '#5b3f18',
      '--crimson':   '#8b1a1a',
      '--crimson-2': '#a52525',
      '--hair':      'rgba(26,22,18,0.14)',
      '--tape':      'rgba(138,100,48,0.14)',
    },
  },
};

export const PROJECTS: Project[] = [
  {
    cat: '001', side: 'A',
    title: 'Leopard Latent',
    sub: 'Variational autoencoder on big-cat morphology',
    year: '2026', runtime: '04:21',
    tags: ['VAE', 'PyTorch', 'CelebA-Lite'],
    palette: 'leopard',
    cover: '/assets/cover-001-leopard-latent.jpg',
    param: { label: 'LATENT DIM', min: 8, max: 128, unit: '', decimals: 0 },
    summary: 'Encodes the morphology of big cats into a 64-dim latent grid. Decoder hallucinates new fur patterns by sampling from the prior. Trained on a private dataset of ~2.4k crops.',
    tracks: ['Encode the spots', 'Latent prowl', 'Decode in moonlight', 'KL divergence (bonus)'],
  },
  {
    cat: '002', side: 'B',
    title: 'Crimson Forecast',
    sub: 'Time-series transformer on equity drift',
    year: '2026', runtime: '06:08',
    tags: ['Transformer', 'JAX', 'OHLCV'],
    palette: 'crimson',
    cover: '/assets/cover-002-crimson-forecast.jpg',
    param: { label: 'LOOKBACK', min: 5, max: 90, unit: 'd', decimals: 0 },
    summary: 'Decoder-only transformer that predicts the next-day close from a rolling OHLCV window. Less about money, more about whether attention catches volatility regimes.',
    tracks: ['Volatility (intro)', 'Attention is all you need, daddy', 'Backtest blues', 'Sharpe in the dark'],
  },
  {
    cat: '003', side: 'A',
    title: 'Goldfoil Diffusion',
    sub: 'Tiny latent diffusion on hand-curated textures',
    year: '2026', runtime: '03:44',
    tags: ['Diffusion', 'U-Net', 'LoRA'],
    palette: 'gold',
    cover: '/assets/cover-003-goldfoil-diffusion.jpg',
    param: { label: 'STEPS', min: 8, max: 100, unit: '', decimals: 0 },
    summary: 'Tiny latent diffusion model fine-tuned with LoRA on hand-curated foil + fabric textures. DDIM sampler, 24-step default. Outputs feel like scanned magazine spreads.',
    tracks: ['Noise schedule, slow', 'Foil bloom', 'Sampler — DDIM, 24 steps'],
  },
  {
    cat: '004', side: 'B',
    title: 'Saturn Returns',
    sub: 'Astrology-conditioned text generation. unserious.',
    year: '2025', runtime: '05:32',
    tags: ['GPT-2 ft', 'RAG', 'For fun'],
    palette: 'crimson',
    cover: '/assets/cover-004-saturn-returns.jpg',
    param: { label: 'TEMPERATURE', min: 0.1, max: 1.5, unit: '', decimals: 2 },
    summary: 'Fine-tuned GPT-2 small on a curated astrology RAG corpus. Outputs natal-chart-flavored advice you should not act on. Unserious. Charming.',
    tracks: ['Natal chart parser', 'Vibes embedding', 'Mercury retrograde (skit)'],
  },
  {
    cat: '005', side: 'A',
    title: 'Tigerstamp Classifier',
    sub: 'ResNet fine-tune on philatelic archive scans',
    year: '2025', runtime: '02:55',
    tags: ['ResNet-18', 'Aug', 'fastai'],
    palette: 'leopard',
    cover: '/assets/cover-005-tigerstamp.jpg',
    param: { label: 'THRESHOLD', min: 0.1, max: 0.9, unit: '', decimals: 2 },
    summary: 'ResNet-18 fine-tune classifying scans from a 1950s philatelic archive into 12 motifs. Heavy augmentation. Top-1 of 87.3% on the held-out scan set.',
    tracks: ['Rotate, jitter, repeat', 'Top-1 swagger', 'Confusion matrix waltz'],
  },
  {
    cat: '006', side: 'B',
    title: 'Chaos Theory',
    sub: 'Butterfly-effect RL agent in a small grid world',
    year: '2025', runtime: '04:00',
    tags: ['DQN', 'Gymnasium', 'Reward shaping'],
    palette: 'gold',
    cover: '/assets/cover-006-chaos-theory.jpg',
    param: { label: 'EPSILON', min: 0.01, max: 0.5, unit: '', decimals: 2 },
    summary: 'A DQN agent in a 12×12 grid world that rewards finding flowers and punishes touching the wrong butterflies. Studies how tiny epsilon shifts change long-run policy.',
    tracks: ['Episode 000', 'Exploration heat', 'Convergence (or not)'],
  },
  {
    cat: '007', side: 'A',
    title: 'Unleashed',
    sub: 'Vision-language captioner for fashion editorials',
    year: '2024', runtime: '05:17',
    tags: ['CLIP', 'BLIP', 'Vogue-archive'],
    palette: 'crimson',
    cover: '/assets/cover-007-unleashed.jpg',
    param: { label: 'TOP-K', min: 1, max: 50, unit: '', decimals: 0 },
    summary: 'Frozen CLIP image encoder + BLIP captioner, fine-tuned with editorial captions scraped from public archives. Output is overconfident and a little italic.',
    tracks: ['Tokenize the runway', 'Caption: italic', 'Top-k = 3, please'],
  },
  {
    cat: '008', side: 'B',
    title: 'Iconic',
    sub: 'Periodic-table-of-songs recommender',
    year: '2024', runtime: '03:09',
    tags: ['Collab filter', 'ALS', 'Embeddings'],
    palette: 'leopard',
    cover: '/assets/cover-008-iconic.jpg',
    param: { label: 'K NEIGHBORS', min: 1, max: 30, unit: '', decimals: 0 },
    summary: 'ALS factorization on listening logs from my own library. Recommends new songs by drawing nearest neighbors in the learned embedding space. Periodic-table-styled.',
    tracks: ['Cold start, warm heart', 'Implicit feedback', 'Encore — for the algorithm'],
  },
];
