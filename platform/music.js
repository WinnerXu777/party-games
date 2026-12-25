/* Shared music, sound effects and vibration for every game. Everything is made in code: no audio files, nothing to download.

     <script src="../../platform/music.js"></script>
     PGMusic.use("bumpisland");          // which game this page is. The tune starts by itself after the first tap (phones do not allow sound before one).
     PGMusic.use("bumpisland", { effects: ["cheer", "win"] })    // the same, and gets the bigger effects this page will play ready early
     PGMusic.adopt(KIT.P);               // after KIT.load(): the game's own sound and vibration switches now read and write the shared setting
     PGMusic.addRow($(".kit-card"));     // puts a Music row in the game's own settings sheet, in the game's own style
     PGMusic.room(game);                 // in a room: music plays on the host's phone only. room-shell.js already calls this
   The short way, for most games:
     PGMusic.join("auction", { prefs: [prefs, KIT.P], effects: ["win"] })     // adopt() for each object, then use()
     PGMusic.addSwitch($("toggleSound"))                                      // a Music row in a settings sheet of the game's own, copied from its sound row
     PGMusic.scene({ quiet: v.phase === "bid", tense: v.round === v.rounds, reveal: v.phase === "reveal" && v.round })    // on every redraw; any of the three may be left out
     PGMusic.at(v, { secret: ["bid"], reveal: ["gavel"] })                    // the same, worked out from the view's phase and round

     PGMusic.tense(true)                 // last round or low time: the tense layer fades in over the same tune. tense(false) fades it out
     PGMusic.duck(true) / duck(false)    // a reveal: the music drops to 30%. duck(1800) does it for 1.8 seconds
     PGMusic.quiet(true) / quiet(false)  // a player is reading or writing a secret: the music is silent, and carries on afterwards
     PGMusic.followBeats(list, { origin, accents })   // Pennant Dash: the band plays on the race's own beats (see below). followBeats(null) goes back to a steady tempo
     PGMusic.stop() / play("lounge")     // stop the tune, or play a tune by its own name

     PGMusic.sfx.boing(0.8)              // effects: see the list under EFFECTS. They obey the Effects switch and need no set-up
     PGMusic.after(0.2, "card")          // an effect a fifth of a second from now
     PGMusic.beat()                      // the beat being heard now, for things that bob along with the tune; null when nothing plays
     PGMusic.buzz(20)                    // vibration, obeying the Vibration switch
     PGMusic.get() -> { music, effects, vibration }     PGMusic.set({ music: false })     PGMusic.onChange(fn)

   One setting for the whole site, kept on this phone. Music stops while the page is hidden.
   A page opened with ?room=CODE stays quiet until room() says whether this phone is the host: eight phones playing one loop out of step sounds bad.
   How it works: each instrument is worked out once as a short recording (VOICES), and the tunes (TRACKS) are written as text and played from those.
   Checked in tools/test-music.js (Node) and tools/music-ui.js (browser). Listen to everything in tools/listen.html. */
