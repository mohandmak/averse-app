'use strict';
{
const $ = id => document.getElementById(id);
const FS = 'https://freesound.org/people/', CC0 = 'CC0', BY = 'CC BY';
const MOOD = ['Projet Moodist', 'https://github.com/remvze/moodist', 'Pixabay ou CC0'];

/* ---------- Catalogue ---------- */
const P = { // icônes 24 × 24
  drop: 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z',
  heavy: 'M7 13a4 4 0 0 1 0-8 5 5 0 0 1 9.500-.5A4.300 4.300 0 0 1 17 13zM8 16l-1.500 5M12.500 16 11 21M17 16l-1.500 5',
  leaf: 'M5 19C4 10 10 4 20 4c0 10-6 16-15 15zm0 0 8-8',
  palm: 'M12 21c1-5 1-8 0-12m0 0C9 5 5 5 3 8c3-1 6 0 9 1zm0 0c3-4 7-4 9-1-3-1-6 0-9 1zm0 0c-1-3 1-6 4-6-2 2-3 4-4 6z',
  roof: 'M3 12 12 5l9 7M6 11v9h12v-9M9 1.500V4M15 1.500V4M12 1v1',
  tent: 'M12 4 3 20h18zM12 11l-4 9m4-9 4 9',
  window: 'M5 3h14v18H5zM12 3v18M5 12h14',
  balcony: 'M4 9a8 6 0 0 1 16 0zM3 21h18M5 14h14M6 14v7M10 14v7M14 14v7M18 14v7',
  far: 'M7 14a4 4 0 0 1 0-8 5 5 0 0 1 9.500-.5A4.300 4.300 0 0 1 17 14zM12 14l-2 3h3l-2 4',
  bolt: 'M13 2 5 14h6l-1 8 9-13h-6z',
  rumble: 'M2 12c2-5 4-5 5 0s3 5 5 0 3-5 5 0 3 5 5 0',
  hail: 'M7 12a4 4 0 0 1 0-8 5 5 0 0 1 9.500-.5A4.300 4.300 0 0 1 17 12zM8 16.500v.01M13 16v.01M17.500 17v.01M10.500 20.500v.01M15.500 21v.01',
  tree: 'M12 21v-6m0 0c-5 0-7-3-6-6 0-4 3-6 6-6s6 2 6 6c1 3-1 6-6 6z',
  wind: 'M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7',
  wave: 'M2 9c3-4 5-4 8 0s5 4 8 0c1.500-2 3-2 4-1M2 16c3-4 5-4 8 0s5 4 8 0c1.500-2 3-2 4-1',
  brook: 'M8 3c5 3-3 6 2 9s-3 6 2 9M15 3c5 3-3 6 2 9s-3 6 2 9',
  fire: 'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-4 3-5 0 2 1 3 2 3 1-3-1-5 1-9z',
  moon: 'M20 14A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10z'
};
// id, nom, icône, crédit [auteur, lien, licence], effet sur le paysage {r: pluie, w: vent, h: grêle}
const GROUPS = [
  ['Pluie', [
    ['pluie-douce', 'Pluie douce', 'drop', ['Garuda1982', FS + 'Garuda1982/sounds/852917/', CC0], { r: .35 }],
    ['pluie-forte', 'Pluie forte', 'heavy', ['jmbphilmes', FS + 'jmbphilmes/sounds/200270/', CC0], { r: 1 }],
    ['foret', 'Pluie en forêt', 'leaf', ['Corsica_S', FS + 'Corsica_S/sounds/169031/', BY], { r: .55 }],
    ['tropicale', 'Pluie tropicale', 'palm', ['nyoz', FS + 'nyoz/sounds/614204/', CC0], { r: .9 }]]],
  ['À l\'abri', [
    ['tole', 'Toit de tôle', 'roof', MOOD, { r: .7 }],
    ['tente', 'Toile de tente', 'tent', ['venaportae', FS + 'venaportae/sounds/174874/', CC0], { r: .6 }],
    ['fenetre', 'Contre la fenêtre', 'window', MOOD, { r: .5 }],
    ['balcon', 'Sous l\'auvent', 'balcony', ['DragonOfDoom', FS + 'DragonOfDoom/sounds/530101/', CC0], { r: .6 }]]],
  ['Orage', [
    ['orage-lointain', 'Orage lointain', 'far', ['myLoop', FS + 'myLoop/sounds/856815/', CC0], { r: .5 }],
    ['orage', 'Orage proche', 'bolt', ['RHumphries', FS + 'RHumphries/sounds/2523/', BY], { r: .5, w: .3 }],
    ['tonnerre', 'Tonnerre seul', 'rumble', ['RHumphries et projet Moodist', FS + 'RHumphries/sounds/2523/', 'CC BY, Pixabay ou CC0'], {}],
    ['grele', 'Grêle', 'hail', ['Synthèse, avec une pluie de jmbphilmes', FS + 'jmbphilmes/sounds/200270/', CC0], { r: .2, h: 1 }]]],
  ['Vent et nature', [
    ['vent-arbres', 'Vent en forêt', 'tree', MOOD, { w: .6 }],
    ['vent-siffle', 'Vent qui siffle', 'wind', MOOD, { w: 1 }],
    ['vagues', 'Vagues', 'wave', ['Luftrum', FS + 'Luftrum/sounds/48412/', BY], {}],
    ['ruisseau', 'Ruisseau', 'brook', ['gluckose', FS + 'gluckose/sounds/333987/', CC0], {}],
    ['feu', 'Feu de camp', 'fire', MOOD, {}],
    ['grillons', 'Grillons', 'moon', MOOD, {}]]]
];
const SOUNDS = Object.fromEntries(GROUPS.flatMap(g => g[1]).map(([id, name, icon, credit, fx]) => [id, { name, icon, credit, fx }]));
const PRESETS = [
  ['Cabane sous la pluie', { tole: .7, 'vent-arbres': .3, tonnerre: .35 }],
  ['Nuit d\'orage', { 'pluie-forte': .65, orage: .6, 'vent-siffle': .3 }],
  ['Sous la tente', { tente: .75, 'orage-lointain': .45 }],
  ['Forêt mouillée', { foret: .75, ruisseau: .3, grillons: .3 }],
  ['Averse de grêle', { grele: .65, 'pluie-forte': .4, 'vent-siffle': .35 }],
  ['Bord de mer', { vagues: .7, 'pluie-douce': .45 }]
];
const MAX = 6, url = id => `sounds/${id === 'tonnerre' ? 'coups' : id}.mp3`;
const STORM = ['tonnerre', 'orage', 'orage-lointain'];            // s'effacent avant la pluie
// Coups de tonnerre séparés dans coups.mp3 : [début, durée] en secondes
const CLAPS = [[0, 16], [16.3, 16], [32.6, 16], [48.9, 12.65], [61.85, 13], [75.15, 13], [88.45, 13], [101.75, 13], [115.05, 13], [128.35, 13]];
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* ---------- État enregistré ---------- */
const get = (k, d) => { try { return JSON.parse(localStorage.getItem('averse.' + k)) ?? d; } catch { return d; } };
const put = (k, v) => { try { localStorage.setItem('averse.' + k, JSON.stringify(v)); } catch {} };
const clean = m => Object.fromEntries(Object.entries(m || {}).filter(([k, v]) => SOUNDS[k] && v >= 0 && v <= 1).slice(0, MAX));
let mix = {}, last = clean(get('last', get('mix', {})));            // l'app s'ouvre vide, la dernière nuit reste à portée
let saved = get('saved', []);
let minutes = get('minutes', 30), fadeMin = get('fade', 3), safe = get('safe', false);
let playing = false, left = minutes * 60;          // secondes restantes quand la lecture est en pause

/* ---------- Audio commun ---------- */
const el = new Audio(); el.setAttribute('playsinline', '');
const gainOf = v => v * v * 1.5;
const fadeLen = () => Math.min(fadeMin * 60, minutes * 30);        // jamais plus de la moitié de la minuterie
const level = r => minutes && r < fadeLen() ? Math.max(0, r / fadeLen()) ** 2 : 1;
// Les orages s'éteignent juste avant que la pluie commence à baisser, sauf s'ils sont seuls.
const stormLen = () => { const k = Object.keys(mix); return k.some(i => STORM.includes(i)) && k.some(i => !STORM.includes(i)) ? Math.min(120, fadeLen()) : 0; };
const stormLevel = r => { const F = fadeLen(), S = stormLen(); return !minutes || !S || r >= F + S ? 1 : r <= F ? 0 : ((r - F) / S) ** 2; };
const XF = 2.5, EDGE = .06;

async function bytes(id) {
  const hit = self.caches && await caches.match(new URL(url(id), location.href).pathname).catch(() => null);
  const r = hit || await fetch(url(id));
  if (!r.ok) throw new Error('son introuvable : ' + id);
  return r.arrayBuffer();
}
// Fond la fin du son dans son début : la boucle devient inaudible.
function seamless(b) {
  const n = Math.round(XF * b.sampleRate), a = Math.round(EDGE * b.sampleRate), z = b.length - a;
  for (let c = 0; c < b.numberOfChannels; c++) {
    const d = b.getChannelData(c);
    for (let i = 0; i < n; i++) { const t = i / n * Math.PI / 2; d[z - n + i] = d[z - n + i] * Math.cos(t) + d[a + i] * Math.sin(t); }
  }
  b.from = (a + n) / b.sampleRate; b.to = z / b.sampleRate;
  return b;
}
const decode = async (ctx, id) => { const raw = await bytes(id); const b = await new Promise((ok, no) => ctx.decodeAudioData(raw, ok, no)); return id === 'tonnerre' ? b : seamless(b); };
function source(ctx, b) {
  const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = b.from; s.loopEnd = b.to;
  s.at = b.from + Math.random() * (b.to - b.from); return s;
}
// Un coup de tonnerre au hasard : lequel, à quelle distance, de quel côté.
let heardClaps = [];
function clap(ctx, b, t, to, first) {
  let k; do k = Math.floor(Math.random() * CLAPS.length); while (heardClaps.includes(k));
  heardClaps = [k, ...heardClaps].slice(0, 4);
  const far = first ? .35 : Math.random(), s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), p = ctx.createStereoPanner();
  s.buffer = b; s.playbackRate.value = .82 + Math.random() * .3; f.type = 'lowpass'; f.frequency.value = 5000 * .08 ** far;
  g.gain.value = (1 - .7 * far) * (.75 + Math.random() * .25); p.pan.value = Math.random() * 1.2 - .6;
  s.connect(f).connect(g).connect(p).connect(to); s.start(t, CLAPS[k][0], CLAPS[k][1]);
  return s;
}
const gap = () => 9 + Math.min(70, -Math.log(1 - Math.random()) * 24);   // de 9 à 79 s, environ 32 s en moyenne
function limiter(ctx) {
  const c = ctx.createDynamicsCompressor();
  c.threshold.value = -10; c.knee.value = 8; c.ratio.value = 12; c.attack.value = .004; c.release.value = .25; return c;
}

