// The acts of the shadow play. Each is a function of its second s and returns what stands on the cloth just then: { lamp, red, blur, draw(ctx), over(ctx) }.
// who: the colours of the four puppets, { You, Bo, Ann, Cy }, see crew(). Timing and poses are those of the approved film.
import * as P from './puppets.js';
const { clamp, lerp, ss, GROUND } = P;

/* ---- the colours of the puppets */
const LEATHER = { '#EE4F3C': ['#d33a26', 'rgba(150,40,26,.80)'], '#3E9BF3': ['#2f7fd0', 'rgba(38,78,120,.80)'], '#F6C318': ['#e0a81c', 'rgba(150,100,24,.80)'], '#22A56C': ['#2c9a5c', 'rgba(36,96,62,.80)'] };
export function leather(hex) { const h = String(hex).toUpperCase(); if (LEATHER[h]) return LEATHER[h]; const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) || 0), c = k => v.map(x => Math.round(x * k)).join(','); return [`rgb(${c(0.88)})`, `rgba(${c(0.62)},.80)`]; }
/* Four people came last winter, however many play tonight. You are the one in your own colour. */
export function crew(mine, others) { const used = [mine, ...others].map(c => String(c).toUpperCase()), rest = others.concat(Object.keys(LEATHER).filter(c => !used.includes(c))); return { You: leather(mine), Bo: leather(rest[0]), Ann: leather(rest[1]), Cy: leather(rest[2]) }; }
export const guest = (c, col, o) => P.guest(c, Object.assign({ color: col[0], tint: col[1], dir: 1, lit: true }, o));
/* the head it carries about, in the space of the headless one */
export const worn = (col, o = {}) => q => { q.save(); q.scale(1 / 1.22, 1 / 1.22); P.head(q, col[0], o); q.restore(); };

const hop = (s, beats, x) => { let v = x[0]; beats.forEach((b, i) => { v = lerp(v, x[i + 1], ss(b, b + 0.22, s)); }); return v; };
const mix = (a, b, k) => `rgba(${a.map((v, i) => Math.round(lerp(v, b[i], k))).join(',')},.84)`;
const stutter = (s, a, b) => (s > a && s < b ? [0.1, 1, 0.05, 0.8, 0.02, 1][Math.floor((s - a) / (b - a) * 6)] ?? 1 : 1), start = s => clamp(s < 0.6 ? [0, 0.7, 0.1, 0.9, 0.3, 1][Math.floor(s * 10)] ?? 1 : 1);
export const lighting = start;

