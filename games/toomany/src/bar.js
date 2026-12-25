// The bar of the gate (engine.js BAR, docs/manor-horror/one-long-night.md): where everybody stands, whom you look at, and what your phone sees while the bar rises.
// Nothing here decides anything. The rules have already said how it ends for you (view.bar.how), and each picture is a function of the seconds since then.
import * as THREE from 'three';
import { clamp, wrap, lerp } from './house.js';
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
    /* how: see engine.js. g: { my, cam, gate, sound, mate: the figure at the bar with you or null, gone: does the friend get out, black(k), words(text), T, home: where you stood } */
    scene(how, g) {
      const { my, cam, gate, sound, mate, black, T } = g, from = { x: g.home.x, y: g.home.y, yaw: cam.yaw }, S = { x: 0, y: -11 }, me = { x: -0.36, y: -9.35 }, by = { x: 0.34, y: -10.42 }, at = (x, y, yaw) => { my.x = x; my.y = y; my.still = true; my.vx = my.vy = 0; my.glide = null; cam.yaw = wrap(yaw); cam.vy = cam.vp = 0; }, put = (x, y, a, walk) => { if (!mate) return; mate.on = true; mate.move(x, y, a); mate.tup = walk ? 0 : mate.tup; }, done = new Set(), cue = (s, t, f) => { if (s >= t && !done.has(t)) { done.add(t); f(); } };
      const turn = (s, to, t0 = 0, t1 = 1.4) => from.yaw + wrap(to - from.yaw) * ss(t0, t1, s), LOOK = 2.86, near = s => at(lerp(from.x, me.x, ss(0, 1.5, s)), lerp(from.y, me.y, ss(0, 1.5, s)), turn(s, LOOK)), slam = () => { gate.to = gate.open = 0; sound.knock(S, 1, 2); }, thump = () => { sound.knock(null, 1, 2.2); sound.drum(S, 1.6); };
      const steps = (s, a, b) => { for (let t = a; t < b; t += 0.46) cue(s, +t.toFixed(2), () => sound.step({ x: 0, y: -11.4 }, false, 1.6)); };
      if (how === 'run') return s => {                                             // away from all of them, into the dark. Behind you the bar rises for others
        const k = ss(0.2, 4.6, s), side = from.x < 0 ? -1 : 1; at(lerp(from.x, 2.6 * side, k), lerp(from.y, -4.9, k), turn(s, 0.35 * side, 0, 0.9)); my.walk = s < 4.6 ? 1 : 0; my.stride = k * 5; for (let t = 0.4; t < 4.4; t += 0.36) cue(s, +t.toFixed(2), () => sound.step(null, false, 1.1)); lay(ss(2, 3.4, s)); cue(s, 2.1, () => sound.creak(S, 1.4)); cue(s, 5.2, () => { slam(); lay(0); }); cue(s, 6.4, () => sound.silence(0.4)); cue(s, 7.2, () => sound.breath({ side: -1 }, 0.4));
      };
      if (how === 'dead') return s => { near(s); put(by.x, by.y, PI); lay(0, 0); cue(s, 1.8, () => sound.creak(S, 0.5)); cue(s, 3.0, () => sound.creak(S, 0.5)); cue(s, 4.2, () => { sound.silence(0.3); g.words(T('bar_dead_hands')); }); black(ss(7.4, 8.3, s) * 0.6); };
      const falls = ['dropped', 'out', 'stuck'].includes(how), mine = how !== 'dropped', leave = how === 'home' || how === 'out', mateOut = how === 'home' || how === 'alone' || how === 'empty' || how === 'dropped' && g.gone;
      return s => {
        const lift = falls ? 0.62 * ss(1.9, 3.7, s) * (1 - ss(3.8, 3.93, s)) : ss(1.9, 3.7, s), hop = falls && s > 3.93 ? 0.05 * Math.exp(-(s - 3.93) * 7) * Math.abs(Math.sin((s - 3.93) * 16)) : 0; near(Math.min(s, 4.6)); lay(lift + hop, falls ? (how === 'dropped' ? 0.10 : -0.10) * ss(2.9, 3.7, s) * (1 - ss(3.8, 3.93, s)) : 0.012 * Math.sin(s * 19) * (1 - ss(3.3, 3.8, s)) * ss(1.9, 2.4, s));
        cue(s, 1.7, () => { if (how === 'dropped') sound.silence(0.02); else sound.creak(S, 1.6); }); if (falls) cue(s, 3.88, thump); const open = how === 'stuck' ? 0.10 * ss(3.4, 4.4, s) * (1 - ss(5.0, 5.4, s)) : 0.52 * ss(3.4, 4.6, s) * (leave ? 1 : 1 - ss(6.0, 6.5, s)); gate.open = gate.to = open; cue(s, 3.5, () => sound.creak(S, how === 'dropped' ? 0.5 : 1.2));
        /* the friend at the bar. Whoever only pretends to lift has turned round to you, and looks */
        const face = how === 'dropped' ? PI + wrap(Math.atan2(me.x - by.x, me.y - by.y) - PI) * ss(2.3, 3.5, s) * (1 - ss(5.0, 5.3, s)) : PI, go = mateOut ? ss(how === 'dropped' ? 5.0 : 4.5, how === 'dropped' ? 6.1 : 5.9, s) : 0; put(lerp(by.x, 0.05, Math.min(1, go * 3)), lerp(by.y, -13.4, go), face); if (mateOut) steps(s, how === 'dropped' ? 5.0 : 4.5, how === 'dropped' ? 6.0 : 5.8);
        if (leave) { const k = ss(how === 'home' ? 5.4 : 4.9, 8.2, s); at(lerp(me.x, 0, Math.min(1, k * 2.5)), lerp(me.y, -12.9, k), turn(4, LOOK) + wrap(PI - LOOK) * Math.min(1, k * 2)); my.walk = k > 0 && k < 1 ? 1 : 0; my.stride = k * 4; for (let t = how === 'home' ? 5.6 : 5.1; t < 8; t += 0.42) cue(s, +t.toFixed(2), () => sound.step(null, false, 1)); black(ss(7.6, 8.4, s)); }
        else if (how !== 'stuck') { cue(s, 6.45, slam); } else cue(s, 5.35, slam);
        const line = { dropped: 'bar_dropped', out: 'bar_evil_out', stuck: 'bar_evil_stuck', alone: 'bar_leftover', empty: 'bar_unfinished' }[how]; if (line) cue(s, how === 'out' ? 5.6 : 6.5, () => g.words(T(line))); if (mine && how === 'out') cue(s, 4.2, () => sound.breath({ side: 0.4 }, 0.8));
      };
    } };
}