/* ---------- Moteur direct ----------
   Le contexte audio ne touche jamais ctx.destination : il passe par un flux lu dans <audio>.
   C'est la condition qu'iOS impose pour ne pas le suspendre quand l'écran se verrouille. */
const live = {
  voices: new Map(),
  open() {
    if (this.ctx) return;
    const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'playback' });
    this.bus = c.createGain(); this.storm = c.createGain(); this.storm.connect(this.bus); this.master = c.createGain(); this.fade = c.createGain(); this.out = c.createMediaStreamDestination();
    this.master.gain.value = 0;
    this.bus.connect(limiter(c)).connect(this.master).connect(this.fade).connect(this.out);
  },
  async start() {
    this.open();
    clearTimeout(this.sleep);
    if (el.srcObject !== this.out.stream) { el.removeAttribute('src'); el.loop = false; el.srcObject = this.out.stream; }
    const go = [el.play(), this.ctx.resume()];   // dans le geste de l'utilisateur, avant tout await
    this.sync();
    await Promise.all(go);
    const g = this.master.gain, t = this.ctx.currentTime;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(1, t + 1.5);
    this.plan(left);
  },
  sync() {
    for (const [id, v] of this.voices) if (!(id in mix)) this.drop(id, v);
    for (const id in mix) this.voices.has(id) ? this.volume(id) : this.add(id);
    if (this.stopper) this.calm();
  },
  async add(id) {
    const v = { gain: this.ctx.createGain() }; this.voices.set(id, v); v.gain.gain.value = 0; v.gain.connect(STORM.includes(id) ? this.storm : this.bus); busy(id, true);
    try {
      const b = await decode(this.ctx, id);
      if (this.voices.get(id) !== v) return;
      if (id === 'tonnerre') { v.buf = b; v.src = new Set(); v.next = this.ctx.currentTime + .8; this.fill(v, true); }
      else { v.src = source(this.ctx, b); v.src.connect(v.gain); v.src.start(0, v.src.at); }
      this.ramp(v, gainOf(mix[id]), 1.2);
    } catch (e) {
      console.error(e);
      if (this.voices.get(id) === v) { this.voices.delete(id); v.gain.disconnect(); delete mix[id]; changed(); toast(`« ${SOUNDS[id].name} » n'a pas pu être chargé. Vérifie ta connexion.`); }
    } finally { busy(id, false); }
  },
  // Prévoit dix minutes de tonnerre d'avance, pour ne pas dépendre de la page quand l'écran est éteint.
  fill(v, first) {
    while (v.next < this.ctx.currentTime + 600) {
      const s = clap(this.ctx, v.buf, v.next, v.gain, first); first = false; v.src.add(s); v.next += gap();
      s.onended = () => { v.src.delete(s); if (this.voices.get('tonnerre') === v) this.fill(v); };
    }
  },
  quiet(v, t) { for (const s of v.src instanceof Set ? v.src : v.src ? [v.src] : []) { s.onended = null; try { s.stop(t); } catch {} } },
  ramp(v, to, sec) { const g = v.gain.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + sec); },
  volume(id) { const v = this.voices.get(id); if (v?.src) this.ramp(v, gainOf(mix[id]), .08); },
  drop(id, v) {
    this.voices.delete(id);
    if (!v.src) return v.gain.disconnect();
    this.ramp(v, 0, .7); this.quiet(v, this.ctx.currentTime + .8); setTimeout(() => v.gain.disconnect(), 1500);
  },
  // La baisse et l'arrêt sont programmés d'avance dans le moteur audio : ils ne dépendent pas de la page.
  plan(r) {
    const c = this.ctx, t = c.currentTime;
    if (this.stopper) { this.stopper.onended = null; this.stopper.stop(); this.stopper = null; }
    this.end = minutes ? t + r : null;
    this.shape(this.fade.gain, level, 0, fadeLen());
    if (!minutes) return this.calm();
    const s = this.stopper = c.createConstantSource(), mute = c.createGain(); mute.gain.value = 0;
    s.connect(mute).connect(this.out); s.start(); s.stop(this.end); s.onended = finish;
    this.calm();
  },
  calm() { this.shape(this.storm.gain, stormLevel, fadeLen(), fadeLen() + stormLen()); },
  // Programme un volume qui suit lv(secondes restantes) entre hi et lo secondes de la fin.
  shape(g, lv, lo, hi) {
    const t = this.ctx.currentTime, now = g.value, r = this.end == null ? Infinity : this.end - t;
    g.cancelScheduledValues(t);
    if (r > hi + 2) { g.setValueAtTime(now, t); g.linearRampToValueAtTime(1, t + 1.5); } else g.setValueAtTime(lv(r), t);
    if (r === Infinity || hi <= lo || r <= lo) return;
    const a = Math.min(hi, r); g.setValueAtTime(lv(a), this.end - a);
    for (let i = 1; i <= 24; i++) { const q = a - (a - lo) * i / 24; g.linearRampToValueAtTime(lv(q), this.end - q); }
  },
  left() { return this.end == null ? 0 : Math.max(0, this.end - this.ctx.currentTime); },
  stop(now) {
    if (!this.ctx) return;
    const g = this.master.gain, t = this.ctx.currentTime;
    if (this.stopper) { this.stopper.onended = null; this.stopper.stop(); this.stopper = null; }
    this.fade.gain.cancelScheduledValues(t); this.fade.gain.setValueAtTime(this.fade.gain.value, t);
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + .35);
    clearTimeout(this.sleep);
    const off = () => { if (playing && engine === this) return; el.pause(); for (const [id, v] of this.voices) { this.quiet(v); v.gain.disconnect(); this.voices.delete(id); } this.ctx.suspend(); };
    now ? off() : this.sleep = setTimeout(off, 400);
  }
};