/* How it began, 0 to 18.6: the master, the actor nobody knew, and the hand that takes the wrong one. */
export function legend(s) {
  const lamp = start(s) * (1 - 0.35 * ss(10.4, 12.4, s) * (1 - ss(14.2, 15.2, s))) * (1 - 0.55 * ss(13.4, 14, s) * (1 - ss(14.8, 16, s))) * stutter(s, 18.1, 18.6), red = 0.6 * ss(12.72, 12.8, s) * (1 - ss(13.3, 14.6, s)) + 0.18 * ss(15, 17, s);
  const swap = ss(7.3, 8.5, s), dead = s >= 12.75, ax = s < 7 ? lerp(-170, 470, clamp((s - 4.6) / 2.3)) : 470, aw = s > 4.6 && s < 6.9 ? 1 : 0, mx = lerp(720, 1230, clamp((s - 9.0) / 1.5)), mw = s > 9 && s < 10.5 ? 1 : 0, md = -Math.cos(clamp((s - 8.75) / 0.22) * Math.PI);
  return { lamp, red, blur: 1.1, draw(k) {
    P.gong(k, 128, 215);
    if (s < 10.6) { const o = { x: mx, dir: md, walk: mx / 24, amp: mw, color: '#d9a520', tint: 'rgba(168,112,16,.86)', hat: false, lantern: false, headRot: s < 4.4 ? 0.07 * Math.sin(s * 2.2) : 0, s: 1.1 }; P.guest(k, o); if (swap <= 0) { k.save(); k.translate(o.x, GROUND); k.scale(1.1 * md, 1.1); k.translate(0, -274); k.rotate(o.headRot); P.mask(k); k.restore(); } }
    if (s > 4.5 && s < 14.6) { const fall = dead ? 640 * ss(13.15, 14.3, s) ** 2 : 0, sl = dead ? ss(12.9, 13.6, s) : 0, shake = s > 11.5 && !dead ? 3 * Math.sin(s * 60) * ss(11.5, 12.6, s) : 0, o = { x: ax + shake, dir: 1, walk: ax / 24, amp: aw, color: swap > 0.5 ? '#d9a520' : '#8d8372', tint: mix([112, 104, 92], [168, 112, 16], swap), hat: false, lantern: false, head: !dead, slump: sl, fall, headRot: -0.28 * ss(11.2, 12, s) }; P.guest(k, o); if (swap >= 1 && !dead) { k.save(); k.translate(o.x, GROUND - 274); k.rotate(o.headRot); P.mask(k); k.restore(); } }
    if (swap > 0 && swap < 1) { k.save(); k.translate(lerp(720, 470, swap), GROUND - 288 - 150 * Math.sin(swap * Math.PI)); k.scale(Math.cos(swap * Math.PI) * -1.05 || 0.05, 1.05); P.mask(k); k.restore(); }
    if (s > 10.9 && s < 14.4) { const y = lerp(-420, 285, ss(11, 12.6, s)) - 900 * ss(12.95, 13.9, s) ** 1.6; P.hand(k, 478, y, ss(12.45, 12.75, s), dead ? q => { q.rotate(0.3 * Math.sin(s * 9)); q.translate(0, 40); P.head(q, '#d9a520', { hat: false }); P.mask(q); } : null); }
    if (s > 14.7) P.headless(k, { x: 500 + 3 * Math.sin(s * 23) * (1 - ss(16.6, 17, s)), y: GROUND + 620 * (1 - ss(14.8, 17, s)), dir: 1, step: s * 1.5, reach: 0.35 * ss(17, 18, s), grip: 0.5 });
  }, over: s > 1.6 && s < 10.4 ? k => { k.globalAlpha = 1 - ss(9.8, 10.4, s); P.blood(k, '子时', 500, 235, 150, clamp((s - 1.9) / 1.1), s - 2.4); } : null };
}

