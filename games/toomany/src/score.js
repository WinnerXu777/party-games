// The sound of the opening and of the endings: lists of [second of the film, what sounds]. S is the sound of the house (sound.js), X are a few louder sounds that only the films have.
// A list is played by player(): whoever comes in late does not hear what is long over, and in the soft setting the screams are left out.
const rnd = (a, b) => a + Math.random() * (b - a);

export function filmSounds(sound) {
  let bus = null, nz = null; const out = () => {
    const c = sound.ctx; if (!c || c.state !== 'running' || !sound.on) return null; if (bus && bus.context === c) return bus;
    bus = c.createGain(); bus.gain.value = 0.72; const lim = c.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.12; bus.connect(lim); lim.connect(c.destination);
    nz = c.createBuffer(1, c.sampleRate * 4, c.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return bus; };
  const X = { soft: false, hush() { if (bus) { bus.disconnect(); bus = null; } } };
  const chain = (b, t, dur, peak, a, r) => { const g = b.context.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak * (X.soft ? 0.2 : 1), t + a); g.gain.setValueAtTime(peak * (X.soft ? 0.2 : 1), t + Math.max(a, dur - r)); g.gain.linearRampToValueAtTime(0.0001, t + dur); g.connect(b); return g; };
  X.osc = (type, f0, f1, dur, peak, a = 0.01, r = 0.1) => { const b = out(); if (!b) return; const c = b.context, t = c.currentTime + 0.005, o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); o.connect(chain(b, t, dur, peak, a, r)); o.start(t); o.stop(t + dur + 0.02); };
  X.air = (type, f0, f1, q, dur, peak, a = 0.01, r = 0.1) => { const b = out(); if (!b) return; const c = b.context, t = c.currentTime + 0.005, n = c.createBufferSource(), f = c.createBiquadFilter(); n.buffer = nz; n.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); n.connect(f); f.connect(chain(b, t, dur, peak, a, r)); n.start(t, rnd(0, 3)); n.stop(t + dur + 0.02); };
  X.riser = (dur, v) => { v *= 1.7; X.air('bandpass', 180, 3400, 2.5, dur, 0.5 * v, dur * 0.95, 0.03); for (const f of [55, 58.3, 61.7, 110, 117]) X.osc('sawtooth', f, f * 2.6, dur, 0.055 * v, dur * 0.95, 0.03); X.osc('sine', 1900, 2600, dur, 0.03 * v, dur * 0.97, 0.02); X.osc('sine', 2013, 2790, dur, 0.03 * v, dur * 0.97, 0.02); };
  X.crack = v => { X.air('highpass', 1800, 900, 0.7, 0.05, 0.9 * v, 0.001, 0.04); X.osc('triangle', 420, 90, 0.09, 0.9 * v, 0.001, 0.08); X.air('bandpass', 900, 300, 3, 0.16, 0.8 * v, 0.02, 0.1); };
  X.boom = v => { X.osc('sine', 82, 26, 1.5, 0.42 * v, 0.003, 1.5); X.air('lowpass', 900, 90, 0.6, 0.7, 0.5 * v, 0.002, 0.6); };
  X.scream = v => { if (X.soft) return; X.air('bandpass', 1500, 2700, 5, 0.5, 1.3 * v, 0.004, 0.2); X.air('bandpass', 2900, 2100, 7, 0.5, 1.0 * v, 0.004, 0.2); for (const f of [740, 787, 1109, 1175, 1568]) X.osc('sawtooth', f, f * 1.3, 0.5, 0.12 * v, 0.003, 0.2); X.osc('square', 98, 61, 0.5, 0.22 * v, 0.003, 0.2); };
  return X;
}
/* step(f): play everything that lies between the last call and second f of the film */
export function player(list) {
  const q = list.slice().sort((a, b) => a[0] - b[0]); let i = 0;
  return { step(f) { while (i < q.length && q[i][0] <= f) { const [t, play] = q[i++]; if (f - t < 0.5) play(); } }, seek(f) { i = q.findIndex(x => x[0] >= f); if (i < 0) i = q.length; } };
}