/* ---------- Moteur renforcé ----------
   Le mélange est calculé en un vrai fichier audio, lu en boucle comme un morceau de musique. */
const RATE = 32000, LOOP = 120;
function wav(parts, size) {
  const h = new DataView(new ArrayBuffer(44)), s = (o, t) => [...t].forEach((c, i) => h.setUint8(o + i, c.charCodeAt(0)));
  s(0, 'RIFF'); h.setUint32(4, 36 + size, true); s(8, 'WAVEfmt '); h.setUint32(16, 16, true); h.setUint16(20, 1, true); h.setUint16(22, 2, true);
  h.setUint32(24, RATE, true); h.setUint32(28, RATE * 4, true); h.setUint16(32, 4, true); h.setUint16(34, 16, true); s(36, 'data'); h.setUint32(40, size, true);
  return URL.createObjectURL(new Blob([h, ...parts], { type: 'audio/wav' }));
}
const file = {
  job: 0,
  use(src, loop, at) {
    const old = this.src; this.swap = true; el.srcObject = null; el.loop = loop; el.src = this.src = src;
    if (at) el.addEventListener('loadedmetadata', () => { el.currentTime = at; }, { once: true });
    if (old) setTimeout(() => URL.revokeObjectURL(old), 2000);
    return el.play().finally(() => { this.swap = false; });
  },
  async start() {
    this.end = null; this.fading = false;
    const unlock = this.use(wav([new Int16Array(RATE * 2)], RATE * 4), true);  // silence : débloque la lecture dans le geste
    await unlock; await this.render();
  },
  async render(at = 0) {
    const job = ++this.job, ids = Object.keys(mix), S = stormLen(), n = LOOP * RATE, x = 3 * RATE;
    ids.forEach(id => busy(id, true));
    try {
      // Voies 0-1 : le mélange ; voies 2-3 : les orages, gardés à part pour les éteindre en premier
      const o = new OfflineAudioContext(4, n + x, RATE), join = o.createChannelMerger(4), bus = [0, 2].map(k => { const l = limiter(o), s = o.createChannelSplitter(2); l.connect(s); s.connect(join, 0, k); s.connect(join, 1, k + 1); return l; });
      join.connect(o.destination);
      await Promise.all(ids.map(async id => { const b = await decode(o, id), g = o.createGain(); g.gain.value = gainOf(mix[id] ?? 0); g.connect(bus[S && STORM.includes(id) ? 1 : 0]);
        if (id === 'tonnerre') for (let t = 1; t < LOOP; t += gap()) clap(o, b, t, g, t === 1); else { const s = source(o, b); s.connect(g); s.start(0, s.at); }
      }));
      const b = await o.startRendering();
      if (job !== this.job || !playing) return;
      const pcm = new Int16Array(n * 2), rest = S ? new Int16Array(n * 2) : pcm, storm = S ? new Int16Array(n * 2) : null, q = v => Math.max(-1, Math.min(1, v)) * 32767;
      const ch = [0, 1, 2, 3].map(k => b.getChannelData(k)), pick = (d, i) => { if (i >= x) return d[i]; const t = i / x * Math.PI / 2; return d[i] * Math.sin(t) + d[n + i] * Math.cos(t); };
      for (let i = 0; i < n; i++) for (const k of [0, 1]) {
        const a = pick(ch[k], i), z = S ? pick(ch[k + 2], i) : 0, j = i * 2 + k;
        pcm[j] = q(a + z); if (S) { rest[j] = q(a); storm[j] = q(z); }
      }
      this.pcm = rest; this.storm = storm; this.S = S;
      if (this.end == null && minutes) this.end = Date.now() + left * 1000;
      if (minutes && this.left() <= fadeLen() + S) return this.lower();
      this.fading = false;
      const part = new Blob([pcm]);
      await this.use(wav(Array(5).fill(part), part.size * 5), true, at);
    } finally { ids.forEach(id => busy(id, false)); ui(); }
  },
  lower() { // fichier final, avec la baisse déjà inscrite dedans
    if (!this.pcm) return;
    this.fading = true;
    const r = this.left(), n = Math.max(1, Math.round(r * RATE)), out = new Int16Array(n * 2), p = this.pcm, z = this.storm, off = Math.floor((el.currentTime || 0) * RATE) * 2;
    let g = 1, s = 1;
    for (let i = 0; i < n; i++) {
      if (i % 128 === 0) { g = level(r - i / RATE); s = z ? stormLevel(r - i / RATE) : 0; }
      for (const k of [0, 1]) { const j = (off + i * 2 + k) % p.length; out[i * 2 + k] = Math.max(-32767, Math.min(32767, p[j] + (z ? z[j] * s : 0))) * g; }
    }
    return this.use(wav([out], out.byteLength), false);
  },
  sync() { clearTimeout(this.wait); this.wait = setTimeout(() => playing && this.render().catch(fail), 600); },
  volume() { this.sync(); },
  plan(r) { this.end = minutes ? Date.now() + r * 1000 : null; if (this.fading) { this.fading = false; this.render().catch(fail); } },
  left() { return this.end == null ? 0 : Math.max(0, (this.end - Date.now()) / 1000); },
  tick() { if (playing && minutes && this.end != null && !this.fading && this.pcm && this.left() <= fadeLen() + this.S) this.lower(); },
  stop() { this.job++; clearTimeout(this.wait); this.pcm = this.storm = null; this.end = null; el.pause(); }
};
el.addEventListener('timeupdate', () => engine === file && file.tick());
el.addEventListener('ended', () => { if (playing && engine === file && file.fading) finish(); });
el.addEventListener('pause', () => { if (playing && !file.swap && !el.ended) pause(); });   // appel, écouteurs débranchés…

