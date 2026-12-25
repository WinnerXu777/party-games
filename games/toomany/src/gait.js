// How somebody walks: feet that stand where they were put down until they are lifted, a body that is carried from one leg to the other, small steps on the spot to turn or to come to rest.
// It only needs to know where the figure is and which way it looks. art/people/gait.mjs writes the same steps down for the cloth simulation, so the robe falls over these legs and no others.
import * as THREE from 'three';

const PI = Math.PI, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const LONG = 0.74, ROBE = 0.661;                                            // a full step in metres, and the one the robe was simulated with
const HEEL = 0.060, BALL = 0.137, WALKS = 0.16, BACK = 0.029;                      // from the ankle to the heel and to the ball of the foot; slower than this is standing; how far the ankles are behind the middle of the body
/* Longer steps when somebody is faster, but not in proportion: length grows with speed to the power of 0.45 to 0.73 (Wu and others 2019, doi 10.1038/s41598-019-54271-2). A little shorter than bare legs would take, because of the robe */
export const stride = v => Math.min(0.86, 0.545 * Math.pow(Math.max(v, 0.02), 0.52));
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), E = new THREE.Euler(), M = new THREE.Matrix4(), M2 = new THREE.Matrix4(), t1 = V(), t2 = V(), t3 = V(), t4 = V(), q1 = Q(), q2 = Q();
/* the turn that takes one pair of directions to another: along the bone, and the hinge of the knee */
const basis = (m, down, side) => { t3.copy(down).normalize(); t4.copy(side).addScaledVector(t3, -side.dot(t3)).normalize(); return m.makeBasis(t4, t3, t1.crossVectors(t4, t3)); };