const ST = { x: 0, y: 5 };                                                         // the stage
/* The opening. Times are those of opening.js: legend from 14.2, the four who came before from 32.8, the face from 64. */
export function openingScore(S, X, lamps) {
  const q = [], n = (t, f) => q.push([14.2 + t, f]), s = (t, f) => n(t + 23, f), at = (t, f) => q.push([t, f]), late = (t, f) => at(t + 23, f), tune = [4, 5, 7, 5, 4, 2, 4, 1];
  /* the gate and the yard */
  at(0.1, () => S.mood(0.35, 1, 1)); for (let i = 0; i < 5; i++) at(0.7 + i * 0.58, () => S.step({ side: i % 2 ? 0.2 : -0.2 }, false, 1.1)); lamps.forEach((t, i) => (i < lamps.length - 1 ? at(t, () => S.flare({ side: (i - (lamps.length - 2) / 2) * 0.4 }, 0.5)) : null));
  at(5.9, () => S.silence(0.2)); at(6.2, () => { S.gong({ side: 0.7 }, 0.55); S.heart(0.7); }); at(6.7, () => S.creak({ side: 0 }, 0.8)); at(8, () => S.mood(0.5, 0, 2));
  for (let i = 0; i < 12; i++) { const t = 7.5 + i * 0.47; at(t, () => S.step({ side: i % 2 ? 0.15 : -0.15 }, false, 1)); if (i > 2) at(t + 0.2, () => S.step({ side: 0.75 }, false, (0.5 + i * 0.09) * 0.55)); } at(13.45, () => S.step({ side: 0.9 }, false, 1.4)); at(12.4, () => S.heart(0.2));        // one pair of feet too many, and they come closer
  [13.25, 13.65, 14.0].forEach((t, i) => at(t, () => S.clap(ST, 1.3 + i * 0.3))); n(0, () => { S.flare(ST, 1.6); S.drum(ST, 1.5); S.gong(ST, 1); S.heart(0); S.mood(0.2, 0, 1); });
  /* the master, the actor and the wrong one */
  for (let i = 0; i < 11; i++) n(0.8 + i * 0.84, () => { S.drum(ST, i % 2 ? 0.35 : 0.7); S.pluck([1, 2, 4, 2, 1, 0, 2, 4, 2, 1, 0][i], ST, 1.1); }); n(1.9, () => S.scrape(ST, 1)); n(2.5, () => S.scrape(ST, 1)); n(7.4, () => S.clap(ST, 0.9)); n(8.45, () => { S.clap(ST, 1.2); S.pluck(7, ST, 1.2); }); n(9.1, () => S.clap(ST, 0.5));
  [10.4, 11.0, 11.6].forEach((t, i) => n(t, () => { S.gong(ST, 0.8 + i * 0.3); S.drum(ST, 1.2); })); n(10.9, () => { S.heart(0.8); X.riser(1.82, 0.7); }); n(12.74, () => { X.crack(1.3); X.boom(0.8); S.sting(0.4); S.heart(0); }); n(13.2, () => S.scrape(ST, 1.6)); n(13.9, () => { S.drum(ST, 0.8); S.silence(0.8); }); n(14.9, () => S.creak(ST, 0.7)); n(15.6, () => { S.breath({ side: 0 }, 0.5); S.heart(0.35); }); n(16.4, () => S.creak(ST, 0.8)); n(17.1, () => { S.whisper({ side: -0.6 }, 0.8, 8); S.drum(ST, 1.2); }); n(18.1, () => { S.puff(ST, 1.2); S.heart(0); }); n(18.65, () => { S.flare(ST, 1.2); S.mood(0.3, 0, 1); });
  /* the closet and the mirror */
  for (let i = 0; i < 8; i++) n(18.9 + i * 0.42, () => { S.drum(ST, i % 2 ? 0.4 : 0.8); S.pluck(tune[i % 8], ST, 1.1); if (i % 2) S.clap(ST, 0.4); }); [22.1, 22.4, 22.7, 23.0].forEach((t, i) => n(t, () => S.step({ side: i % 2 ? 0.2 : -0.2 }, false, 1))); n(23.0, () => S.silence(0.05)); n(23.3, () => S.creak(ST, 1.3)); n(24.42, () => { X.crack(1); S.sting(0.8); X.boom(0.6); }); n(25.85, () => S.knock(ST, 1, 1));
  n(26.0, () => S.mood(0.3, 0, 1)); n(26.7, () => S.flare(ST, 0.7)); [27.0, 27.2, 27.4, 27.6].forEach((t, i) => n(t, () => S.pluck(5 + i, ST, 1.1))); for (let i = 0; i < 6; i++) n(27.9 + i * 0.36, () => S.pluck(3 + i, ST, 0.7 + i * 0.08)); n(30.05, () => { S.gong(ST, 0.6); S.pluck(9, ST, 1.3); S.pluck(5, ST, 1.1); }); n(30.6, () => S.scrape(ST, 0.7));
  /* it walks while nobody looks, and wears the face */
  [8.75, 9.3, 9.85, 12.3, 12.75, 13.2].forEach(t => s(t, () => { S.drum(ST, 1.4); S.clap(ST, 1.3); S.scrape(ST, 0.9); S.pluck(0, ST, 1.2); })); s(10.35, () => S.silence(0.03)); s(10.45, () => S.clap(ST, 0.6)); s(11.2, () => S.breath({ side: 0.8 }, 0.4)); s(11.95, () => S.clap(ST, 0.6));
  s(13.4, () => { S.silence(0.6); S.heart(1); S.whisper({ side: -0.6 }, 0.8, 9); X.riser(1.55, 0.55); }); s(14.97, () => { X.crack(1.2); X.boom(0.7); S.sting(0.35); S.heart(0); }); s(15.2, () => S.scrape(ST, 1.6)); s(15.9, () => S.drum(ST, 0.8)); s(16.4, () => { X.crack(0.7); S.knock(ST, 1, 1); }); s(17.05, () => S.puff(ST, 1.2)); s(17.6, () => { S.flare(ST, 1); S.mood(0.35, 0, 1); });
  s(18.0, () => S.drum(ST, 1.4)); for (let i = 0; i < 9; i++) s(18.35 + i * 0.42, () => { S.pluck([4, 5, 7, 5, 4, 2, 4, 1, 0][i], ST, 1.0); if (i % 2 === 0) S.drum(ST, 0.5); }); [19.46, 20.36, 21.26].forEach(t => s(t, () => { S.clap(ST, 1.4); S.pluck(8, ST, 1); })); s(22.17, () => { S.gong(ST, 1.4); S.pluck(0, ST, 1.3); S.pluck(1, ST, 1.1); });
  /* it looks at you */
  s(22.55, () => { S.silence(0.02); X.crack(0.6); S.drum(ST, 1); }); s(22.95, () => { X.riser(2.42, 1.15); S.heart(1); }); [23.15, 23.5, 23.85, 24.2].forEach((t, i) => s(t, () => { S.scrape({ side: i % 2 ? 0.7 : -0.7 }, 1.5); S.drum(ST, 1.2); })); s(23.6, () => S.whisper({ side: 0.9 }, 1.1, 14)); s(24.0, () => S.whisper({ side: -0.9 }, 1.1, 12)); s(25.38, () => { S.silence(0.01); S.heart(0); S.puff(null, 1.3); });
  late(40.3, () => S.heart(0.45)); late(41.0, () => S.flare({ side: 0.5 }, 0.9)); late(41.7, () => S.creak({ side: 0 }, 0.25)); late(42.1, () => S.breath({ side: 0 }, 0.8)); late(43.9, () => S.heart(0)); late(44.1, () => S.silence(0.01)); late(44.3, () => { X.scream(1.1); if (X.soft) S.whisper({ side: 0 }, 0.9, 9); else S.sting(1.5); X.boom(1); });
  late(45.0, () => { X.boom(1.2); S.knock({ side: 0 }, 1, 2); S.gong(ST, 0.7); }); [45.7, 45.92, 46.14, 46.36].forEach((t, i) => late(t, () => { S.drum(null, 1 + i * 0.15); S.pluck([4, 2, 1, 0][i], null, 1.2); })); late(46.4, () => S.gong(null, 1.4)); late(48.6, () => S.mood(0.5, 1, 1.5));
  return q;
}
