// A body that falls by physics: eleven solid pieces held together at the joints, each trying a little to keep its shape. In the street's space: metres, z up.
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion();
const PIECES = {                                                                   // bone: weight in kg, thickness, held by, how firmly, how far it may turn (radians)
  Pelvis: { kg: 12, r: .115, to: null }, Spine2: { kg: 24, r: .135, to: 'Pelvis', hold: 26, far: .75 }, Head: { kg: 5, r: .105, to: 'Spine2', hold: 9, far: .75 },
  ...Object.fromEntries(['L', 'R'].flatMap(s => [[s + ' UpperArm', { kg: 2.3, r: .05, to: 'Spine2', hold: 5, far: 1.7 }], [s + ' Forearm', { kg: 1.8, r: .042, to: s + ' UpperArm', hinge: [-2.35, -.05], hold: 1.5, end: 'Hand' }], [s + ' Thigh', { kg: 8.5, r: .078, to: 'Pelvis', hold: 6, far: 1.75 }], [s + ' Calf', { kg: 4.6, r: .055, to: s + ' Thigh', hinge: [-2.4, -.03], hold: 1.2, end: 'Foot', bend: .75 }]])),
};
export const GROUP = { world: 0x0001_ffff, thing: 0x0002_ffff, body: 0x0004_0003 };

