// Quiet sound made on the spot, off until asked for: river, wind in the willows, birds, and a zither from the wine houses.
import { moodName } from './look.js';
let c = null, out, water, wind, lute, on = false, next = 0, bird = 0, note = 3;
const noise = () => { const b = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = 0.97 * l + 0.03 * (Math.random() * 2 - 1); d[i] = l * 9; } const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.start(); return s; };
const chain = (f, q, type) => { const b = c.createBiquadFilter(), g = c.createGain(); b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; noise().connect(b).connect(g).connect(out); return g; };
function pluck(f, g, when) { const n = Math.round(c.sampleRate / f), len = c.sampleRate * 3 | 0, b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0), s = c.createBufferSource(), v = c.createGain(); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; for (let i = n; i < len; i++) d[i] = 0.4985 * (d[i - n] + d[Math.max(0, i - n - 1)]); s.buffer = b; v.gain.value = g; s.connect(v).connect(lute); s.start(when); }
export function sound() {
  if (!c) { c = new (window.AudioContext || window.webkitAudioContext)(); out = c.createGain(); out.gain.value = 0; out.connect(c.destination); water = chain(900, 0.5, 'bandpass'); wind = chain(380, 0.4, 'lowpass'); const low = c.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 1500; lute = c.createGain(); lute.gain.value = 0; lute.connect(low).connect(out); }
  on = !on; c.resume(); out.gain.setTargetAtTime(on ? 0.5 : 0, c.currentTime, 0.4); return on;
}
const SCALE = [146.8, 164.8, 196, 220, 246.9, 293.7, 329.6, 392], HOUSES = [[0, 112], [14, 44], [47, 72], [-45, 84]];
export function listen(x, y, z) {
  if (!on) return; const t = c.currentTime, set = (g, v) => g.gain.setTargetAtTime(v, t, 0.5); set(water, 0.10 * Math.max(0, 1 - Math.abs(y + 35) / 34) ** 1.4); set(wind, 0.05 + 0.02 * Math.sin(t * 0.3) + 0.003 * z); set(lute, 0.5 * Math.max(0, 1 - Math.min(...HOUSES.map(p => Math.hypot(x - p[0], y - p[1]))) / 48) ** 1.6);
  if (t > next) { next = t + [0.45, 0.9, 0.9, 1.35, 1.8][Math.random() * 5 | 0]; note = Math.max(0, Math.min(7, note + [-2, -1, -1, 1, 1, 2][Math.random() * 6 | 0])); pluck(SCALE[note], 0.35, t); if (Math.random() < 0.2) pluck(SCALE[note] / 2, 0.25, t + 0.02); }
  if (t > bird && moodName === 'day') { bird = t + 2 + Math.random() * 7; const f = 2600 + Math.random() * 1500; for (let i = 0; i < 2 + Math.random() * 4; i++) { const o = c.createOscillator(), g = c.createGain(), s = t + i * 0.13; o.frequency.setValueAtTime(f, s); o.frequency.exponentialRampToValueAtTime(f * 1.35, s + 0.05); o.frequency.exponentialRampToValueAtTime(f * 0.9, s + 0.1); g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(0.018, s + 0.02); g.gain.linearRampToValueAtTime(0, s + 0.1); o.connect(g).connect(out); o.start(s); o.stop(s + 0.12); } }
}
document.addEventListener('visibilitychange', () => { if (c) document.hidden ? c.suspend() : on && c.resume(); });
