// It takes you: what this phone sees when the ghost, the wind or a friend's breath has caught somebody. Three of them, in turn, and none has to do with what caught you, so a scream proves nothing.
//   behind   your light goes out, and comes back. Nobody is there. You turn round
//   nearer   your light dips. Each time it comes back, something stands closer. Then the place is empty, and it is beside your cheek
//   friend   a friend stands before you. The light dips, and what holds its head like that is no friend
// The rules for all three: a long quiet, no picture of it whole and well lit, one shock, and black before you have seen enough. Every picture is a function of the second t.
// It takes the place of createCatch (caught.js, which stays as it is) and answers to the same calls: pick, sounds, step, stop.
import { LIGHT, EYE, clamp, lerp, wrap } from './house.js';

const PI = Math.PI, ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, wob = (t, k) => Math.sin(t * 43 + k * 9) * 0.6 + Math.sin(t * 71 + k * 5) * 0.4;
const KINDS = ['behind', 'nearer', 'friend'], HIT = { behind: 4.55, nearer: 5.0, friend: 4.45 }, SHOW = 0.62, AFTER = 1.5;      // s: when the shock comes; how long you see it; the dark after it

/* g: { H, ghost: figure() dressed as whoever it copies, spook: stranger(), redraw(), dark(on), shock(), sound, X: filmSounds(), soft } */
export function createTaken(g) {
  const { H, ghost, spook, sound: S, X, soft } = g, me = H.me, cam = H.view, L = LIGHT.lamp.value; let kind = 'behind', waits = [], on = false, yaw = 0, x0 = 0, y0 = 0, fov = 0, side = 1, was = '';
  const at = (a, d) => [x0 + Math.sin(a) * d, y0 + Math.cos(a) * d], room = d => { while (d > 1 && !H.standable(...at(yaw, d))) d -= 0.2; return d; };
  function begin() { on = true; was = ''; fov = cam.fov; x0 = me.x; y0 = me.y; yaw = cam.yaw; for (const o of [0, 0.35, -0.35, 0.7, -0.7, 1.2, -1.2, 1.8, -1.8, 2.5, -2.5, PI]) if ([0.9, 1.4, 2.0].every(d => H.standable(...at(cam.yaw + o, d)))) { yaw = cam.yaw + o; break; } }      // it needs room before you: you are turned to where there is some, in the first dark
  const look = (y, p = 0, z = 1) => { cam.yaw = wrap(yaw + y); cam.pitch = p; cam.fov = Math.min(fov, 76) * z; cam.vy = cam.vp = 0; me.x = x0; me.y = y0; me.vx = me.vy = 0; me.still = true; };
  const scene = w => { if (w === was) return; was = w; ghost.on = w === 'friend'; spook.on = w === 'it'; if (w === 'friend') ghost.fresh = true; g.redraw(); };
  /* it stands at an angle and a distance. o: { nod, roll, turn, back, wail, tear, up } */
  const it = (a, d, o = {}) => { scene('it'); const [x, y] = at(yaw + a, d); spook.put(x, y, me.z + (o.up || 0) - (me.low || 0), yaw + a + PI + (o.away || 0), o.back ? 0 : 1); spook.strain(o.wail || 0, o.tear || 0); if (spook.body) { const b = spook.body.at; b.neck.rotation.set((o.nod || 0) * 0.4, (o.turn || 0) * 0.35, (o.roll || 0) * 0.4); b.head.rotation.set((o.nod || 0) * 0.6, (o.turn || 0) * 0.65, (o.roll || 0) * 0.6); spook.g.updateMatrixWorld(true); } };
  /* its light: low, from one side, as if your lantern hung there. f: metres before you */
  const lamp = (w, f = 0.16, r = 0.24, h = -0.40) => { const a = cam.yaw; L[1].set(x0 + Math.sin(a) * f + Math.cos(a) * r, me.z + EYE - (me.low || 0) + h, -(y0 + Math.cos(a) * f - Math.sin(a) * r), w); };
  /* the shock itself: right before your eyes, whatever way you look, and never still. u: seconds since it began */
  const face = (a, u) => { const k = ss(0, 0.16, u), j = 1 + 1.4 * u; it(a + 0.010 * wob(u, 1) * j, 0.52 - 0.15 * k - 0.05 * u, { wail: ss(0, 0.12, u), tear: 0.95 * clamp((u - 0.05) / 0.2, 0, 1), roll: 0.34 * (1 - k) * side + 0.07 * wob(u, 3) * j, nod: 0.05 + 0.03 * wob(u, 2), up: 0.165 - 0.02 * k }); lamp(0.62 * (0.85 + 0.3 * wob(u, 6)), 0.10, 0.12, -0.42); };
  const STEPS = {
    behind(t, own) {
      const back = ss(2.9, 3.85, t), lit = t < 0.55 ? 1 - ss(0.1, 0.5, t) * (0.6 + 0.4 * Math.abs(Math.sin(t * 37))) : t < 1.95 ? 0 : 0.30 * ss(1.95, 2.3, t) * (0.9 + 0.1 * Math.sin(t * 13)); own(lit * (1 - 0.8 * back)); look(side * PI * back * 0.94 + 0.02 * Math.sin(t * 1.3), -0.02 + 0.01 * Math.sin(t * 1.9), 1 - 0.18 * back);
      if (t < 2.9) scene(''); else { it(side * PI, 0.62, { nod: 0.20, roll: 0.10 + 0.40 * ss(3.75, 4.4, t), up: 0.09 }); lamp(0.50 * back); } return t < 1.95 && t > 0.5 ? 0.80 : 0;
    },
    nearer(t, own) {
      const dip = [0.45, 1.55, 2.60].reduce((q, a) => Math.max(q, ss(a, a + 0.10, t) * (1 - ss(a + 0.22, a + 0.42, t))), 0), n = t < 0.6 ? 0 : t < 1.7 ? 1 : t < 2.75 ? 2 : 3, gone = t > 3.25, side_ = ss(4.05, 4.9, t); own((1 - 0.97 * dip) * (gone ? 0.35 : 0.55) * (t < 0.45 ? 1.8 : 1)); look(0.02 * Math.sin(t) + side * 0.20 * side_, 0, 1 - 0.10 * ss(0.5, 3, t));
      if (!n) scene(''); else if (gone && t < 4.0) scene(''); else if (gone) { it(side * lerp(0.92, 0.52, side_), 0.50, { turn: -side * 0.55, roll: -side * 0.22, nod: 0.05 }); lamp(0.30 * side_, 0.15, side * 0.05); }
      else { const d = [0, room(4.2), room(2.5), 1.25][n]; it([0, 0.10, -0.07, 0.02][n] * side, d, { back: n === 1, nod: n === 3 ? 0.05 : 0.5, roll: [0, 0.05, 0.25, 0.55][n] * side }); lamp((1 - dip) * [0, 0.5, 0.35, 0.40][n], d * 0.45, 0.35, -0.7); }
      return t > 3.02 && t < 3.25 ? 1 : 0.9 * dip;
    },
    friend(t, own) {
      const dip = Math.max(ss(1.90, 1.98, t) * (1 - ss(2.05, 2.15, t)), ss(2.75, 2.85, t) * (1 - ss(3.0, 3.1, t))), dead = t > 2.92, out = t > 3.75, near = ss(0.3, 1.7, t); own(out ? 0 : (1 - 0.98 * dip) * lerp(0.9, 0.45, near)); look(0.012 * Math.sin(t * 1.3), 0.004 * Math.sin(t * 1.9), 1 - 0.24 * ss(0, 3.4, t));
      if (out) scene(''); else if (dead) { it(0, 0.80, { roll: 0.55 * side, nod: 0.12 }); lamp(0.40 * (1 - dip), 0.30, 0.26, -0.45); }
      else { scene('friend'); const [x, y] = at(yaw, 1.55 - 0.55 * near); ghost.move(x, y, yaw + PI); ghost.tup = 0.6; ghost.wantLit = true; ghost.breath = 0.35 * (1 - ss(1.2, 1.8, t)); if (ghost.body) { ghost.body.at.head.rotation.z += 0.55 * side * ss(2.15, 2.70, t); ghost.stale = true; } L[ghost.slot].w *= (1 - 0.98 * dip) * 0.7; }
      return out ? 0.93 : 0.9 * dip;
    }
  };
  return {
    get kind() { return kind; }, kinds: KINDS, HIT,
    /* which one comes: any whole number. Gives back how long it takes, s */
    pick(n) { side = Math.random() < 0.5 ? -1 : 1; kind = KINDS[n % KINDS.length]; return HIT[kind] + (soft ? 0 : SHOW) + AFTER; },
    /* its sounds, from t = 0. Gives back a function that stops them */
    sounds() {
      const at = (s, f) => waits.push(setTimeout(f, s * 1000)), ear = { side: side * 0.9 }; S.silence(0.15);
      if (kind === 'behind') { at(0.5, () => S.puff(null, 1.5)); at(1.15, () => S.breath({ side: 0.8 }, 0.9)); at(1.95, () => S.flare(null, 0.4)); at(2.45, () => S.creak({ side: -0.2 }, 0.5)); at(3.0, () => X.riser(1.2, 0.35)); }
      else if (kind === 'nearer') { [0.5, 1.6, 2.65].forEach((s, i) => { at(s, () => S.flare(null, 0.35)); at(s + 0.25, () => { S.step({ side: 0 }, false, 1.2 + i * 0.5); X.boom(0.18 + 0.12 * i); }); }); at(3.05, () => S.silence(0.02)); at(4.0, () => S.breath(ear, 1.1)); }
      else { at(0.4, () => S.step({ side: 0 }, false, 1)); at(0.95, () => S.step({ side: 0 }, false, 1)); at(1.2, () => S.breath({ side: 0 }, 0.5)); at(1.9, () => S.flare(null, 0.4)); at(2.2, () => S.creak({ side: 0 }, 0.8)); at(2.8, () => S.silence(0.02)); at(3.75, () => S.puff(null, 1.4)); }
      at(HIT[kind] - 0.22, () => S.silence(0.01)); at(HIT[kind], () => { g.shock(); if (!soft) { X.scream(1.2); X.boom(1.2); } }); if (!soft) at(HIT[kind] + SHOW, () => S.silence(0.01));
      return () => { waits.forEach(clearTimeout); waits = []; };
    },
    /* only the shock, for whoever moved in the test at the gate. u: seconds since it began */
    strike(u) { if (!on) begin(); for (const l of L) l.w = 0; look(0.012 * wob(u, 7), 0.02 + 0.010 * wob(u, 8), 0.80); face(0, u); H.post.uFear.value = 1; H.post.uBlack.value = 0; },
    stop() { if (!on) return; on = false; g.dark(false); cam.fov = fov; cam.pitch = 0; ghost.breath = 0.25; ghost.hide(); spook.strain(0, 0); spook.on = false; for (const l of L) l.w = 0; H.post.uBlack.value = 0; H.post.uFear.value = 0; me.still = false; g.redraw(); },
    step(t) {
      if (!on) begin(); const h = HIT[kind], own = L[0].w; for (let i = 1; i < L.length; i++) if (i !== ghost.slot) L[i].w = 0; let black; H.post.uFear.value = 0.15 + 0.35 * ss(0, h, t);
      if (t < h) { g.dark(false); black = STEPS[kind](t, k => { L[0].w = own * k; }); if (t > h - 0.10) black = 1; }      // a blink of nothing before it
      else if (!soft && t < h + SHOW) { const u = t - h, a = kind === 'behind' ? side * PI * 0.94 : kind === 'nearer' ? side * 0.45 : 0; look(a + 0.012 * wob(u, 7), 0.02 + 0.010 * wob(u, 8), 0.80); face(a, u); L[0].w = 0; H.post.uFear.value = 1; black = 0; }
      else { scene(''); L[0].w = 0; black = 1; }
      H.post.uBlack.value = black; return t < h + (soft ? 0 : SHOW) + AFTER;
    }
  };
}