let engine = safe ? file : live;
const fail = e => { console.error(e); pause(); toast('La lecture a été bloquée. Touche le bouton de lecture encore une fois.'); };

/* ---------- Commandes ---------- */
const count = () => Object.keys(mix).length;
const remain = () => playing && (engine === file ? file.end != null : live.stopper) ? engine.left() : left;
let since = 0;
function remember() { if (!count()) return; last = { ...mix }; put('last', last); since = Infinity; }   // « ma dernière nuit »
function play() {
  if (playing) return;
  if (!count()) { if (!Object.keys(last).length) return toast('Choisis d\'abord un son.'); mix = { ...last }; }
  if (navigator.audioSession) try { navigator.audioSession.type = 'playback'; } catch {}   // joue même en mode silencieux
  if (!minutes) left = 0; else if (left < 1) left = minutes * 60;
  playing = true; refresh();
  Promise.resolve(engine.start()).then(ui, e => playing && fail(e));
}
function pause() {
  if (!playing) return;
  left = minutes ? remain() : 0; playing = false; engine.stop(); ui();
}
function finish() {
  if (!playing) return;
  remember(); playing = false; left = minutes * 60; engine.stop(true); mix = {}; refresh();
  $('status').textContent = $('nstate').textContent = 'Bonne nuit';
}
function refresh() { tiles(); mixes(); ui(); }
function changed() {
  since = Date.now();
  if (!count()) { pause(); left = minutes * 60; } else if (playing) engine.sync();
  refresh();
}
function toggle(id) {
  const on = !(id in mix);
  if (on && count() >= MAX) return toast(`${MAX} sons à la fois au maximum. Retires-en un d'abord.`);
  if (on) mix[id] = .6; else delete mix[id];
  changed(); if (on) play();
}
function load(m) { mix = clean(m); changed(); play(); }
function clear() {
  const was = { mix, playing, left: remain() };
  mix = {}; changed();
  toast('Tout est effacé.', 'Annuler', () => { mix = was.mix; left = was.left; changed(); if (was.playing) play(); });
}
function setTimer(m) { minutes = m; left = m * 60; put('minutes', m); if (playing) engine.plan(left); timerUi(); ui(); }
function extend() { if (!minutes) return; left = Math.min(43200, remain() + 900); if (playing) engine.plan(left); ui(); }