export class Gait {
  constructor(seed = 0) { this.seed = seed; this.time = seed * 7.3; this.feet = [0, 1].map(i => ({ i, s: i ? 1 : -1, x: 0, y: 0, z: 0, a: 0, pitch: 0, up: 0, age: 9 })); this.reset(0, 0, 0); }      // 0: left, 1: right
  reset(x, y, a, floor) {
    for (const f of this.feet) f.shown = undefined; Object.assign(this, { x, y, h: a, look: a, vx: 0, vy: 0, ax: 0, ay: 0, c: 0, swing: -1, next: 0, amp: 0, phase: 0, turning: false, going: false, side: 0, high: -0.008, py: 0, list: 0, lean: 0, high0: 0, fell: false, speed: 0, still: 9, base: floor ? floor(x, y) : 0 });
    for (const f of this.feet) { this.rest(f, x, y, a, t2); f.x = t2.x; f.y = t2.y; f.a = a + f.s * 0.13; f.z = this.base; f.pitch = f.up = 0; f.age = 9; } this.sx = this.sy = this.swx = this.swy = this.st = this.sw = 0; this.old = { vx: 0, vy: 0, h: a, vh: 0 };
  }
  rest(f, x, y, h, out) { const k = f.i === (Math.floor(this.seed) & 1) ? 0.028 : -0.012, r = f.s * 0.108, u = k - BACK; return out.set(x + Math.cos(h) * r + Math.sin(h) * u, y - Math.sin(h) * r + Math.cos(h) * u, 0); }      // where a foot is when nobody moves
  /* x, y: where the body is; look: which way it faces; floor(x, y): the height of the ground. calm: nothing but standing */
  step(dt, x, y, look, floor, calm) {
    this.fell = false; this.dt = Math.max(dt, 0); if (!(dt > 0)) { this.look = look; return this; } if (Math.hypot(x - this.x, y - this.y) > 7 * dt + 0.5) { this.reset(x, y, look, floor); return this; }
    const n = Math.max(1, Math.ceil(dt / 0.017)), x0 = this.x, y0 = this.y, l0 = this.look, dl = wrap(look - l0); for (let i = 1; i <= n; i++) this.tick(dt / n, lerp(x0, x, i / n), lerp(y0, y, i / n), l0 + dl * i / n, floor, calm); return this;
  }
  tick(dt, x, y, look, floor, calm) {
    const k = t => 1 - Math.exp(-dt / t), rx = (x - this.x) / dt, ry = (y - this.y) / dt; this.time += dt; this.x = x; this.y = y; this.look = look; this.vx += (rx - this.vx) * k(0.09); this.vy += (ry - this.vy) * k(0.09); const v = this.speed = Math.hypot(this.vx, this.vy), go = v > WALKS, L = go ? stride(v) : 0.10;
    this.ax += ((this.vx - this.old.vx) / dt - this.ax) * k(0.07); this.ay += ((this.vy - this.old.vy) / dt - this.ay) * k(0.07); this.old.vx = this.vx; this.old.vy = this.vy;
    // the hips go where the walk goes, as far as the back can turn; whoever stands keeps the feet until the look has gone too far round
    let want = this.h; if (go) { let r = wrap(Math.atan2(this.vx, this.vy) - look); if (Math.abs(r) > 1.9) r = wrap(r + PI); want = look + clamp(r, -0.8, 0.8); } else { const r = Math.abs(wrap(look - this.h)); if (r > 0.6) this.turning = true; if (r < 0.06) this.turning = false; if (this.turning) want = look; }
    this.h += clamp(wrap(want - this.h) * k(0.16), -4.4 * dt, 4.4 * dt); const over = wrap(look - this.h); if (Math.abs(over) > 0.95) this.h = look - Math.sign(over) * 0.95; const h = this.h, sh = Math.sin(h), ch = Math.cos(h), F = this.feet;
    this.both = clamp(0.25 - 0.05 * v, 0.12, 0.25); const dx = go ? this.vx / v : sh, dy = go ? this.vy / v : ch;
    // when does a foot leave the ground
    const T = go ? clamp(L / v, 0.235, 0.66) : 0.40, both = go ? clamp(0.25 - 0.05 * v, 0.12, 0.25) : 0.12;      // seconds for a step; the part of it with both feet down
    if (this.swing < 0) {
      let f = null; if (go) { const b = F.map(q => (q.x - x) * dx + (q.y - y) * dy); f = F[b[0] <= b[1] ? 0 : 1]; if (Math.abs(b[0] - b[1]) < 0.03) f = F[this.next]; }
      else { let worst = 0; const bar = this.still < 0.25 ? 0.5 : 1; for (const q of F) { this.rest(q, x, y, h, t2); const e = Math.hypot(q.x - t2.x, q.y - t2.y) / (0.12 * bar) + Math.abs(wrap(h + q.s * 0.13 - q.a)) / (0.42 * bar); if (e > 1 && e > worst) { worst = e; f = q; } } }
      if (f) { this.swing = f.i; this.c = both * 0.4; f.age = Math.max(1, Math.min(f.age, 1 + this.c)); f.down = true; this.still = 0; } else this.still += dt;
    }
    if (this.swing >= 0) {
      const f = F[this.swing], o = F[1 - this.swing]; this.c += dt / T; const c = this.c; o.age = o.age > 1 ? c : Math.min(o.age + dt / T, 1); f.age = 1 + Math.min(c, both);
      if (c >= both) {
        if (f.down) { f.down = false; f.px = f.x; f.py = f.y; f.pa = f.a; f.pz = f.z; f.p0 = f.shown === undefined ? f.pitch : f.shown; f.tx = f.x; f.ty = f.y; f.ta = f.a; f.tz = f.z; }
        const u = clamp((c - both) / (1 - both)); if (u < 0.8) {
          const left = (1 - c) * T; if (go) { const w = f.s * clamp(0.092 - 0.016 * v, 0.055, 0.09), a = L * 0.5; f.tx = x + this.vx * left + dx * a + ch * w - sh * BACK; f.ty = y + this.vy * left + dy * a - sh * w - ch * BACK; } else { this.rest(f, x + this.vx * left, y + this.vy * left, h, t2); f.tx = t2.x; f.ty = t2.y; }
          f.ta = f.pa + wrap(h + wrap(want - h) * 0.5 + f.s * (go ? 0.09 : 0.13) - f.pa); f.tz = floor ? floor(f.tx, f.ty) : 0; }
        const e = 0.6 * u * u * (3 - 2 * u) + 0.4 * u * u * u * (10 + u * (6 * u - 15)), A = clamp(Math.hypot(f.tx - f.px, f.ty - f.py) / (2 * LONG), 0, 1.15); f.x = lerp(f.px, f.tx, e); f.y = lerp(f.py, f.ty, e); f.a = lerp(f.pa, f.ta, ss(0, 0.9, u)); f.z = lerp(f.pz, f.tz, ss(0.1, 0.75, u)) + Math.abs(f.tz - f.pz) * 0.5 * Math.sin(PI * u);
        f.pitch = lerp(lerp(f.p0, 0.10 * A, ss(0, 0.62, u)), 0.30 * A, ss(0.55, 0.98, u)); f.up = (0.016 + 0.020 * A) * Math.sin(PI * Math.pow(u, 0.85));
        if (c >= 1) { f.x = f.tx; f.y = f.ty; f.a = f.ta; f.z = f.tz; f.up = 0; f.age = 0; f.land = f.pitch; this.fell = true; this.next = o.i; this.last = f.i; if (go) { this.swing = o.i; this.c -= 1; o.age = 1; o.down = true; } else { this.swing = -1; this.c = 0; } }
      }
    } else for (const f of F) f.age = f.age > 1 ? 9 : Math.min(1, f.age + dt / 0.5);
    this.amp += ((go ? L / LONG : 0) - this.amp) * k(go ? 0.13 : 0.17); const A = this.amp;
    for (const f of F) if (f.i !== this.swing || this.c < both) { const lift = f.i === this.swing ? ss(0.0, 1, this.c / both) : 0; let p = f.age < 0.2 ? (f.land || 0) * (1 - ss(0, 0.2, f.age)) : 0; if (go || f.i === this.swing) p -= Math.min(1.1, A) * (0.17 * ss(0.66, 1, f.age > 1 ? 1 : f.age) * (go ? 1 : 0) + 0.70 * lift) + (go ? 0 : 0.12 * lift); f.pitch += (p - f.pitch) * k(0.02); f.up = 0; }      // heel first, flat, then it rolls off over the ball
    // ---- the body
    const c = this.swing >= 0 ? this.c : 0, st = this.swing >= 0 ? F[1 - this.swing].s : 0, w = clamp(A * 1.3), sin = st * Math.sin(PI * c), cos = st * Math.cos(PI * c); this.phase = ((st > 0 ? 0.5 : 0) + c / 2) % 1; if (!st) this.phase = this.hold || 0; else this.hold = this.phase;
    const s1 = Math.sin(this.time * 0.41 + this.seed * 2.1) + 0.6 * Math.sin(this.time * 0.23 + this.seed), idle = calm ? 0 : (1 - w) * clamp(s1 * 1.6, -1, 1), near = this.swing >= 0 ? 0.045 : 0.09;      // nobody stands on both legs alike for long
    this.side += ((0.030 - 0.006 * Math.min(v, 2.5)) * w * sin + (st && !go ? 0.03 * sin : 0) + 0.024 * idle - this.side) * k(near); this.py += (0.085 * A * -cos - this.py) * k(0.03); this.list += (0.050 * A * sin + 0.030 * idle - this.list) * k(near);
    const fwd = this.ax * sh + this.ay * ch; this.lean += (clamp(0.035 * A + 0.018 * fwd, -0.09, 0.17) - this.lean) * k(0.10); this.high0 = -0.006 - 0.036 * A * A * (0.5 + 0.5 * Math.cos(2 * PI * (c - 0.10))) * (st ? 1 : 0.4) - 0.004 * Math.abs(idle) - (st && !go ? 0.012 * Math.sin(PI * c) : 0);
    this.base += ((F[0].z + F[1].z) / 2 - this.base) * k(0.10);
    // ---- what swings behind: the skirt of the robe, by the push of the body and by its turning
    const vh = wrap(h - this.old.h) / dt, ah = clamp((vh - this.old.vh) / dt, -60, 60); this.old.h = h; this.old.vh = vh; const om = 6.8, z = 0.42, ex = clamp(this.ax, -9, 9), ey = clamp(this.ay, -9, 9);
    this.swx += (-om * om * this.sx - 2 * z * om * this.swx - 0.42 * ex) * dt; this.swy += (-om * om * this.sy - 2 * z * om * this.swy - 0.42 * ey) * dt; this.sx = clamp(this.sx + this.swx * dt, -0.10, 0.10); this.sy = clamp(this.sy + this.swy * dt, -0.10, 0.10); this.sw += (-om * om * this.st - 2 * 0.5 * om * this.sw - 0.55 * ah) * dt; this.st = clamp(this.st + this.sw * dt, -0.30, 0.30);
  }
  /* Writes hips and legs into the bones. at: the bones by name; rig: where each one is in the plain pose. The root stands at x, y on the ground z, turned by the hips (h) */
  put(at, rig, z = 0) {
    const h = this.h, sh = Math.sin(h), ch = Math.cos(h), P = rig, legs = []; at.hips.quaternion.setFromEuler(E.set(-this.lean * 0.35, -this.py, this.list, 'YXZ'));
    const place = (l, p) => { const f = l.f, S = l.S, ex = f.x - this.x, ey = f.y - this.y, r = ex * ch - ey * sh, u = ex * sh + ey * ch, a = P['foot' + S].y, o = p > 0 ? HEEL : -BALL, du = -o + Math.cos(p) * o - Math.sin(p) * a; l.p = p; l.x = r + Math.sin(l.turn) * du; l.y = f.z - z + f.up + Math.sin(p) * o + Math.cos(p) * a; l.z = -(u + Math.cos(l.turn) * du); return l; };      // the ankle: a foot turns on its heel or on its ball
    for (const f of this.feet) { const l = place({ S: f.i ? 'R' : 'L', f, turn: f.a - h }, f.pitch); l.late = f.i === this.swing ? this.c < this.both : f.age > 0.45 && f.age < 9; legs.push(l); }
    let y = this.high0 + this.base - z; const reach = P.reach * 0.9985, hip = (l, y) => t1.copy(P['thigh' + l.S]).sub(P.hips).applyQuaternion(at.hips.quaternion).add(P.hips).add(t2.set(this.side, y, 0)), far = (l, y) => { const j = hip(l, y); return Math.hypot(j.x - l.x, j.y - l.y, j.z - l.z); };
    for (const l of legs) { if (l.late) place(l, Math.min(l.p, -0.95)); const j = hip(l, 0), d2 = (j.x - l.x) ** 2 + (j.z - l.z) ** 2, top = l.y + Math.sqrt(Math.max(reach * reach - d2, 0.2)) - j.y; if (l.f.i !== this.swing || this.c < this.both || this.c > 0.92) y = Math.min(y, Math.max(top, y - 0.075)); if (l.late) place(l, l.f.pitch); }
    this.high += (y - this.high) * (1 - Math.exp(-this.dt / (y < this.high ? 0.012 : 0.035))); at.hips.position.copy(P.hips).add(t2.set(this.side, this.high, 0));
    for (const l of legs) { if (l.late && far(l, this.high) > reach) { let a = l.p, b = -1.05; for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (far(place(l, m), this.high) > reach) a = m; else b = m; } place(l, b); } l.f.shown = l.p; }      // a leg that is too short lifts its heel sooner: the foot itself stays where it is
    for (const l of legs) {
      const S = l.S, th = P['thigh' + S], kn = P['shin' + S], an = P['foot' + S], a = th.distanceTo(kn), b = kn.distanceTo(an), j = hip(l, this.high).clone(), to = V(l.x, l.y, l.z).sub(j), d = Math.min(to.length(), (a + b) * 0.9995); to.normalize(); const side = V(Math.cos(l.turn * 0.6), 0, Math.sin(l.turn * 0.6)), front = V().crossVectors(side, to).normalize(); if (front.z > 0) front.negate(); const x = (a * a - b * b + d * d) / (2 * d), up = Math.sqrt(Math.max(a * a - x * x, 0)), knee = V().addScaledVector(to, x).addScaledVector(front, up), low = V().addScaledVector(to, d).sub(knee), one = V(1, 0, 0);
      basis(M, knee, side); basis(M2, t2.copy(kn).sub(th), one); const T = Q().setFromRotationMatrix(M.multiply(M2.invert())); basis(M, low, side); basis(M2, t2.copy(an).sub(kn), one); const Sh = Q().setFromRotationMatrix(M.multiply(M2.invert())), Ft = Q().setFromEuler(E.set(l.p, -l.turn, 0, 'YXZ'));
      at['thigh' + S].quaternion.copy(q1.copy(at.hips.quaternion).invert()).multiply(T); at['shin' + S].quaternion.copy(q1.copy(T).invert()).multiply(Sh); at['foot' + S].quaternion.copy(q1.copy(Sh).invert()).multiply(Ft);
    }
    // the back carries the turn from the hips to where the figure looks, the shoulders swing against the hips, the head stays level
    const twist = wrap(this.look - h), chest = -(twist - this.py * 0.45), lean = -this.lean; at.spine.quaternion.setFromEuler(E.set(lean * 0.35, (chest + this.py) * 0.45, -this.list * 0.75, 'YXZ')); at.chest.quaternion.setFromEuler(E.set(lean * 0.30, (chest + this.py) * 0.55, -this.list * 0.45, 'YXZ'));
    const nod = -lean * 0.8 + 0.010 * this.amp * Math.cos(2 * PI * (this.c - 0.1)); at.neck.quaternion.setFromEuler(E.set(nod * 0.5, -this.py * 0.2, this.list * 0.10, 'YXZ')); at.head.quaternion.setFromEuler(E.set(nod * 0.5, -this.py * 0.25, this.list * 0.10, 'YXZ')); at.drape.quaternion.copy(at.neck.quaternion);
  }
}
export function rigOf(names, places) { const P = Object.fromEntries(names.map((n, i) => [n, places[i]])); P.reach = Math.min(...['L', 'R'].map(s => P['thigh' + s].distanceTo(P['shin' + s]) + P['shin' + s].distanceTo(P['foot' + s]))); return P; }