/* The four who came before you, 18.6 to 31.5: the closet, the head, the mirror. label: the word over your own puppet, shown 0 to 1 */
const SX = { You: [545, 612], Bo: [400, 462], Ann: [260, 260], Cy: [110, 110] };
export function search(s, who, label = '', shown = 0) {
  const lamp = clamp(s < 19 ? ss(18.6, 18.9, s) : 1) * (1 - 0.3 * ss(23.2, 24.2, s) * (1 - ss(24.5, 26, s))), red = 0.5 * ss(24.4, 24.46, s) * (1 - ss(24.8, 25.8, s));
  return { lamp, red, blur: 1.1, draw(k) {
    const cx = 868 + 420 * (1 - ss(20.6, 21.5, s)) + 520 * ss(30.4, 31.2, s) ** 2, open = 0.42 * ss(23.3, 24.25, s) + 0.58 * ss(24.4, 24.55, s), show = ss(26.9, 27.7, s), glow = ss(28, 30, s);
    if (s > 20.5) P.closet(k, cx, open, q => { if (s > 24.35 && s < 26.1) { const d = ss(24.4, 24.52, s), f = ss(25.35, 25.9, s) ** 2; P.hanging(q, lerp(-420, -60, d) + 700 * f, 0.35 * Math.sin((s - 24.5) * 7) * Math.exp(-(s - 24.5) * 1.2)); } if (show > 0) { q.save(); q.translate(0, -30); P.mirror(q, { x: 0, y: 0, show: show * 0.95, spin: 0.12 * Math.sin(s * 1.4) }); q.restore(); } });
    if (show > 0 && s < 31.3) { k.save(); k.globalCompositeOperation = 'destination-out'; const g = k.createRadialGradient(cx, GROUND - 260, 10, cx, GROUND - 260, 170); g.addColorStop(0, `rgba(0,0,0,${0.12 + 0.45 * glow})`); g.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = g; k.fillRect(cx - 170, GROUND - 430, 340, 340); k.restore(); }
    const jolt = s > 24.42 ? ss(24.42, 24.55, s) * (1 - ss(25.2, 26, s)) : 0;
    ['You', 'Bo', 'Ann', 'Cy'].forEach((n, i) => { const [a, b] = SX[n], t0 = 18.8 + i * 0.22, t1 = 21.2 + i * 0.1, w0 = n === 'You' ? 22.0 : 26.3, w1 = n === 'You' ? 23.0 : 27.0; let x = s < 21.7 ? lerp(-240 - i * 160, a, clamp((s - t0) / (t1 - t0))) : lerp(a, b, clamp((s - w0) / (w1 - w0))); const mv = s > t0 && s < t1 || a !== b && s > w0 && s < w1; x -= jolt * (n === 'You' ? 46 : 14);
      const up = n === 'You' ? ss(23.05, 23.5, s) * 0.55 * (1 - ss(24.42, 24.5, s)) + 0.8 * ss(25.5, 25.8, s) * (1 - ss(26.4, 26.8, s)) + ss(27.8, 28.2, s) * (1 - ss(30.2, 30.6, s)) : n === 'Bo' ? ss(26.6, 27.1, s) * (1 - ss(30.2, 30.6, s)) : 0; guest(k, who[n], { x, walk: x / 24, amp: mv ? 1 : 0, up, headRot: -0.22 * jolt }); });
  }, over: shown > 0 ? k => { const [a, b] = SX.You; k.globalAlpha = clamp(shown); k.font = '600 46px "Crimson Pro","Noto Serif SC",serif'; k.textAlign = 'center'; k.fillStyle = '#0d3a22'; k.fillText(label, lerp(a, b, clamp((s - 22) / 1)), GROUND - 408); } : null };
}