/* ---------- Affichage ---------- */
const mmss = s => { s = Math.ceil(s); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, p = n => String(n).padStart(2, '0'); return h ? `${h}:${p(m)}:${p(s % 60)}` : `${m}:${p(s % 60)}`; };
const dur = m => !m ? 'Sans fin' : m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`;
const names = m => Object.keys(m).map(k => SOUNDS[k].name).join(', ');
const waiting = new Set();
function busy(id, on) { on ? waiting.add(id) : waiting.delete(id); document.querySelector(`[data-s="${id}"]`)?.classList.toggle('load', on); }
let toastT;
function toast(t, label, act) {
  const box = $('toast'), hide = () => box.classList.remove('show'); box.textContent = t;
  if (label) { const b = document.createElement('button'); b.textContent = label; b.onclick = () => { hide(); act(); }; box.append(b); }
  box.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(hide, label ? 8000 : 5000);
}

$('sounds').innerHTML = GROUPS.map(([g, l], i) => `<section aria-labelledby="g${i}"><h2 id="g${i}">${g}</h2><div class="grid">${l.map(([id, n, ic]) =>
  `<div class="s" data-s="${id}"><button aria-pressed="false">${svg(P[ic])}<span>${n}</span></button><input type="range" id="v-${id}" min="5" max="100" aria-label="Volume, ${n}"></div>`).join('')}</div></section>`).join('');
function tiles() {
  for (const d of document.querySelectorAll('.s')) {
    const id = d.dataset.s, on = id in mix, r = d.lastElementChild;
    d.classList.toggle('on', on); d.firstElementChild.setAttribute('aria-pressed', on);
    if (on) { r.value = Math.round(mix[id] * 100); r.style.setProperty('--v', (r.value - 5) / .95 + '%'); }
  }
}
$('sounds').addEventListener('click', e => { const b = e.target.closest('.s button'); if (b) toggle(b.parentNode.dataset.s); });
$('sounds').addEventListener('input', e => {
  const id = e.target.parentNode.dataset.s; if (!(id in mix)) return;
  mix[id] = e.target.value / 100; e.target.style.setProperty('--v', (e.target.value - 5) / .95 + '%'); since = Date.now(); if (playing) engine.volume(id); mixes();
});

const same = m => { const a = Object.keys(m), c = clean(m); return a.length === Object.keys(mix).length && a.every(k => Math.abs((mix[k] ?? -1) - c[k]) < .005); };
let shown = '';
function mixes() {
  const html = saved.map((m, i) => `<span><button data-u="${i}" aria-pressed="${same(m.mix)}">${esc(m.name)}</button><button data-e="${i}" aria-label="Modifier ${esc(m.name)}">${svg('M6 12v.01M12 12v.01M18 12v.01')}</button></span>`).join('')
    + PRESETS.map(([n, m], i) => `<button data-p="${i}" aria-pressed="${same(m)}">${n}</button>`).join('');
  if (html !== shown) $('mixes').innerHTML = shown = html;
}
let editing = 0;
$('mixes').addEventListener('click', e => {
  const d = e.target.closest('button')?.dataset; if (!d) return;
  if (d.e) { editing = +d.e; $('rname').value = saved[editing].name; $('dmix').showModal(); return; }
  load(d.u ? saved[d.u].mix : PRESETS[d.p][1]);
});

const chips = (box, key, list, text) => { $(box).innerHTML = list.map(m => `<button data-${key}="${m}">${text(m)}</button>`).join(''); };
const press = (box, v) => { for (const b of $(box).children) b.setAttribute('aria-pressed', +Object.values(b.dataset)[0] === v); };
chips('mins', 'm', [15, 30, 45, 60, 90, 120, 480, 0], dur); chips('fades', 'f', [1, 3, 5, 10], m => `${m} min`);

// Roulettes : on fait défiler, la valeur au centre est choisie.
const ROW = 44, wheels = [['wh', 12], ['wm', 59]].map(([id, max]) => {
  const w = $(id); w.innerHTML = Array.from({ length: max + 1 }, (_, i) => `<i>${id === 'wm' ? String(i).padStart(2, '0') : i}</i>`).join('');
  w.setAttribute('aria-valuemax', max);
  let t; const val = () => Math.max(0, Math.min(max, Math.round(w.scrollTop / ROW)));
  const settle = () => {
    if (!touched) return;
    const m = Math.max(1, Math.min(720, wheels[0].val() * 60 + wheels[1].val()));
    if (m !== minutes) setTimer(m); else timerUi();
  };
  w.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(settle, 220); }, { passive: true });
  for (const e of ['pointerdown', 'touchstart', 'wheel']) w.addEventListener(e, () => { touched = true; }, { passive: true });
  w.addEventListener('click', e => { if (e.target.tagName === 'I') w.scrollTo({ top: [...w.children].indexOf(e.target) * ROW, behavior: 'smooth' }); });
  w.addEventListener('keydown', e => { const d = { ArrowUp: -1, ArrowDown: 1, PageUp: -10, PageDown: 10 }[e.key]; if (!d) return; e.preventDefault(); touched = true; w.scrollTop = (val() + d) * ROW; });
  return { w, val, go: v => { if (val() !== v || w.scrollTop % ROW) w.scrollTop = v * ROW; } };
});
let touched = false;
function timerUi() {
  press('mins', minutes); press('fades', fadeMin);
  const m = minutes || 30, hm = [Math.floor(m / 60), m % 60];
  wheels.forEach(({ w, go }, i) => { go(hm[i]); w.setAttribute('aria-valuenow', hm[i]); }); $('wheels').classList.toggle('off', !minutes);
  const f = Math.round(fadeLen());
  $('fnote').textContent = !minutes ? 'Le son continue jusqu\'à ce que tu le mettes en pause.' : `Le volume baisse pendant les ${f >= 120 ? String(Math.round(f / 6) / 10).replace('.', ',') + ' dernières minutes' : f + ' dernières secondes'}, puis le son s'arrête. Le tonnerre s'efface juste avant la pluie.`;
}
$('mins').addEventListener('click', e => { const m = e.target.dataset.m; if (m != null) { touched = false; setTimer(+m); } });
$('fades').addEventListener('click', e => { const f = e.target.dataset.f; if (!f) return; const r = remain(); fadeMin = +f; put('fade', fadeMin); if (playing && minutes) engine.plan(r); timerUi(); });

function ui() {
  const n = count(), r = remain(), s = n > 1 ? 'sons' : 'son';
  const set = (id, t) => { if ($(id).textContent !== t) $(id).textContent = t; };
  for (const [b, i] of [['play', 'picon'], ['nplay', 'nicon']]) { $(b).setAttribute('aria-label', playing ? 'Pause' : 'Lecture'); $(i).setAttribute('d', playing ? 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z' : 'M8 5v14l11-7z'); }
  const time = minutes ? (playing || Math.abs(left - minutes * 60) > 1 ? mmss(r) : dur(minutes)) : 'Sans fin';
  set('tlabel', time); set('ntime', time); $('more').disabled = $('nmore').disabled = !minutes;
  const t = !n ? 'Touche un son pour commencer' : !playing ? `En pause, ${n} ${s}` : waiting.size ? 'Préparation du son' : minutes && r <= fadeLen() ? 'Le son baisse doucement' : `${n} ${s} en lecture`;
  set('status', t); set('nstate', t);
  const again = !n && Object.keys(last).length > 0;
  $('resume').hidden = !again; $('clear').hidden = $('sum').hidden = !n; $('hint').hidden = n || again;
  if (again) set('lastmix', names(last)); if (n) set('sum', names(mix));
  if ('mediaSession' in navigator) {
    navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
    const title = names(mix); if (playing && navigator.mediaSession.metadata?.title !== title) navigator.mediaSession.metadata = new MediaMetadata({ title, artist: 'Averse', artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] });
  }
  scene();
}
if ('mediaSession' in navigator) for (const [a, f] of [['play', play], ['pause', pause], ['stop', pause]]) try { navigator.mediaSession.setActionHandler(a, f); } catch {}
setInterval(() => {
  if (!playing) return;
  if (engine === file) file.tick();
  if (Date.now() - since > 20000) remember();
  if (!document.hidden) ui();
}, 500);

$('play').onclick = () => playing ? pause() : play();
$('timer').onclick = () => { touched = false; $('dtimer').showModal(); timerUi(); };
$('more').onclick = $('nmore').onclick = extend;
$('resume').onclick = play; $('clear').onclick = clear;
// Écran de nuit : noir, il s'assombrit encore après quelques secondes sans toucher.
let dimT; const lit = () => { $('dnight').classList.add('lit'); clearTimeout(dimT); dimT = setTimeout(() => $('dnight').classList.remove('lit'), 5000); };
$('night').onclick = () => { $('dnight').showModal(); lit(); };
$('dnight').addEventListener('pointerdown', lit); $('dnight').addEventListener('keydown', lit); $('dnight').addEventListener('close', () => scene());
$('nplay').onclick = () => playing ? pause() : play();
const stick = () => $('bar').classList.toggle('stuck', $('land').getBoundingClientRect().bottom < 60); addEventListener('scroll', stick, { passive: true });
$('save').onclick = () => { if (!count()) return toast('Choisis d\'abord un son.'); $('smix').textContent = names(mix); $('mname').value = ''; $('dsave').showModal(); };
const store = () => { put('saved', saved); mixes(); };
$('dosave').onclick = () => { const name = $('mname').value.trim() || 'Mon mélange'; saved.unshift({ name, mix: { ...mix } }); store(); $('dsave').close(); $('mixes').scrollLeft = 0; };
$('mname').onkeydown = e => { if (e.key === 'Enter') $('dosave').click(); };
$('dorename').onclick = () => { saved[editing].name = $('rname').value.trim() || saved[editing].name; store(); $('dmix').close(); };
$('dodelete').onclick = () => { const [m] = saved.splice(editing, 1); store(); $('dmix').close(); toast(`« ${m.name} » supprimé.`); };
$('opt').onclick = () => { $('safe').checked = safe; $('dopt').showModal(); };
function setSafe(on) { if (playing) pause(); safe = on; put('safe', on); engine = on ? file : live; ui(); }
$('safe').onchange = e => setSafe(e.target.checked);
$('credits').innerHTML = Object.values(SOUNDS).map(s => `<li><b>${s.name}</b><br><a href="${s.credit[1]}" target="_blank" rel="noopener">${s.credit[0]}</a>, ${s.credit[2]}</li>`).join('');
for (const d of document.querySelectorAll('dialog')) d.addEventListener('click', e => { if (e.target === d || e.target.classList.contains('done')) d.close(); });

/* ---------- Écran verrouillé : vérifie que le son a tenu ---------- */
let away = null;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { away = playing && engine === live ? [Date.now(), live.ctx.currentTime] : null; return; }
  if (away && playing && engine === live) {
    const wall = (Date.now() - away[0]) / 1000, heard = live.ctx.currentTime - away[1];
    if (wall > 15 && heard < wall * .8) { setSafe(true); toast('Le son s\'est coupé écran verrouillé. Le mode renforcé est maintenant activé : relance la lecture.'); }
    else if (live.ctx.state !== 'running') live.ctx.resume().catch(pause);
  }
  away = null; ui();
});

/* ---------- Paysage ---------- */
$('stars').innerHTML = Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 173 + 31) % 800}" cy="${(i * i * 37 + 12) % 210}" r="${i % 5 ? 1 : 1.7}" opacity="${.25 + i % 4 * .18}"/>`).join('');
const cv = $('rain'), g2 = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let W = 0, H = 0, now = { r: 0, w: 0, h: 0 }, want = { ...now }, drops = [], stones = [], raf = 0, prev = 0, visible = true;
function scene() {
  want = { r: 0, w: 0, h: 0 };
  for (const id in mix) for (const k in SOUNDS[id].fx) want[k] = Math.min(1, want[k] + SOUNDS[id].fx[k] * mix[id] * 1.2 * (playing ? 1 : .45));
  if (calm) { now = { ...want }; draw(0); } else if (!raf && visible) raf = requestAnimationFrame(loop);
}
function size() { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g2.setTransform(d, 0, 0, d, 0, 0); if (calm) draw(0); }
function draw(dt) {
  g2.clearRect(0, 0, W, H);
  const n = Math.round(now.r * Math.min(260, W * .42)), slant = -.05 - now.w * .38;
  while (drops.length < n) drops.push({ x: Math.random() * 1.4 * W, y: Math.random() * H, z: .35 + Math.random() * .65 });
  drops.length = n;
  for (const far of [true, false]) {
    g2.beginPath(); g2.strokeStyle = far ? '#a9cfcb55' : '#dcf1edaa'; g2.lineWidth = far ? .8 : 1.3;
    for (const p of drops) {
      if ((p.z < .7) !== far) continue;
      const v = 420 * p.z + 160; p.y += v * dt; p.x += v * slant * dt;
      if (p.y > H * (.8 + p.z * .2)) { p.y = -20; p.x = Math.random() * 1.4 * W; }
      const l = 9 + 15 * p.z; g2.moveTo(p.x, p.y); g2.lineTo(p.x - l * slant, p.y - l);
    }
    g2.stroke();
  }
  const m = Math.round(now.h * 60); while (stones.length < m) stones.push({ x: Math.random() * W, y: Math.random() * -H, v: 0, f: H * (.78 + Math.random() * .18) }); stones.length = m;
  g2.fillStyle = '#f2fbf9';
  for (const s of stones) {
    s.v += 900 * dt; if (s.v > 520) s.v = 520; s.y += s.v * dt;
    if (s.y > s.f) { if (s.v > 200) { s.v = -150; s.y = s.f; } else { s.y = -10 - Math.random() * 80; s.x = Math.random() * W; s.v = 300; } }
    g2.beginPath(); g2.arc(s.x, s.y, 2, 0, 7); g2.fill();
  }
}
function loop(t) {
  raf = 0; if (document.hidden || !visible || $('dnight').open) { prev = 0; return; }
  raf = requestAnimationFrame(loop);
  if (t - prev < 30) return;                                  // environ 30 images par seconde, pour la batterie
  const dt = Math.min(.06, (t - prev) / 1000); prev = t;
  for (const k in now) now[k] += (want[k] - now[k]) * Math.min(1, dt * 1.5);
  $('stars').setAttribute('opacity', Math.max(0, 1 - now.r * 1.6).toFixed(2));
  draw(dt);
}
const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) scene(); }); seen.observe(cv);
const sized = new ResizeObserver(size); sized.observe(cv);

