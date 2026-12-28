// A person's bones: turns from bone to bone, recorded moves, and two hands or feet that can be told where to go. No drawing here, so that test.js can use it without a page.
// Everything is in the person's own space: metres, z up, looking along -y.
import * as THREE from 'three';
const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion();
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
export const ease = k => { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k); };

export class Skeleton {
  constructor(d) {
    this.names = d.names; this.n = d.names.length; this.par = d.par; this.ix = Object.fromEntries(d.names.map((k, i) => [k, i])); this.off = d.off.map(v => V().fromArray(v));
    this.restQ = d.rest.map(q => Q().fromArray(q).normalize()); this.restX = d.at.map(v => V().fromArray(v)); this.moment = d.moment; this.bones = bytes(d.bones); this.weights = bytes(d.weights); this.fps = d.fps; this.moved = d.moved;
    this.stand = { q: d.stand.map(q => Q().fromArray(q).normalize()), hips: this.restX[0].clone() };
    this.moves = Object.fromEntries(Object.entries(d.moves).map(([k, m]) => [k, { count: m.count, seconds: (m.count - 1) / d.fps, q: new Int16Array(bytes(m.q).buffer), hips: m.hips.map(v => V().fromArray(v)) }]));
    this.ends = ['Head', 'L Hand', 'R Hand', 'L Foot', 'R Foot', 'L Calf', 'R Calf', 'L Forearm', 'R Forearm'].map(k => this.ix[k]); this.G = this.restQ.map(() => Q()); this.X = this.restQ.map(() => V()); this.a = this.pose(); this.b = this.pose();
    for (const m of Object.values(this.moves)) m.reach = this.reach(m);
  }
  pose() { return { q: this.stand.q.map(q => q.clone()), hips: this.stand.hips.clone() }; }
  copy(from, to) { from.q.forEach((q, i) => to.q[i].copy(q)); to.hips.copy(from.hips); return to; }
  mix(a, b, k, to) { for (let i = 0; i < this.n; i++) to.q[i].slerpQuaternions(a.q[i], b.q[i], k); to.hips.lerpVectors(a.hips, b.hips, k); return to; }
  sample(name, t, to) {                                                            // one moment of a recorded move
    const m = this.moves[name], f = Math.min(m.count - 1.0001, Math.max(0, t * this.fps)), i = Math.floor(f), k = f - i, n = this.moved.length, a = Q(), b = Q(); this.copy(this.stand, to);
    this.moved.forEach((bone, j) => { const o = (i * n + j) * 4, p = o + n * 4; a.set(m.q[o], m.q[o + 1], m.q[o + 2], m.q[o + 3]).normalize(); b.set(m.q[p], m.q[p + 1], m.q[p + 2], m.q[p + 3]).normalize(); to.q[bone].slerpQuaternions(a, b, k); }); to.hips.lerpVectors(m.hips[i], m.hips[i + 1], k); return to;
  }
  solve(p, G = this.G, X = this.X) { for (let i = 0; i < this.n; i++) { const a = this.par[i]; if (a < 0) { G[i].copy(p.q[i]); X[i].copy(p.hips); } else { G[i].multiplyQuaternions(G[a], p.q[i]); X[i].copy(this.off[i]).applyQuaternion(G[a]).add(X[a]); } } return this; }
  matrices(out, G = this.G, X = this.X) { const q = Q(), v = V(), m = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1); for (let i = 0; i < this.n; i++) { q.copy(this.restQ[i]).invert().premultiply(G[i]); v.copy(this.restX[i]).applyQuaternion(q).negate().add(X[i]); m.compose(v, q, one).toArray(out, i * 16); } return out; }
  turn(p, bone, by) { const i = this.ix[bone], a = this.G[this.par[i]], q = a.clone().invert().multiply(by).multiply(a); p.q[i].premultiply(q); }      // by: a turn in the person's space; needs solve() first
  // a hand or a foot goes to a place: the middle joint stays in the plane it is in, or turns towards `pole`
  limb(p, up, low, end, goal, pole) {
    this.solve(p); const { G, X, ix } = this, a = ix[up], b = ix[low], c = ix[end], A = X[a], l1 = X[b].distanceTo(A), l2 = X[c].distanceTo(X[b]), to = goal.clone().sub(A), d = Math.min(l1 + l2 - .004, Math.max(Math.abs(l1 - l2) + .02, to.length())); to.normalize();
    const side = (pole ? pole.clone() : X[b].clone().sub(A)); side.addScaledVector(to, -side.dot(to)); if (side.lengthSq() < 1e-6) side.set(0, -1, 0).addScaledVector(to, to.y); side.normalize();
    const u = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - u * u)), B = A.clone().addScaledVector(to, u).addScaledVector(side, h), C = A.clone().addScaledVector(to, d);
    const endG = G[c].clone(), aim = (i, from, now) => { const q = Q().setFromUnitVectors(X[from].clone().sub(X[i]).normalize(), now.clone().sub(X[i]).normalize()); G[i].premultiply(q); p.q[i].copy(G[this.par[i]]).invert().multiply(G[i]); this.solve(p); };
    aim(a, b, B); aim(b, c, C); p.q[c].copy(G[b]).invert().multiply(endG); this.solve(p);
  }
  fist(p, side, k = 1) {
    const z = new THREE.Vector3(0, 0, 1), set = (f, q) => { const i = this.ix[`${side} Finger${f}`]; if (i !== undefined) p.q[i].slerp(q, k); }; for (const f of [1, 2, 3, 4]) ['', 1, 2].forEach((j, n) => set(`${f}${j}`, Q().setFromAxisAngle(z, -[1.5, 1.75, 1.2][n])));
    if (k < 1) return; const at = j => this.X[this.ix[`${side} Finger${j}`]].clone(), point = (j, tip, goal) => { this.solve(p); this.turn(p, `${side} Finger${j}`, Q().setFromUnitVectors(tip().sub(at(j)).normalize(), goal().sub(at(j)).normalize())); };      // the thumb lies across the first two fingers
    const mid = () => at('11').lerp(at('12'), .5), next = () => at('21').lerp(at('22'), .7); point('0', () => at('01'), mid); point('01', () => at('02'), mid); point('02', () => at('02').multiplyScalar(2).sub(at('01')), next);
  }
  reach(m) {                                                                       // when, and with which hand, a recorded punch lands: the farthest a hand gets from the chest
    const name = Object.keys(this.moves).find(k => this.moves[k] === m), best = { far: 0, t: 0, side: 'L', at: V() }; for (let f = 0; f < m.count; f++) { this.solve(this.sample(name, f / this.fps, this.a)); for (const s of 'LR') { const h = this.X[this.ix[s + ' Hand']], d = -h.y + this.X[this.ix.Spine2].y; if (d > best.far) { best.far = d; best.t = f / this.fps; best.side = s; best.at.copy(h); } } } return best;
  }
}
