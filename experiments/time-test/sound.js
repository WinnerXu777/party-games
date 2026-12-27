// The bell, the chanting, birds and wind, all made here. Nothing is loaded.
let ctx, out, beds, on = true;
export function start() {
  if (ctx) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  ctx = new A(); out = ctx.createGain(); out.gain.value = on ? .8 : 0; out.connect(ctx.destination);
  const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), d = noise.getChannelData(0); let v = 0; for (let i = 0; i < d.length; i++) d[i] = (v = v * .97 + (Math.random() - .5) * .12) * 3;
  const bed = () => { const g = ctx.createGain(); g.gain.value = 0; g.connect(out); return g; }, now = bed(), then = bed();
  const hiss = (to, f, g) => { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), l = ctx.createGain(); s.buffer = noise; s.loop = true; b.type = 'bandpass'; b.frequency.value = f; l.gain.value = g; s.connect(b).connect(l).connect(to); s.start(); };
  hiss(now, 260, .5); hiss(then, 700, .22);
  for (const [f, g] of [[98, .06], [98.7, .05], [147, .035], [196.5, .02]]) { // monks
    const o = ctx.createOscillator(), b = ctx.createBiquadFilter(), l = ctx.createGain(), w = ctx.createOscillator(), a = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = f; b.type = 'lowpass'; b.frequency.value = 620; l.gain.value = g; w.frequency.value = 1.1 + g; a.gain.value = g * .5; w.connect(a).connect(l.gain); o.connect(b).connect(l).connect(then); o.start(); w.start();
  }
  beds = { now, then };
  setInterval(() => { if (beds.then.gain.value > .3 && Math.random() < .5) { const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), f = 2300 + Math.random() * 1500; o.frequency.setValueAtTime(f, t); for (let i = 1; i < 5; i++) o.frequency.linearRampToValueAtTime(f + (i % 2) * 600, t + i * .06); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.03, t + .03); g.gain.linearRampToValueAtTime(0, t + .3); o.connect(g).connect(out); o.start(t); o.stop(t + .32); } }, 900);
}
export function place(time, seconds = 2) { if (beds) for (const k in beds) beds[k].gain.setTargetAtTime(k === time ? 1 : 0, ctx.currentTime, seconds / 3); }
export function bell() { if (!ctx) return; const t = ctx.currentTime; for (const [m, g, d] of [[.5, .3, 9], [1, .4, 7], [1.19, .2, 5], [1.5, .13, 4], [2, .16, 3], [2.66, .08, 2], [4.1, .05, 1]]) { const o = ctx.createOscillator(), a = ctx.createGain(); o.frequency.value = 132 * m; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g * .6, t + .008); a.gain.exponentialRampToValueAtTime(.0004, t + d); o.connect(a).connect(out); o.start(t); o.stop(t + d); } }
export function toggle() { on = !on; if (out) out.gain.value = on ? .8 : 0; return on; }
