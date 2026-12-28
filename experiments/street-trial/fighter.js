// Someone who can be hit: flinches, falls (as recorded, or by physics), lies, gets up again as recorded, stands. Nobody dies. No drawing here.
import * as THREE from 'three';
import { ease } from './skeleton.js';
import { Ragdoll } from './ragdoll.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), UP = V(0, 0, 1);
export const facing = (dx, dy) => Math.atan2(dx, -dy);                             // the turn of somebody who looks that way; turn 0 looks along -y
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const LONG = 1.95;                                                                 // the room a fall on the back needs

export class Fighter {
  // room: { free(x, y, dx, dy, far): how far one can go, out(x, y, r): the nearest free place }, physics: { R, world }
  constructor(sk, place, room, physics) { Object.assign(this, { sk, place: { ...place }, room, physics, mode: 'stand', t: 0, use: 0, hits: 0, since: 9, falls: 0 }); this.pose = sk.pose(); this.old = sk.pose(); this.tmp = sk.pose(); this.G = sk.restQ.map(() => Q()); this.X = sk.restQ.map(() => V()); this.lean = V(); this.push = V(); this.twist = 0; this.dTwist = 0; this.dLean = V(); this.dPush = V(); this.want = null; }
  get at() { return this.mode === 'stand' ? this.place : { x: this.X[0].x, y: this.X[0].y }; }
  get up() { return this.mode === 'stand'; }
  chest() { return this.X[this.sk.ix.Spine2]; }
  toStreet(p) { const { x, y, a } = this.place, r = Q().setFromAxisAngle(UP, a); p.q[0].premultiply(r); p.hips.applyQuaternion(r); p.hips.x += x; p.hips.y += y; return p; }
  toOwn(p) { const { x, y, a } = this.place, r = Q().setFromAxisAngle(UP, -a); p.hips.x -= x; p.hips.y -= y; p.hips.applyQuaternion(r); p.q[0].premultiply(r); return p; }
  // side: the hand that hits (its side pushes the head the other way); from: where the hitter stands
  hit(from, side, hard, how) {
    if (this.mode !== 'stand') return false; const dx = from.x - this.place.x, dy = from.y - this.place.y, l = Math.hypot(dx, dy) || 1, turn = facing(dx, dy), local = V(-dx / l, -dy / l, 0).applyAxisAngle(UP, -this.place.a);
    this.hits = this.since < 6 ? this.hits + 1 : 1; this.since = 0; this.want = turn; const k = hard ? 1.7 : 1; this.dLean.addScaledVector(local, 5.2 * k); this.dTwist += (side === 'L' ? -1 : 1) * 7 * k; this.dPush.addScaledVector(local, 1.0 * k); this.away = V(-dx / l, -dy / l, 0);
    if (hard || this.hits >= 3) { this.falling = .07; this.how = how; } return true;
  }
  shape(p) {                                                                       // standing, bent by the last hits; the feet stay where they are
    const { sk } = this, feet = ['L', 'R'].map(s => sk.restX[sk.ix[s + ' Foot']]); sk.copy(sk.stand, p); p.hips.add(this.push); p.hips.z -= Math.min(.05, this.push.length() * .35) + .004; sk.solve(p); const L = this.lean, n = V(-L.y, L.x, 0), a = n.length(), bend = k => a > 1e-4 ? Q().setFromAxisAngle(n.clone().divideScalar(a), a * k) : Q(), turn = k => Q().setFromAxisAngle(UP, this.twist * k);
    for (const [b, k, w] of [['Spine', .2, .1], ['Spine1', .3, .25], ['Spine2', .35, .3], ['Neck', .25, .3], ['Head', .3, .35]]) { sk.solve(p); sk.turn(p, b, bend(k).multiply(turn(w))); }
    sk.solve(p); for (const s of 'LR') { sk.turn(p, s + ' UpperArm', bend(-.9)); sk.solve(p); const i = sk.ix[s + ' Forearm']; p.q[i].multiply(Q().setFromAxisAngle(UP, -Math.min(1.1, a * 1.6))); }
    if (this.push.lengthSq() > 1e-7) ['L', 'R'].forEach((s, i) => sk.limb(p, s + ' Thigh', s + ' Calf', s + ' Foot', feet[i], V(0, -1, .1))); return p;
  }
  fall() {
    const { sk } = this; this.falls++; this.hits = 0; this.falling = null; this.t = 0; sk.copy(this.shape(this.tmp), this.old); this.a0 = this.place.a;
    if (this.how === 'physics') { this.toStreet(this.old); this.place = { x: 0, y: 0, a: 0 }; sk.copy(this.old, this.pose); sk.solve(this.pose, this.G, this.X); this.doll = new Ragdoll(this.physics.R, this.physics.world, sk, this.G, this.X, { v: this.away.clone().multiplyScalar(2.9).add(V(0, 0, .5)) }); this.mode = 'physics'; this.use = 1; return; }
    let best = 0, most = -1; for (const d of [0, .5, -.5, 1, -1, 1.5, -1.5, 2.1, -2.1, Math.PI]) { const v = this.away.clone().applyAxisAngle(UP, d), far = this.room.free(this.place.x, this.place.y, v.x, v.y, LONG); if (far > most + .05) { most = far; best = d; } if (far >= LONG) break; }      // a recorded fall knows nothing of walls, so it is turned to where there is room
    this.a1 = this.want + best; this.tight = most < LONG; this.mode = 'fall';
  }
  lie() { this.t = 0; this.toStreet(this.pose); this.place = { x: 0, y: 0, a: 0 }; this.sk.copy(this.pose, this.old); this.mode = 'lie'; }
  rise() {                                                                         // the recorded way up that fits how the person lies, turned and moved so that it begins at the same place
    const { sk } = this, head = X => Math.atan2(X[sk.ix.Neck].y - X[0].y, X[sk.ix.Neck].x - X[0].x); sk.solve(this.old, this.G, this.X); const front = V(0, -1, 0).applyQuaternion(Q().copy(sk.restQ[sk.ix.Spine2]).invert()).applyQuaternion(this.G[sk.ix.Spine2]).z; this.way = front > 0 ? 'up_back' : 'up_front'; const h0 = head(this.X), hips = this.X[0].clone();
    sk.solve(sk.sample(this.way, 0, this.tmp)); const a = wrap(h0 - head(sk.X)), c = sk.X[0].clone().applyAxisAngle(UP, a); this.place = { x: hips.x - c.x, y: hips.y - c.y, a }; this.toOwn(this.old); this.from = { ...this.place }; this.shift = this.clear(this.way);
    let far = 0; for (let i = 0; i < sk.n; i++) if (sk.moved.includes(i)) far = Math.max(far, 2 * Math.acos(Math.min(1, Math.abs(this.old.q[i].dot(this.tmp.q[i]))))); this.gap = far; this.into = Math.min(1.8, .45 + far * .4 + Math.hypot(...this.shift) * .9); this.t = 0; this.mode = 'up';
  }
  // how far the whole recorded way up has to move over, so that no hand or foot goes into a wall
  clear(way) {
    const { sk } = this, r = Q().setFromAxisAngle(UP, this.place.a), P = []; for (let t = 0; t <= sk.moves[way].seconds; t += .15) { sk.solve(sk.sample(way, t, this.tmp)); for (const e of sk.ends) { const v = sk.X[e].clone().applyQuaternion(r); P.push([v.x + this.place.x, v.y + this.place.y]); } }
    let x = 0, y = 0; for (let k = 0; k < 12; k++) { let far = .004, bx = 0, by = 0; for (const p of P) { const [ox, oy] = this.room.out(p[0] + x, p[1] + y, .07), l = Math.hypot(ox - p[0] - x, oy - p[1] - y); if (l > far) { far = l; bx = ox - p[0] - x; by = oy - p[1] - y; } } if (far === .004) break; x += bx; y += by; } return [x, y];
  }
  // hands, feet, elbows and knees that would be in the ground or in a wall while one pose goes over into the next are held outside
  tidy(p) {
    const { sk } = this; sk.solve(p, sk.G, sk.X); for (const s of 'LR') for (const [a, b, c, low] of [['Thigh', 'Calf', 'Foot', .07], ['UpperArm', 'Forearm', 'Hand', .035]]) { const end = sk.X[sk.ix[`${s} ${c}`]], mid = sk.X[sk.ix[`${s} ${b}`]], [x, y] = this.room.out(end.x, end.y, .05); if (end.z < low || Math.hypot(x - end.x, y - end.y) > .004 || mid.z < .03) { const pole = mid.clone().sub(sk.X[sk.ix[`${s} ${a}`]]); if (mid.z < .06) pole.z = Math.abs(pole.z) + .3; sk.limb(p, `${s} ${a}`, `${s} ${b}`, `${s} ${c}`, V(x, y, Math.max(end.z, low)), pole); } } return p;
  }
  step(dt) {                                                                       // gives how far the bones hold the body (use) and, in this.G and this.X, where they are in the street
    const { sk } = this; this.t += dt; this.since += dt;
    if (this.mode === 'stand') {
      for (const [x, v, k, c] of [[this.lean, this.dLean, 95, 9], [this.push, this.dPush, 80, 10]]) { v.addScaledVector(x, -k * dt).multiplyScalar(Math.exp(-c * dt)); x.addScaledVector(v, dt); } this.dTwist += -100 * this.twist * dt; this.dTwist *= Math.exp(-9 * dt); this.twist += this.dTwist * dt; if (this.lean.length() > .7) this.lean.setLength(.7); if (this.push.length() > .14) this.push.setLength(.14);
      if (this.want !== null) { const d = wrap(this.want - this.place.a); this.place.a += Math.sign(d) * Math.min(Math.abs(d), dt * 5); }
      if (this.falling != null && (this.falling -= dt) <= 0) { this.fall(); return this.step(0); }
      const busy = this.since < .9; this.use = busy ? Math.min(1, this.use + dt / .06) : Math.max(0, this.use - dt / .45); this.shape(this.pose);
    } else if (this.mode === 'fall') {
      const k = ease(this.t / .22); this.use = 1; this.place.a = this.a0 + wrap(this.a1 - this.a0) * ease(this.t / .3); sk.sample('fall_back', this.t * 1.05, this.tmp); sk.mix(this.old, this.tmp, k, this.pose); if (this.t * 1.05 >= sk.moves.fall_back.seconds) { this.lie(); return this.step(0); }
    } else if (this.mode === 'physics') {
      this.doll.read(this.pose, this.G, this.X); this.tookPhysics = this.doll.time; if (this.doll.still) { this.doll.remove(); this.doll = null; this.lie(); return this.step(0); } return this;
    } else if (this.mode === 'lie') { sk.copy(this.old, this.pose); if (this.t > 1.3) { this.rise(); return this.step(0); }
    } else if (this.mode === 'up') {
      const m = sk.moves[this.way], u = this.t - this.into; if (u < 0) sk.mix(this.old, sk.sample(this.way, 0, this.tmp), ease(this.t / this.into), this.pose); else sk.sample(this.way, u, this.pose); const s = ease(this.t / (this.into + .5)); this.place.x = this.from.x + this.shift[0] * s; this.place.y = this.from.y + this.shift[1] * s;
      const end = u - m.seconds + .7; if (end > 0) sk.mix(sk.copy(this.pose, this.tmp), sk.stand, ease(end / .7), this.pose); if (end >= .7) { this.mode = 'stand'; this.since = 9; this.want = null; this.lean.set(0, 0, 0); this.dLean.set(0, 0, 0); this.push.set(0, 0, 0); this.dPush.set(0, 0, 0); this.twist = this.dTwist = 0; }
    }
    sk.copy(this.pose, this.tmp); this.toStreet(this.tmp); if (this.mode !== 'stand') this.tidy(this.tmp); sk.solve(this.tmp, this.G, this.X); return this;
  }
}
