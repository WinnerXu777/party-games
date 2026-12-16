// Night soundscape for the Opera Stage tour. No audio files: everything is synthesised with Web Audio
// (plucked-string notes via Karplus-Strong, bowed erhu-like voice, drums, gong, wind, crickets, water, footsteps).
// Original, generated on the fly in the pentatonic scale D E F# A B. Pass an OfflineAudioContext to render it for tests.

const SCALE = [146.83, 164.81, 185.0, 220.0, 246.94, 293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0]; // D3 .. A5

// How each place sounds. wind/cric/water are bed levels, pluck/dens the zither, erhu/drum/gong/bell the occasional voices.
const SCENES = {
  gate:   { wind: .60, cric: .40, water: 0,   pluck: .55, dens: .30, lo: 3, hi: 9,  erhu: 0,   drum: 0,   gong: 0,   bell: .9, tempo: 56 },
  court:  { wind: .38, cric: .55, water: 0,   pluck: .70, dens: .50, lo: 3, hi: 11, erhu: 0,   drum: 0,   gong: 0,   bell: .3, tempo: 64 },
  stage:  { wind: .12, cric: .12, water: 0,   pluck: .55, dens: .42, lo: 5, hi: 12, erhu: .75, drum: .55, gong: .35, bell: 0,  tempo: 70 },
  wingW:  { wind: .10, cric: .10, water: 0,   pluck: .30, dens: .25, lo: 3, hi: 8,  erhu: 0,   drum: 1.0, gong: .8,  bell: 0,  tempo: 62 },
  wingE:  { wind: .10, cric: .10, water: 0,   pluck: .90, dens: .78, lo: 5, hi: 13, erhu: .35, drum: 0,   gong: 0,   bell: 0,  tempo: 80 },
  bridge: { wind: .32, cric: .30, water: .75, pluck: .50, dens: .30, lo: 4, hi: 12, erhu: 0,   drum: 0,   gong: 0,   bell: .6, tempo: 54 },
};

