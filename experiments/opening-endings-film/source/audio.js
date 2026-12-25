import { createSound } from '/home/user/party-games/games/toomany/src/sound.js';
const rnd = (a, b) => a + Math.random() * (b - a);
export async function record(len, score) {
  let s0 = 7; Math.random = () => (s0 = (s0 * 16807) % 2147483647) / 2147483647;
  const SR = 44100, off = new OfflineAudioContext(2, SR * len, SR), ticks = [], real = OfflineAudioContext.prototype.resume, si = window.setInterval; Object.defineProperty(off, 'state', { get: () => 'running' }); off.resume = () => Promise.resolve();
  window.AudioContext = function () { return off; }; window.setInterval = f => { ticks.push(f); return 1; }; const S = createSound(); await S.start(); window.setInterval = si; S.listener(0, 0, 0);
  const nz = off.createBuffer(1, SR * 4, SR), d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const chain = (t, dur, peak, a, b) => { const g = off.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setValueAtTime(peak, t + Math.max(a, dur - b)); g.gain.linearRampToValueAtTime(0.0001, t + dur); g.connect(off.destination); return g; };
  const X = { // sounds of the film only
    osc(type, f0, f1, dur, peak, a = .01, b = .1) { const t = off.currentTime + .005, o = off.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); o.connect(chain(t, dur, peak, a, b)); o.start(t); o.stop(t + dur + .02); },
    air(type, f0, f1, q, dur, peak, a = .01, b = .1) { const t = off.currentTime + .005, n = off.createBufferSource(), f = off.createBiquadFilter(); n.buffer = nz; n.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); n.connect(f); f.connect(chain(t, dur, peak, a, b)); n.start(t, rnd(0, 3)); n.stop(t + dur + .02); },
    riser(dur, v) { v *= 1.7; X.air('bandpass', 180, 3400, 2.5, dur, .5 * v, dur * .95, .03); for (const f of [55, 58.3, 61.7, 110, 117]) X.osc('sawtooth', f, f * 2.6, dur, .055 * v, dur * .95, .03); X.osc('sine', 1900, 2600, dur, .03 * v, dur * .97, .02); X.osc('sine', 2013, 2790, dur, .03 * v, dur * .97, .02); },
    crack(v) { for (let i = 0; i < 5; i++) setTimeout(() => 0); X.air('highpass', 1800, 900, .7, .05, .9 * v, .001, .04); X.osc('triangle', 420, 90, .09, .9 * v, .001, .08); X.air('bandpass', 900, 300, 3, .16, .8 * v, .02, .1); },
    boom(v) { X.osc('sine', 82, 26, 1.5, .42 * v, .003, 1.5); X.air('lowpass', 900, 90, .6, .7, .5 * v, .002, .6); },
    scream(v) { X.air('bandpass', 1500, 2700, 5, .5, 1.3 * v, .004, .2); X.air('bandpass', 2900, 2100, 7, .5, 1.0 * v, .004, .2); for (const f of [740, 787, 1109, 1175, 1568]) X.osc('sawtooth', f, f * 1.3, .5, .12 * v, .003, .2); X.osc('square', 98, 61, .5, .22 * v, .003, .2); }
  };
  const q = score(S, X).sort((a, b) => a[0] - b[0]); let i = 0;
  for (let k = 1; k < len * 20 - 1; k++) off.suspend(k / 20).then(() => { while (i < q.length && q[i][0] <= off.currentTime + .025) q[i++][1](); if (k % 2) ticks.forEach(f => f()); real.call(off); });
  const buf = await off.startRendering(), out = new Int16Array(buf.length * 2), L = buf.getChannelData(0), R = buf.getChannelData(1); let peak = 0; for (let j = 0; j < buf.length; j++) peak = Math.max(peak, Math.abs(L[j]), Math.abs(R[j])); const g = .95 / Math.max(1, peak); for (let j = 0; j < buf.length; j++) { out[j * 2] = L[j] * g * 32767; out[j * 2 + 1] = R[j] * g * 32767; } console.log('peak', peak.toFixed(2)); const u = new Uint8Array(out.buffer); let s = ''; for (let j = 0; j < u.length; j += 32768) s += String.fromCharCode.apply(null, u.subarray(j, j + 32768)); return btoa(s);
}
