/* The music of the ghost. It takes the place of the slow strings as soon as it comes near, and everything in it follows one number, d: 0 far away, 1 beside you.
     strings   a cluster of bowed notes, a half tone apart, that climbs as it comes closer and trembles faster
     clappers  the drum and clappers of the opera, with which the troupe plays a villain onto the stage: single strokes at first, a roll at the end. Small gongs and cymbals fall in on the way
     whistle   thin bowed metal, only when it is very close, and gusts that swell and break off
   When it stands beside you and listens (still), the troupe stops in the middle of the roll. The strings stay, and your heart.
   Most of it lies between 250 and 3000 Hz on purpose: the loudspeaker of a phone plays nothing below.
   Every time is given from outside, so that a test can render it without anybody listening. room: { ctx, dry, wet, noise } of sound.js */
const mix = (a, b, k) => a + (b - a) * k, sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const NOTES = [196, 293.7, 311.1, 392, 415.3, 587.3, 622.3];
export function createApproach({ ctx, dry, wet, noise }) {
  let n = null, clapAt = 0, count = 0, gustAt = 0, setAt = 0, quietAt = 0, wasStill = false, soft = false; const G = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  function build(t) {
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : G(1), out = G(1, pan), send = G(0.35, wet); pan.connect(dry); pan.connect(send); const osc = [], start = (type, f, to) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.connect(to); o.start(t); osc.push(o); return o; };
    const strings = G(0, out), low = ctx.createBiquadFilter(), high = ctx.createBiquadFilter(), bow = G(0.6, high); low.type = 'lowpass'; low.frequency.value = 500; low.Q.value = 1.5; high.type = 'highpass'; high.frequency.value = 180; high.connect(low); low.connect(strings);
    const notes = NOTES.map((f, i) => { const g = G([0.7, 0.8, 0.8, 1, 1, 0.8, 0.8][i] * 0.36, bow), o = start('sawtooth', f, g), w = G(f * 0.006); start('sine', 4.3 + i * 0.37, w); w.connect(o.frequency); return o; });
    const shake = G(0.3), rate = start('triangle', 5, shake); shake.connect(bow.gain);      // the bow goes to and fro
    const whistle = G(0, out); [1864.7, 1975.5, 2793].forEach((f, i) => { const o = start('sine', f, G([0.5, 0.5, 0.25][i], whistle)), w = G(26); start('sine', 5.6 + i, w); w.connect(o.frequency); });
    return { pan, out, strings, low, notes, shake, rate, whistle, stop(at) { osc.forEach(o => o.stop(at)); setTimeout(() => pan.disconnect(), 400); } };
  }
  function ping(t, type, f0, f1, dur, peak) { const o = ctx.createOscillator(), g = G(0.0001, n.out); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.7); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); o.start(t); o.stop(t + dur + 0.02); }
  function rush(t, f0, f1, q, up, dur, peak) { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = G(0.0001, n.out); s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.linearRampToValueAtTime(f1, t + up + dur); g.gain.setValueAtTime(0.0001, t); if (up > 0.05) g.gain.exponentialRampToValueAtTime(peak, t + up); else g.gain.linearRampToValueAtTime(peak, t + up); g.gain.exponentialRampToValueAtTime(0.0001, t + up + dur); s.connect(f); f.connect(g); s.start(t, Math.random() * 2); s.stop(t + up + dur + 0.03); }
  const clap = (t, v) => { ping(t, 'sine', 1040, 930, 0.05, 0.5 * v); ping(t, 'triangle', 620, 540, 0.06, 0.4 * v); rush(t, 2300, 1900, 2.5, 0.001, 0.022, 0.8 * v); }, gong = (t, v) => { ping(t, 'sine', 560, 735, 0.5, 0.34 * v); ping(t, 'sine', 1120, 1490, 0.32, 0.18 * v); ping(t, 'triangle', 1530, 1990, 0.2, 0.1 * v); }, cymbal = (t, v) => { rush(t, 5200, 3800, 0.9, 0.002, 0.24, 0.5 * v); rush(t, 1800, 1300, 1.4, 0.002, 0.1, 0.3 * v); };
  return {
    setSoft(v) { soft = !!v; }, get on() { return !!n; },
    /* t: now, in seconds of the audio clock; side: -1 it is on your left, 1 on your right */
    step(t, d, still, side = 0) {
      if (d < 0.02) { if (n && quietAt && t > quietAt + 3) { n.stop(t + 0.05); n = null; } else if (n && !quietAt) quietAt = t; if (!n) return; } else quietAt = 0; if (!n) { n = build(t); clapAt = t + 0.1; gustAt = t + 1.5; count = 0; setAt = 0; } const to = (p, v, k) => p.setTargetAtTime(v, t, k), loud = soft ? 0.5 : 1;
      if (t > setAt) {
        setAt = t + 0.07; const e = still ? 1 : d; to(n.strings.gain, loud * (still ? 0.42 : 0.72 * Math.pow(d, 1.25)), still ? 0.12 : 0.18); to(n.low.frequency, still ? 2000 : mix(700, 4200, d * d), 0.15); to(n.rate.frequency, still ? 15 : mix(4.5, 13, d), 0.2); to(n.shake.gain, mix(0.2, 0.5, e), 0.2); to(n.whistle.gain, loud * (still ? 0.05 : 0.085 * sm(0.55, 1, d)), 0.25);
        n.notes.forEach((o, i) => to(o.frequency, NOTES[i] * Math.pow(2, (still ? 9 : 8 * d) / 12), 0.35)); if (n.pan.pan) to(n.pan.pan, Math.max(-0.75, Math.min(0.75, side * 0.75)), 0.15);
      }
      if (still) { if (!wasStill) { cymbal(t + 0.02, 0.9 * loud); gong(t + 0.02, 0.8 * loud); } wasStill = true; clapAt = t + 0.3; gustAt = t + 1.2; return; } wasStill = false; if (d < 0.1) { clapAt = Math.max(clapAt, t + 0.2); return; }
      while (clapAt < t + 0.12) { const at = Math.max(clapAt, t + 0.01), gap = mix(0.72, 0.08, Math.pow(Math.min(1, d * 1.05), 0.62)), v = loud * mix(0.3, 0.8, d), beat = count % 8; clap(at, v * (beat === 0 ? 1.15 : beat % 2 ? 0.62 : 0.85)); if (d < 0.45 && beat % 4 === 3) clap(at + gap * 0.5, v * 0.5); if (d > 0.4 && beat === 0) gong(at, v * sm(0.35, 0.8, d)); if (d > 0.66 && beat === 4) cymbal(at, v * 0.8); count++; clapAt = at + gap * (0.97 + Math.random() * 0.06); }
      if (t > gustAt) { gustAt = t + mix(3.4, 1.5, d); if (d > 0.5) rush(t + 0.02, 500, 2900, 1.8, 0.9, 0.05, 0.55 * loud * d); }      // a gust that swells and is cut off
    },
    /* one heartbeat: a soft double thump with enough body for a small loudspeaker */
    beat(t, v) { const o = G(v * (soft ? 0.6 : 1), dry), hit = (at, k) => { for (const [type, a, b, dur, p] of [['sine', 74, 42, 0.2, 0.5], ['triangle', 260, 120, 0.13, 0.5]]) { const x = ctx.createOscillator(), g = G(0.0001, o); x.type = type; x.frequency.setValueAtTime(a, at); x.frequency.exponentialRampToValueAtTime(b, at + dur * 0.7); g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(p * k, at + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, at + dur); x.connect(g); x.start(at); x.stop(at + dur + 0.02); } }; hit(t + 0.005, 1); hit(t + 0.17, 0.65); }
  };
}