(function (root) {
  "use strict";
  const KEY = "party-games.sound.v1", SR = 32000, TAU = Math.PI * 2;
  const DUCK = 0.3, MUSIC_LEVEL = 0.28, AHEAD = 0.3, PUMP_MS = 60;

  /* ================================================================ which tune each game gets ================================================================
     null: no tune during play, because it would give away the timing or hide the cues (or, for the 3D Manor, because it has its own sound). */
  const GAMES = {
    bumpisland: "ice", minigolf: "garden", skidway: "neon", pennant: "band", glowpath: "cave", ridgeleap: "ridge", brolly: "rain", boomhill: "march", breeze: "folk", derby: "caravan",
    blackjack: "lounge", holdem: "lounge", bluff: "lounge", dice: "lounge", eights: "lounge", blind: "lounge", bank: "lounge", wager: "lounge",
    gomoku: "still", hex: "still", mancala: "still", claim: "still", fence: "still", drop: "still", ultgrid: "still", circuit: "still", ladder: "still", timeline: "still", fleet: "still", c24: "still", muse: "still", chain: "still",
    wolf: "night", lantern: "night", odd: "night", skull: "night", missions: "night", manor: "guqin", deepsea: "cave",
    hottake: "show", quiz: "show", caption: "show", auction: "show", ballpark: "show", likely: "show", fib: "show", fakenews: "show", dial: "show", draw: "show", doodle: "show", char: "show", spies: "show", clue: "show", lonely: "show", scramble: "show", m24: "show",
    potato: null, clock: null, quickdraw: null, beat: null, echo: null, manor3d: null, toomany: null
  };

  /* ================================================================ small maths ================================================================ */
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function seeded(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const SIN = new Float32Array(4097); for (let i = 0; i < 4097; i++) SIN[i] = Math.sin(i / 4096 * TAU);
  const sin = p => SIN[((p - Math.floor(p)) * 4096) | 0];                 // p in turns, not radians
  const STEPS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function midi(name) {
    const m = /^([A-G])([#b]?)(-?\d)$/.exec(name); if (!m) throw new Error("not a note: " + name);
    return STEPS[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + 12 * (+m[3] + 1);
  }

  /* ================================================================ instruments ================================================================
     Each voice draws one note as samples: draw(f, rnd) -> Float32Array at SR, or { d, f } when the true pitch is a hair off f (the player corrects it).
     hold: the note sounds for as long as it is written; the others ring and fade by themselves. rel: seconds to fade when let go. */
  function peak(d, to) { let m = 0; for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > m) m = a; } if (m > 0) { const k = (to || .9) / m; for (let i = 0; i < d.length; i++) d[i] *= k; } return d; }
  function tail(d, sec) { const n = Math.min(d.length, sec * SR | 0); for (let i = 0; i < n; i++) d[d.length - 1 - i] *= i / n; return d; }
  function lowpass(d, fc) { const k = 1 - Math.exp(-TAU * fc / SR); let y = 0; for (let i = 0; i < d.length; i++) { y += k * (d[i] - y); d[i] = y; } return d; }
  function highpass(d, fc) { const k = 1 - Math.exp(-TAU * fc / SR); let y = 0; for (let i = 0; i < d.length; i++) { y += k * (d[i] - y); d[i] -= y; } return d; }
  function resonate(d, f, q, mix) { const r = Math.exp(-Math.PI * f / q / SR), a = 2 * r * Math.cos(TAU * f / SR), b = -r * r, g = (1 - r) * mix * 2; let y1 = 0, y2 = 0; for (let i = 0; i < d.length; i++) { const y = d[i] * g + a * y1 + b * y2; y2 = y1; y1 = y; d[i] += y; } return d; }

  /* a plucked string (Karplus-Strong): a burst of noise going round a loop that loses its top end a little each time */
  function pluck(f, rnd, o) {
    const P = Math.max(8, Math.round(SR / f - .5)), n = o.dur * SR | 0, d = new Float32Array(n), ex = new Float32Array(P), g = Math.pow(10, -3 * P / (SR * o.t60));
    for (let i = 0; i < P; i++) ex[i] = rnd() * 2 - 1;
    const k = 1 - Math.exp(-TAU * Math.min(o.bright, SR * .45) / SR); let y = 0;
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < P; i++) { y += k * (ex[i] - y); if (pass) ex[i] = y; }
    const pk = Math.max(1, Math.round(P * o.pick)), e2 = new Float32Array(P); let mean = 0;
    for (let i = 0; i < P; i++) { e2[i] = ex[i] - ex[(i - pk + P) % P]; mean += e2[i]; } mean /= P;
    for (let i = 0; i < n; i++) d[i] = (i < P ? e2[i] - mean : 0) + (i > P ? g * .5 * (d[i - P] + d[i - P - 1]) : 0);
    (o.body || []).forEach(b => resonate(d, b[0], b[1], b[2]));
    return { d: tail(peak(d), .08), f: SR / (P + .5) };
  }
  /* something struck: a handful of partials, each with its own fade. parts: [ratio, loudness, seconds to fall 60 dB] */
  function struck(f, rnd, parts, dur, o) {
    o = o || {}; const n = dur * SR | 0, d = new Float32Array(n);
    parts.forEach(p => { const w = f * p[0] / SR; if (w > .45) return; const k = Math.pow(10, -3 / (p[2] * SR)); let a = p[1], ph = o.random ? rnd() : 0; for (let i = 0; i < n; i++) { d[i] += a * sin(ph); ph += w; a *= k; } });
    if (o.trem) for (let i = 0; i < n; i++) d[i] *= 1 - o.trem * (.5 + .5 * sin(i / SR * 5.2));
    if (o.knock) { let y = 0; const kn = .012 * SR | 0; for (let i = 0; i < kn * 4 && i < n; i++) { y += .35 * (rnd() * 2 - 1 - y); d[i] += y * o.knock * Math.exp(-i / kn); } }
    const at = (o.attack || .002) * SR | 0; for (let i = 0; i < at; i++) d[i] *= i / at;
    return tail(peak(d), .06);
  }
  /* something blown, bowed or held: harmonics with vibrato, breath, and a tone that opens up in the attack (open) or closes over time (dull).
     The wave of one turn is worked out beforehand at a few brightnesses z, harmonic h having the loudness h[i] * exp(-z i), and read back between the two nearest. */
  const Z = [0, .06, .14, .28, .5, .9, 1.6, 3, 6], WN = 1024;
  function held(f, rnd, o) {
    const n = o.dur * SR | 0, d = new Float32Array(n), H = Math.min(o.h.length, Math.floor(SR * .45 / f)), players = o.players || 1, moving = o.open || o.dull;
    const wave = (moving ? Z : [0]).map(z => { const w = new Float32Array(WN + 2); for (let h = 0; h < H; h++) { const a = o.h[h] * Math.exp(-z * h); if (a > .0005) for (let i = 0; i < WN; i++) w[i] += a * sin(i * (h + 1) / WN); } w[WN] = w[0]; w[WN + 1] = w[1]; return w; });
    for (let v = 0; v < players; v++) {
      const det = players > 1 ? (v - (players - 1) / 2) * o.detune + (rnd() - .5) * o.detune * .5 : 0, base = f * Math.pow(2, det / 1200) / SR, vr = o.vibHz * (1 + (rnd() - .5) * .16), vp = rnd(); let ph = players > 1 ? rnd() : 0, step = base, A = wave[0], B = A, mix = 0, env = 0, ds = 0;
      for (let i = 0; i < n; i++) {
        if (!(i & 15)) {                                                     // pitch and brightness move slowly: working them out every 16 samples is plenty
          const t = i / SR; step = base * (1 + (o.vib * clamp((t - o.vibIn) / .4, 0, 1) * sin(vp + vr * t) - (o.scoop || 0) * Math.exp(-t / .03)) * .000578); env = t < o.attack ? t / o.attack : 1; ds = env < 1 ? 1 / (SR * o.attack) : 0;
          if (moving) { const z = Math.min(5.99, t * (o.dull || 0) - Math.log(Math.max(.01, env)) * (o.open || 0)); let k = 0; while (Z[k + 1] < z) k++; A = wave[k]; B = wave[k + 1]; mix = (z - Z[k]) / (Z[k + 1] - Z[k]); }
        }
        ph += step; if (ph >= 1) ph -= 1; const x = ph * WN, j = x | 0, r = x - j, a = A[j] + (A[j + 1] - A[j]) * r; d[i] += (mix ? a + (B[j] + (B[j + 1] - B[j]) * r - a) * mix : a) * env; env = Math.min(1, env + ds);
      }
    }
    peak(d, 1);
    if (o.breath) { const b = new Float32Array(n); for (let i = 0; i < n; i++) b[i] = rnd() * 2 - 1; highpass(lowpass(b, f * 3), f * .8); peak(b, 1); for (let i = 0; i < n; i++) { const t = i / SR; d[i] += b[i] * o.breath * (Math.min(1, t / .02) * (1 + 2.2 * Math.exp(-t / .05))); } }
    return tail(peak(d), .15);
  }
  const saw = (n, tilt) => Array.from({ length: n }, (_, i) => Math.pow(i + 1, -tilt)), odd = (n, tilt) => saw(n, tilt).map((a, i) => i % 2 ? a * .12 : a);
  function noiseHit(dur, rnd, o) {
    const n = dur * SR | 0, d = new Float32Array(n); for (let i = 0; i < n; i++) d[i] = (rnd() * 2 - 1);
    if (o.lp) { lowpass(d, o.lp); lowpass(d, o.lp); } if (o.hp) { highpass(d, o.hp); highpass(d, o.hp); }
    peak(d, 1); for (let i = 0; i < n; i++) { const t = i / SR; d[i] *= Math.exp(-t / o.fall) * Math.min(1, t / (o.attack || .001)); }
    if (o.f) { let ph = 0; for (let i = 0; i < n; i++) { const t = i / SR; ph += (o.f + (o.f2 || 0) * Math.exp(-t / (o.drop || .02))) / SR; d[i] = d[i] * (o.mix == null ? .5 : o.mix) + sin(ph) * Math.exp(-t / o.ring) * Math.min(1, t / .001); } }
    return tail(peak(d), .02);
  }
  const VOICES = {
    uke:     { draw: (f, r) => pluck(f, r, { dur: 1.1, t60: 1.1, bright: 3400, pick: .28, body: [[420, 6, .5], [980, 7, .3]] }), rel: .12, ring: .5 },
    guitar:  { draw: (f, r) => pluck(f, r, { dur: 2.6, t60: 3.2, bright: 5200, pick: .16, body: [[230, 5, .25], [480, 7, .3], [1100, 6, .2]] }), rel: .25, ring: 1.6 },
    pizz:    { draw: (f, r) => pluck(f, r, { dur: .7, t60: .5, bright: 1800, pick: .38, body: [[300, 4, .7], [700, 6, .3]] }), rel: .1, ring: .6 },
    harp:    { draw: (f, r) => pluck(f, r, { dur: 2.8, t60: 3, bright: 2600, pick: .45, body: [[260, 4, .3]] }), rel: .5, ring: 2.4 },
    guqin:   { draw: (f, r) => pluck(f, r, { dur: 4.2, t60: 6, bright: 2600, pick: .11, body: [[320, 6, .4], [700, 6, .3]] }), rel: .5, ring: 3.4 },
    oud:     { draw: (f, r) => pluck(f, r, { dur: 1.4, t60: 1.6, bright: 5200, pick: .13, body: [[260, 4, .3], [600, 6, .4], [1300, 5, .2]] }), rel: .15, ring: .9 },
    upright: { draw: (f, r) => pluck(f, r, { dur: 1.6, t60: 1.6, bright: 1100, pick: .3, body: [[95, 3, .5], [220, 4, .5]] }), rel: .12, ring: .3 },
    clav:    { draw: (f, r) => pluck(f, r, { dur: .6, t60: .8, bright: 6500, pick: .1, body: [[1400, 3, .5]] }), rel: .05, ring: .1 },
    marimba: { draw: (f, r) => struck(f, r, [[1, 1, 1], [3.93, .32, .3], [9.2, .12, .1]], 1.1, { knock: .16 }), rel: .3, ring: 1 },
    vibes:   { draw: (f, r) => struck(f, r, [[1, 1, 3.4], [4, .22, 1.2], [10, .05, .25]], 2.6, { trem: .35, knock: .04 }), rel: .5, ring: 1.6 },
    celesta: { draw: (f, r) => struck(f, r, [[1, 1, 2], [2, .16, 1.2], [4, .2, .7], [6.7, .06, .2]], 1.8, { knock: .05 }), rel: .5, ring: 1.8 },
    bell:    { draw: (f, r) => struck(f, r, [[.5, .4, 6], [1, 1, 5], [1.19, .5, 4], [1.5, .35, 3], [2, .5, 2.6], [2.74, .25, 1.6], [4.1, .15, .9]], 5, { random: true }), rel: 1, ring: 5 },
    rhodes:  { draw: (f, r) => { const n = 2.8 * SR | 0, d = new Float32Array(n); let c = 0, m = 0; for (let i = 0; i < n; i++) { const t = i / SR; c += f / SR; m += f / SR; d[i] = sin(c + .2 * Math.exp(-t / .5) * sin(m) + .012 * Math.exp(-t / .06) * sin(m * 14)) * Math.exp(-t / .95) * Math.min(1, t / .003); } return tail(peak(d), .1); }, rel: .16, ring: .1 },
    piano:   { draw: (f, r) => { const p = [], hi = Math.min(16, Math.floor(SR * .42 / f)); for (let h = 1; h <= hi; h++) { const inh = h * Math.sqrt(1 + .0004 * h * h), a = Math.pow(h, -1.25) * (.35 + Math.abs(Math.sin(Math.PI * h / 7.5))), T = 5.5 * Math.pow(220 / f, .45) / (1 + h * .32); p.push([inh, a, T], [inh * 1.0009, a * .6, T * 1.4]); } return struck(f, r, p, 2.6, { knock: .05, random: true, attack: .003 }); }, rel: .14, ring: .1 },
    flute:   { draw: (f, r) => held(f, r, { dur: 3.2, attack: .07, h: [1, .3, .12, .04, .015], vib: 16, vibHz: 4.9, vibIn: .3, breath: .1, open: .6 }), hold: true, rel: .16 },
    whistle: { draw: (f, r) => held(f, r, { dur: 2.6, attack: .035, h: [1, .045, .012], vib: 20, vibHz: 5.8, vibIn: .16, breath: .05, scoop: 60 }), hold: true, rel: .09 },
    reed:    { draw: (f, r) => held(f, r, { dur: 1.6, attack: .022, h: [.7, 1, .75, .55, .3, .24, .12, .1, .05], vib: 8, vibHz: 5, vibIn: .3, breath: .02, open: .3 }), hold: true, rel: .06 },
    trumpet: { draw: (f, r) => held(f, r, { dur: 2.2, attack: .035, h: [.7, 1, .95, .75, .6, .42, .3, .2, .13, .08, .05], vib: 12, vibHz: 5.2, vibIn: .35, open: .45, scoop: 35, players: 2, detune: 7 }), hold: true, rel: .08 },
    horns:   { draw: (f, r) => held(f, r, { dur: 1.6, attack: .03, h: [1, .8, .55, .36, .2, .12, .06], vib: 6, vibHz: 5, vibIn: .4, open: .4, players: 2, detune: 9 }), hold: true, rel: .07 },
    tuba:    { draw: (f, r) => held(f, r, { dur: 1.2, attack: .03, h: [1, .9, .6, .42, .28, .16, .1, .05], vib: 0, vibHz: 5, vibIn: 1, open: .25, scoop: 30 }), hold: true, rel: .08 },
    strings: { draw: (f, r) => held(f, r, { dur: 5.5, attack: .45, h: saw(22, 1.35), vib: 13, vibHz: 5.1, vibIn: .3, players: 3, detune: 12 }), hold: true, rel: .5 },
    tremolo: { draw: (f, r) => { const d = held(f, r, { dur: 5.5, attack: .2, h: saw(18, 1.25), vib: 6, vibHz: 5, vibIn: .3, players: 3, detune: 14 }); for (let i = 0; i < d.length; i++) d[i] *= .45 + .55 * Math.abs(sin(i / SR * 6.3)); return d; }, hold: true, rel: .3 },
    pad:     { draw: (f, r) => held(f, r, { dur: 7, attack: 1.1, h: [1, .42, .2, .1, .06, .03], vib: 5, vibHz: .6, vibIn: 0, players: 4, detune: 13 }), hold: true, rel: 1.4 },
    synpad:  { draw: (f, r) => held(f, r, { dur: 4.5, attack: .3, h: saw(14, 1.3), vib: 4, vibHz: .7, vibIn: 0, players: 4, detune: 17 }), hold: true, rel: .5 },
    synbass: { draw: (f, r) => held(f, r, { dur: .9, attack: .004, h: saw(26, .95), vib: 0, vibHz: 1, vibIn: 9, dull: .7 }), hold: true, rel: .04 },
    synarp:  { draw: (f, r) => { const d = held(f, r, { dur: .9, attack: .003, h: saw(18, 1), vib: 0, vibHz: 1, vibIn: 9, dull: 1.5, players: 2, detune: 9 }); for (let i = 0; i < d.length; i++) d[i] *= Math.exp(-i / SR / .22); return d; }, rel: .1, ring: .8 },
    synlead: { draw: (f, r) => held(f, r, { dur: 2.4, attack: .012, h: odd(15, .95), vib: 14, vibHz: 5.4, vibIn: .22, players: 2, detune: 11, dull: .05 }), hold: true, rel: .1 }
  };
  /* drums have no pitch: one recording each */
  const DRUMS = {
    kick:   r => noiseHit(.3, r, { lp: 2500, fall: .006, f: 52, f2: 130, drop: .022, ring: .1, mix: .25 }),
    softkick: r => noiseHit(.28, r, { lp: 700, fall: .01, f: 62, f2: 60, drop: .03, ring: .085, mix: .2 }),
    bassdrum: r => noiseHit(.45, r, { lp: 500, fall: .03, f: 64, f2: 45, drop: .04, ring: .15, mix: .45 }),
    snare:  r => noiseHit(.22, r, { lp: 8000, hp: 900, fall: .055, f: 190, f2: 60, ring: .05, mix: .85 }),
    march:  r => noiseHit(.16, r, { lp: 9000, hp: 1400, fall: .036, f: 260, f2: 80, ring: .025, mix: .95 }),
    clap:   r => { const d = noiseHit(.24, r, { lp: 5200, hp: 850, fall: .055 }); for (let i = 0; i < d.length; i++) { const t = i / SR; if (t < .03) d[i] *= Math.exp(-(t % .0105) / .0032); } return peak(d); },
    snap:   r => noiseHit(.12, r, { lp: 5500, hp: 1500, fall: .012, f: 1900, f2: 500, ring: .014, mix: .6 }),
    hat:    r => noiseHit(.07, r, { hp: 6500, fall: .014 }),
    openhat: r => noiseHit(.3, r, { hp: 6000, fall: .09 }),
    ride:   r => { const d = noiseHit(.8, r, { hp: 5200, fall: .22 }), e = struck(3170, r, [[1, .5, .9], [1.48, .4, .7], [2.13, .35, .6], [.71, .25, .7]], .8, { random: true }); for (let i = 0; i < d.length; i++) d[i] = d[i] * .5 + e[i] * .3; return peak(d); },
    cymbal: r => noiseHit(1.4, r, { hp: 3000, fall: .4, attack: .002 }),
    shaker: r => noiseHit(.09, r, { hp: 4800, fall: .022, attack: .014 }),
    brush:  r => noiseHit(.26, r, { hp: 2200, lp: 7000, fall: .07, attack: .03 }),
    wood:   r => peak(struck(880, r, [[1, 1, .09], [2.7, .5, .05]], .12, { knock: .3 })),
    tick:   r => peak(struck(2100, r, [[1, 1, .05], [1.5, .5, .04]], .07, { knock: .4 })),
    tock:   r => peak(struck(1500, r, [[1, 1, .06], [1.5, .5, .04]], .08, { knock: .4 })),
    tom:    r => noiseHit(.4, r, { lp: 1800, fall: .015, f: 110, f2: 60, drop: .05, ring: .13, mix: .25 }),
    frame:  r => noiseHit(.5, r, { lp: 1600, fall: .02, f: 88, f2: 30, drop: .03, ring: .16, mix: .35 }),
    dum:    r => noiseHit(.4, r, { lp: 1200, fall: .012, f: 98, f2: 40, drop: .03, ring: .13, mix: .3 }),
    tek:    r => noiseHit(.12, r, { hp: 1800, lp: 9000, fall: .018, f: 520, f2: 200, ring: .02, mix: .8 }),
    heart:  r => { const a = noiseHit(.5, r, { lp: 300, fall: .02, f: 58, f2: 34, drop: .03, ring: .09, mix: .15 }), d = new Float32Array(.62 * SR | 0); for (let i = 0; i < a.length; i++) { d[i] += a[i]; const j = i + (.24 * SR | 0); if (j < d.length) d[j] += a[i] * .7; } return lift(peak(d)); },
    rain:   r => { const n = 6 * SR | 0, d = new Float32Array(n); for (let i = 0; i < n; i++) d[i] = (r() * 2 - 1) * .05; lowpass(d, 5200); highpass(d, 700); for (let k = 0; k < 420; k++) { const at = r() * (n - 900) | 0, f = 1500 + r() * 3200, a = .05 + .2 * Math.pow(r(), 3); let ph = 0; for (let i = 0; i < 800; i++) { ph += f / SR; d[at + i] += a * sin(ph) * Math.exp(-i / 110); } } const x = .6 * SR | 0; for (let i = 0; i < x; i++) { d[i] *= i / x; d[n - 1 - i] *= i / x; } return peak(d); }
  };
  function lift(d) { for (let i = 0; i < d.length; i++) d[i] = Math.tanh(d[i] * 2.4); return peak(d); }   // low drums: add overtones, or a phone speaker plays nothing

  /* ================================================================ the tunes ================================================================
     chords: one entry per bar, "|" between bars; two names in a bar share it.   step: beats per written step.
     A part plays one of:
       notes  "E5 . C5 - | ..."   a melody: note, "." rest, "-" keep holding, "C4+E4" together, "C4>D4" slide, "!" louder, "'" softer
       arp    "0 2 1 2 | ..."     tones of the current chord counted up from `from`; "*" strum down, "^" strum up; r root, f fifth, t third, o root an octave up
       hit    "x..o X..."         a drum (needs drum: name): x, X louder, o softer
     A part shorter than the tune repeats. on: [1, 0] plays on every other time round, so a loop does not wear out. maybe: .5 leaves half the notes out at random.
     layer: "calm" (always), "tense" (only when tense), "rest" (only when not tense). */
  const T = {};
  const iceTune = "E5 . C5 E5 . G5 E5 . | C5 . A4 C5 . E5 C5 . | A4 C5 F5 . E5 . C5 . | D5 . B4 D5 G5 . . . | E5 . C5 E5 . G5 E5 . | A5 . E5 . C5 . E5 . | F5 . A5 . G5 . D5 . | C5 . . G4 C5 . . . |" +
    "A5 . A5 G5 F5 . C5 . | G5 . G5 F5 E5 . C5 . | D5 E5 F5 . D5 . B4 . | C5 . E5 . A5 . . . | A5 . A5 G5 F5 . A5 . | G5 . E5 . C5 . E5 . | F#5 . D5 . A4 . F#5 . | G5 . F5 . D5 . B4 .";
  T.ice = { name: "Ice bounce", bpm: 120, bars: 16, gain: .84, chords: "C|Am|F|G|C|Am|F G|C|F|C|G|Am|F|C|D7|G7", parts: [
    { v: "uke", vol: .34, pan: -.25, step: .5, from: "G3", n: 4, arp: "* . * ^' . ^' * ^'" },
    { v: "marimba", vol: .62, pan: .2, rev: .25, step: .5, notes: iceTune },
    { v: "celesta", vol: .16, pan: .4, rev: .5, step: .5, oct: 1, notes: iceTune, on: [0, 1] },
    { v: "upright", vol: .62, step: 1, from: "E2", arp: "r . f ." },
    { drum: "shaker", vol: .13, pan: .35, step: .5, hit: "oxoxoxox" }, { drum: "wood", vol: .12, pan: -.4, step: .5, hit: "...x..x." },
    { layer: "tense", v: "marimba", vol: .3, pan: -.3, step: .25, from: "C4", arp: "0! 2 1 2 0 2 1 2 0! 2 1 2 0 2 1 2" },
    { layer: "tense", v: "upright", vol: .5, step: .5, from: "E2", arp: ". r . f . r . o" },
    { layer: "tense", drum: "kick", vol: .5, step: 1, hit: "xxxx" }, { layer: "tense", drum: "clap", vol: .2, step: 1, hit: ".x.x", rev: .2 }, { layer: "tense", drum: "hat", vol: .16, pan: .3, step: .25, hit: "o.xoo.xoo.xoo.xx" } ] };

  const gardenTune = "D5 . G5 . B5 . A5 G5 | B5 - - . G5 . E5 . | E5 . G5 . C6 . B5 A5 | A5 - - - . . D5 . | D5 . G5 . B5 . A5 G5 | E5 . G5 . B5 - . . | C6 . B5 A5 F#5 . A5 . | G5 - - - . . . . |" +
    "E6 - C6 . G5 . C6 . | D6 - B5 . G5 . . . | C#6 . B5 A5 G5 . E5 . | F#5 - A5 - D6 - . . | E6 - C6 . G5 . C6 . | D6 . B5 . G5 . B5 . | C6 . A5 . F#5 . A5 . | G5 - - . D5 . . .";
  T.garden = { name: "Garden stroll", bpm: 96, bars: 16, swing: .1, gain: .98, chords: "G|Em|C|D|G|Em|C D|G|C|G|A7|D|C|G|Am D|G", parts: [
    { v: "whistle", vol: .24, pan: .1, rev: .4, step: .5, notes: gardenTune, on: [1, 0] },
    { v: "celesta", vol: .3, pan: .25, rev: .4, step: .5, oct: -1, notes: gardenTune, on: [0, 1] },
    { v: "pizz", vol: .6, pan: -.1, rev: .15, step: 1, from: "D2", arp: "r . f ." },
    { v: "pizz", vol: .36, pan: .3, rev: .25, step: .5, from: "D4", arp: ". . 0+1+2 . . . 0+1+2 1'" },
    { drum: "shaker", vol: .07, pan: -.4, step: .5, hit: ".o.x.o.x" },
    { layer: "tense", v: "pizz", vol: .4, pan: -.35, rev: .2, step: .5, from: "G3", arp: "0 1 2 1 0 1 2 1" },
    { layer: "tense", drum: "wood", vol: .16, pan: .4, step: .5, hit: "x.ox.xo." }, { layer: "tense", drum: "softkick", vol: .5, step: 1, hit: "x.x." }, { layer: "tense", drum: "brush", vol: .2, step: 1, hit: ".x.x" } ] };

  T.neon = { name: "Neon ice", bpm: 128, bars: 16, gain: .6, chords: "Am|F|C|G|Am|F|C|G|Dm|F|Am|G|Dm|F|E|E", parts: [
    { v: "synpad", vol: .2, rev: .5, step: 4, from: "E3", arp: "0+1+2+3" },
    { v: "synarp", vol: .32, pan: .3, rev: .35, step: .25, from: "A3", arp: "0 1 2 3 4 3 2 1 0 1 2 3 4 3 5 3" },
    { v: "synbass", vol: .36, step: .5, from: "E2", arp: "r . r r . r o r" },
    { v: "synlead", vol: .2, pan: -.15, rev: .45, step: .5, on: [0, 1], notes: "E5 - - D5 C5 - D5 - | C5 - - A4 - - . . | E5 - - G5 E5 - D5 - | D5 - - B4 - - . . | A5 - - G5 E5 - D5 - | C5 - D5 - E5 - F5 - | G5 - - E5 - - C5 - | D5 - - - - - . . |" +
      "F5 - - E5 D5 - A4 - | C5 - - D5 C5 - A4 - | E5 - - - C5 - E5 - | D5 - - B4 G4 - . . | F5 - - E5 D5 - F5 - | A5 - - G5 F5 - C5 - | B4 - E5 - G#5 - B5 - | B5 - - - - - . ." },
    { drum: "softkick", vol: .55, step: 1, hit: "xxxx", layer: "rest" }, { drum: "hat", vol: .12, pan: .2, step: .5, hit: ".x.x.x.x" },
    { layer: "tense", drum: "kick", vol: .66, step: 1, hit: "xxxx" }, { layer: "tense", drum: "clap", vol: .3, rev: .3, step: 1, hit: ".x.x" }, { layer: "tense", drum: "hat", vol: .16, pan: -.25, step: .25, hit: "xoxoxoxoxoxoxoxx" },
    { layer: "tense", v: "synarp", vol: .24, pan: -.4, rev: .3, step: .25, from: "A4", arp: "0 . 0 0 . 0 0 . 1 . 1 1 . 2 2 ." } ] };

  /* Pennant Dash. A beat here is one footstep of the race when followBeats() is on, so the bass drum always lands on the step. */
  T.band = { name: "Field day band", bpm: 118, bars: 16, gain: .53, tight: true, chords: "Bb|Bb|Eb|F7|Bb|Gm|C7 F7|Bb|Eb|Bb|F7|Bb|Eb|Bb|C7|F7", parts: [
    { v: "trumpet", vol: .34, pan: .12, rev: .2, step: .5, notes: "F5 . D5 F5 Bb5 - F5 . | D5 . F5 . D5 . Bb4 . | G5 - Eb5 G5 Bb5 - G5 . | F5 - - - C5 . F5 . | F5 . D5 F5 Bb5 - F5 . | G5 . D5 . Bb4 . D5 . | E5 . G5 . F5 . A4 . | Bb4 - - . F4 . . . |" +
      "Eb5 - G5 . Bb5 - G5 . | D5 - F5 . Bb5 - F5 . | C5 . D5 . Eb5 . C5 . | D5 - - . F5 . . . | Eb5 - G5 . Bb5 - G5 . | F5 . D5 . Bb4 . D5 . | E5 . C5 . G5 . E5 . | F5 . F5 F5 F5! - . ." },
    { v: "tuba", vol: .5, step: 1, from: "F2", arp: "r f r f" }, { v: "horns", vol: .24, pan: -.3, rev: .15, step: .5, from: "F3", arp: ". 0+1+2 . 0+1+2 . 0+1+2 . 0+1+2'" },
    { drum: "bassdrum", vol: .55, step: 1, hit: "Xxxx" }, { drum: "march", vol: .2, pan: .2, step: .25, hit: "x.oox.o.x.ooxoxo" }, { drum: "cymbal", vol: .16, rev: .2, step: 4, hit: "x.......x......." },
    { layer: "tense", v: "whistle", vol: .13, pan: .45, rev: .2, step: .5, from: "Bb5", arp: "0 1 2 1 0 1 2 1" }, { layer: "tense", v: "trumpet", vol: .16, pan: -.35, rev: .2, step: .5, from: "Bb3", arp: "2! . . 2 1 . 2 ." },
    { layer: "tense", drum: "march", vol: .18, step: .25, hit: "XoxoXoxoXoxoXxXx" }, { layer: "tense", drum: "cymbal", vol: .09, step: 1, hit: ".x.x" } ] };

  T.cave = { name: "Glow cave", bpm: 100, bars: 16, gain: .97, chords: "Dm9|Dm9|Bbmaj7|Bbmaj7|Fmaj7|Fmaj7|C|C|Dm9|Dm9|Bbmaj7|Bbmaj7|Gm7|Gm7|A7|A7", parts: [
    { v: "harp", vol: .42, pan: -.15, rev: .5, step: .5, from: "D3", arp: "0 1 2 3 4 3 2 1 | 0 2 3 4 5 4 3 2" },
    { v: "pad", vol: .13, rev: .6, step: 8, from: "A3", arp: "0+1+2" },
    { v: "celesta", vol: .2, pan: .35, rev: .8, step: .5, notes: "A5 - - - F5 - E5 - | D5 - - - - - . . | F5 - - - D5 - C5 - | A4 - - - - - . . | A5 - - - C6 - A5 - | G5 - F5 - E5 - - - | G5 - - - E5 - C5 - | D5 - E5 - - - . . |" +
      "A5 - - - F5 - A5 - | D6 - - - - - . . | D6 - C6 - A5 - F5 - | G5 - A5 - - - . . | Bb5 - - - G5 - F5 - | D5 - F5 - G5 - - - | A5 - - - G5 - E5 - | C#5 - - - - - . ." },
    { v: "harp", vol: .5, rev: .3, step: 4, from: "D2", arp: "r" }, { v: "celesta", vol: .07, pan: -.6, rev: 1, step: .5, from: "D6", arp: ". 2 . . . 0 . . . . 4 . . . . 1", maybe: .4 },
    { layer: "tense", v: "pizz", vol: .4, step: .5, from: "D2", arp: "r r o r r r o f" }, { layer: "tense", drum: "frame", vol: .5, rev: .3, step: .5, hit: "x..x..x." }, { layer: "tense", drum: "shaker", vol: .13, pan: .3, step: .25, hit: "xooxoxooxooxoxoo" } ] };

  T.ridge = { name: "Cloud islands", bpm: 108, bars: 16, gain: .65, chords: "D|A|Bm|G|D|A|G|A|Bm|G|D|A|Bm|G|A|A", parts: [
    { v: "flute", vol: .3, pan: .1, rev: .5, step: .5, on: [1, 1, 0], notes: "A5 - - F#5 D5 - E5 F#5 | E5 - - - C#5 - E5 - | F#5 - - D5 B4 - D5 E5 | D5 - - - - . . . | A5 - - F#5 D5 - F#5 A5 | B5 - - A5 E5 - - . | B5 - A5 - G5 - D5 - | E5 - - - - - . . |" +
      "D6 - - B5 F#5 - B5 - | B5 - - - G5 - A5 B5 | A5 - - F#5 A5 - - - | E5 - F#5 - E5 - C#5 - | D6 - - B5 F#5 - B5 D6 | B5 - - - - - G5 - | A5 - - - C#6 - - - | E5 - - - . . . ." },
    { v: "harp", vol: .4, pan: -.25, rev: .35, step: .5, from: "F#3", arp: "0 2 1 3 2 4 3 2" }, { v: "upright", vol: .5, step: 1, from: "E2", arp: "r . . f" }, { v: "pad", vol: .1, rev: .5, step: 4, from: "D4", arp: "0+1+2" },
    { layer: "tense", drum: "frame", vol: .5, step: .5, hit: "x..x.xx." }, { layer: "tense", drum: "shaker", vol: .15, pan: .3, step: .25, hit: "xoxoxoxoxoxoxoxo" }, { layer: "tense", v: "guitar", vol: .3, pan: .3, step: .25, from: "D4", arp: "0 1 2 1 0 1 2 1 0 1 2 1 0 1 2 1" }, { layer: "tense", v: "upright", vol: .4, step: .5, from: "E2", arp: ". r . r . r f ." } ] };

  T.rain = { name: "Puddle swing", bpm: 126, bars: 16, swing: .15, gain: .78, chords: "Fmaj7|D7|Gm7|C7|Fmaj7|D7|Gm7 C7|F6|Bbmaj7|Bdim7|Am7|D7|Gm7|C7|F6 D7|Gm7 C7", parts: [
    { v: "piano", vol: .5, pan: .1, rev: .2, step: .5, notes: "C5 . A4 C5 . E5 - . | D5 C5 . A4 F#4 - . . | Bb4 . D5 F5 . D5 . Bb4 | A4 G4 . E4 G4 - . . | C5 . A4 C5 . E5 . F5 | A5 . F#5 . Eb5 D5 . C5 | Bb4 . D5 . E5 . G5 . | F5 . . C5 D5 . . . |" +
      "D5 - F5 . A5 . G5 F5 | Ab5 . F5 . D5 . . . | G5 . E5 . C5 . E5 . | F#5 . . A5 . F#5 D5 . | F5 . D5 . Bb4 . D5 . | E5 . G5 . Bb5 . A5 G5 | A5 . F5 . F#5 . D5 . | Bb4 . D5 . C5 . . ." },
    { v: "piano", vol: .24, pan: -.2, rev: .2, step: .5, from: "E3", rootless: true, n: 3, arp: "0+1+2 . . 0+1+2' . . . . | . . 0+1+2 . . 0+1+2' . ." }, { v: "upright", vol: .62, step: 1, from: "E2", arp: "r t f t | r f t f" },
    { drum: "brush", vol: .16, pan: .2, step: 1, hit: "oxox" }, { drum: "rain", vol: .1, step: 4, hit: "x" },
    { layer: "tense", drum: "ride", vol: .16, pan: .3, step: .5, hit: "x.xxx.xx" }, { layer: "tense", drum: "softkick", vol: .4, step: 1, hit: "xxxx" }, { layer: "tense", drum: "snare", vol: .14, step: .5, hit: "...x..o. .x.o..xx" }, { layer: "tense", v: "horns", vol: .2, pan: .3, rev: .2, step: .5, from: "E4", rootless: true, n: 3, arp: ". . . 0+1+2 . . . . | . . . . . . 0+1+2 0+1+2" } ] };

  T.march = { name: "Mud and medals", bpm: 104, bars: 16, gain: .86, chords: "Cm|G7|Cm|G7|Fm|Cm|D7|G7|Eb|Bb|Eb|G7|Cm|Fm|G7|Cm", parts: [
    { v: "reed", vol: .36, pan: .1, rev: .15, step: .5, short: .6, notes: "C4 . Eb4 . G4 . Eb4 . | D4 . F4 . B3 . . . | C4 D4 Eb4 F4 G4 . C5 . | B4 . G4 . D4 . . . | Ab4 . F4 . C4 . F4 . | G4 . Eb4 . C4 . Eb4 . | F#4 . A4 . C5 . A4 . | G4 . F#4 . G4 . . . |" +
      "Bb4 . G4 . Eb5 . Bb4 . | F4 . Bb4 . D5 . . . | G4 Ab4 Bb4 . Eb5 . G5 . | F5 . D5 . B4 . G4 . | C5 . G4 . Eb4 . G4 . | Ab4 . C5 . F4 . Ab4 . | G4 . B4 . D5 . F5 . | Eb5 . D5 . C5 . . ." },
    { v: "tuba", vol: .5, step: 1, short: .55, from: "F2", arp: "r . f ." }, { v: "pizz", vol: .42, pan: -.3, rev: .2, step: 1, from: "G3", arp: ". 0+1+2 . 0+1+2" },
    { drum: "march", vol: .14, pan: .25, step: .25, hit: "x...x.oox...x..." }, { drum: "bassdrum", vol: .36, step: 1, hit: "x.x." },
    { layer: "tense", v: "horns", vol: .28, pan: -.2, rev: .2, step: .5, short: .5, from: "G3", arp: "0+1+2! . . 0+1+2 . . 0+1+2 ." }, { layer: "tense", drum: "march", vol: .2, step: .25, hit: "XoxoXoxoXoxoXxxx" }, { layer: "tense", drum: "bassdrum", vol: .4, step: 1, hit: ".x.x" }, { layer: "tense", v: "strings", vol: .12, rev: .3, step: 4, from: "C5", arp: "0+1" } ] };

  T.folk = { name: "Archer's meadow", bpm: 84, bars: 16, gain: 1.5, chords: "G|D|Em|C|G|D|C|G|Em|C|G|D|Em|C|D|G", parts: [
    { v: "guitar", vol: .5, pan: -.12, rev: .25, step: .5, from: "G2", arp: "0! 3 2 4 1 3 2 4" },
    { v: "guitar", vol: .4, pan: .25, rev: .35, step: .5, on: [1, 0], notes: "B4 - - D5 - - . . | A4 - - - F#4 - . . | G4 - - B4 - - . . | E4 - G4 - - - . . | B4 - - D5 - - G5 - | F#5 - - D5 - - . . | E5 - - C5 G4 - - - | B4 - - - - - . . |" +
      "G5 - - E5 B4 - - - | C5 - - E5 - - . . | D5 - - B4 G4 - - - | A4 - - - - - . . | G5 - - E5 B4 - - - | C5 - E5 - G5 - - - | F#5 - - A4 - - . . | G4 - - - - - . ." },
    { v: "flute", vol: .13, pan: .2, rev: .6, step: 2, on: [0, 1], notes: "D5 - | A4 - | B4 - | G4 - | D5 - | F#5 - | E5 - | D5 - | G5 - | E5 - | D5 - | A4 - | B4 - | E5 - | F#5 - | G5 -" },
    { layer: "tense", drum: "heart", vol: .6, step: 2, hit: "x." }, { layer: "tense", v: "tremolo", vol: .1, rev: .4, step: 4, from: "D4", arp: "0+1" }, { layer: "tense", v: "pizz", vol: .3, step: .5, from: "G2", arp: "r . r . r . r ." } ] };

  T.caravan = { name: "Dune caravan", bpm: 104, bars: 16, gain: 1.4, chords: "D|D|Eb|D|Gm|Cm|Eb|D|D|Eb|Cm|D|Gm|Eb|Cm|D", parts: [
    { v: "oud", vol: .52, pan: .1, rev: .25, step: .5, notes: "D4 . D4 Eb4 F#4 - G4 F#4 | Eb4 - D4 - . . A3 . | G4 . G4 A4 Bb4 - A4 G4 | F#4 - - - . . D4 . | Bb4 - A4 G4 . G4 A4 Bb4 | C5 - Bb4 A4 G4 - . . | Bb4 A4 G4 . F#4 . G4 . | F#4 . Eb4 . D4 - . . |" +
      "A4 . A4 Bb4 C5 - D5 - | Eb5 - D5 C5 Bb4 - . . | C5 . Bb4 . A4 . G4 . | F#4 - A4 - - . . . | D5 - C5 Bb4 . Bb4 A4 G4 | Bb4 - A4 G4 . . . . | G4 . F#4 . Eb4 . C4 . | D4 - - - . . . ." },
    { v: "oud", vol: .4, pan: -.2, step: .5, from: "D2", arp: "r . . r . . f ." }, { drum: "dum", vol: .55, step: .5, hit: "x..o x..." }, { drum: "tek", vol: .22, pan: .3, step: .25, hit: "..o...x...o.x..." },
    { v: "flute", vol: .13, pan: .3, rev: .5, step: 2, on: [0, 1], notes: "D5 - | - - | Eb5 - | D5 - | G5 - | Eb5 - | G5 - | F#5 - | A5 - | G5 - | Eb5 - | F#5 - | G5 - | G5 - | Eb5 - | D5 -" },
    { layer: "tense", drum: "tek", vol: .24, pan: -.3, step: .25, hit: "xoxxoxxoxoxxoxxx" }, { layer: "tense", drum: "dum", vol: .5, step: .5, hit: ".x.x.xx." }, { layer: "tense", v: "tremolo", vol: .12, rev: .3, step: 4, from: "D4", arp: "0+2" }, { layer: "tense", drum: "shaker", vol: .14, pan: .4, step: .25, hit: "xoxoxoxoxoxoxoxo" } ] };

  T.lounge = { name: "Late table", bpm: 80, bars: 16, swing: .16, gain: .79, chords: "Dm9|G13|Cmaj9|A7b9|Dm9|G13|Em7 A7|Dm7 G7|Fmaj7|Fm6|Em7|A7|Dm9|G13|Cmaj9|Am7", parts: [
    { v: "rhodes", vol: .44, pan: -.15, rev: .25, step: .5, from: "F3", rootless: true, n: 4, arp: "*' - - ^' - - . . | . *' - - - . ^' ." }, { v: "upright", vol: .62, step: 1, from: "E2", arp: "r . f t | r f . t" },
    { v: "vibes", vol: .26, pan: .3, rev: .45, step: .5, on: [1, 0], notes: "A5 - - F5 E5 - . . | . . D5 E5 F5 - E5 - | D5 - - - B4 - . . | . . Bb4 C#5 E5 - G5 - | F5 - - - E5 D5 . . | . . B4 D5 E5 - - - | G5 - - E5 - - C#5 - | D5 - - - . . . . |" +
      "C5 - - - A5 - G5 - | Ab5 - - F5 D5 - . . | G5 - - - E5 - B4 - | C#5 - E5 - G5 - - - | F5 - - A5 - - . . | E5 - - - D5 - B4 - | G4 - B4 - D5 - E5 - | - - - - . . . ." },
    { drum: "brush", vol: .15, pan: .15, step: 1, hit: "oxox" }, { drum: "ride", vol: .05, pan: .4, step: .5, hit: "x.xox.xo" },
    { layer: "tense", v: "upright", vol: .4, step: .5, from: "E2", arp: ". r . . . r . f" }, { layer: "tense", drum: "softkick", vol: .4, step: 1, hit: "xxxx" }, { layer: "tense", drum: "snap", vol: .2, pan: -.3, rev: .3, step: 1, hit: ".x.x" }, { layer: "tense", drum: "hat", vol: .12, step: .5, hit: ".x.x.x.x" }, { layer: "tense", v: "tremolo", vol: .07, rev: .4, step: 4, from: "D5", arp: "0" } ] };

  T.still = { name: "Quiet board", bpm: 63, bars: 16, gain: .6, chords: "Cmaj9|Cmaj9|Am9|Am9|Fmaj9|Fmaj9|G6|G6|Em7|Em7|Am9|Am9|Dm9|Dm9|G6|G6", parts: [
    { v: "pad", vol: .22, rev: .5, step: 8, from: "G3", rootless: true, arp: "0+1+2+3" }, { v: "harp", vol: .2, rev: .5, step: 8, from: "E2", arp: "r" },
    { v: "celesta", vol: .16, pan: .3, rev: .9, step: 1, maybe: .5, from: "G5", arp: "0 . 2 . | . 1 . . | 3 . . 2 | . . 0 ." }, { v: "harp", vol: .2, pan: -.3, rev: .7, step: .5, maybe: .55, from: "C4", rootless: true, arp: ". . 1 . 2 . 3 . | . . . . 2 . . 0" },
    { layer: "tense", v: "pizz", vol: .24, rev: .4, step: 1, from: "C3", arp: "r . r ." }, { layer: "tense", drum: "wood", vol: .07, pan: .2, rev: .6, step: 1, hit: ".x.o" }, { layer: "tense", v: "strings", vol: .1, rev: .5, step: 8, from: "C4", arp: "0+1" } ] };

  T.night = { name: "Lantern watch", bpm: 69, bars: 16, gain: .95, chords: "Dm|Dm|Bb|A7|Dm|Gm|A7|Dm|F|C|Gm|Dm|Bb|Gm|A7|A7", parts: [
    { v: "strings", vol: .28, pan: -.1, rev: .4, step: 4, from: "D3", arp: "0+1+2" }, { v: "strings", vol: .28, pan: .1, rev: .3, step: 4, from: "D2", arp: "r" },
    { v: "pizz", vol: .34, pan: .3, rev: .5, step: .5, notes: "D4 . . F4 . . A4 . | . . G#4 . A4 . . . | D4 . . F4 . . Bb4 . | A4 . G4 . E4 . C#4 . | D4 . . F4 . . D5 . | . . Bb4 . G4 . . . | A4 . . C#4 . . E4 . | D4 . . . . . . . |" +
      "A4 . . C5 . . F5 . | . . E5 . C5 . . . | D5 . . Bb4 . . G4 . | . . F4 . D4 . . . | Bb4 . . D5 . . F4 . | G4 . . Bb4 . . D4 . | C#4 . E4 . G4 . A4 . | Bb4 . A4 . . . . ." },
    { v: "bell", vol: .1, pan: -.4, rev: .8, step: 4, from: "A4", arp: "0 . . . . . 0 ." },
    { layer: "tense", drum: "heart", vol: .85, step: 2, hit: "xx" }, { layer: "tense", v: "tremolo", vol: .17, rev: .4, step: 4, from: "A4", arp: "0+1" }, { layer: "tense", v: "pizz", vol: .34, pan: -.3, step: .5, from: "D2", arp: "r r r r r r f f" }, { layer: "tense", drum: "tick", vol: .09, pan: .4, rev: .5, step: 1, hit: "xoxo" } ] };

  T.guqin = { name: "Courtyard moon", bpm: 58, bars: 16, gain: 1.25, chords: "D5|D5|G5|D5|A5|G5|D5|D5|G5|A5|D5|D5|A5|G5|D5|D5", parts: [
    { v: "guqin", vol: .62, pan: -.05, rev: .4, step: .5, notes: "D3 - - A3 B3 - A3 - | D4>E4 - - - D4 - B3 - | A3 - B3>A3 - G3 - - - | E3 - F#3>E3 - D3 - - - | A3 - - D4 E4 - - - | G4>A4 - - - E4 - D4 - | B3 - D4 - A3 - - - | D3+A3 - - - . . . . |" +
      "G3 - - B3 D4 - E4 - | A4>G4 - - - E4 - - - | D4 - E4>D4 - B3 - A3 - | F#3>E3 - - - . . . . | E4 - - G4 A4 - B4 - | A4 - G4>E4 - D4 - - - | B3 - A3 - E3 - A3>B3 - | D3+D4 - - - - . . ." },
    { v: "guqin", vol: .34, rev: .3, step: 4, from: "D2", arp: "r . r r" }, { v: "flute", vol: .15, pan: .3, rev: .7, step: 1, oct: -1, on: [0, 1], notes: "A5 - - - | - - B5 A5 | G5 - E5 - | D5 - - . | E5 - - G5 | A5 - - - | B5 - A5 - | - - - . | D6 - - B5 | A5 - - - | E5 - G5 - | A5 - - . | B5 - - A5 | G5 - E5 - | D5 - - - | - - - ." },
    { v: "bell", vol: .06, pan: .4, rev: .9, step: 4, from: "D5", arp: "0 . . . . . . ." },
    { layer: "tense", drum: "frame", vol: .6, rev: .3, step: 1, hit: "x.ox" }, { layer: "tense", v: "guqin", vol: .3, pan: .2, step: .5, from: "D3", arp: "r r . r r . r f" }, { layer: "tense", drum: "wood", vol: .1, pan: -.3, rev: .5, step: 1, hit: ".x.x" }, { layer: "tense", v: "tremolo", vol: .09, rev: .5, step: 8, from: "A3", arp: "0+1" } ] };

  T.show = { name: "Question time", bpm: 112, bars: 16, swing: .08, gain: .89, chords: "C6|A7|Dm7|G7|C6|A7|Dm7 G7|C6|F6|Fm6|Em7|A7|Dm7|D7|G7|G7", parts: [
    { v: "clav", vol: .24, pan: -.3, rev: .1, step: .25, from: "E3", rootless: true, n: 3, arp: "0+1+2 . . 0' . . 0+1+2 . . 0' . 0+1+2' . . 1' ." }, { v: "upright", vol: .62, step: .5, from: "E2", arp: "r . . r f . t . | r . r . o . f ." },
    { v: "vibes", vol: .3, pan: .25, rev: .3, step: .5, on: [1, 0], notes: "G5 . E5 G5 . A5 . . | G5 . E5 C#5 . . . . | F5 . D5 F5 . A5 . . | G5 . F5 D5 . . . . | G5 . E5 G5 . C6 . . | B5 . A5 . G5 . E5 . | F5 . A5 . G5 . B4 . | C5 . . . . . . . |" +
      "A5 . . A5 . C6 . . | Ab5 . . F5 . D5 . . | G5 . . E5 . B4 . . | C#5 . E5 . G5 . . . | F5 . . D5 . A4 . . | F#5 . . D5 . A5 . . | G5 . . . F5 . . . | D5 . . B4 . . . ." },
    { drum: "snap", vol: .22, pan: .1, rev: .25, step: 1, hit: ".x.x" }, { drum: "softkick", vol: .45, step: .5, hit: "x...x.o." }, { drum: "hat", vol: .08, pan: .35, step: .25, hit: "x.o.x.o.x.o.x.oo" },
    { layer: "tense", drum: "tick", vol: .2, pan: -.2, step: 1, hit: "x.x." }, { layer: "tense", drum: "tock", vol: .2, pan: .2, step: 1, hit: ".x.x" }, { layer: "tense", v: "tremolo", vol: .13, rev: .3, step: 4, from: "G4", arp: "0+1" }, { layer: "tense", v: "synbass", vol: .16, step: .5, from: "C2", arp: "r r r r r r r r" }, { layer: "tense", drum: "kick", vol: .45, step: 1, hit: "xxxx" } ] };
  const TRACKS = T;

  /* ================================================================ from text to a list of notes ================================================================ */
  const QUAL = { "": [0, 4, 7], m: [0, 3, 7], 5: [0, 7], 6: [0, 4, 7, 9], m6: [0, 3, 7, 9], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], 9: [0, 4, 7, 10, 14], m9: [0, 3, 7, 10, 14], maj9: [0, 4, 7, 11, 14], 13: [0, 4, 10, 14, 21], "7b9": [0, 4, 7, 10, 13], dim7: [0, 3, 6, 9] };
  function chord(name) { const m = /^([A-G][#b]?)(.*)$/.exec(name); if (!m || !QUAL[m[2]]) throw new Error("not a chord: " + name); const rt = midi(m[1] + "4") % 12, iv = QUAL[m[2]]; return { root: rt, iv, third: iv.find(x => x === 3 || x === 4), fifth: iv.find(x => x === 6 || x === 7) }; }
  const above = (pc, from) => from + (((pc - from) % 12) + 12) % 12;
  function tones(c, from, n, rootless) {
    let pcs = c.iv; if (rootless && pcs.length > 3) pcs = pcs.filter(x => x !== 0); if (rootless && pcs.length > 3) pcs = pcs.filter(x => x !== 7);
    const set = new Set(pcs.map(x => (c.root + x) % 12)), out = []; for (let m = from; out.length < n; m++) if (set.has(((m % 12) + 12) % 12)) out.push(m); return out;
  }
  const words = s => s.split("|").map(b => b.trim().split(/\s+/).filter(Boolean)).filter(b => b.length);
  const compiled = new WeakMap();
  /* -> { len (beats), parts, events: [{ b, d, p, m, to, vol, dt }] sorted by b }.  b and d in beats, p the part's index, m the pitch (or null for a drum), dt extra seconds (a strum) */
  function compile(track) {
    const hit = compiled.get(track); if (hit) return hit;
    const len = track.bars * 4, events = [], bars = track.chords.split("|").map(b => b.trim().split(/\s+/).map(chord));
    if (bars.length !== track.bars) throw new Error(track.name + ": " + bars.length + " bars of chords, wanted " + track.bars);
    const at = b => { const bar = bars[Math.floor(b / 4) % bars.length]; return bar[Math.min(bar.length - 1, Math.floor((b % 4) / 4 * bar.length))]; };
    const sw = track.swing || 0, warp = b => { const k = Math.floor(b), x = b - k; return k + (x < .5 ? x * (1 + 2 * sw) : (.5 + sw) + (x - .5) * (1 - 2 * sw)); };
    track.parts.forEach((p, pi) => {
      const put = (b, d, m, vol, to, dt) => { const s = warp(b), e = warp(b + d); events.push({ b: s, d: (e - s) * (p.short || 1), p: pi, m, to: to == null ? null : to, vol, dt: dt || 0 }); };
      if (p.hit) {
        const h = p.hit.replace(/[\s|]/g, ""), span = h.length * p.step; if (len % span) throw new Error(track.name + ": drum part " + pi + " does not fit");
        if (!DRUMS[p.drum]) throw new Error("no drum " + p.drum);
        for (let b = 0; b < len; b += span) [...h].forEach((c, i) => { if (c !== ".") put(b + i * p.step, p.step, null, c === "X" ? 1.25 : c === "o" ? .5 : 1); }); return;
      }
      if (!VOICES[p.v]) throw new Error("no voice " + p.v);
      const seq = [], bar = 4 / p.step; words(p.notes || p.arp).forEach((w, i) => { if (p.step <= 4 && w.length % bar && w.length * p.step !== 4) throw new Error(track.name + ": part " + pi + " bar " + (i + 1) + " has " + w.length + " steps"); seq.push(...w); });
      const span = seq.length * p.step; if (len % span) throw new Error(track.name + ": part " + pi + " is " + span + " beats, does not fit " + len);
      for (let b0 = 0; b0 < len; b0 += span) for (let i = 0; i < seq.length; i++) {
        let w = seq[i]; if (w === "." || w === "-") continue;
        const b = b0 + i * p.step; let k = 1; while (i + k < seq.length && seq[i + k] === "-") k++;
        let vol = 1; if (w.endsWith("!")) { vol = 1.25; w = w.slice(0, -1); } else if (w.endsWith("'")) { vol = .65; w = w.slice(0, -1); }
        const d = k * p.step, oct = 12 * (p.oct || 0);
        if (p.notes) { w.split("+").forEach(x => { const s = x.split(">"); put(b, d, midi(s[0]) + oct, vol, s[1] ? midi(s[1]) + oct : null); }); continue; }
        const c = at(b), from = midi(p.from);
        if (w === "*" || w === "^") { const ts = tones(c, from, p.n || 4, p.rootless); (w === "^" ? ts.reverse() : ts).forEach((m, j) => put(b, d, m, vol * (w === "^" ? .85 : 1), null, j * .011)); continue; }
        w.split("+").forEach(x => {
          const r = above(c.root, from); let m;
          if (x === "r") m = r; else if (x === "o") m = r + 12; else if (x === "f") m = r + (c.fifth || 7); else if (x === "t") m = r + (c.third || 7); else if (/^\d+$/.test(x)) m = tones(c, from, +x + 1, p.rootless)[+x]; else throw new Error(track.name + ": what is " + x);
          put(b, d, m + oct, vol);
        });
      }
    });
    events.sort((a, b) => a.b - b.b); const out = { len, events }; compiled.set(track, out); return out;
  }

  /* ================================================================ recordings of the instruments, made when first needed ================================================================ */
  const drawn = new Map(), near = m => Math.round(m / 3) * 3;               // one recording every three semitones; the player shifts it by one at most
  function sample(voice, m) {
    const k = m == null ? "d:" + voice : voice + ":" + near(m); let s = drawn.get(k);
    if (!s) { let h = 7; for (const c of k) h = Math.imul(h, 31) + c.charCodeAt(0) | 0; const rnd = seeded(h); if (m == null) s = { d: DRUMS[voice](rnd), f: 0 }; else { const f = hz(near(m)), r = VOICES[voice].draw(f, rnd); s = r.d ? r : { d: r, f }; } drawn.set(k, s); }
    return s;
  }
  function needed(track) { const c = compile(track), seen = new Map(); c.events.forEach(e => { const p = track.parts[e.p], v = p.drum || p.v; seen.set(v + ":" + (e.m == null ? "" : near(e.m)), [v, e.m, p.layer === "tense"]); }); return [...seen.values()].sort((a, b) => a[2] - b[2]); }

  /* ================================================================ one sound output: live, or into a buffer for the tests ================================================================ */
  function output(ctx) {
    const bufs = new Map(), O = { ctx };
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -9; lim.knee.value = 6; lim.ratio.value = 10; lim.attack.value = .003; lim.release.value = .18; lim.connect(ctx.destination);
    O.gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
    O.music = O.gain(0, lim); O.fx = O.gain(1, lim);
    O.buffer = (voice, m) => { const s = sample(voice, m); let b = bufs.get(s); if (!b) { b = ctx.createBuffer(1, s.d.length, SR); b.getChannelData(0).set(s.d); bufs.set(s, b); } return { b, f: s.f }; };
    let room = null; O.reverb = () => {                                      // a small bright room, shared by everything that asks for it
      if (!room) { const rate = ctx.sampleRate, n = 1.25 * rate | 0, r = seeded(5), b = ctx.createBuffer(2, n, rate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (r() * 2 - 1) * Math.exp(-i / rate / .36) * Math.min(1, i / 300); lowpass(d, 4200); highpass(d, 180); } room = b; }
      const c = ctx.createConvolver(); c.buffer = room; return c;
    };
    /* play one recording: at t for d seconds */
    O.note = (voice, m, t, d, vol, to, dest) => {
      const V = m == null ? { rel: .05, ring: 9 } : VOICES[voice], B = O.buffer(voice, m), s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = B.b;
      const rate = m == null ? 1 : hz(m) / B.f; s.playbackRate.setValueAtTime(rate, t);
      if (to != null) { const t1 = t + Math.min(.16, d * .3); s.playbackRate.setValueAtTime(rate, t1); s.playbackRate.exponentialRampToValueAtTime(hz(to) / B.f, t1 + .11); }
      const end = t + (V.hold ? d : Math.max(d, V.ring)), full = B.b.duration / rate; g.gain.setValueAtTime(vol, t);
      if (end - t < full) { g.gain.setValueAtTime(vol, end); g.gain.setTargetAtTime(0, end, V.rel / 3); }
      s.connect(g); g.connect(dest); s.start(t); s.stop(Math.min(t + full, end + V.rel * 2)); s.onended = () => { try { g.disconnect(); } catch (e) {} }; return s;
    };
    return O;
  }

  /* ================================================================ playing one tune ================================================================ */
  function player(O, track, clock) {
    const ctx = O.ctx, C = compile(track), out = O.gain(0, O.music), wetIn = O.reverb(), lay = {}, now = () => ctx.currentTime; wetIn.connect(out);
    ["calm", "rest", "tense"].forEach(k => { const v = k === "tense" ? 0 : 1; lay[k] = { dry: O.gain(v, out), wet: O.gain(v, wetIn) }; });
    const chans = track.parts.map(p => {
      const L = lay[p.layer || "calm"], g = O.gain(p.vol * (track.gain || 1)); let o = g;
      if (p.pan && ctx.createStereoPanner) { o = ctx.createStereoPanner(); o.pan.value = p.pan; g.connect(o); } o.connect(L.dry); if (p.rev) { const w = O.gain(p.rev * .8, L.wet); g.connect(w); } return g;
    });
    let i = 0, pass = 0, tense = 0, tenseOff = -1, silent = false;
    const go = (param, v, t, tau) => { param.cancelScheduledValues(t); param.setTargetAtTime(v, t, tau); };
    return {
      track, out,
      fade(v, tau) { go(out.gain, v, now(), tau); },
      tense(v) { const on = v ? 1 : 0; if (on === tense) return; tense = on; if (!on) tenseOff = now() + 3; [["tense", on], ["rest", 1 - on]].forEach(x => { go(lay[x[0]].dry.gain, x[1], now(), .5); go(lay[x[0]].wet.gain, x[1], now(), .5); }); },
      set silent(v) { silent = v; }, get at() { return pass * C.len + (C.events[i] ? C.events[i].b : 0); },
      restart(c) { clock = c; i = 0; pass = 0; },
      /* put every note that starts before `until` in the queue. Returns false when the clock has run out (the race's last beat). */
      pump(until) {
        const rnd = Math.random; let guard = 0;
        while (guard++ < 20000) {
          const e = C.events[i], beat = pass * C.len + e.b, t = clock.at(beat); if (t == null) return false; if (t > until) return true;
          if (++i >= C.events.length) { i = 0; pass++; }
          const p = track.parts[e.p]; if (silent || t < now() - .03) continue;                        // too late (the phone was busy): leave it out rather than bunch notes up
          if (p.on && !p.on[pass % p.on.length] || p.layer === "tense" && !tense && t > tenseOff || p.maybe && rnd() > p.maybe) continue;
          const loose = track.tight ? .002 : .005, end = clock.at(beat + e.d), d = Math.max(.04, (end == null ? t + .3 : end) - t), tt = Math.max(now(), t + e.dt + (rnd() - .5) * 2 * loose);
          O.note(p.drum || p.v, e.m, tt, d, e.vol * (.92 + rnd() * .16), e.to, chans[e.p]);
        }
        return true;
      },
      kill() { try { out.disconnect(); wetIn.disconnect(); } catch (e) {} }
    };
  }
  const steady = (t0, bpm) => ({ at: b => t0 + b * 60 / bpm, beat: t => (t - t0) * bpm / 60 });
  /* The race's own beats: list[k] is the moment of beat k in milliseconds after `origin`, on the page's clock (now()). The audio clock and the page's clock
     drift and jitter against each other, so the difference between them is followed slowly, and jumps only when the phone really was away. */
  function onBeats(ctx, list, origin, nowMs) {
    let off = null; const lat = () => Math.min(.25, ctx.outputLatency || ctx.baseLatency || 0);
    const look = () => { const x = ctx.currentTime - nowMs() / 1000; off = off == null || Math.abs(x - off) > .08 ? x : off + (x - off) * .02; };
    return { look, at(b) { if (off == null) look(); const k = Math.floor(b); if (k >= list.length - 1) return null; return (origin + list[k] + (list[k + 1] - list[k]) * (b - k)) / 1000 + off - lat(); } };
  }

  /* crowds: many quiet voices added up. Drawn once like the instruments. */
  function crowd(r, o) {
    const n = o.dur * SR | 0, d = new Float32Array(n);
    for (let v = 0; v < o.voices; v++) {
      const f0 = o.lo * Math.pow(o.hi / o.lo, r()), st = r() * o.spread * SR | 0, len = Math.min(n - st, (o.dur - o.spread) * (.7 + .3 * r()) * SR | 0), amp = [], k = 1 + (r() - .5) * .16; let ph = r();
      for (let h = 1; h <= 11; h++) { const f = f0 * h, F = (c, w) => Math.exp(-Math.pow((f - c * k) / w, 2)); amp.push((F(o.f1, 160) + .55 * F(o.f2, 220) + .08) / Math.sqrt(h)); }
      const w = new Float32Array(WN + 1); amp.forEach((a, h) => { for (let i = 0; i < WN; i++) w[i] += a * sin(i * (h + 1) / WN); }); w[WN] = w[0];   // one turn of this voice's wave, worked out once
      let step = 0, env = 0; for (let i = 0; i < len; i++) { if (!(i & 15)) { const x = i / len; step = f0 * o.bend(x) * (1 + .012 * sin(x * 7 + v * .37)) / SR; env = Math.min(1, x * 9) * Math.pow(1 - x, .8); } ph += step; if (ph >= 1) ph -= 1; const j = ph * WN | 0; d[st + i] += (w[j] + (w[j + 1] - w[j]) * (ph * WN - j)) * env; }
    }
    const b = new Float32Array(n); for (let i = 0; i < n; i++) b[i] = r() * 2 - 1; lowpass(b, o.f2 * 1.6); highpass(b, 350); peak(d, 1); peak(b, o.air); for (let i = 0; i < n; i++) d[i] += b[i] * Math.min(1, i / n * 8) * Math.pow(1 - i / n, 1.4);
    return tail(peak(d), .1);
  }
  Object.assign(DRUMS, {
    ooh:   r => crowd(r, { dur: 1.5, voices: 12, lo: 125, hi: 330, spread: .14, f1: 330, f2: 820, air: .12, bend: x => 1.12 - .3 * x }),
    cheer: r => crowd(r, { dur: 2.1, voices: 16, lo: 170, hi: 470, spread: .4, f1: 760, f2: 1250, air: .5, bend: x => .92 + .3 * Math.min(1, x * 4) - .16 * x }),
    applause: r => { const n = 2.8 * SR | 0, d = new Float32Array(n); for (let k = 0; k < 520; k++) { const x = r(), at = x * (n - 1200) | 0, a = (.3 + r()) * Math.min(1, x * 6 + .2) * Math.pow(1 - x, .7), c = 900 + r() * 1700, q = Math.exp(-Math.PI * c / 2.2 / SR), A = 2 * q * Math.cos(TAU * c / SR); let y1 = 0, y2 = 0; for (let i = 0; i < 700; i++) { const y = (r() * 2 - 1) * Math.exp(-i / 90) + A * y1 - q * q * y2; y2 = y1; y1 = y; d[at + i] += y * a * .1; } } return tail(peak(d), .3); }
  });

  /* ================================================================ EFFECTS ================================================================
     One-shots:  boing(speed 0-1)  creak()  crack()  splash(size 0-1)  putt(power 0-1)  cup()  ooh()  cheer(size 0-1)  applause()  drum(accent)  step("grass"|"stone"|"snow"|"puddle", foot)
                 jump()  land(weight 0-1)  coin(streak)  blast(size 0-1)  earth()  arrow()  thud(closeness 0-1)  card()  chips(n)  dice()  stone()  pebble()  owl()  gong()  heartbeat()
                 drumroll(seconds)  hammer()  tick(tock)  buzzer()  good()  bad()  win()
     Falling:    whistle(seconds) -> { stop() }      a shell on its way down
     Continuous: engine()  scrape()  roll()  bow()  hum()  -> { set(0-1), stop() }     call set() every frame; 0 is silence */
  const NOP = { set() {}, stop() {} };
  function effects(live) {                                                  // live() -> the output, or null when effects may not sound
    const wrap = fn => (...a) => { const O = live(); if (!O) return; try { return fn(kit(O), ...a); } catch (e) {} };
    const kit = O => {
      const c = O.ctx, t0 = c.currentTime + .002, env = (g, t, v, d, a) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (a || .003)); g.gain.exponentialRampToValueAtTime(.0008, t + d); };
      return {
        O, c, t0,
        tone(f, f2, d, v, o) { o = o || {}; const t = t0 + (o.at || 0), s = c.createOscillator(), g = O.gain(0, o.to || O.fx); s.type = o.type || "sine"; s.frequency.setValueAtTime(f, t); if (f2) s.frequency.exponentialRampToValueAtTime(f2, t + (o.slide || d)); env(g, t, v, d, o.a); s.connect(g); s.start(t); s.stop(t + d + .02); return s; },
        air(type, f, f2, d, v, o) { o = o || {}; const t = t0 + (o.at || 0), s = c.createBufferSource(), F = c.createBiquadFilter(), g = O.gain(0, O.fx); s.buffer = hiss(O); F.type = type; F.Q.value = o.q || .8; F.frequency.setValueAtTime(f, t); F.frequency.exponentialRampToValueAtTime(f2 || f, t + d); env(g, t, v, d, o.a); s.connect(F); F.connect(g); s.start(t, Math.random()); s.stop(t + d + .02); },
        one(name, v, o) { o = o || {}; const s = c.createBufferSource(), g = O.gain(v, O.fx), t = t0 + (o.at || 0); s.buffer = O.buffer(name, null).b; s.playbackRate.value = o.rate || 1; if (o.fade) { g.gain.setValueAtTime(v, t); g.gain.setTargetAtTime(0, t + o.fade, .1); } s.connect(g); s.start(t); },
        play(voice, m, v, o) { o = o || {}; O.note(voice, m, t0 + (o.at || 0), o.d || .3, v, null, O.fx); }
      };
    };
    const hiss = O => { if (!O.hiss) { const n = 2.4 * SR | 0, b = O.ctx.createBuffer(1, n, SR), d = b.getChannelData(0), r = seeded(3); for (let i = 0; i < n; i++) d[i] = r() * 2 - 1; O.hiss = b; } return O.hiss; };
    const u = x => clamp(x == null ? .6 : +x || 0, 0, 1), any = (a, b) => a + Math.random() * (b - a);
    /* a sound that lasts: built on the first set() above 0, so it also works when it is made before the first tap */
    const lasting = (build, stopTail) => () => {
      let n = null, dead = false; return {
        set(x) { if (dead) return; const O = live(); if (!O) { return; } x = clamp(+x || 0, 0, 1); try { if (!n) { if (!x) return; n = build(O, O.gain(0, O.fx)); n.O = O; } n.set(x, O.ctx.currentTime); } catch (e) {} },
        stop() { dead = true; if (n) { const t = n.O.ctx.currentTime; n.g.gain.cancelScheduledValues(t); n.g.gain.setTargetAtTime(0, t, .05); n.src.forEach(s => { try { s.stop(t + (stopTail || .3)); } catch (e) {} }); n = null; } }
      };
    };
    const osc = (O, type, f) => { const s = O.ctx.createOscillator(); s.type = type; s.frequency.value = f; s.start(); return s; };
    const wind = (O, type, f, q, g) => { const s = O.ctx.createBufferSource(), F = O.ctx.createBiquadFilter(); s.buffer = hiss(O); s.loop = true; F.type = type; F.frequency.value = f; F.Q.value = q; s.connect(F); F.connect(g); s.start(0, Math.random()); return { s, F }; };
    const to = (p, v, t, tau) => p.setTargetAtTime(v, t, tau || .05);
    const E = {
      /* Bump Island */
      boing: wrap((k, speed) => { const s = u(speed), f = 130 + 190 * s, v = .1 + .2 * s; k.tone(f, f * (1.7 + s), .2 + .16 * s, v, { type: "triangle", slide: .11 }); k.tone(f * 2.02, f * 3.1, .13, v * .35, { type: "sine", slide: .08 }); [0, 1, 2].forEach(i => k.tone(f * (2.1 - i * .28), f * (1.5 - i * .2), .09, v * .3 * (1 - i * .28) * s, { at: .13 + i * .075, type: "triangle" })); k.one("softkick", .25 + .55 * s, { rate: 1.3 }); }),
      creak: wrap(k => { for (let i = 0, t = 0; i < 9; i++) { t += any(.03, .085); k.air("bandpass", any(500, 1100), any(350, 700), .035, .5, { at: t, q: 9 }); } k.tone(210, 120, .7, .045, { type: "sawtooth", a: .2 }); }),
      crack: wrap(k => { [0, .06, .14, .19].forEach((t, i) => k.air("highpass", 3500 - i * 500, 1800, .07, .34 - i * .05, { at: t })); k.tone(150, 55, .35, .2, { type: "triangle" }); }),
      splash: wrap((k, size) => { const s = u(size); k.air("lowpass", 3800, 350, .35 + .4 * s, .3 + .25 * s, { a: .012 }); k.air("bandpass", 900, 2600, .45, .14 + .1 * s, { at: .08, a: .06 }); k.tone(420, 130, .2, .16); [0, 1, 2, 3].forEach(i => k.tone(any(500, 900), any(1100, 1700), .06, .05, { at: .24 + i * any(.05, .09) })); }),
      /* Putt Garden */
      putt: wrap((k, p) => { const s = u(p); k.play("marimba", 74, .1 + .2 * s); k.tone(1500 + 500 * s, 700, .035, .08 + .16 * s, { type: "triangle" }); }),
      cup: wrap(k => { [0, .075, .135, .18, .215].forEach((t, i) => k.tone(620 + (i % 2) * 180 - i * 25, 420, .06, .2 - i * .03, { at: t, type: "triangle" })); k.tone(190, 120, .16, .2, { at: .2 }); }),
      ooh: wrap(k => k.one("ooh", .3, { rate: any(.95, 1.05) })),
      cheer: wrap((k, size) => { const s = u(size); k.one("cheer", .12 + .3 * s, { rate: any(.96, 1.05) }); if (s > .5) k.one("applause", .16 * s, { at: .1 }); }),
      applause: wrap(k => k.one("applause", .42, { rate: any(.96, 1.04) })),
      /* races */
      drum: wrap((k, accent) => { k.one("bassdrum", accent ? .9 : .65); k.one("march", accent ? .3 : .14); }),
      step: wrap((k, on, foot) => { const r = foot ? 1.12 : 1; ({ grass: () => { k.air("bandpass", 1300 * r, 700, .06, .16, { q: 1.2 }); k.tone(120 * r, 70, .05, .09); }, stone: () => { k.tone(420 * r, 210, .035, .22, { type: "triangle" }); k.air("highpass", 3200, 2200, .025, .16); }, snow: () => { k.air("bandpass", 2300 * r, 1300, .08, .2, { q: 2.5, a: .02 }); k.air("bandpass", 1500 * r, 900, .05, .12, { at: .045, q: 3 }); }, puddle: () => { k.air("lowpass", 2600, 600, .12, .16, { a: .008 }); k.tone(520 * r, 980, .05, .06, { at: .03 }); } }[on] || E.step.none)(); }),
      jump: wrap(k => { k.tone(290, 620, .17, .26, { type: "triangle" }); k.air("bandpass", 700, 1600, .14, .14, { a: .03 }); }),
      land: wrap((k, w) => { const s = u(w); k.one("softkick", .25 + .5 * s); k.air("lowpass", 1100, 250, .12, .12 + .16 * s); }),
      coin: wrap((k, streak) => { const sc = [0, 2, 4, 7, 9], n = Math.max(0, Math.min(14, (streak | 0) - 1)), m = 84 + 12 * Math.floor(n / 5) + sc[n % 5]; k.play("celesta", m, .24, { d: .1 }); k.play("celesta", m + 7, .2, { at: .07 }); }),
      /* Boomhill */
      whistle: wrap((k, sec) => { sec = clamp(sec || 1.2, .2, 6); const s = k.tone(1750, 330, sec, .085, { a: sec * .35 }), l = osc(k.O, "sine", 6.5), g = k.O.gain(16); l.connect(g); g.connect(s.frequency); l.stop(k.t0 + sec + .05); return { stop() { try { s.stop(); l.stop(); } catch (e) {} } }; }),
      blast: wrap((k, size) => { const s = u(size); k.tone(150, 34, .5 + .5 * s, .5 + .3 * s, { slide: .3 }); k.tone(230, 60, .22, .24, { type: "triangle" }); k.air("lowpass", 2600 + 1500 * s, 90, .6 + .7 * s, .6 + .3 * s); k.air("highpass", 2500, 1200, .09, .25); E.earth(); }),
      earth: wrap(k => { for (let i = 0; i < 12; i++) k.air("bandpass", any(300, 1500), any(200, 500), any(.03, .07), any(.05, .16), { at: .35 + i * any(.04, .08), q: 2 }); }),
      /* Bullseye Breeze */
      arrow: wrap(k => { k.tone(170, 95, .16, .22, { type: "triangle" }); k.tone(340, 190, .08, .07, { type: "sawtooth" }); k.air("bandpass", 3400, 900, .38, .22, { q: 1.6, a: .02 }); }),
      thud: wrap((k, close) => { const s = u(close); k.one("wood", .3 + .2 * s, { rate: .42 }); k.tone(150, 70, .13, .36, { type: "triangle" }); k.air("lowpass", 1500, 300, .06, .3); [0, 1, 2].forEach(i => k.tone(92, 88, .05, .09 * (1 - i * .3), { at: .05 + i * .05, type: "triangle" })); if (s > .85) k.play("celesta", 91, .24, { at: .1 }); }),
      /* cards and tables */
      card: wrap(k => { k.air("bandpass", any(2600, 3400), 5200, .11, .26, { q: 1.1, a: .035 }); k.air("highpass", 2400, 1600, .025, .16, { at: .1 }); }),
      chips: wrap((k, n) => { n = clamp(n || 3, 1, 8); for (let i = 0; i < n; i++) { const t = i * any(.045, .065), f = any(2500, 3100); k.tone(f, f * .97, .05, .2, { at: t, type: "triangle" }); k.tone(f * 1.62, 0, .03, .1, { at: t }); k.air("highpass", 4000, 3000, .012, .12, { at: t }); } }),
      dice: wrap(k => { let t = 0; for (let i = 0; i < 13; i++) { t += any(.035, .075); k.one("wood", any(.1, .24), { at: t, rate: any(.75, 1.25) }); } k.one("wood", .34, { at: t + .16, rate: .55 }); k.tone(140, 80, .1, .26, { at: t + .16, type: "triangle" }); }),
      stone: wrap(k => { k.one("wood", .36, { rate: any(.68, .76) }); k.tone(1900, 1500, .02, .12, { type: "triangle" }); k.tone(170, 110, .07, .18); }),
      pebble: wrap(k => { k.tone(any(1500, 1900), 1200, .03, .3, { type: "triangle" }); k.one("wood", .18, { rate: any(1.2, 1.5) }); }),
      /* night */
      owl: wrap(k => { [[0, .16], [.26, .13], [.42, .5]].forEach(x => { k.tone(410, 355, x[1], .15, { at: x[0], a: .04 }); k.tone(820, 710, x[1], .02, { at: x[0], a: .04 }); }); }),
      gong: wrap(k => { k.play("bell", 45, .5, { d: 4 }); k.play("bell", 52, .2, { d: 3 }); k.air("bandpass", 500, 1600, .9, .1, { a: .1 }); }),
      heartbeat: wrap(k => k.one("heart", .9)),
      /* shows */
      drumroll: wrap((k, sec) => { sec = clamp(sec || 1.5, .3, 5); const n = Math.round(sec * 22); for (let i = 0; i < n; i++) k.one("march", (.1 + .22 * i / n) * any(.8, 1), { at: i / 22 }); k.one("snare", .5, { at: sec }); k.one("cymbal", .32, { at: sec }); k.one("kick", .6, { at: sec }); }),
      hammer: wrap(k => { [0, .24].forEach(t => { k.one("wood", .55, { at: t, rate: .5 }); k.tone(210, 90, .1, .34, { at: t, type: "triangle" }); }); }),
      tick: wrap((k, tock) => k.one(tock ? "tock" : "tick", .5)),
      buzzer: wrap(k => { k.tone(155, 0, .5, .13, { type: "sawtooth" }); k.tone(164, 0, .5, .13, { type: "sawtooth" }); }),
      good: wrap(k => [76, 83].forEach((m, i) => k.play("vibes", m, .3, { at: i * .08 }))),
      bad: wrap(k => [58, 54].forEach((m, i) => k.play("reed", m, .2, { at: i * .16, d: i ? .32 : .13 }))),
      win: wrap(k => { [[70, 0, .14], [70, .16, .1], [70, .28, .1], [74, .4, .18], [70, .6, .14], [74, .76, .14], [77, .92, .7]].forEach(x => { k.play("trumpet", x[0], .28, { at: x[1], d: x[2] }); k.play("horns", x[0] - 12, .2, { at: x[1], d: x[2] }); }); k.one("cymbal", .28, { at: .92 }); k.one("bassdrum", .7, { at: .92 }); }),
      /* lasting ones */
      engine: lasting((O, g) => { const F = O.ctx.createBiquadFilter(); F.type = "lowpass"; F.Q.value = 2; F.connect(g); const a = osc(O, "sawtooth", 50), b = osc(O, "square", 25), bg = O.gain(.5, F); a.connect(F); b.connect(bg); return { g, src: [a, b], set(x, t) { const f = 46 + 150 * x; to(a.frequency, f, t, .07); to(b.frequency, f * .502, t, .07); to(F.frequency, 260 + 1900 * x, t); to(g.gain, x ? .035 + .05 * x : 0, t); } }; }),
      scrape: lasting((O, g) => { const w = wind(O, "bandpass", 3000, 1.4, g); return { g, src: [w.s], set(x, t) { to(w.F.frequency, 2300 + 2200 * x, t); to(g.gain, .3 * x, t, .03); } }; }),
      roll: lasting((O, g) => { const w = wind(O, "lowpass", 400, .7, g); return { g, src: [w.s], set(x, t) { to(w.F.frequency, 240 + 1000 * x, t); to(g.gain, x ? .05 + .2 * x : 0, t, .04); } }; }),
      bow: lasting((O, g) => { const w = wind(O, "bandpass", 500, 12, g), a = osc(O, "sawtooth", 34), ag = O.gain(.14), F = O.ctx.createBiquadFilter(); F.type = "bandpass"; F.Q.value = 7; a.connect(F); F.connect(ag); ag.connect(g); return { g, src: [w.s, a], set(x, t) { to(w.F.frequency, 380 + 900 * x, t); to(F.frequency, 600 + 900 * x, t); to(a.frequency, 26 + 34 * x, t); to(g.gain, x ? .2 + .3 * x : 0, t); } }; }),
      hum: lasting((O, g) => { const F = O.ctx.createBiquadFilter(); F.type = "lowpass"; F.connect(g); const s = [osc(O, "sawtooth", 110), osc(O, "sawtooth", 110.8), osc(O, "triangle", 220)]; s.forEach(x => x.connect(F)); return { g, src: s, set(x, t) { const f = 95 * Math.pow(2, x * 1.6); to(s[0].frequency, f, t); to(s[1].frequency, f * 1.008, t); to(s[2].frequency, f * 2, t); to(F.frequency, 300 + 2600 * x, t); to(g.gain, x ? .03 + .06 * x : 0, t); } }; })
    };
    E.step.none = () => {};
    return E;
  }

  /* The recordings an effect needs, for the ones slow enough to make a phone stumble if they were first drawn in the middle of a game: use("skidway", { effects: ["win"] }) draws them early. */
  const NEEDS = { ooh: [["ooh"]], cheer: [["cheer"], ["applause"]], applause: [["applause"]], win: [["trumpet", 70], ["trumpet", 74], ["trumpet", 77], ["horns", 58], ["horns", 62], ["horns", 65], ["cymbal"], ["bassdrum"]], gong: [["bell", 45], ["bell", 52]], good: [["vibes", 76], ["vibes", 83]], bad: [["reed", 58], ["reed", 54]], drumroll: [["march"], ["snare"], ["cymbal"], ["kick"]],
    coin: [84, 86, 88, 91, 93, 96, 98, 100, 103, 105, 108, 112].map(m => ["celesta", m]), putt: [["marimba", 74]], thud: [["celesta", 91], ["wood"]], heartbeat: [["heart"]], boing: [["softkick"]], blast: [], drum: [["bassdrum"], ["march"]] };

  /* ================================================================ the switchboard ================================================================ */
  const ZH = { "Music": "音乐", "Effects": "音效", "Vibration": "振动", "Music plays on the host's phone.": "音乐在房主的手机上播放。", "One switch for every game on this phone": "这部手机上所有游戏共用", "On": "开", "Off": "关" };
  function make(dep) {
    const win = dep.win || {}, doc = win.document, st = dep.storage, AC = win.AudioContext || win.webkitAudioContext, listeners = new Set();
    const pageNow = dep.now || (() => (win.performance ? win.performance.timeOrigin + win.performance.now() : Date.now()));
    let shownReveal = null, saved = null, O = null, cur = null, want = null, making = 0, ended = false, follow = null, tenseOn = false, quietOn = false, duckOn = false, duckT = 0, timer = null, hidden = !!(doc && doc.hidden), woke = -1e9, nextAccent = 0;
    let room = /[?&]room=/.test(dep.search || "") ? "wait" : "none";
    const S = { music: true, effects: true, vibration: true };
    function read() { try { const j = JSON.parse(st.getItem(KEY) || "null"); if (j) { saved = j; ["music", "effects", "vibration"].forEach(k => { if (typeof j[k] === "boolean") S[k] = j[k]; }); } } catch (e) {} }
    read();
    function set(p) {
      let ch = false; ["music", "effects", "vibration"].forEach(k => { if (typeof p[k] === "boolean" && p[k] !== S[k]) { S[k] = p[k]; ch = true; } }); if (!ch) return;
      saved = Object.assign({}, S); try { st.setItem(KEY, JSON.stringify(S)); } catch (e) {} changed();
    }
    function changed() { sync(); listeners.forEach(f => { try { f(api.get()); } catch (e) { console.error(e); } }); }
    const mayPlay = () => S.music && !!TRACKS[want] && !ended && (room === "none" || room === "host");
    const running = () => O && O.ctx.state === "running" && !hidden;
    const level = () => MUSIC_LEVEL * (quietOn ? 0 : 1) * (duckOn ? DUCK : 1);
    function setLevel(tau) { if (O) { const t = O.ctx.currentTime; O.music.gain.cancelScheduledValues(t); O.music.gain.setTargetAtTime(level(), t, tau || .12); } if (cur) cur.silent = quietOn; }

    /* phones allow sound only from a tap. Every tap checks, because a phone call or another app can take the sound away again. */
    function tapped() {
      if (!AC) return; if (!O) { try { O = output(new AC()); O.fx.gain.value = S.effects ? 1 : 0; O.music.gain.value = level(); O.ctx.onstatechange = sync; } catch (e) { O = null; return; } }
      if (O.ctx.state !== "running" && !hidden) { woke = Date.now(); const p = O.ctx.resume(); if (p && p.then) p.then(sync, () => {}); }
      sync();
    }
    let early = [], warming = false;
    function warm() {                                                       // a few milliseconds of drawing at a time, once the tune itself is under way
      if (warming || !early.length || !O) return; warming = true; const out = O;
      (function work() { if (O !== out || !early.length) { warming = false; return; } if (!begin.busy) { const x = early.shift(); out.buffer(x[0], x.length > 1 ? x[1] : null); } setTimeout(work, 40); })();
    }
    function sync() {
      warm();
      if (O) O.fx.gain.setTargetAtTime(S.effects ? 1 : 0, O.ctx.currentTime, .02);
      if (!mayPlay()) { making++; if (cur) end(.12); return; }
      if (!running()) return;
      if (!cur || cur.track !== TRACKS[want]) begin();
      if (!timer) timer = setInterval(pump, PUMP_MS);
    }
    function end(tau) { const p = cur; cur = null; if (!p) return; p.fade(0, tau); setTimeout(() => p.kill(), tau * 7000 + 400); if (timer) { clearInterval(timer); timer = null; } }
    /* draw the instruments a few milliseconds at a time, the calm layer first, then start; the tense layer's follow while the tune plays */
    let makingId = null;
    function begin() {
      const tr = TRACKS[want]; if (makingId === want && making && cur === null && begin.busy) return;
      const my = ++making, list = needed(tr), out = O; makingId = want; begin.busy = true; let k = 0, started = false; if (cur) end(.25);
      const start = () => {
        started = true; begin.busy = false; const t = O.ctx.currentTime, clock = follow ? onBeats(O.ctx, follow.list, follow.origin, follow.now) : steady(t + .1, tr.bpm);
        cur = player(O, tr, clock); cur.clock = clock; cur.tense(tenseOn); cur.silent = quietOn; cur.fade(1, follow ? .02 : .15); setLevel(.05); nextAccent = 0;
        if (!timer) timer = setInterval(pump, PUMP_MS); pump();
      };
      (function work() {
        if (my !== making || O !== out) { if (my === making) begin.busy = false; return; }
        const t0 = Date.now(); while (k < list.length && Date.now() - t0 < 7) { if (!started && list[k][2] && !tenseOn) break; out.buffer(list[k][0], list[k][1]); k++; }
        if (!started && (k >= list.length || list[k][2] && !tenseOn)) start();
        if (k < list.length) setTimeout(work, started ? 25 : 0);
      })();
    }
    function pump() {
      if (!cur || !running()) return; if (cur.clock.look) cur.clock.look();
      const until = O.ctx.currentTime + AHEAD, more = cur.pump(until);
      if (follow && follow.accents) for (; nextAccent < follow.list.length; nextAccent++) { const t = cur.clock.at(nextAccent); if (t == null || t > until) break; if (follow.accents[nextAccent] && t > O.ctx.currentTime - .03 && !quietOn) { O.note("cymbal", null, Math.max(t, O.ctx.currentTime), .5, .3, null, cur.out); O.note("snare", null, Math.max(t, O.ctx.currentTime), .2, .3, null, cur.out); } }
      if (!more) { ended = true; end(.25); }
    }
    if (doc) {
      ["pointerdown", "pointerup", "touchend", "click", "keydown"].forEach(ev => doc.addEventListener(ev, tapped, { capture: true, passive: true }));
      const show = v => { hidden = !v; if (!O) return; if (hidden) { if (O.ctx.state === "running") O.ctx.suspend().catch(() => {}); } else { woke = Date.now(); const p = O.ctx.resume(); if (p && p.then) p.then(sync, () => {}); } };
      doc.addEventListener("visibilitychange", () => show(!doc.hidden)); win.addEventListener("pagehide", () => show(false)); win.addEventListener("pageshow", () => show(!doc.hidden));
      win.addEventListener("storage", e => { if (e.key === KEY) { read(); changed(); } });
    }
    const L = s => (win.PGLang ? win.PGLang.t(s) : s);
    const guest = () => room === "guest";
    const api = {
      GAMES, TRACKS, make,
      get: () => ({ music: S.music, effects: S.effects, vibration: S.vibration }), set, onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
      use(gameId, o) { ((o && o.effects) || []).forEach(k => { early.push(...(NEEDS[k] || [])); }); api.play(Object.prototype.hasOwnProperty.call(GAMES, gameId) ? GAMES[gameId] : null); },
      play(name) { want = TRACKS[name] ? name : null; ended = false; follow = null; tenseOn = false; shownReveal = null; sync(); },
      stop() { want = null; follow = null; sync(); },
      tense(v) { tenseOn = v !== false && !!v; if (cur) cur.tense(tenseOn); },
      duck(v) { clearTimeout(duckT); duckOn = typeof v === "number" ? v > 0 : v !== false; if (typeof v === "number" && v > 0) duckT = setTimeout(() => { duckOn = false; setLevel(.3); }, v); setLevel(duckOn ? .06 : .3); },
      quiet(v) { quietOn = v !== false; setLevel(quietOn ? .1 : .3); },
      followBeats(list, o) { o = o || {}; follow = list && list.length > 1 ? { list, origin: o.origin == null ? pageNow() : o.origin, now: o.now || pageNow, accents: o.accents || null } : null; ended = false; making++; begin.busy = false; if (cur) end(.05); sync(); },
      room(g) {                                                              // true or false, or the game object RoomShell hands the page
        if (g && g.room && g.room.snapshot) { const r = g.room, look = () => { const s = r.snapshot, v = s && s.host === s.you ? "host" : "guest"; if (v !== room) { room = v; changed(); } }; look(); if (r.subscribe) r.subscribe(look); return; }
        const v = g === null ? "none" : g ? "host" : "guest"; if (v !== room) { room = v; changed(); }
      },
      /* the beat being heard now, counted from the start of the tune (12.5 is half way from beat 12 to 13), or null: for things that move with the music */
      beat() { if (!cur || !running() || !cur.clock.beat) return null; const b = cur.clock.beat(O.ctx.currentTime - Math.min(.25, O.ctx.outputLatency || 0)); return b < 0 ? null : b; },
      buzz(p) { try { if (S.vibration && win.navigator && win.navigator.vibrate) win.navigator.vibrate(p); } catch (e) {} },
      /* a game's own switches object ({ sound, vibrate }) becomes a view of the shared setting. A game the player had muted before this file existed mutes the shared setting, once. */
      adopt(P) {
        if (!saved) { const p = {}; if (P.sound === false) { p.effects = false; p.music = false; } if (P.vibrate === false) p.vibration = false; set(p); }
        [["sound", "effects"], ["vibrate", "vibration"], ["music", "music"]].forEach(x => Object.defineProperty(P, x[0], { configurable: true, enumerable: true, get: () => S[x[1]], set: v => set({ [x[1]]: v !== false }) })); return P;
      },
      /* the usual start of a game page: its tune, and its own switches joined to the shared setting */
      join(gameId, o) { [].concat(o.prefs || []).forEach(P => api.adopt(P)); api.use(gameId, o); },
      /* where the game is now, said on every redraw: quiet while someone reads or writes a secret, tense for the last round or low time, and a new reveal key drops the music while people look */
      scene(v) {
        v = v || {}; if (!!v.quiet !== quietOn) api.quiet(!!v.quiet); if (!!v.tense !== tenseOn) api.tense(!!v.tense);
        const r = v.reveal == null || v.reveal === false ? null : String(v.reveal); if (r !== shownReveal) { shownReveal = r; if (r !== null) api.duck(3500); }
      },
      /* scene() worked out from a game's view, for the many games whose view has a phase and a round: at(v, { secret: ["bid"], reveal: ["gavel"] }).
         secret: phases played alone behind a pass-the-phone screen (never quiet in a room, where only the host's phone plays). reveal: phases that show a result.
         tense: true or false; left out, it is the last of v.rounds or v.totalRounds (first: 0 for a game that counts its rounds from 0). No view: the setup screen. */
      at(v, o) {
        o = o || {}; if (!v) { api.scene(); return; } const n = v.totalRounds || v.rounds || (v.options && v.options.rounds) || 0, r = v.round == null ? null : v.round, over = /over$/i.test(v.phase) && v.phase !== "roundOver" || v.phase === "end";
        const has = l => !!l && l.indexOf(v.phase) >= 0, last = n > 1 && r === (o.first === 0 ? n - 1 : n);
        api.scene({ quiet: room === "none" && has(o.secret), reveal: has(o.reveal) && v.phase + ":" + (o.key == null ? r : o.key), tense: !over && (o.tense == null ? last : o.tense) });
      },
      /* a settings sheet with its own look: copies the row of its sound switch into a Music row above it */
      addSwitch(btn) {
        const row = btn && btn.parentElement; if (!row || row.previousElementSibling && row.previousElementSibling.dataset.pgMusic) return;
        const copy = row.cloneNode(true), b = copy.querySelector("#" + btn.id), lab = copy.firstElementChild; copy.dataset.pgMusic = "1"; copy.querySelectorAll("[id]").forEach(e => e.removeAttribute("id")); b.classList.add("pg-music");
        const name = lab.querySelector("strong") || lab, sub = lab.querySelector(".small,small"), both = /[\u4e00-\u9fff]/.test(name.textContent) && /[a-z]/i.test(name.textContent);
        if (sub && name !== lab) sub.textContent = "";
        const paint = () => {
          if (!copy.isConnected && paint.seen) { listeners.delete(paint); return; } paint.seen = copy.isConnected; const word = both ? ZH.Music + " Music" : L("Music");
          name.textContent = word; b.setAttribute("aria-label", word); const was = /[\u4e00-\u9fff]/.test(btn.textContent) && /[a-z]/i.test(btn.textContent); b.textContent = was ? (S.music ? "开 On" : "关 Off") : L(S.music ? "On" : "Off");
          if (btn.hasAttribute("aria-pressed")) b.setAttribute("aria-pressed", String(S.music)); if (btn.classList.contains("toggle-pill")) b.classList.toggle("on", S.music); if (sub && name !== lab) sub.textContent = L(guest() ? "Music plays on the host's phone." : "One switch for every game on this phone"); };
        b.onclick = e => { e.stopPropagation(); set({ music: !S.music }); }; row.parentNode.insertBefore(copy, row); paint(); listeners.add(paint); if (win.PGLang && win.PGLang.onChange) win.PGLang.onChange(paint);
      },
      addRow(card) {                                                         // the settings sheet every game has (.kit-row, .kit-tog): its own click code then works on the new row, thanks to adopt()
        if (!card || card.querySelector('[data-k="music"]')) return; const first = card.querySelector(".kit-row"), row = doc.createElement("div"); row.className = "kit-row";
        row.innerHTML = '<span></span><button type="button" class="kit-tog" data-k="music"></button>'; card.insertBefore(row, first);
        const note = doc.createElement("p"); note.className = "pg-music-note"; note.style.cssText = "margin:0;font-size:13px;opacity:.75"; card.insertBefore(note, first);
        const paint = () => { const lab = (k, s) => { const b = card.querySelector('[data-k="' + k + '"]'); if (b) { b.parentNode.querySelector("span").textContent = L(s); b.setAttribute("aria-label", L(s)); } }; lab("music", "Music"); lab("sound", "Effects"); lab("vibrate", "Vibration"); const b = row.querySelector("button"); b.setAttribute("aria-pressed", S.music); b.textContent = S.music ? "On" : "Off"; note.textContent = guest() ? L("Music plays on the host's phone.") : ""; note.hidden = !guest(); };
        paint(); listeners.add(paint); if (win.PGLang && win.PGLang.onChange) win.PGLang.onChange(paint);
      },
      sfx: null,
      after(sec, name, ...a) { if (sec > .01) setTimeout(() => api.sfx[name](...a), sec * 1000); else api.sfx[name](...a); },    // the same effects, a moment later
      state: () => ({ playing: !!cur && running(), track: want, room, level: level(), tense: tenseOn, following: !!follow, context: O ? O.ctx.state : "none", at: cur ? cur.at : 0 }),
      _compile: compile, _sample: sample, _needed: needed, _voices: VOICES, _drums: DRUMS, _output: output, _player: player, _steady: steady, _onBeats: onBeats, _effects: effects, _needs: NEEDS,
      /* a tune, or one effect, worked out into a buffer: for the tests */
      render(name, o) { o = o || {}; const sec = o.seconds || 20, ctx = new (win.OfflineAudioContext || win.webkitOfflineAudioContext)(2, sec * 44100, 44100), out = output(ctx); if (o.fx) { o.fx(effects(() => out)); } else { out.music.gain.value = MUSIC_LEVEL; const tr = TRACKS[name], p = player(out, tr, steady(.05, tr.bpm)); p.fade(1, .001); if (o.tense) p.tense(true); p.pump(.6); for (let t = .5; t < sec; t += .5) ctx.suspend(t).then(() => { p.pump(t + .6); ctx.resume(); }); } return ctx.startRendering(); }
    };
    const SFX = effects(() => (S.effects && O && !hidden && (O.ctx.state === "running" || Date.now() - woke < 400) ? O : null));
    ["engine", "scrape", "roll", "bow", "hum"].forEach(k => { const f = SFX[k]; SFX[k] = () => f() || NOP; }); const w = SFX.whistle; SFX.whistle = s => w(s) || NOP;
    api.sfx = SFX; if (win.PGLang && win.PGLang.add) win.PGLang.add(ZH);
    return api;
  }

  let store = null; try { store = root.localStorage; } catch (e) {}
  const none = { getItem: () => null, setItem() {} };
  if (typeof document !== "undefined") root.PGMusic = make({ win: root, storage: store || none, search: root.location ? root.location.search : "" });
  if (typeof module !== "undefined" && module.exports) module.exports = make({ win: {}, storage: none });
})(typeof window !== "undefined" ? window : globalThis);
