// The gate at the end of the night (engine.js GATE, docs/manor-horror/one-long-night.md): where everybody stands, whom you look at, and what your phone shows of your own choice.
// Nothing here decides anything. The rules have already said how it ends for you (view.bar.how), and each picture is a function of the seconds since then.
import * as THREE from 'three';
import { LIGHT, clamp, wrap, lerp } from './house.js';
import { cloth } from './cast.js';

const PI = Math.PI, ss = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); }, REST = 1.20, UP = 0.42;
/* a circle just inside the gate, so that each friend lies in another direction and all of them on one side: behind you is only the dark courtyard */
export function places(n) { const rx = n > 4 ? 2.3 : 1.3, ry = n > 4 ? 1.45 : 1.25, cy = -9.55; return Array.from({ length: n }, (_, i) => { const t = (n === 2 ? 0.25 : 0.5 / n) + i / n, x = rx * Math.sin(t * 2 * PI), y = cy + ry * Math.cos(t * 2 * PI); return { x, y, a: Math.atan2(-x, cy - y) }; }); }
/* who is meant: the friend nearest to the middle of the picture, or nobody when all of them are off to the side */
export function meant(yaw, me, friends) {
  let best = null, off = 9; for (const f of friends) { const a = Math.abs(wrap(Math.atan2(f.x - me.x, f.y - me.y) - yaw)); if (a < off) { off = a; best = f; } } if (best && off < (friends.length > 3 ? 0.24 : 0.36)) return best.seat; return off > 0.75 ? -1 : null;
}
export function createBar() {
  const sc = Object.assign(new THREE.Scene(), { userData: { casts: true } }), cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; const c = cv.getContext('2d'); c.fillStyle = '#4a2d18'; c.fillRect(0, 0, 1024, 128);
  for (let i = 0; i < 260; i++) { c.fillStyle = Math.random() < 0.6 ? 'rgba(10,5,2,.16)' : 'rgba(190,130,80,.10)'; c.fillRect(Math.random() * 1024, Math.random() * 128, 60 + Math.random() * 300, 1 + Math.random() * 2.5); } for (const x of [330, 700]) { const g = c.createRadialGradient(x, 64, 4, x, 64, 90); g.addColorStop(0, 'rgba(14,8,4,.55)'); g.addColorStop(1, 'rgba(14,8,4,0)'); c.fillStyle = g; c.fillRect(x - 90, 0, 180, 128); }      // darker where hands have held it for a hundred years
  const map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; const wood = cloth('#ffffff', { map }), dark = cloth('#2c1a0e'), beam = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.17, 0.13), wood); beam.frustumCulled = false; sc.add(beam);
  for (const x of [-1.62, 1.62]) for (const [y, h, z, d] of [[REST - 0.12, 0.07, 11.0, 0.26], [REST + 0.02, 0.30, 10.89, 0.05]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.14, h, d), dark); b.position.set(x, y, z); b.frustumCulled = false; sc.add(b); }      // the two wooden sockets it lies in
  const lay = (k = 0, tip = 0) => { beam.position.set(0, REST + UP * k, 11.0 - 0.10 * Math.min(1, k * 3)); beam.rotation.set(0, 0, tip); }; lay();
  return { sc, lay,
    /* how: see ENDS in engine.js. g: { my, cam, gate, sound, mate: the figure you have chosen or null, trust, circle: all the others, black(k), words(text), shock(), T, home: where you stood, floorZ } */
    scene(how, g) {
      const { my, cam, gate, sound, mate, black, T, trust } = g, from = { x: g.home.x, y: g.home.y, yaw: cam.yaw }, S = { x: 0, y: -11 }, L = LIGHT.lamp.value, done = new Set(), cue = (s, t, f) => { if (s >= t && !done.has(t)) { done.add(t); f(); } };
      const at = (x, y, yaw) => { my.x = x; my.y = y; my.still = true; my.vx = my.vy = 0; my.glide = null; cam.yaw = wrap(yaw); cam.vy = cam.vp = 0; }, turn = (s, to, t0 = 0, t1 = 1.2) => from.yaw + wrap(to - from.yaw) * ss(t0, t1, s), line = (s, t, k) => cue(s, t, () => g.words(T(k)));
      const steps = (s, a, b, where, gap = 0.46) => { for (let t = a; t < b; t += gap) cue(s, +t.toFixed(2), () => sound.step(where, false, 1.4)); }, open = (s, a, b, k = 0.55) => { gate.open = gate.to = k * ss(a, b, s); cue(s, a, () => sound.creak(S, 1.4)); lay(ss(a - 0.6, a + 0.4, s)); }, walkOut = (s, a, b, x0, y0, yaw) => { const k = ss(a, b, s); at(lerp(x0, 0, Math.min(1, k * 2.5)), lerp(y0, -12.9, k), yaw + wrap(Math.PI - yaw) * Math.min(1, k * 3)); my.walk = k > 0 && k < 1 ? 1 : 0; my.stride = k * 4; steps(s, a + 0.1, b - 0.2, null, 0.42); };
      lay();
      if (how === 'tasks') return s => { at(from.x, from.y, turn(s, Math.atan2(-from.x, -11 - from.y))); cue(s, 0.6, () => sound.silence(0.4)); line(s, 1.2, 'gate_tasks'); open(s, 2.6, 4.2); if (s > 4.4) walkOut(s, 4.4, 8.0, from.x, from.y, Math.atan2(-from.x, -11 - from.y)); black(ss(7.6, 8.5, s)); };      // nobody has opened it
      if (how === 'spotted') { const c = g.circle.map(f => ({ f, x: f.tx, y: f.ty, a: Math.atan2(from.x - f.tx, from.y - f.ty) })); return s => {                              // they all turn round to you with their lanterns up. Which of them it was you do not learn
        at(from.x, from.y, from.yaw + 0.35 * Math.sin(s * 0.9) * ss(1, 2.4, s)); const k = ss(1.4, 4.4, s); for (const q of c) { const d = Math.hypot(from.x - q.x, from.y - q.y) || 1, m = Math.max(0, d - 1.15) * k; q.f.move(q.x + (from.x - q.x) / d * m, q.y + (from.y - q.y) / d * m, q.a); q.f.tup = s > 0.9 ? 1 : 0; }
        line(s, 0.8, 'gate_spotted'); steps(s, 1.5, 4.4, S); cue(s, 4.7, () => { sound.rustle(null, 1.6); g.shock(); }); black(s > 4.7 ? ss(4.7, 4.82, s) : 0); line(s, 5.6, 'gate_spotted2'); }; }
      if (!mate || how === 'alone' || how === 'late') { const side = from.x < 0 ? -1 : 1; return s => {                              // away from all of them, into the dark
        const k = ss(0.4, 5.2, s); at(lerp(from.x, 2.6 * side, k), lerp(from.y, -4.9, k), turn(s, 0.35 * side, 0, 0.9)); my.walk = s < 5.2 ? 1 : 0; my.stride = k * 5; steps(s, 0.6, 5.0, null, 0.38); line(s, 0.9, how === 'late' ? 'gate_late' : how === 'apart' ? 'gate_nobody' : g.circle.length ? 'gate_alone' : 'gate_only'); cue(s, 6.2, () => sound.silence(0.4)); cue(s, 7.4, () => sound.breath({ side: -side }, 0.5)); }; }
      /* with somebody: you step up to them, take their hand or their veil, and learn what they are */
      const m0 = { x: mate.tx, y: mate.ty }, look = Math.atan2(m0.x - from.x, m0.y - from.y), far = Math.hypot(m0.x - from.x, m0.y - from.y), dead = ['fooled', 'right', 'ally', 'weak'].includes(how), SLIP = how === 'fooled' ? 4.4 : how === 'right' ? 2.6 : 4.8; if (dead && mate.slip) mate.slip(0.001).then(() => mate.slip(0)).catch(() => {});
      return s => {
        const near = ss(0.4, 1.9, s), d = lerp(far, trust ? 1.0 : 1.12, near), x = m0.x - Math.sin(look) * d, y = m0.y - Math.cos(look) * d; at(x, y, turn(s, look, 0, 0.9)); my.walk = s > 0.4 && s < 1.9 ? 0.6 : 0; my.stride = near * 2; steps(s, 0.6, 1.8, null, 0.5); let fx = m0.x, fy = m0.y, fa = look + Math.PI, up = trust && s > 1.6 ? 0.8 : 0;
        line(s, 1.5, trust ? 'gate_hand' : 'gate_veil'); cue(s, trust ? 2.2 : 2.3, () => sound.rustle(null, trust ? 0.6 : 1.5)); if (dead && mate.slip && s > SLIP) mate.slip(s - SLIP); if (dead) cue(s, SLIP - 0.5, () => sound.silence(0.05)); if (dead) mate.breath = 0;
        if (how === 'together') { cue(s, 2.6, () => sound.heart(0.5)); line(s, 3.6, 'gate_warm'); cue(s, 5.6, () => sound.heart(0)); open(s, 5.2, 6.2); if (s > 6.1) { walkOut(s, 6.1, 8.7, x, y, look); up = 0; } black(ss(8.3, 8.9, s)); }      // you go alone: what becomes of them is their own choice
        if (how === 'misled') { line(s, 3.6, 'gate_warm_dead'); black(ss(8.2, 8.9, s)); }
        if (how === 'ally' || how === 'weak') { line(s, 3.4, how === 'ally' ? 'gate_ally' : 'gate_weak'); black(ss(8.2, 8.9, s)); }
        if (how === 'fooled') { line(s, 3.2, 'gate_cold'); cue(s, SLIP + 1.0, () => g.shock()); if (s > 6.0) { const k = ss(6.0, 6.8, s); at(x - Math.sin(look) * 0.8 * k, y - Math.cos(look) * 0.8 * k, look); } line(s, 6.4, 'gate_fooled'); black(ss(8.0, 8.6, s)); }
        if (how === 'right') { cue(s, SLIP + 1.3, () => g.shock()); line(s, 4.4, 'gate_right'); const k = ss(4.9, 6.0, s); fx = m0.x + Math.sin(look) * 3 * k; fy = m0.y + Math.cos(look) * 3 * k; if (s > 5.8) mate.snuffed = true; open(s, 5.6, 6.6); if (s > 6.5) walkOut(s, 6.5, 8.8, x, y, look); black(ss(8.3, 8.9, s)); }      // it shrinks back, and the gate opens
        if (how === 'wrong') { const j = ss(2.4, 2.9, s), k = ss(4.4, 6.6, s); fx = m0.x + Math.sin(look) * (0.6 * j + 3.4 * k); fy = m0.y + Math.cos(look) * (0.6 * j + 3.4 * k); if (s > 6) mate.snuffed = true; cue(s, 2.6, () => sound.breath({ side: 0 }, 1.2)); line(s, 3.4, 'gate_wrong'); steps(s, 4.6, 6.2, { x: fx, y: fy }, 0.34); line(s, 6.4, 'gate_wrong2'); cue(s, 6.85, () => sound.knock(S, 1, 2)); black(ss(8.2, 8.9, s)); }
        mate.on = true; mate.move(fx, fy, fa); mate.tup = up; if (L[mate.slot] && !mate.snuffed && trust && near >= 1 && how === 'together') L[mate.slot].w *= 0.86 + 0.14 * Math.sin(s * 21);
      };
    } };
}
