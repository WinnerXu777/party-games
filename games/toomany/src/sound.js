// The sound of the house: wind, a low drone, crickets that fall silent when something is wrong, and single sounds that come from a direction.
// Everything is synthesised, no audio files. `at` is a place { x, y } in the world; hear() turns it into left/right and near/far for this phone.
import { PLACES } from './places.js';
const rnd = (a, b) => a + Math.random() * (b - a);
const SCALE = [146.83, 164.81, 185, 220, 246.94, 293.66, 329.63, 369.99, 440, 493.88, 587.33];

/* The house playing to itself: half tones and a tritone, no tune to hold on to. Everything that is an answer to the player (S.pluck) keeps SCALE, or it could no longer be told from a warning. */
const ODD = [146.83, 155.56, 207.65, 220, 233.08, 293.66, 311.13, 415.30, 440, 466.16, 622.25];
export function createSound() {
  let ctx = null, master, dry, wet, wind, cric, drone, droneG, noise, KS = {}, soft = false, on = true, me = { x: 0, y: 0, yaw: 0 }, cricTimer = 0, lub = 0, beat = 0, tuneAt = 0, tuneTo = 0, air = 1, music, echo, last = 4, wailAt = 0, smallAt = 0, place = PLACES.stage, said = [0.15, 1]; const files = {};
  const now = () => ctx.currentTime, ok = () => ctx && ctx.state === 'running' && on;
  const ramp = (p, v, s) => { p.cancelScheduledValues(now()); p.setValueAtTime(p.value, now()); p.linearRampToValueAtTime(v, now() + s); };
  function buildNoise(sec) { const n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return b; }
  function hall(sec) { const n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { l += ((Math.random() * 2 - 1) - l) * 0.35; d[i] = l * Math.pow(1 - i / n, 2.6); } } return b; }
  /* where a sound comes from, as seen by this phone: an output that is panned, quieter with distance and more muffled behind you */
  function hear(at, vel = 1, reverb = 0.35) {
    const g = ctx.createGain(), p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(), lp = ctx.createBiquadFilter(), send = ctx.createGain(); lp.type = 'lowpass'; let k = 1, side = 0, f = 14000;
    if (at && at.side != null) side = at.side;                                    // at your ear: -1 left, 1 right
    else if (at) { const dx = at.x - me.x, dy = at.y - me.y, d = Math.hypot(dx, dy), a = Math.atan2(dx, dy) - me.yaw; k = 1 / (1 + 0.16 * d * d / (1 + 0.12 * d)); side = d < 0.4 ? 0 : Math.sin(a) * 0.9; f = (Math.cos(a) < 0 ? 5200 : 13000) / (1 + d * 0.05); }
    g.gain.value = vel * k; if (p.pan) p.pan.value = side; lp.frequency.value = f; send.gain.value = reverb; g.connect(lp); lp.connect(p); p.connect(dry); p.connect(send); send.connect(wet); return g;
  }
  const env = (g, t, peak, a, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
  function tone(out, t, type, f0, f1, dur, peak, a = 0.004) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.6); env(g, t, peak, a, dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + a + dur + 0.1); return o; }
  function hiss(out, t, type, f0, f1, q, dur, peak, a = 0.004) { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.linearRampToValueAtTime(f1, t + a + dur); env(g, t, peak, a, dur); s.connect(f); f.connect(g); g.connect(out); s.start(t, rnd(0, 1.5)); s.stop(t + a + dur + 0.1); }
  function string(f) {                                                            // Karplus-Strong
    if (KS[f]) return KS[f]; const sr = ctx.sampleRate, N = Math.round(sr / f), n = Math.floor(sr * 2.6), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0), l = new Float32Array(N); let p = 0, k = 0;
    for (let i = 0; i < N; i++) { p += ((Math.random() * 2 - 1) - p) * 0.55; l[i] = p; } for (let i = 0; i < n; i++) { const a = l[k]; d[i] = a * 1.4; l[k] = 0.5 * (a + l[(k + 1) % N]) * 0.997; k = (k + 1) % N; } return (KS[f] = b);
  }
  function build() {
    noise = buildNoise(3); master = ctx.createGain(); master.gain.value = 0.9; const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 6; master.connect(lim); lim.connect(ctx.destination);
    dry = ctx.createGain(); dry.connect(master); wet = ctx.createGain(); const cv = ctx.createConvolver(); cv.buffer = hall(2.4); wet.connect(cv); const wg = echo = ctx.createGain(); wg.gain.value = place.echo; cv.connect(wg); wg.connect(master);
    const w = ctx.createBufferSource(), wf = ctx.createBiquadFilter(); w.buffer = noise; w.loop = true; wf.type = 'lowpass'; wf.frequency.value = 320; wind = ctx.createGain(); wind.gain.value = 0; w.connect(wf); wf.connect(wind); wind.connect(dry); w.start();
    const lf = ctx.createOscillator(), lg = ctx.createGain(); lf.frequency.value = 0.09; lg.gain.value = 150; lf.connect(lg); lg.connect(wf.frequency); lf.start();
    droneG = ctx.createGain(); droneG.gain.value = 0; const df = ctx.createBiquadFilter(); df.type = 'lowpass'; df.frequency.value = 210; droneG.connect(df); df.connect(dry); drone = [55, 55.7, 82.1, 116.9].map((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = i > 1 ? 'triangle' : 'sawtooth'; o.frequency.value = f; g.gain.value = [0.5, 0.5, 0.2, 0.14][i]; o.connect(g); g.connect(droneG); o.start(); return o; });
    cric = ctx.createGain(); cric.gain.value = 0; cric.connect(dry); music = ctx.createGain(); music.gain.value = 0; music.connect(dry); const ms = ctx.createGain(); ms.gain.value = 0.55; music.connect(ms); ms.connect(wet); setInterval(chirps, 400); setInterval(wail, 700); setInterval(small, 500); wailAt = now() + 8; smallAt = now() + 5; setInterval(zither, 250); setInterval(heart, 100);
  }
  function chirps() { if (!ok() || now() < cricTimer) return; const t = now() + 0.02, p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); if (p.pan) p.pan.value = rnd(-0.9, 0.9); p.connect(cric); const f = rnd(4100, 4700), n = 3 + Math.floor(rnd(0, 3)); for (let i = 0; i < n; i++) tone(p, t + i * 0.055, 'sine', f, 0, 0.035, 0.5, 0.008); cricTimer = now() + rnd(0.5, 1.5); }
  /* The house plays to itself: a few slow notes on the strings, a low one under them now and then. They grow fewer as the air goes out of the house, until there are none. */
  function zither() {
    if (!ok() || tuneTo <= 0 || air < 0.12 || now() < tuneAt) return; const t = now() + 0.02, walk = [-2, -1, -1, 1, 1, 2, 3][Math.floor(rnd(0, 7))]; last = Math.max(2, Math.min(ODD.length - 1, last + walk)); if (Math.random() < 0.25) last = 4;
    const note = (i, v, when) => { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = string(ODD[i]); g.gain.value = v; s.playbackRate.setValueAtTime(1, when); s.playbackRate.linearRampToValueAtTime(rnd(0.93, 0.975), when + 2.4); s.connect(g); g.connect(music); s.start(when); };
    note(last, rnd(0.5, 0.8), t); if (Math.random() < 0.4) note(Math.max(0, last - 2), 0.35, t + rnd(0.18, 0.5)); if (Math.random() < 0.3) note(0, 0.5, t + 0.02); tuneAt = now() + (Math.random() < 0.35 ? rnd(9, 14) : rnd(2.6, 5.5)) / Math.max(0.35, air);      // each note sinks a little, and now and then the next one does not come for a long time
  }
  /* something bowed, very far off, that never becomes a tune */
  function wail() {
    if (!ok() || tuneTo <= 0 || air < 0.5 || place.song < 0.2 || now() < wailAt) return; const t = now() + 0.05, sec = rnd(4.5, 7), f = ODD[[4, 6, 7][Math.floor(rnd(0, 3))]] * 2, o = ctx.createOscillator(), v = ctx.createOscillator(), vg = ctx.createGain(), bp = ctx.createBiquadFilter(), g = ctx.createGain(), p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * 1.06, t + sec * 0.4); o.frequency.exponentialRampToValueAtTime(f * 0.84, t + sec); v.frequency.value = 5.2; vg.gain.value = f * 0.012; v.connect(vg); vg.connect(o.frequency); bp.type = 'bandpass'; bp.frequency.value = 950; bp.Q.value = 1.4; if (p.pan) p.pan.value = rnd(-0.8, 0.8);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.3 * tuneTo, t + sec * 0.45); g.gain.linearRampToValueAtTime(0.0001, t + sec); o.connect(bp); bp.connect(g); g.connect(p); p.connect(music); for (const q of [o, v]) { q.start(t); q.stop(t + sec + 0.1); } wailAt = now() + rnd(16, 30);      // through the music, so it goes silent with it
  }
  /* the small sounds of the place (places.js). They come from far off to one side */
  const SMALL = {
    drip(o, t) { const f = rnd(900, 1500); tone(o, t, 'sine', f, f * 1.7, 0.05, 0.5, 0.002); tone(o, t + rnd(0.09, 0.16), 'sine', f * 1.3, f * 1.9, 0.03, 0.16, 0.002); },
    board(o, t) { const n = Math.floor(rnd(5, 11)); let q = t; for (let i = 0; i < n; i++) { tone(o, q, 'sawtooth', rnd(170, 260), 0, 0.026, 0.22 * Math.sin((i + 1) / (n + 1) * Math.PI), 0.002); q += rnd(0.03, 0.085); } },
    tick(o, t) { tone(o, t, 'triangle', 760, 610, 0.045, 0.5, 0.001); if (Math.random() < 0.3) tone(o, t + rnd(0.5, 0.9), 'triangle', 720, 590, 0.04, 0.3, 0.001); },
    bead(o, t) { for (let i = 0, n = Math.floor(rnd(1, 4)); i < n; i++) tone(o, t + i * rnd(0.11, 0.2), 'triangle', rnd(1500, 1900), 1400, 0.03, 0.4, 0.001); },
    water(o, t) { for (let i = 0; i < 3; i++) hiss(o, t + i * rnd(0.2, 0.5), 'bandpass', rnd(420, 700), rnd(300, 500), 2.5, rnd(0.25, 0.5), 0.30, 0.12); }
  };
  function small() { if (!ok() || tuneTo <= 0 || now() < smallAt) return; smallAt = now() + rnd(...place.gap); if (air < 0.5) return; SMALL[place.small[Math.floor(rnd(0, place.small.length))]](hear({ side: (Math.random() < 0.5 ? -1 : 1) * rnd(0.3, 0.95) }, rnd(0.10, 0.22), 0.9), now() + 0.02); }
  function heart() { if (!ok() || beat <= 0 || now() < lub) return; const t = now() + 0.02, o = hear(null, 0.9 * Math.min(1, beat), 0); tone(o, t, 'sine', 74, 42, 0.16, 1); tone(o, t, 'triangle', 260, 120, 0.12, 0.6); tone(o, t + 0.22, 'sine', 66, 38, 0.18, 0.7); tone(o, t + 0.22, 'triangle', 230, 105, 0.12, 0.4); lub = now() + 1.15 - 0.5 * Math.min(1, beat); }

  const S = {
    get on() { return on; }, get ready() { return !!ctx && ctx.state === 'running'; },
    async start() { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false; if (!ctx) { ctx = new AC(); build(); } try { await ctx.resume(); } catch { /* the next tap tries again */ } S.mood(0.15, 1); return ctx.state === 'running'; },
    setOn(v) { on = !!v; if (ctx) ramp(master.gain, on ? 0.9 : 0, 0.2); }, setSoft(v) { soft = !!v; }, listener(x, y, yaw) { me = { x, y, yaw }; },
    get ctx() { return ctx; },                                                     // for the scores of the opening and the endings (score.js)
    pause() { if (ctx) ctx.suspend().catch(() => {}); }, resume() { if (ctx && on) ctx.resume().catch(() => {}); },
    get room() { return ok() ? { ctx, dry, wet, noise } : null; },                  // for the music of the ghost (approach.js)
    /* a: 1 the house breathes as usual, 0 it holds its breath: no music, no wind, nothing but you */
    thin(a) { air = a; }, song(v) { tuneTo = v; },
    /* where the listener is: a name of places.js. Only the search sounds of its place, the films and the gate stay as they are */
    place(name) { const p = PLACES[name] || PLACES.stage; if (p === place) return; place = p; if (!ctx) return; ramp(echo.gain, p.echo, 1.2); smallAt = now() + rnd(2, 6); S.mood(...said, 1.2); },
    mood(tension, crickets, s = 2) { said = [tension, crickets]; if (!ctx) return; ramp(music.gain, 0.34 * tuneTo * air * air * place.song, s); crickets *= air * place.cric; ramp(wind.gain, (0.10 + 0.10 * tension) * (0.12 + 0.88 * air) * place.wind, s); ramp(droneG.gain, (0.012 + 0.16 * tension * tension) * air, s); ramp(cric.gain, crickets * 0.028, crickets ? s : 0.12); },
    silence(s = 0.05) { if (!ctx) return; [wind, droneG, cric, music].forEach(g => ramp(g.gain, 0, s)); beat = 0; },
    heart(v) { beat = v; },
    /* a recorded sound. fade: after so many seconds it is taken away. from: where in it to begin, s. Gives back a function that stops it. load: only fetch it, for later */
    file(url, fade = 0, load = false, from = 0) {
      const get = files[url] || (files[url] = fetch(url).then(r => { if (!r.ok) throw new Error(url); return r.arrayBuffer(); }).catch(() => null)); if (load) return () => {}; let s = null, g = null, over = false;
      get.then(b => { if (!b || over || !ok()) return; const start = q => { files[url] = Promise.resolve(q); if (over) return; s = ctx.createBufferSource(); g = ctx.createGain(); s.buffer = q; s.connect(g); g.connect(dry); s.start(0, from); if (fade) { g.gain.setValueAtTime(1, now() + fade); g.gain.linearRampToValueAtTime(0, now() + fade + 0.6); } }; if (b instanceof AudioBuffer) start(b); else ctx.decodeAudioData(b).then(start, () => {}); });
      return () => { over = true; if (s && g) { g.gain.cancelScheduledValues(0); ramp(g.gain, 0, 0.1); s.stop(now() + 0.6); } };
    },
    drum(at, vel = 1, when = 0) { if (!ok()) return; const t = now() + when + 0.01, o = hear(at, vel * 1.1); tone(o, t, 'sine', 128, 58, 0.55, 1); tone(o, t, 'triangle', 210, 90, 0.10, 0.4); hiss(o, t, 'lowpass', 900, 200, 0.7, 0.07, 0.5); },
    gong(at, vel = 1, when = 0) { if (!ok()) return; const t = now() + when + 0.01, o = hear(at, vel * 0.5, 0.6); [[196, 1], [271, .7], [388, .6], [533, .45], [742, .35], [1011, .2]].forEach(([f, a], i) => tone(o, t, 'sine', f * 1.015, f, 2.4 - i * 0.25, a * 0.5, 0.006)); hiss(o, t, 'bandpass', 2600, 1200, 0.8, 0.25, 0.35); },
    pluck(i, at, vel = 1, when = 0) { if (!ok()) return; const s = ctx.createBufferSource(), o = hear(at, vel); s.buffer = string(SCALE[i % SCALE.length]); s.connect(o); s.start(now() + when + 0.01); },
    /* the tune as the listener hears it: a low string for the drum, a high one for the gong. Returns its length in seconds */
    tune(notes, side, beatS = 0.62, when = 0) { notes.forEach((b, i) => { S.pluck(b ? 9 : 1, { side }, b ? 0.95 : 1.15, when + i * beatS); if (b) S.pluck(7, { side }, 0.4, when + i * beatS + 0.03); }); return notes.length * beatS; },
    clap(at, vel = 1, when = 0) { if (!ok()) return; const t = now() + when + 0.01, o = hear(at, vel); tone(o, t, 'sine', 950, 780, 0.06, 0.9, 0.001); tone(o, t, 'triangle', 1700, 1400, 0.03, 0.5, 0.001); },
    step(at, wood, vel = 1) { if (!ok()) return; const t = now() + 0.01, o = hear(at, vel * 0.5, 0.2); hiss(o, t, wood ? 'bandpass' : 'lowpass', wood ? 1000 : 700, 0, 1, 0.08, 0.5); tone(o, t, 'sine', wood ? 150 : 95, wood ? 85 : 52, 0.11, 0.6, 0.003); },
    knock(at, n = 2, vel = 1) { if (!ok()) return; const o = hear(at, vel, 0.25); for (let i = 0; i < n; i++) { const t = now() + 0.02 + i * 0.42; tone(o, t, 'sine', 190, 120, 0.10, 1, 0.002); hiss(o, t, 'bandpass', 700, 0, 2, 0.05, 0.5); } },
    scrape(at, vel = 1) { if (!ok()) return; const t = now() + 0.02, o = hear(at, vel * 5); for (let i = 0; i < 9; i++) hiss(o, t + i * 0.055 + rnd(0, 0.02), 'bandpass', rnd(300, 520), 0, 7, 0.05, 1); hiss(o, t, 'bandpass', 380, 620, 5, 0.55, 0.9, 0.06); },
    creak(at, vel = 1) { if (!ok()) return; const o = hear(at, vel * 2.4, 0.5), t0 = now() + 0.02; let t = t0; while (t < t0 + 2.4) { const k = (t - t0) / 2.4; tone(o, t, 'sawtooth', 160 + 120 * Math.sin(k * 5), 0, 0.03, 0.25, 0.002); t += 0.018 + 0.05 * Math.abs(Math.sin(k * 7)) + rnd(0, 0.012); } tone(o, t0 + 2.5, 'sine', 70, 40, 0.5, 0.35); },
    puff(at, vel = 1) { if (!ok()) return; const t = now() + 0.01, o = hear(at, vel); hiss(o, t, 'bandpass', 900, 300, 0.8, 0.35, 0.7, 0.05); },
    flare(at, vel = 1) { if (!ok()) return; const t = now() + 0.01, o = hear(at, vel); hiss(o, t, 'bandpass', 1500, 3200, 0.9, 0.5, 0.45, 0.02); S.pluck(5, at, 0.4, 0.1); S.pluck(8, at, 0.35, 0.2); },
    breath(at, vel = 1) { if (!ok()) return; const t = now() + 0.02, o = hear(at, vel * 3, 0.1); hiss(o, t, 'bandpass', 700, 1500, 1.4, 1.0, 0.35, 0.7); hiss(o, t + 1.9, 'bandpass', 1300, 500, 1.4, 1.3, 0.45, 0.25); },
    whisper(at, vel = 1, len = 9) { if (!ok()) return; const o = hear(at, vel * 2.6, 0.15); let t = now() + 0.03; for (let i = 0; i < len; i++) { const f = [900, 1300, 1900, 2500][Math.floor(rnd(0, 4))], d = rnd(0.05, 0.16); hiss(o, t, 'bandpass', f, f * rnd(0.7, 1.35), 5, d, 0.55, 0.02); hiss(o, t, 'highpass', 5200, 0, 0.7, d * 0.5, 0.10, 0.01); t += d + rnd(0.02, i % 4 === 3 ? 0.35 : 0.09); } },
    /* the opera starts: clappers, drum and gong getting faster, for `sec` seconds */
    overture(at, sec) { if (!ok()) return; let t = 0, gap = 0.42; while (t < sec) { S.drum(at, 1.3, t); S.clap(at, 0.7, t + gap / 2); if (Math.round(t * 10) % 3 === 0) S.gong(at, 1.2, t); gap = Math.max(0.12, gap * 0.955); t += gap; } S.gong(at, 2, sec); },
    /* a shock in three layers: a dull blow, a scream that slides, and the strings. Everything passes the limiter, so it is sudden and not painful. kind: 0 the full one, 1 a gasp, 2 only the blow */
    shock(vel = 1, kind = 0) { if (!ok()) return; const k = vel * (soft ? 0.12 : 1), t = now() + 0.005, o = hear(null, 0.62 * k, 0.55); tone(o, t, 'sine', 92, 28, 1.6, 1.7, 0.003); hiss(o, t, 'lowpass', 1400, 120, 0.8, 0.22, 1.1, 0.002); if (kind === 2) return; const f0 = kind ? 520 : 760; for (const [m, a] of [[1, 0.42], [1.013, 0.36], [1.5, 0.16], [2.02, 0.18]]) { const g = ctx.createGain(), f = ctx.createBiquadFilter(), q = ctx.createOscillator(), dur = kind ? 0.55 : 1.15; q.type = 'sawtooth'; q.frequency.setValueAtTime(f0 * m, t); q.frequency.linearRampToValueAtTime(f0 * m * 1.75, t + dur * 0.28); q.frequency.exponentialRampToValueAtTime(f0 * m * 0.8, t + dur); f.type = 'bandpass'; f.Q.value = 1.6; f.frequency.setValueAtTime(1500, t); f.frequency.linearRampToValueAtTime(2700, t + dur * 0.3); f.frequency.linearRampToValueAtTime(1000, t + dur); env(g, t, a, 0.012, dur); q.connect(f); f.connect(g); g.connect(o); q.start(t); q.stop(t + dur + 0.15); } if (!kind) S.sting(0.75 * vel); },
    /* somebody screams, far off in the dark, and stops */
    cry(at, vel = 1) { if (!ok()) return; const k = vel * (soft ? 0.25 : 0.8), t = now() + 0.02, o = hear(at, k, 0.9); [[620, 1180, 0.30], [655, 1240, 0.22], [930, 1700, 0.10]].forEach(([a, b, v]) => { tone(o, t, 'sawtooth', a, b, 0.35, v, 0.05); tone(o, t + 0.28, 'sawtooth', b, a * 0.7, 0.75, v, 0.02); }); hiss(o, t, 'bandpass', 1300, 900, 3, 1.0, 0.5, 0.06); tone(o, t + 1.1, 'sine', 80, 38, 0.6, 0.7, 0.004); },
    /* something behind you draws breath, for `sec` seconds, and stops dead: what follows is up to the caller */
    rise(sec, vel = 1) { if (!ok()) return; const t = now() + 0.01, o = hear(null, vel * (soft ? 0.3 : 0.8), 0.2), s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(180, t); f.frequency.exponentialRampToValueAtTime(1500, t + sec); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + sec); g.gain.linearRampToValueAtTime(0.0001, t + sec + 0.02); s.connect(f); f.connect(g); g.connect(o); s.start(t); s.stop(t + sec + 0.1); },
    shatter(at, vel = 1) { if (!ok()) return; const t = now() + 0.01, o = hear(at, vel * 1.6, 0.5); hiss(o, t, 'highpass', 3200, 0, 0.7, 0.18, 0.9, 0.001); for (let i = 0; i < 14; i++) tone(o, t + rnd(0, 0.5) * rnd(0.1, 1), 'sine', rnd(1800, 5200), 0, rnd(0.05, 0.22), rnd(0.08, 0.3), 0.001); },
    lid(at, vel = 1) { if (!ok()) return; const o = hear(at, vel * 1.8, 0.4), t0 = now() + 0.02; let t = t0; while (t < t0 + 0.95) { const k = (t - t0) / 0.95; tone(o, t, 'sawtooth', 210 + 170 * k, 0, 0.026, 0.24, 0.002); t += 0.016 + 0.035 * (1 - k) + rnd(0, 0.01); } tone(o, t0 + 0.98, 'sine', 120, 60, 0.14, 0.6, 0.002); },
    rustle(at, vel = 1) { if (!ok()) return; const o = hear(at, vel * 1.6, 0.2), t = now() + 0.02; for (let i = 0; i < 6; i++) hiss(o, t + i * 0.13 + rnd(0, 0.05), 'bandpass', rnd(1800, 3400), rnd(900, 1500), 0.8, rnd(0.10, 0.22), rnd(0.2, 0.45), 0.04); },
    flutter(vel = 1, sec = 1.4) { if (!ok()) return; const o = hear({ side: rnd(-0.6, 0.6) }, vel, 0.1), t = now() + 0.02; for (let i = 0; i < sec * 24; i++) hiss(o, t + i / 24, 'bandpass', rnd(500, 900), 0, 1.2, 0.022, 0.5 * (0.4 + i / sec / 40), 0.004); },
    bell(at, vel = 1) { if (!ok()) return; const o = hear(at, vel, 0.4); [0, 0.2, 0.62, 0.82].forEach((w, i) => { const t = now() + 0.01 + w; tone(o, t, 'sine', i % 2 ? 1180 : 1320, i % 2 ? 1175 : 1314, 0.5, 0.3, 0.003); tone(o, t, 'sine', i % 2 ? 2990 : 3340, 0, 0.16, 0.1, 0.002); }); },      // a small hand bell: somebody asks for help
    seal(at, vel = 1) { if (!ok()) return; [2, 5, 9].forEach((i, k) => S.pluck(i, at, 0.55 * vel, k * 0.09)); },
    sting(vel = 1) { if (!ok()) return; const k = vel * (soft ? 0.12 : 0.7), t = now() + 0.005, o = hear(null, k, 0.5); [311, 329, 466, 493, 698, 740, 1047, 1109].forEach((f, i) => tone(o, t, 'sawtooth', f * rnd(0.97, 1.03), f * (i % 2 ? 1.12 : 0.9), 1.1, 0.24, 0.004)); hiss(o, t, 'bandpass', 2400, 900, 0.6, 0.6, 0.9, 0.003); tone(o, t, 'sine', 75, 30, 1.4, 1.6, 0.004); }
  };
  return S;
}