/* ---------- Installation et hors ligne ---------- */
const framed = window.top !== window, alone = navigator.standalone || matchMedia('(display-mode:standalone)').matches;
if (!framed && !alone && /iPhone|iPad/.test(navigator.userAgent) && !get('noinstall', false)) $('install').hidden = false;
$('noinstall').onclick = () => { $('install').hidden = true; put('noinstall', true); };
async function offline() {
  if (framed || !('serviceWorker' in navigator) || !self.caches) return;
  await navigator.serviceWorker.register('sw.js'); navigator.storage?.persist?.();
  const c = await caches.open('sons-1'), ids = Object.keys(SOUNDS); let ok = 0;
  const say = () => { $('offline').textContent = ok === ids.length ? 'Tous les sons sont sur ton téléphone. L\'app marche sans Internet.' : `Téléchargement des sons pour une utilisation sans Internet : ${ok} sur ${ids.length}`; };
  say();
  for (const id of ids) { const u = new URL(url(id), location.href).pathname; if (!await c.match(u)) await c.add(u); ok++; say(); }
}
offline().catch(e => { console.warn(e); if ($('offline').textContent) $('offline').textContent = 'Le téléchargement des sons reprendra à la prochaine ouverture avec Internet.'; });

timerUi(); refresh();
}
