/* Pennant Dash: the brass band. The tune is written from the race's own beat list (course.beats), so every note falls on a beat or halfway between two.
   compose() is plain data (tested in Node); the rest plays it with WebAudio and draws the band and the crowd. Decoration only: the score never
   depends on anything here. The band starts as drums alone; every ten perfect taps bring in one more instrument, and a missed beat sends them all home. */
(function (root) {
"use strict";
const PLAYERS = ["drums", "tuba", "trombone", "trumpet", "piccolo", "cymbals"], NAMES = ["Drums", "Tuba", "Trombones", "Trumpet", "Piccolo", "Cymbals"], PER = 10;
const level = p => Math.min(PLAYERS.length - 1, Math.floor(p / PER));                       // how many instruments play besides the drums after p perfect taps without a miss
const MAJOR = [0, 2, 4, 5, 7, 9, 11], deg = d => 12 * Math.floor(d / 7) + MAJOR[((d % 7) + 7) % 7];     // scale step to semitones
const CHORDS = [[0, 0, 3, 0, 4, 4, 0, 4], [0, 5, 3, 4, 0, 5, 3, 0], [0, 3, 0, 4, 0, 3, 4, 0]];
function dice(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
/* the tune: notes[k] is what is played on beat k: { i: player, at: 0 or .5 (part of a beat after the beat), s: semitones above middle C, len: in beats } */
function compose(course) {
  const rng = dice(course.seed ^ 0x0BAD), key = [-2, 0, 2, 3, 5][Math.floor(rng() * 5)], prog = CHORDS[Math.floor(rng() * 3)], notes = [];
  const RHY = [[0, 1, 2, 2.5, 3], [0, .5, 1, 2, 3], [0, 1.5, 2, 3, 3.5], [0, 1, 1.5, 2, 3]], motif = [0, 1].map(() => ({ r: RHY[Math.floor(rng() * 4)], st: Array.from({ length: 5 }, () => Math.floor(rng() * 5) - 2) }));
  let last = 4;
  for (let bar = 0; bar * 4 < course.beats.length; bar++) {
    const c = prog[bar % 8], end = bar % 8 === 7, m = motif[(bar >> 1) % 2], tune = [];
    m.r.forEach((at, j) => { let d = last + m.st[j]; const strong = at === 0 || at === 2; if (strong) { let best = 0, bd = 99; for (let q = -7; q < 21; q++) if ([0, 2, 4].includes((((q - c) % 7) + 7) % 7) && Math.abs(q - d) < bd) { bd = Math.abs(q - d); best = q; } d = best; } d = Math.max(0, Math.min(11, d)); last = d; const nx = m.r[j + 1] === undefined ? 4 : m.r[j + 1]; tune.push({ at, d, len: Math.min(1, nx - at) }); });
    if (end) { tune.length = 0; [[0, 4], [1, 2], [2, 0]].forEach(([at, d]) => tune.push({ at, d, len: at === 2 ? 2 : .9 })); last = 4; }
    for (let q = 0; q < 4; q++) {
      const k = bar * 4 + q, out = []; if (k >= course.beats.length) break;
      out.push({ i: 1, at: 0, s: key + deg(q % 2 ? c - 3 : c) - 24, len: .7 });                              // tuba: root, fifth, root, fifth
      for (const d of [0, 2, 4]) out.push({ i: 2, at: .5, s: key + deg(c + d) - 12, len: .35 });              // trombones: the "pah" after the "oom"
      tune.filter(n => Math.floor(n.at) === q).forEach(n => out.push({ i: 3, at: n.at - q, s: key + deg(n.d), len: n.len }));
      for (const h of [0, .5]) out.push({ i: 4, at: h, s: key + deg(c + [0, 2, 4, 7, 4, 2, 4, 2][q * 2 + (h ? 1 : 0)]) + 12, len: .4 });
      if (q === 0 || course.hurdle[k]) out.push({ i: 5, at: 0, s: 0, len: 1 });
      notes.push(out);
    }
  }
  return notes;
}
root.PennantBand = { PLAYERS, NAMES, PER, level, compose };
if (typeof module !== "undefined" && module.exports) module.exports = root.PennantBand;
})(typeof window !== "undefined" ? window : globalThis);

/* ---------------- playing and drawing (page only) ---------------- */
if (typeof document !== "undefined") {
  const B = PennantBand, HEAR = 170;                                         // notes are handed to the speaker this many ms ahead, so they land exactly on the beat
  const band = window.band = { notes: null, k: 0, p: 0, show: 0, crowd: 0, say: "", sayT: -1e9, fell: -1e9, clap: false };
  const freq = s => 261.63 * Math.pow(2, s / 12);
  function brass(a, t, f, d, vol, bright, type) {
    const o = a.createOscillator(), o2 = a.createOscillator(), lp = a.createBiquadFilter(), v = a.createGain(); o.type = type || "sawtooth"; o2.type = o.type; o.frequency.setValueAtTime(f * .985, t); o.frequency.linearRampToValueAtTime(f, t + .03); o2.frequency.value = f * 1.004;
    lp.type = "lowpass"; lp.frequency.setValueAtTime(f * 1.4, t); lp.frequency.linearRampToValueAtTime(Math.min(9000, f * bright), t + .04); lp.frequency.exponentialRampToValueAtTime(f * 1.6, t + d);
    v.gain.setValueAtTime(.0001, t); v.gain.linearRampToValueAtTime(vol, t + .018); v.gain.setValueAtTime(vol * .8, t + d * .6); v.gain.linearRampToValueAtTime(.0001, t + d);
    o.connect(lp); o2.connect(lp); lp.connect(v); v.connect(a.destination); o.start(t); o2.start(t); o.stop(t + d + .02); o2.stop(t + d + .02);
  }
  /* the band is the music of this game, so it obeys the Music switch, and in a room it plays on the host's phone only. The big drum is an effect: every phone has it. */
  const music = () => KIT.P.sound !== false && KIT.P.music !== false && PGMusic.state().room !== "guest";
  band.start = (c, next) => { band.notes = B.compose(c); band.k = next; band.p = 0; band.show = band.crowd = 0; band.say = ""; band.sayT = band.fell = -1e9; band.clap = false; };
  /* called on every frame of the run: hand over the beats that come up within HEAR ms */
  band.feed = (c, origin, now, frameMs, max) => {
    while (band.k < c.beats.length && c.beats[band.k] < max) {
      const k = band.k, ms = origin + c.beats[k] * frameMs - now; if (ms > HEAR) return; band.k++; if (ms < -120) continue;
      const a = KIT.audio(); if (!a) continue; const lag = Math.min(.12, a.outputLatency || a.baseLatency || 0), dt = Math.max(0, ms / 1000 - lag), lv = B.level(band.p), beat = c.bp[k] * frameMs / 1000, hk = c.hurdle[k], bar = k % 4;
      KIT.tone(bar === 0 ? 120 : 104, .17, "sine", .2, dt, 46); KIT.noise(.05, .08, 900, dt, "lowpass", 200);                      // the big drum is on every beat, always
      if (bar % 2) KIT.noise(.11, .07, 2600, dt, "bandpass", 1500);
      if (lv >= 1) KIT.noise(.05, .035, 3200, dt + beat / 2, "bandpass", 2000);
      if (hk) { KIT.tone(220, .1, "triangle", .12, dt, 110); KIT.tone(1600, .03, "square", .04, dt); }                               // a hurdle always sounds different
      if (band.clap) for (const q of [0, .009, .021, .034]) KIT.noise(.04, .075, 1500 + q * 9000, dt + q, "bandpass", 1100);
      if (band.crowd > .15) KIT.noise(beat * 1.5, .012 + .05 * band.crowd, 900, dt, "bandpass", 1300); if (!band.clap && band.crowd > .45 && bar % 2) for (const q of [0, .012, .03]) KIT.noise(.035, .05 * band.crowd, 1700, dt + q, "bandpass", 1200);      // cheering and clapping
      if (!music() || !lv) continue; const t0 = a.currentTime + dt;
      try { for (const n of band.notes[k] || []) { if (n.i > lv) continue; const t = t0 + n.at * beat, d = Math.max(.08, n.len * beat);
        if (n.i === 1) brass(a, t, freq(n.s), d, .075, 3.4, "sawtooth"); else if (n.i === 2) brass(a, t, freq(n.s), d, .02, 5); else if (n.i === 3) brass(a, t, freq(n.s), d * .95, .036, 7);
        else if (n.i === 4) KIT.tone(freq(n.s), d, "triangle", .018, dt + n.at * beat); else KIT.noise(.6, .05, 7000, dt, "highpass", 5000); } } catch (e) {}
    }
  };
  /* eight perfect in a row: the whole crowd claps on every beat until you miss one */
  band.together = yes => { if (yes === band.clap) return; band.clap = yes; if (yes) { band.say = "The crowd claps along!"; band.sayT = performance.now(); } };
  band.perfect = () => { const was = B.level(band.p); band.p++; const lv = B.level(band.p); if (lv > was) { band.say = B.NAMES[lv] + (lv === 2 || lv === 5 ? " join in!" : " joins in!"); band.sayT = performance.now(); KIT.noise(.9, .11, 900, 0, "bandpass", 1500); } };
  band.miss = () => { if (B.level(band.p) > 0) { band.say = "Back to the drums"; band.sayT = band.fell = performance.now(); KIT.tone(240, .35, "sawtooth", .03, 0, 110); } band.p = 0; };
  band.finale = () => { if (!music() || B.level(band.p) < 1) return; const a = KIT.audio(); if (!a) return; try { [0, 4, 7, 12].forEach(s => brass(a, a.currentTime + .1, freq(s), 1.1, .035, 6)); } catch (e) {} };

  /* the band marches on the grass on both sides of the track: a grey outline until its turn comes */
  band.draw = (g, W, HOR, H, pn, bob) => {
    const lv = B.level(band.p), S = Math.min(H * .1, W * .115), COL = ["#C93A3A", "#2F6FB5", "#7A4FB0", "#E08A2C", "#2E8B6F", "#B5394F"], POS = [[.07, .115], [.18, .06], [.29, .025], [.71, .025], [.82, .06], [.93, .115]];
    band.show += (lv - band.show) * .12;
    POS.forEach(([fx, fy], i) => {
      const on = i <= lv, x = W * fx, y = HOR + H * (fy + .045), s = S * (.72 + fy * 3), up = on && !KIT.reduced() ? Math.abs(Math.sin(bob * Math.PI + i * .4)) * s * .1 : 0; g.save(); g.translate(x, y - up); g.globalAlpha = on ? 1 : .3; if (x > W / 2) g.scale(-1, 1); const c = on ? COL[i] : "#2B4A30", skin = on ? "#FFD9B0" : "#2B4A30", gold = on ? "#F2C14E" : "#2B4A30", dark = on ? "#3A1A08" : "#2B4A30";
      g.fillStyle = "rgba(0,0,0,.25)"; g.beginPath(); g.ellipse(0, up, s * .26, s * .06, 0, 0, 7); g.fill();
      const st = on && !KIT.reduced() ? Math.sin(bob * Math.PI) * s * .08 : 0; g.strokeStyle = on ? "#FFF8E1" : "#2B4A30"; g.lineWidth = s * .1; g.lineCap = "round"; g.beginPath(); g.moveTo(-s * .07, -s * .3); g.lineTo(-s * .08, -Math.max(0, st)); g.moveTo(s * .07, -s * .3); g.lineTo(s * .08, -Math.max(0, -st)); g.stroke();
      g.fillStyle = c; g.beginPath(); g.moveTo(-s * .16, -s * .28); g.lineTo(-s * .18, -s * .66); g.lineTo(s * .18, -s * .66); g.lineTo(s * .16, -s * .28); g.fill(); g.strokeStyle = gold; g.lineWidth = s * .035; for (const q of [.4, .5, .6]) { g.beginPath(); g.moveTo(-s * .09, -s * q); g.lineTo(s * .09, -s * q); g.stroke(); }
      g.fillStyle = skin; g.beginPath(); g.arc(0, -s * .78, s * .12, 0, 7); g.fill(); g.fillStyle = c; g.fillRect(-s * .12, -s * 1.02, s * .24, s * .19); g.fillStyle = gold; g.fillRect(-s * .14, -s * .87, s * .3, s * .045); g.beginPath(); g.ellipse(0, -s * 1.07, s * .04, s * .1, 0, 0, 7); g.fill();
      g.strokeStyle = g.fillStyle = gold; g.lineWidth = s * .065; g.lineJoin = "round"; g.beginPath();
      if (i === 0) { g.fillStyle = on ? "#FFF8E1" : dark; g.arc(s * .2, -s * .42, s * .2, 0, 7); g.fill(); g.strokeStyle = c; g.stroke(); }
      else if (i === 1) { g.arc(s * .02, -s * .5, s * .2, 0, 7); g.stroke(); g.beginPath(); g.moveTo(s * .05, -s * .85); g.lineTo(-s * .1, -s * 1.25); g.lineTo(s * .4, -s * 1.25); g.lineTo(s * .22, -s * .8); g.fill(); }
      else if (i === 2) { const q = on && !KIT.reduced() ? Math.sin(bob * Math.PI) * s * .08 : 0; g.moveTo(s * .08, -s * .74); g.lineTo(s * .6 + q, -s * .74); g.lineTo(s * .6 + q, -s * .64); g.lineTo(s * .1, -s * .64); g.stroke(); g.beginPath(); g.moveTo(s * .4, -s * .74); g.lineTo(s * .58, -s * .9); g.lineTo(s * .58, -s * .58); g.fill(); }
      else if (i === 3) { g.moveTo(s * .08, -s * .74); g.lineTo(s * .46, -s * .74); g.stroke(); g.beginPath(); g.moveTo(s * .42, -s * .74); g.lineTo(s * .62, -s * .88); g.lineTo(s * .62, -s * .6); g.fill(); }
      else if (i === 4) { g.lineWidth = s * .05; g.moveTo(-s * .02, -s * .72); g.lineTo(s * .4, -s * .7); g.stroke(); }
      else { const q = on && !KIT.reduced() ? Math.abs(Math.cos(bob * Math.PI)) * s * .14 : s * .12; g.beginPath(); g.ellipse(s * .12 + q, -s * .55, s * .05, s * .19, 0, 0, 7); g.ellipse(s * .12 - q, -s * .55, s * .05, s * .19, 0, 0, 7); g.fill(); }
      if (on && i && !KIT.reduced()) { const k = (pn / 900 + i * .3) % 1; g.globalAlpha = 1 - k; g.fillStyle = "#FFF8E1"; g.strokeStyle = "#3A1A08"; g.lineWidth = 2.5; g.font = "800 " + Math.round(s * .4) + "px Mulish, sans-serif"; g.textAlign = "center"; if (x > W / 2) g.scale(-1, 1); const nx = (x > W / 2 ? -1 : 1) * (s * .35 + Math.sin(k * 6) * 5); g.strokeText(i % 2 ? "♪" : "♫", nx, -s * 1.1 - k * s * .8); g.fillText(i % 2 ? "♪" : "♫", nx, -s * 1.1 - k * s * .8); }
      g.restore();
    });
    const age = pn - band.sayT; if (age < 1500) { const a = Math.min(1, (1500 - age) / 300), bad = band.sayT === band.fell; g.save(); g.globalAlpha = a; g.translate(W / 2, Math.max(24, HOR * .24)); const q = KIT.reduced() ? 1 : age < 200 ? .7 + .3 * age / 200 : 1; g.scale(q, q); g.font = "400 17px 'Alfa Slab One', serif"; const tw = g.measureText(band.say).width + 30; g.fillStyle = bad ? "#3A1A08" : "#F2C14E"; g.strokeStyle = "#3A1A08"; g.lineWidth = 2; g.beginPath(); g.rect(-tw / 2, -16, tw, 32); g.fill(); g.stroke(); g.fillStyle = bad ? "#FFF8E1" : "#3A1A08"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(band.say, 0, 1); g.restore(); }
  };
  /* the stands behind the track: more rows, more jumping and more flags the longer you go without a miss */
  band.stands = (g, W, HOR, pn, bob) => {
    const apart = KIT.reduced() ? .2 : Math.min(1, 1.6 * Math.abs(Math.sin(bob * Math.PI))), goal = Math.max(band.clap ? .3 : 0, Math.min(1, band.p / 45));      // apart: how far the clapping hands are from each other, 0 exactly on the beat
    band.crowd += (goal - band.crowd) * (goal > band.crowd ? .04 : .1); const c = band.crowd, rows = 1 + c * 4, still = KIT.reduced(), COLS = ["#4a3b52", "#5a4632", "#3e4d5c", "#6a3d33", "#C93A3A", "#2F6FB5", "#E08A2C", "#2E8B6F"], RH = 8.5;
    const top = HOR - 4 - rows * RH; g.fillStyle = "#8A6B4A"; g.fillRect(0, top + 2, W, HOR - top); g.fillStyle = "rgba(255,248,225,.25)"; for (let r = 0; r < rows; r++) g.fillRect(0, HOR - 5 - r * RH, W, 1.5);
    for (let r = Math.ceil(rows) - 1; r >= 0; r--) { const a = Math.min(1, rows - r), y = HOR - 5 - r * RH; g.globalAlpha = a;
      for (let i = 0; i < W / 8 + 1; i++) { const id = i * 7 + r * 131, h = hash(id), x = i * 8 + (r % 2 ? 4 : 0), hop = still ? 0 : Math.max(0, Math.sin(bob * Math.PI + h * 1.2)) * (1 + c * 4.5) * (h > .25 ? 1 : .3), col = COLS[Math.floor(h * (4 + c * 4))]; g.fillStyle = col; g.fillRect(x - 3, y - 4 - hop, 6, 7 + hop); g.fillStyle = ["#F2C9A0", "#D9A06B", "#8A5A3A", "#FFD9B0"][id % 4]; g.beginPath(); g.arc(x, y - 6 - hop, 2.7, 0, 7); g.fill(); if (band.clap && (i + r) % 2 === 0) { const w = apart * 3.4; g.fillStyle = "#FFE3C2"; g.fillRect(x - 1.8 - w, y - 13 - hop, 1.9, 3.6); g.fillRect(x + w, y - 13 - hop, 1.9, 3.6); if (apart < .3) { g.strokeStyle = "rgba(255,248,225,.9)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 3, y - 15 - hop); g.lineTo(x - 5, y - 18 - hop); g.moveTo(x + 3, y - 15 - hop); g.lineTo(x + 5, y - 18 - hop); g.stroke(); } } else if (c > .3 && h > .7) { g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 3, y - 3 - hop); g.lineTo(x - 5, y - 11 - hop); g.moveTo(x + 3, y - 3 - hop); g.lineTo(x + 5, y - 11 - hop); g.stroke(); } } }
    g.globalAlpha = 1; const flags = Math.round(c * 9); for (let i = 0; i < flags; i++) { const x = W * (hash(i + 400) * .94 + .03), y = HOR - 10 - hash(i + 410) * rows * RH, sw = still ? 3 : Math.sin(pn / 160 + i) * 5; g.strokeStyle = "#5B3A22"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + sw * .6, y - 22); g.stroke(); g.fillStyle = FLAGS[i % 6]; g.beginPath(); g.moveTo(x + sw * .6, y - 22); g.lineTo(x + sw * .6 + 15, y - 18 + sw * .4); g.lineTo(x + sw * .5, y - 12); g.fill(); }
    if (c > .8 && !still) for (let i = 0; i < 26; i++) { const k = (pn / 2600 + hash(i * 3)) % 1; g.save(); g.translate(W * hash(i * 5) + Math.sin(k * 9 + i) * 8, HOR * 1.5 * k); g.rotate(k * 14 + i); g.fillStyle = FLAGS[i % 6]; g.fillRect(-3, -1.6, 6, 3.2); g.restore(); }
  };
  /* people lean over the rope beside the track once the run is going well; they pass by at the runner's speed */
  band.fans = (g, W, dd, bob, yAt, Z, halfAtY, H) => {
    const c = band.crowd; if (c < .12) return; const still = KIT.reduced();
    for (let i = 26; i >= 0; i--) { const D = Math.floor(dd / 4) * 4 + i * 4, d = (D - dd) / 40; if (d < -.05 || d > 2.6) continue;
      for (const sd of [-1, 1]) { const h = hash(D * 2 + (sd > 0 ? 1 : 0)); if (h > c * .95) continue; const y = yAt(d), s = 1 / Z(d), S = H * .15 * s, x = W / 2 + sd * (halfAtY(y) + 30 * s), hop = still ? 0 : Math.max(0, Math.sin(bob * Math.PI + h * 8)) * S * .16, col = ["#C93A3A", "#2F6FB5", "#E08A2C", "#7A4FB0", "#2E8B6F"][Math.floor(h * 50) % 5];
        g.fillStyle = "rgba(0,0,0,.25)"; g.beginPath(); g.ellipse(x, y, S * .22, S * .05, 0, 0, 7); g.fill(); g.strokeStyle = g.fillStyle = col; g.lineWidth = Math.max(1, S * .11); g.lineCap = "round"; g.beginPath(); g.moveTo(x - S * .14, y - S * .55 - hop); g.lineTo(x - S * .24, y - S * .95 - hop); g.moveTo(x + S * .14, y - S * .55 - hop); g.lineTo(x + S * .24, y - S * .95 - hop); g.stroke(); g.fillRect(x - S * .15, y - S * .62 - hop, S * .3, S * .6 + hop * .5); g.fillStyle = ["#F2C9A0", "#D9A06B", "#8A5A3A", "#FFD9B0"][Math.floor(h * 90) % 4]; g.beginPath(); g.arc(x, y - S * .76 - hop, S * .13, 0, 7); g.fill(); } }
  };
}