export function createSound(opts = {}) {
  let ctx = opts.ctx || null, started = false, enabled = false, timer = 0;
  let master, musicBus, fxBus, reverbIn, windBus, cricBus, waterBus, KS = [];
  let scene = SCENES.court, sceneName = 'court';
  const T = { pluck: 0, rest: 0, phrase: 6, idx: 5, erhu: 0, drum: 0, gong: 0, bell: 0, ahead: 0 };

  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[(Math.random() * a.length) | 0];
  const ramp = (p, v, tc = 0.8) => { if (opts.manual) p.value = v; else p.setTargetAtTime(v, ctx.currentTime, tc); };

  // ------------------------------------------------------------ building blocks
  function noiseBuffer(sec) {
    const sr = ctx.sampleRate, n = Math.floor(sec * sr), buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;                                          // pink-ish noise
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0526; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2; }
    return buf;
  }
  function impulse(sec) {
    const sr = ctx.sampleRate, n = Math.floor(sec * sr), buf = ctx.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c); let lp = 0;
      for (let i = 0; i < n; i++) { const t = i / n, k = 0.55 + 0.4 * t; lp += ((Math.random() * 2 - 1) - lp) * (1 - k); d[i] = lp * Math.pow(1 - t, 2.6) * 1.6; }
    }
    return buf;
  }
  function pluckBuffer(f) {                                              // Karplus-Strong string, tuned exactly with playbackRate
    const sr = ctx.sampleRate, N = Math.max(2, Math.round(sr / f)), T60 = f < 250 ? 4.2 : f < 500 ? 3.4 : 2.6, len = Math.floor(sr * T60);
    const rho = Math.pow(0.003, 1 / (f * T60)), line = new Float32Array(N); let lp = 0;
    for (let i = 0; i < N; i++) { lp += ((Math.random() * 2 - 1) - lp) * 0.55; line[i] = lp; }
    const buf = ctx.createBuffer(1, len, sr), d = buf.getChannelData(0); let k = 0;
    for (let i = 0; i < len; i++) {
      const a = line[k], b = line[(k + 1) % N]; d[i] = a; line[k] = 0.5 * (a + b) * rho; k = (k + 1) % N;
      const fade = len - i < 400 ? (len - i) / 400 : 1; d[i] *= fade * 1.4;
    }
    return { buf, rate: f * N / sr };
  }
  const env = (g, t, peak, a, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
  function pan(p) { if (ctx.createStereoPanner) { const s = ctx.createStereoPanner(); s.pan.value = p; return s; } return ctx.createGain(); }

  // ------------------------------------------------------------ voices
  function pluck(t, idx, vel, p) {
    const n = KS[idx]; if (!n) return;
    const s = ctx.createBufferSource(), g = ctx.createGain(), pn = pan(p); s.buffer = n.buf; s.playbackRate.value = n.rate; g.gain.value = vel;
    s.connect(g); g.connect(pn); pn.connect(musicBus); s.start(t);
  }
  function erhu(t, f, dur) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), lp = ctx.createBiquadFilter(), pk = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = 'sawtooth'; o2.type = 'triangle'; o.frequency.setValueAtTime(f * 0.965, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.14);
    o2.frequency.setValueAtTime(f * 0.965, t); o2.frequency.exponentialRampToValueAtTime(f, t + 0.14); o2.detune.value = 6;
    lfo.frequency.value = rnd(4.8, 5.8); lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.011, t + Math.min(0.7, dur * 0.5));
    lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
    lp.type = 'lowpass'; lp.frequency.value = 1700; lp.Q.value = 0.8; pk.type = 'peaking'; pk.frequency.value = 1050; pk.gain.value = 7; pk.Q.value = 1.1;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.05, t + 0.22); g.gain.setValueAtTime(0.05, t + dur - 0.1); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.5);
    o.connect(lp); o2.connect(lp); lp.connect(pk); pk.connect(g); g.connect(musicBus);
    [o, o2, lfo].forEach(x => { x.start(t); x.stop(t + dur + 0.6); });
  }
  function drum(t, vel, f) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(f * 1.7, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.09);
    env(g, t, 0.6 * vel, 0.004, 0.45); o.connect(g); g.connect(musicBus); o.start(t); o.stop(t + 0.6);
    const n = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), ng = ctx.createGain(); n.buffer = noiseBuf; lp.type = 'lowpass'; lp.frequency.value = 900;
    env(ng, t, 0.22 * vel, 0.002, 0.05); n.connect(lp); lp.connect(ng); ng.connect(musicBus); n.start(t, rnd(0, 2)); n.stop(t + 0.1);
  }
  function wood(t, vel) {
    const o = ctx.createOscillator(), g = ctx.createGain(), bp = ctx.createBiquadFilter(); o.type = 'triangle'; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(950, t + 0.05);
    bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = 3; env(g, t, 0.16 * vel, 0.001, 0.07); o.connect(bp); bp.connect(g); g.connect(musicBus); o.start(t); o.stop(t + 0.12);
  }
  function bellVoice(t, f, vel, tail, dest) {                            // inharmonic partials: gong and temple bell
    [[1, 1, 1], [1.59, 0.55, 0.7], [2.14, 0.42, 0.5], [2.65, 0.28, 0.36], [3.52, 0.18, 0.25]].forEach(([r, a, d], i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f * r; o.detune.value = (i - 2) * 3;
      env(g, t, vel * a, 0.006 + i * 0.004, tail * d); o.connect(g); g.connect(dest); o.start(t); o.stop(t + tail * d + 0.1);
    });
  }
  let noiseBuf = null;

  // ------------------------------------------------------------ graph
  function build() {
    master = ctx.createGain(); master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = 0.01; comp.release.value = 0.25;
    master.connect(comp); comp.connect(ctx.destination);
    const rv = ctx.createConvolver(); rv.buffer = impulse(2.6); reverbIn = ctx.createGain(); reverbIn.gain.value = 1;
    const rvOut = ctx.createGain(); rvOut.gain.value = 0.55; reverbIn.connect(rv); rv.connect(rvOut); rvOut.connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = 0.9;
    const dry = ctx.createGain(); dry.gain.value = 0.62; const send = ctx.createGain(); send.gain.value = 0.7;
    musicBus.connect(dry); dry.connect(master); musicBus.connect(send); send.connect(reverbIn);
    fxBus = ctx.createGain(); fxBus.gain.value = 1; fxBus.connect(master); const fxSend = ctx.createGain(); fxSend.gain.value = 0.18; fxBus.connect(fxSend); fxSend.connect(reverbIn);
    noiseBuf = noiseBuffer(4);

    // wind: slowly breathing band-passed noise
    windBus = ctx.createGain(); windBus.gain.value = 0; windBus.connect(master);
    const wn = ctx.createBufferSource(); wn.buffer = noiseBuf; wn.loop = true; const wf = ctx.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 380; wf.Q.value = 0.6;
    const wg = ctx.createGain(); wg.gain.value = 0.55; wn.connect(wf); wf.connect(wg); wg.connect(windBus);
    [[0.09, 0.3, wg.gain], [0.21, 0.15, wg.gain], [0.13, 140, wf.frequency]].forEach(([fr, amt, param]) => { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = fr; lg.gain.value = amt; l.connect(lg); lg.connect(param); l.start(); });
    wn.start();

    // crickets: three voices, each a high carrier chopped fast and gated in short bursts
    cricBus = ctx.createGain(); cricBus.gain.value = 0; cricBus.connect(master);
    const curve = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i / 255 * 2 - 1; curve[i] = Math.max(0, (x - 0.25) / 0.75); }
    [[4150, 24, 1.35, -0.6], [4420, 27, 1.8, 0.25], [4730, 22, 1.1, 0.7]].forEach(([fc, fast, slow, p]) => {
      const car = ctx.createOscillator(), am = ctx.createGain(), burst = ctx.createGain(), fl = ctx.createOscillator(), fg = ctx.createGain(), sl = ctx.createOscillator(), sh = ctx.createWaveShaper(), pn = pan(p);
      car.frequency.value = fc; am.gain.value = 0.5; fl.frequency.value = fast; fg.gain.value = 0.5; fl.connect(fg); fg.connect(am.gain);
      burst.gain.value = 0; sl.frequency.value = slow; sh.curve = curve; sl.connect(sh); sh.connect(burst.gain);
      car.connect(am); am.connect(burst); burst.connect(pn); pn.connect(cricBus); [car, fl, sl].forEach(x => x.start());
    });

    // water: running-stream hiss with ripples
    waterBus = ctx.createGain(); waterBus.gain.value = 0; waterBus.connect(master);
    const rn = ctx.createBufferSource(); rn.buffer = noiseBuf; rn.loop = true; const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 260;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1150; bp.Q.value = 0.9; const wg2 = ctx.createGain(); wg2.gain.value = 0.5;
    rn.connect(hp); hp.connect(bp); bp.connect(wg2); wg2.connect(waterBus);
    [2.3, 3.7, 6.1].forEach(fr => { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = fr; lg.gain.value = 0.12; l.connect(lg); lg.connect(wg2.gain); l.start(); });
    rn.start();

    for (let i = 0; i < SCALE.length; i++) KS[i] = pluckBuffer(SCALE[i]);
    setScene(sceneName, true);
  }

  // ------------------------------------------------------------ the generative player
  function scheduleUntil(until) {
    const s = scene, beat = 60 / s.tempo, step = beat / 2;
    if (!T.ahead) T.ahead = ctx.currentTime + 0.15, T.pluck = T.ahead, T.erhu = T.ahead + rnd(3, 8), T.drum = T.ahead + beat * 4, T.gong = T.ahead + rnd(6, 14), T.bell = T.ahead + rnd(8, 20);
    while (T.pluck < until) {                                                   // zither phrases
      const t = T.pluck; T.pluck += step * (Math.random() < 0.18 ? 0.5 : 1);
      if (T.rest > 0) { T.rest--; continue; }
      if (Math.random() > 0.35 + s.dens * 0.65) continue;
      const lo = s.lo, hi = s.hi; T.idx = Math.max(lo, Math.min(hi, T.idx + pick([-2, -1, -1, 0, 1, 1, 2, 3])));
      const vel = rnd(0.22, 0.5) * s.pluck, p = rnd(-0.5, 0.5);
      if (Math.random() < 0.16 && T.idx > lo) pluck(t - 0.085, T.idx - 1, vel * 0.5, p);       // grace note
      pluck(t, T.idx, vel, p);
      if (Math.random() < 0.05 * s.pluck) for (let k = 1; k <= 4; k++) { T.idx = Math.max(lo, Math.min(hi, T.idx + (Math.random() < 0.7 ? 1 : -1))); pluck(t + k * step * 0.5, T.idx, vel * (0.9 - k * 0.1), p); }
      if (--T.phrase <= 0) { T.phrase = 4 + ((Math.random() * 6) | 0); T.rest = Math.round(rnd(3, 9) / Math.max(0.3, s.dens)); }
    }
    while (s.erhu > 0 && T.erhu < until) {                                      // a slow bowed line, a few notes at a time
      let t = T.erhu, i = Math.max(5, Math.min(11, T.idx));
      for (let k = 0, n = 2 + ((Math.random() * 3) | 0); k < n; k++) { const d = rnd(1.3, 2.8); erhu(t, SCALE[i] * 2 * (i < 6 ? 1 : 0.5), d); t += d * 0.92; i = Math.max(4, Math.min(11, i + pick([-2, -1, 1, 1, 2]))); }
      T.erhu = t + rnd(6, 13) / Math.max(0.3, s.erhu);
    }
    while (s.drum > 0 && T.drum < until) {                                      // drum and wood-block pattern, one bar at a time
      const t = T.drum, b = beat;
      if (Math.random() < 0.7) { drum(t, s.drum * rnd(0.6, 1), 104); if (Math.random() < 0.6) drum(t + 2 * b, s.drum * rnd(0.4, 0.8), 92); }
      if (s.drum < 0.9) for (let k = 0; k < 4; k++) if (Math.random() < 0.45) wood(t + k * b + (Math.random() < 0.4 ? b / 2 : 0), s.drum);
      if (Math.random() < 0.25) for (let k = 0; k < 5; k++) drum(t + 3 * b + k * b * 0.16, s.drum * (0.3 + k * 0.12), 120);   // roll
      T.drum = t + 4 * b * (Math.random() < 0.3 ? 2 : 1);
    }
    while (s.gong > 0 && T.gong < until) { bellVoice(T.gong, 182, 0.075 * s.gong, 6.5, musicBus); T.gong += rnd(11, 22) / s.gong; }
    while (s.bell > 0 && T.bell < until) { bellVoice(T.bell, rnd(0, 1) < 0.5 ? 587.33 : 880, 0.03 * s.bell, 4.5, musicBus); T.bell += rnd(18, 36) / s.bell; }
  }
  function tick() { if (ctx && ctx.state === 'running' && enabled) scheduleUntil(ctx.currentTime + 1.6); }

  function setScene(name, force) {
    if (!SCENES[name]) return; if (name === sceneName && !force) return; sceneName = name; scene = SCENES[name];
    if (!ctx || !windBus) return;
    ramp(windBus.gain, scene.wind * 0.34, 1.4); ramp(cricBus.gain, scene.cric * 0.045, 1.4); ramp(waterBus.gain, scene.water * 0.2, 1.2);
  }
  function step(surface) {                                                     // one footstep, 'stone' or 'wood'
    if (!ctx || !started || !enabled) return; const t = ctx.currentTime + 0.01, wood_ = surface === 'wood';
    const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = noiseBuf; f.type = wood_ ? 'bandpass' : 'lowpass'; f.frequency.value = wood_ ? 1100 : 800; f.Q.value = wood_ ? 1.2 : 0.7;
    env(g, t, wood_ ? 0.2 : 0.3, 0.004, wood_ ? 0.07 : 0.1); n.connect(f); f.connect(g); g.connect(fxBus); n.start(t, rnd(0, 2.5)); n.stop(t + 0.2);
    const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.setValueAtTime(wood_ ? 160 : 100, t); o.frequency.exponentialRampToValueAtTime(wood_ ? 90 : 55, t + 0.09);
    env(og, t, wood_ ? 0.38 : 0.3, 0.003, 0.11); o.connect(og); og.connect(fxBus); o.start(t); o.stop(t + 0.2);
  }

  // ------------------------------------------------------------ public
  return {
    get on() { return enabled; },
    get started() { return started; },
    async start() {                                                            // call from a tap or key press (browsers require it)
      if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false; ctx = new AC(); }
      if (!started) { build(); started = true; timer = setInterval(tick, 300); }
      try { await ctx.resume(); } catch (e) { /* stays suspended until the next gesture */ }
      return ctx.state === 'running';
    },
    setOn(v) { enabled = !!v; if (master) ramp(master.gain, enabled ? 1.7 : 0, 0.35); if (enabled && ctx && ctx.state === 'suspended') ctx.resume().catch(() => {}); },
    setScene, step,
    pause() { if (ctx && ctx.suspend && !opts.manual) ctx.suspend().catch(() => {}); },
    resume() { if (ctx && enabled && ctx.resume) ctx.resume().catch(() => {}); },
    // tests: build the graph on a given context and schedule `sec` seconds of music in one go
    _offline(sec) { build(); started = true; enabled = true; master.gain.value = 1.7; scheduleUntil(sec); },
    _dispose() { clearInterval(timer); },
  };
}