/* It walks while nobody looks, takes one of them and wears the face, 8.5 to 17.3; four walk out through the gate, to 22.75; then it looks at you, to 25.45. names: [[name, x, y, size, second], ...] written in blood */
const LAMP = s => start(s) * (1 - 0.45 * ss(13, 14.4, s) * (1 - ss(17.2, 17.6, s))) * (s > 17.05 && s < 17.6 ? [0.1, 1, 0.05, 0.8, 0.02, 1][Math.floor((s - 17.05) * 11)] ?? 1 : 1) * (s > 22.4 && s < 22.8 ? 0.25 : 1) * (1 - ss(25.25, 25.45, s)), HOPS = [8.75, 9.3, 9.85, 12.3, 12.75, 13.2];
export function hunt(s, who, names) {
  const lamp = LAMP(s), red = 0.55 * ss(14.95, 15.05, s) * (1 - ss(15.4, 17.2, s)) + 0.9 * ss(22.6, 22.9, s), x0 = { You: 612, Bo: 462, Ann: 260, Cy: 110 }, x1 = { You: 880, Bo: 730, Ann: 575, Cy: 410 };
  if (s < 17.3) return { lamp, red, blur: 1.1, draw(k) {
    const w = n => { const q = lerp(x0[n], x1[n], clamp((s - 8.5) / 1.5)); return { x: q, walk: q / 24, amp: s > 8.5 && s < 10.0 ? 1 : 0 }; }, back = s > 10.4 && s < 11.9;
    ['You', 'Bo', 'Ann'].forEach((n, i) => guest(k, who[n], { ...w(n), dir: back ? Math.cos(clamp((s - 10.55 - i * 0.05) / 0.22) * Math.PI) : s >= 11.9 ? -Math.cos(clamp((s - 11.9 - i * 0.05) / 0.22) * Math.PI) : 1, up: 0 }));
    const gx = hop(s, HOPS, [-150, -40, 55, 130, 165, 200, 232]), reach = s < 15 ? ss(13.3, 14.7, s) : 1 - ss(15.3, 16.3, s), off = s >= 15, d = back ? Math.cos(clamp((s - 10.4) / 0.2) * Math.PI) : s >= 11.9 ? -Math.cos(clamp((s - 11.9) / 0.2) * Math.PI) : 1;
    guest(k, who.Cy, { ...w('Cy'), dir: d, head: !off, lit: !off, slump: off ? ss(15.1, 16.0, s) : 0, fall: off ? 560 * ss(15.5, 16.7, s) ** 2 : 0, headRot: -0.10 * ss(14.6, 14.95, s) });
    const step = HOPS.reduce((a, b) => a + ss(b, b + 0.22, s), 0), hd = worn(who.Cy, { rot: s < 16.3 ? 0.18 * Math.sin(s * 9) * (1 - ss(15.2, 16, s)) : s > 16.45 && s < 16.75 ? 0.25 : 0 }); if (s > 8.6) P.headless(k, { x: gx, dir: 1, step: step * 3, reach, grip: s > 14.6 ? 0.72 : 0.45, held: off && s < 16.3 ? hd : null, neck: s >= 16.3 ? hd : null });
  } };
  if (s < 22.75) return { lamp, red, blur: 1.1, draw: walkOut(s, who) };
  const e = clamp((s - 22.9) / 2.45) ** 1.7; return { lamp, red, blur: 1 + 9 * e, draw(k) { if (s > 22.95) P.facing(k, { x: 500 + 8 * Math.sin(s * 2), y: lerp(560, 470, e), s: lerp(1.15, 5.2, e), tilt: lerp(0, 0.24, ss(23.6, 24.6, s)), grin: ss(23.5, 24.5, s), eyes: ss(23.1, 23.3, s) }); },
    over: k => names.forEach(([n, x, y, size, a]) => P.blood(k, n, x, y, size, clamp((s - a) / 0.32), s - a - 0.1)) };
}
/* four walk out and the gate counts them, 17.3 to 22.9 */
const walkOut = (s, who) => k => {
  const v = 172, drop = (1 - ss(17.7, 18.1, s)) * -760, st = { You: 540, Bo: 385, Ann: 230, Cy: 75 }, go = s - 17.95, lamps = ['You', 'Bo', 'Ann', 'Cy'].map((n, i) => ({ lit: s > 17.95 + (800 - st[n]) / v, green: i === 3 })); k.save(); k.beginPath(); k.rect(-200, -200, 1072, 1400); k.clip();
  ['You', 'Bo', 'Ann', 'Cy'].forEach(n => { const x = st[n] + Math.max(0, go) * v; if (x < 1000) guest(k, who[n], { x, walk: x / 24, amp: go > 0 ? 1 : 0, green: n === 'Cy' && s > 20.8 }); }); k.restore(); P.gateway(k, { x: 800, drop: drop + 900 * ss(22.5, 22.9, s) ** 2, lamps });
};
/* where the names stand, the one who reads it last and largest; long names are written smaller */
export function inBlood(mine, others) { const at = [[190, 190], [810, 180], [170, 520]], w = t => [...t].reduce((a, c) => a + (c.charCodeAt(0) > 0x2e80 ? 1 : 0.52), 0), size = (t, max, room) => Math.min(max, room / Math.max(0.5, w(t))); return others.slice(0, 3).map((n, i) => [n, ...at[i], size(n, 140, 330), 23.15 + i * 0.35]).concat([[mine, 800, 560, size(mine, 190, 360), 24.2]]); }