export class Ragdoll {
  // G, X: the bones in the street's space; push: { v: how fast the hit sends the chest off, spin }
  constructor(R, world, sk, G, X, push) {
    this.sk = sk; this.world = world; this.parts = {}; this.joints = []; this.time = 0; this.calm = 0; const ix = sk.ix, chestUp = X[ix.Neck].clone().sub(X[ix.Spine1]).normalize();
    for (const [k, p] of Object.entries(PIECES)) {
      const i = ix[k], at = X[i], q = G[i], inv = q.clone().invert(), local = v => v.clone().sub(at).applyQuaternion(inv); const high = Math.max(0, at.z / 1.5), v = push.v.clone().multiplyScalar(k === 'Spine2' ? 1 : k === 'Head' ? 1.15 : k === 'Pelvis' ? .6 : /Arm|arm/.test(k) ? .8 : /Thigh/.test(k) ? .35 * high + .1 : .05);
      const b = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(at.x, at.y, at.z).setRotation(q).setLinvel(v.x, v.y, v.z).setLinearDamping(.15).setAngularDamping(1.2).setCcdEnabled(true));
      const rod = (a, c, r, kg) => { const m = a.clone().add(c).multiplyScalar(.5), d = c.clone().sub(a), l = d.length(), t = Q().setFromUnitVectors(V(0, 1, 0), d.normalize()); world.createCollider(R.ColliderDesc.capsule(l / 2, r).setTranslation(m.x, m.y, m.z).setRotation(t).setMass(kg).setFriction(.9).setRestitution(.02).setCollisionGroups(GROUP.body), b); };
      if (k === 'Pelvis') rod(local(X[ix['L Thigh']]).multiplyScalar(.75), local(X[ix['R Thigh']]).multiplyScalar(.75), p.r, p.kg);
      else if (k === 'Spine2') { rod(local(X[ix.Spine1].clone().addScaledVector(chestUp, -.02)), local(X[ix.Neck].clone().addScaledVector(chestUp, -.13)), p.r, p.kg * .7); rod(local(X[ix['L UpperArm']]).multiplyScalar(.8), local(X[ix['R UpperArm']]).multiplyScalar(.8), .075, p.kg * .3); }
      else if (k === 'Head') { const up = V().copy(X[ix.Head]).sub(X[ix.Neck]).normalize(); rod(local(X[i].clone().addScaledVector(up, .06)), local(X[i].clone().addScaledVector(up, .11)), p.r, p.kg); }
      else if (p.end) { const s = k[0], e = X[ix[`${s} ${p.end}`]], d = e.clone().sub(at).normalize(); if (p.end === 'Hand') rod(V(), local(e.clone().addScaledVector(d, .11)), p.r, p.kg); else { rod(V(), local(e), p.r, p.kg * .8); const toe = X[ix[s + ' Toe0']]; rod(local(e.clone().lerp(toe, -.25)), local(toe), .042, p.kg * .2); } }
      else { const s = k[0]; rod(V(), local(X[ix[s + (/Thigh/.test(k) ? ' Calf' : ' Forearm')]]), p.r, p.kg); }
      this.parts[k] = { b, i, ...p, name: k };
    }
    for (const [k, p] of Object.entries(PIECES)) if (p.to) {
      const c = this.parts[k], a = this.parts[p.to], pin = k === 'Spine2' ? X[ix.Spine1] : k === 'Head' ? X[ix.Neck] : X[c.i], l = o => pin.clone().sub(X[o.i]).applyQuaternion(G[o.i].clone().invert()), pa = l(a), pc = l(c);
      let j; if (p.hinge) { j = world.createImpulseJoint(R.JointData.revolute(pa, pc, V(0, 0, 1)), a.b, c.b, true); j.setLimits(...p.hinge); } else j = world.createImpulseJoint(R.JointData.spherical(pa, pc), a.b, c.b, true); j.setContactsEnabled(false);
      this.joints.push({ a, c, p, j, pa, pc, home: this.between(sk.restQ[a.i], sk.restQ[c.i]).multiply(Q().setFromAxisAngle(V(0, 0, 1), -(p.bend || 0) * (.6 + .5 * Math.random()))) });      // knees that give way
    }
    this.collar = ['L', 'R'].map(s => this.between(G[ix.Spine2], G[ix[s + ' Clavicle']])); this.R = R;
  }
  between(a, c) { return a.clone().invert().multiply(c); }
  // before every small step of the physics: muscles that hold a little, and stops where a joint may not go on
  hold(dt) {
    this.time += dt; const limp = Math.max(.25, 1 - this.time * 1.4); let busy = 0;
    for (const o of this.joints) {
      const qa = Q().copy(o.a.b.rotation()), qc = Q().copy(o.c.b.rotation()), wa = V().copy(o.a.b.angvel()), wc = V().copy(o.c.b.angvel()), e = qa.clone().multiply(o.home).invert().premultiply(qc); if (e.w < 0) e.set(-e.x, -e.y, -e.z, -e.w);
      const s = Math.hypot(e.x, e.y, e.z), angle = 2 * Math.atan2(s, e.w), axis = s > 1e-5 ? V(e.x, e.y, e.z).divideScalar(s) : V(1, 0, 0), over = o.p.far ? Math.max(0, angle - o.p.far) : 0, size = o.p.kg * .02, w = wc.clone().sub(wa); o.angle = angle;
      const t = axis.multiplyScalar(-(o.p.hold * limp * angle + 1400 * size * over)).addScaledVector(w, -(o.p.hold * .07 + size * (over ? 6 : 1.5))), most = 480 * size + o.p.hold * 2; if (t.length() > most) t.setLength(most);
      t.multiplyScalar(dt); o.c.b.applyTorqueImpulse(t, true); o.a.b.applyTorqueImpulse(t.negate(), true);
    }
    for (const p of Object.values(this.parts)) { const v = V().copy(p.b.linvel()); if (v.length() > 9) p.b.setLinvel(v.setLength(9), true); busy = Math.max(busy, v.length()); if (V().copy(p.b.angvel()).length() > 22) p.b.setAngvel(V().copy(p.b.angvel()).setLength(22), true); }
    this.calm = busy < .16 ? this.calm + dt : 0; this.busy = busy;
  }
  get still() { return this.calm > .3 || this.time > 5; }
  // the bones as the pieces lie; those without a piece of their own keep the turn they have in `p`
  read(p, G, X) {
    const { sk, parts } = this, ix = sk.ix, pel = parts.Pelvis.b; p.hips.copy(pel.translation()); const set = (k, q) => { const i = ix[k], a = sk.par[i]; G[i].copy(q); if (a < 0) p.q[i].copy(q); else p.q[i].copy(G[a]).invert().multiply(q); };
    const chest = Q().copy(parts.Spine2.b.rotation()), pelvis = Q().copy(pel.rotation()), a = pelvis.clone().multiply(this.between(sk.restQ[0], sk.restQ[ix.Spine2])), bend = a.invert().premultiply(chest); if (bend.w < 0) bend.set(-bend.x, -bend.y, -bend.z, -bend.w);
    const share = k => Q().slerpQuaternions(Q(), bend, k); set('Pelvis', pelvis); for (const [k, w] of [['Spine', .33], ['Spine1', .7]]) set(k, share(w).multiply(pelvis).multiply(this.between(sk.restQ[0], sk.restQ[ix[k]])));
    set('Spine2', chest); const head = Q().copy(parts.Head.b.rotation()), straight = chest.clone().multiply(this.between(sk.restQ[ix.Spine2], sk.restQ[ix.Neck])), all = chest.clone().multiply(this.between(sk.restQ[ix.Spine2], sk.restQ[ix.Head])).invert().premultiply(head); if (all.w < 0) all.set(-all.x, -all.y, -all.z, -all.w); set('Neck', Q().slerpQuaternions(Q(), all, .5).multiply(straight)); set('Head', head);
    ['L', 'R'].forEach((s, i) => { set(s + ' Clavicle', chest.clone().multiply(this.collar[i])); for (const k of ['UpperArm', 'Forearm', 'Thigh', 'Calf']) set(`${s} ${k}`, Q().copy(parts[`${s} ${k}`].b.rotation())); });      // in this skeleton the collarbones hang on the neck, but they move with the chest
    sk.solve(p, G, X); return p;
  }
  loose() { let w = 0; for (const o of this.joints) { const at = (q, v) => v.clone().applyQuaternion(Q().copy(q.b.rotation())).add(q.b.translation()); w = Math.max(w, at(o.a, o.pa).distanceTo(at(o.c, o.pc))); } return w; }      // how far the pieces have come apart at the worst joint
  remove() { for (const p of Object.values(this.parts)) this.world.removeRigidBody(p.b); }
}
