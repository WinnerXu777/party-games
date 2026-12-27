// Looking into a closet: your head is right in it, and your lantern is the only light. What is in there is drawn from scares.js (INSIDE). Everything is made of real things: the robes are the Stand-In's own robe in other colours,
// the boards are scanned wood (Poly Haven, Dark Wood, CC0), and whoever is in there is the Stand-In. The set stands far outside the manor, so that no lantern and no shadow of the house falls into it; the camera is lent to it picture by picture.
import * as THREE from 'three';
import { LIGHT, clamp, lerp } from './house.js';
import { standIn } from './actors.js';
import { dead } from './dead.js';

const AT = new THREE.Vector3(0, 0, 900), PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, wob = (t, k) => Math.sin(t * 41 + k * 9) * 0.6 + Math.sin(t * 67 + k * 5) * 0.4;
const SILK = ['#1f2e17', '#2e1a34', '#34120f', '#1b2432', '#33120f', '#1c2a16', '#2a1a30'];
/* when the shock lands, and how long each one takes: seconds after the cover has moved aside */
export const HIT = { who: 2.55, behind: 2.15, eye: 1.95 }, LENGTH = { nothing: 1.5, back: 3.0, gone: 2.9, far: 3.0, who: 3.35, behind: 3.0, eye: 2.8, splinters: 2.2 };
/* where your eyes are, how far you look down, and how wide you see (degrees, upright) */
const EYES = { robes: [1.55, 0, 66], chest: [1.60, -1.27, 62], judge: [0.60, -0.06, 66], cupboard: [1.06, -0.05, 66], hole: [0, 0, 66] };

/* things: puts what an errand hides into a group (props.js) */
export function createCloset(things) {
  const sc = new THREE.Scene(), set = new THREE.Group(), box = new THREE.Group(), cover = new THREE.Group(), held = new THREE.Group(), none = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType); sc.add(set); set.position.copy(AT); set.add(box, cover, held);
  const night = new THREE.Mesh(new THREE.SphereGeometry(4, 12, 8), new THREE.MeshBasicMaterial({ color: '#000000', side: THREE.BackSide, depthWrite: false })); night.renderOrder = -9; set.add(night);
  let type = '', kind = '', step = () => {}, shut = () => {}, wood = null, who = null, robes = [], room = null, dim = null; const eye = V(0, 0, 0), look = new THREE.Quaternion(), eul = new THREE.Euler(0, 0, 0, 'YXZ'), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion();
  sc.onBeforeRender = r => { if (type !== 'hole') r.clearDepth(); };
  /* a figure, or only its robe. They share all shapes and pictures with the Stand-In of the game, and throw no shadow, so they do without a shadow map of their own */
  const body = async only => { const A = await standIn(), g = new THREE.Group(); if (!only) await dead(A.body); A.shade.off(); A.shade.u.tShadow.value = none; g.add(A.root); if (only) for (const l of [A.body.near, A.body.far, A.body.dark]) for (const [n, m] of Object.entries(l)) if (n !== 'robe' && !(only === 'back' && n === 'under')) m.material = nil; A.body.apart(0); g.visible = false; set.add(g); return { g, A }; };
  const nil = new THREE.MeshBasicMaterial({ visible: false });
  const ready = (async () => {
    who = await body(); robes = await Promise.all(SILK.map(() => body('robe'))); robes.forEach((r, i) => { const u = r.A.M.robe.uniforms; u.uColor.value.set(SILK[i]); u.uTrim.value.set(SILK[i]).lerp(new THREE.Color('#6a5636'), 0.22); u.uInner.value.set(SILK[i]).multiplyScalar(0.4); u.uCold.value = 0; u.uSheen.value = 0.75; u.uRough.value = 0.62; });
    const load = async (src, color) => { const im = new Image(); im.src = 'img/' + src + '.webp'; await im.decode(); const t = new THREE.Texture(im); t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.needsUpdate = true; return t; }, [c, n] = await Promise.all([load('closet-wood', true), load('closet-wood-n')]);
    const m = who.A.M.teeth, d = { ...m.defines }; delete d.AO_VERTEX; wood = (tint, rough = 0.8) => new THREE.ShaderMaterial({ defines: d, vertexShader: m.vertexShader, fragmentShader: m.fragmentShader, side: THREE.DoubleSide, uniforms: { ...m.uniforms, uColor: { value: new THREE.Color(tint) }, uCold: { value: 0 }, uRough: { value: rough }, uSheen: { value: 0 }, uBump: { value: 2.6 }, uPull: { value: 0 }, tMap: { value: c }, tDetail: { value: n } } });
    wood = Object.assign(wood, { dark: wood('#5c5650'), rim: wood('#6e665e', 0.6) });
  })().catch(e => console.warn('the closets stay empty:', e.message));
  /* a board: size, middle, turn; the grain keeps its size */
  const board = (to, w, h, x, y, z, rx = 0, ry = 0, mat = wood.dark, thick = 0.03) => { const g = new THREE.BoxGeometry(w, h, thick), uv = g.getAttribute('uv'), k = Math.random(); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w * 0.8 + k, uv.getY(i) * h * 0.8 + k * 0.7); const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); to.add(m); return m; };
  const hang = (i, x, y, z, turn, sway = 0) => { const r = robes[i]; if (!r) return; r.g.visible = true; r.g.position.set(x, y, z); r.g.rotation.set(0, turn, sway, 'YXZ'); };
  /* what stands round you, and what moves aside: k 0 shut, 1 open */
  const SETS = {
    robes() { board(box, 4, 3, 0, 1.4, -2.3); board(box, 0.05, 0.05, 0, 0, 0).visible = false; const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 4, 10), wood.rim); rod.rotation.z = PI / 2; rod.position.set(0, 1.97, -0.62); box.add(rod); const rod2 = rod.clone(); rod2.position.z = -1.45; box.add(rod2);
      return (k, t) => { const e = ss(0, 1, k); hang(0, lerp(-0.17, -0.60, e), 0.36, -0.50, PI + 0.25 + 0.9 * e, 0.03 * Math.sin(t * 1.7) + 0.10 * e * (1 - e)); hang(1, lerp(0.19, 0.62, e), 0.36, -0.54, PI - 0.3 - 0.9 * e, 0.03 * Math.sin(t * 1.5 + 1) - 0.10 * e * (1 - e));
        hang(2, -0.98, 0.34, -0.85, PI + 1.2, 0.01 * Math.sin(t)); hang(3, 1.02, 0.35, -0.9, PI - 1.1, 0.01 * Math.sin(t * 1.1)); hang(4, -0.47, 0.33, -1.45, PI + 0.4, 0.008 * Math.sin(t * 0.9)); hang(5, 0.52, 0.35, -1.40, PI - 0.5, 0.008 * Math.sin(t)); }; },
    chest() { board(box, 1.5, 0.8, 0, 0.42, -1.24); for (const s of [-1, 1]) board(box, 1.1, 0.8, s * 0.56, 0.42, -0.70, 0, PI / 2); board(box, 1.5, 1.1, 0, 0.10, -0.70, PI / 2); board(box, 1.5, 0.72, 0, 0.42, -0.17); board(box, 2.6, 1.0, 0, 0.79, 0.34, PI / 2, 0, wood.rim); for (const s of [-1, 1]) board(box, 0.07, 1.14, s * 0.59, 0.80, -0.70, PI / 2, 0, wood.rim); board(box, 1.25, 0.07, 0, 0.80, -1.26, PI / 2, 0, wood.rim);
      const lid = new THREE.Group(); lid.position.set(0, 0.83, -1.27); cover.add(lid); board(lid, 1.26, 1.12, 0, 0, 0.56, PI / 2, 0, wood.rim, 0.04);
      return (k, t) => { lid.rotation.x = -1.72 * ss(0, 1, k); heap(t); }; },
    judge() { board(box, 4, 3.6, 0, 0, -1.4, PI / 2); board(box, 4, 1.6, 0, 1.13, -1.2, PI / 2); board(box, 4, 1.4, 0, 0.5, -2.1); for (const s of [-1, 1]) for (const z of [-0.62, -1.8]) board(box, 0.08, 1.2, s * 0.72, 0.55, z, 0, 0, wood.rim, 0.08);
      const g = new THREE.PlaneGeometry(3.4, 1.3, 120, 24); g.translate(0, -0.65, 0); const p = g.getAttribute('position'), m = robes[0] && robes[0].A.M.robe, r = m && new THREE.ShaderMaterial({ defines: { ...m.defines }, vertexShader: m.vertexShader, fragmentShader: m.fragmentShader, side: THREE.DoubleSide, uniforms: { ...m.uniforms, uSize: { value: new THREE.Vector2(3.4, 1.3) }, tDetail: { value: who.A.M.under.uniforms.tDetail.value }, tWear: { value: who.A.M.under.uniforms.tWear.value }, uColor: { value: new THREE.Color('#260d0c') }, uTrim: { value: new THREE.Color('#3a2a18') } } }), c = new THREE.Mesh(g, r || wood.dark), x0 = p.array.slice(); cover.add(c); c.position.set(0, 1.08, -0.46);
      return (k, t) => { const e = ss(0, 1, k); for (let i = 0; i < p.count; i++) { const x = x0[i * 3], v = -x0[i * 3 + 1] / 1.3, pull = Math.exp(-x * x * 2.2) * e; p.setX(i, x * (1 - 0.12 * pull * v)); p.setY(i, -v * 1.3 * (1 - 0.80 * pull)); p.setZ(i, (0.030 * Math.sin(x * 17 + 2 * Math.sin(x * 5)) + 0.012 * Math.sin(x * 41)) * (0.35 + v) - 0.16 * Math.sin(PI * v) * pull + 0.008 * Math.sin(t * 2 + x * 3) * v); } p.needsUpdate = true; g.computeVertexNormals(); }; },
    cupboard() { board(box, 1.3, 1.4, 0, 0.95, -1.25); for (const s of [-1, 1]) board(box, 0.85, 1.4, s * 0.55, 0.95, -0.85, 0, PI / 2); board(box, 1.3, 0.85, 0, 0.42, -0.85, PI / 2); board(box, 1.3, 0.85, 0, 1.50, -0.85, PI / 2); for (const s of [-1, 1]) board(box, 1.2, 2.4, s * 1.16, 0.95, -0.44, 0, 0, wood.rim); board(box, 1.3, 0.8, 0, 1.86, -0.44, 0, 0, wood.rim); board(box, 1.3, 0.8, 0, 0.03, -0.44, 0, 0, wood.rim);
      const doors = [-1, 1].map(s => { const d = new THREE.Group(); d.position.set(s * 0.56, 0.95, -0.42); cover.add(d); board(d, 0.55, 1.08, -s * 0.28, 0, 0, 0, 0, wood.rim); return d; });
      return k => { doors.forEach((d, i) => { d.rotation.y = (i ? 1 : -1) * 1.9 * ss(i * 0.12, 0.88 + i * 0.12, k); }); }; },
    /* a hole in the wall of a real room: only its rim is ours */
    hole() { const m = new THREE.MeshBasicMaterial({ color: '#030201', depthTest: false }), r = new THREE.MeshBasicMaterial({ color: '#150c07', depthTest: false }), a = new THREE.Mesh(new THREE.RingGeometry(0.052, 3, 48, 1), m), b = new THREE.Mesh(new THREE.RingGeometry(0.049, 0.054, 48, 1), r), c = new THREE.Mesh(new THREE.CircleGeometry(0.06, 32), m); a.renderOrder = b.renderOrder = c.renderOrder = 9; cover.add(a, b, c); c.visible = false; cover.lid = c;
      return k => { cover.position.copy(eye).add(V(0, 0, -lerp(0.26, 0.105, ss(0, 1, k))).applyQuaternion(look)); cover.quaternion.copy(look); }; }
  };
  /* old costumes at the bottom of the chest */
  const heap = t => { [[2, -0.30, 0.16, 0.30, 0.30], [3, 0.34, 0.15, 0.25, -0.35], [4, 0.0, 0.10, 0.45, 0.05]].forEach(([i, x, y, z, a]) => { const r = robes[i]; if (!r) return; r.g.visible = true; r.g.position.set(x, y, z); r.g.rotation.set(-PI / 2 + 0.05, 0, a); r.g.scale.set(1, 1, 0.55); }); };
  /* the figure. at: 'far', 'near' (in this kind of closet), or 'face': right before your eyes, whatever way you look. o: { nod, roll, turn, wail, tear, back } */
  const show = (at, o = {}) => {
    if (!who) return; const { g, A } = who; g.visible = !!at; if (!at) return; A.turn(o.turn || 0, o.nod || 0); A.body.at.head.rotation.z = o.roll || 0; A.strain(o.wail || 0, o.tear || 0); g.scale.set(1, 1, 1);
    if (at === 'face') { q1.setFromEuler(new THREE.Euler(0, PI, 0)); g.quaternion.copy(look).multiply(q1); g.position.copy(eye).add(V(o.x || 0, -1.545 + (o.y || 0), -(o.d || 0.5)).applyQuaternion(look)); return; }
    const b = o.back ? PI : 0, near = at === 'near'; if (type === 'robes') { g.position.set(near ? 0.05 : 0.06, 0.02, near ? -0.92 : -1.42); g.rotation.set(0, PI + b + (o.a || 0), 0); }
    else if (type === 'chest') { g.position.set(0.02, 0.36 + 0, 0.55); g.rotation.set(0, 0, 0); q1.setFromEuler(new THREE.Euler(-PI / 2 + (near ? 0.13 : 0.02), 0, 0)); q2.setFromEuler(new THREE.Euler(0, PI + b, 0)); g.quaternion.copy(q1).multiply(q2); }
    else if (type === 'judge') { q1.setFromEuler(new THREE.Euler(0, 0, PI / 2)); q2.setFromEuler(new THREE.Euler(0, PI + b, 0)); g.quaternion.copy(q1).multiply(q2); g.position.set(1.42, near ? 0.36 : 0.24, near ? -1.02 : -1.50); }
    else { g.position.set(0.03, near ? -0.50 : -0.62, near ? -0.84 : -1.02); g.rotation.set(0, PI + b + (o.a || 0), 0); }
  };
  /* what happens. s: seconds after the cover has moved aside, light: how bright the lantern is */
  const KINDS = {
    nothing: () => 1.7,
    /* it stands with its back to you, and begins to turn its head */
    back(s) { const out = ss(2.35, 2.6, s); show(s < 2.7 ? 'far' : '', { back: true, nod: 0.12, turn: -0.95 * ss(1.35, 2.5, s), roll: 0.10 * ss(1.35, 2.5, s) }); return (1.45 + 0.08 * wob(s * 0.3, 1)) * (1 - out); },
    /* it is there. Your light goes down for a moment, and it is not */
    gone(s) { const dip = ss(1.15, 1.45, s) * (1 - ss(1.75, 2.0, s)); show(s < 1.6 ? 'far' : '', { nod: 0.22, roll: 0.20 }); return 1.0 * (1 - 0.985 * dip); },
    /* the same, but it is not gone */
    who(s) { const d1 = ss(0.85, 1.05, s) * (1 - ss(1.20, 1.40, s)), d2 = ss(1.80, 1.95, s), up = s >= HIT.who; if (up) show('face', face(s - HIT.who)); else if (s < 1.12) show('far', { nod: 0.42, roll: -0.12 }); else show('near', { nod: -0.05, roll: 0.42 * ss(1.35, 1.8, s) }); return up ? -1 : 0.92 * (1 - 0.98 * d1) * (1 - d2); },
    behind: s => 1.7 - 1.7 * ss(1.25, 1.5, s), splinters: () => 1.3
  };
  const face = t => ({ d: 0.50 - 0.07 * ss(0, 0.5, t), x: 0.004 * wob(t, 1), y: 0.004 * wob(t, 2), wail: ss(0, 0.22, t), tear: 0.8 * clamp((t - 0.15) / 0.6, 0, 1), roll: 0.22 * (1 - ss(0, 0.3, t)) + 0.02 * wob(t, 3), nod: 0.04 });
  function open(t, k, o = {}) {
    type = SETS[t] ? t : 'chest'; kind = KINDS[k] || type === 'hole' ? k : 'nothing'; room = o.room || null; for (const g of [box, cover, held]) { g.traverse(m => { if (m.isMesh) m.geometry.dispose(); }); g.clear(); g.position.set(0, 0, 0); g.quaternion.identity(); g.scale.set(1, 1, 1); } for (const r of robes) { r.g.visible = false; r.g.scale.set(1, 1, 1); } if (who) who.g.visible = false; night.visible = type !== 'hole'; set.position.copy(type === 'hole' ? V(0, 0, 0) : AT);
    shut = wood || type === 'hole' ? SETS[type]() : () => {}; if (dim === null) dim = LIGHT.dim.value; const thing = things && things(k, held, o); step = KINDS[k] || (() => 1.2);
    if (held.children.length) { const p = { robes: [0, 1.36, -0.78, 0], chest: [0, 0.34, -0.74, -0.9], judge: [0, 0.10, -0.95, -0.35], cupboard: [0, 0.62, -0.78, -0.2] }[type] || [0, 0, 0, 0]; held.position.set(p[0], p[1], p[2]); held.rotation.x = p[3]; } step.thing = thing; self.thing = thing;
  }
  /* what looks back through the hole in the wall. room: { x, y, z, yaw } the hole, seen from this side; floor: of the room behind it */
  const hole = s => { const r = room, f = V(-Math.sin(-r.yaw), 0, -Math.cos(r.yaw)), put = (d, side, o) => { const { g, A } = who; g.visible = true; A.turn(o.turn || 0, o.nod || 0); A.body.at.head.rotation.z = o.roll || 0; A.strain(o.wail || 0, o.tear || 0); g.position.copy(eye).addScaledVector(f, d).add(V(f.z * -side, 0, f.x * side)); g.position.y = o.y ?? r.floor; g.rotation.set(0, -r.yaw + PI, 0); };
    const lid = cover.lid, l = LIGHT.lamp.value[1], p = V(0, 0.25, 0).add(eye).addScaledVector(f, 2.3), lamp = w => l.set(p.x, p.y, p.z, w); lid.visible = false; lamp(0); if (!who) return 0; who.g.visible = false; if (kind === 'far') { const dip = ss(1.5, 1.7, s) * (1 - ss(1.95, 2.15, s)); lamp(0.9 * (1 - dip) * (1 + 0.06 * wob(s * 0.4, 1))); if (s < 1.8) put(3.4, 0.25, { nod: 0.2, roll: 0.15 }); return 1 - dip; }
    if (s < 1.15) { lamp(0.9); put(3.4, 0.25, { nod: 0.2, roll: 0.15 }); } else if (s < HIT.eye) lid.visible = true; else { const t = s - HIT.eye, o = face(t); put(0.50 - 0.08 * ss(0, 0.3, t), 0.004 * wob(t, 1), { ...o, y: eye.y - 1.545 }); return -1; } return 1; };
  const self = { sc, open, ready, get kind() { return kind; }, get type() { return type; }, hit: k => HIT[k] || 0, length: k => LENGTH[k] || 2.4, thing: null,
    /* the view this closet wants, in degrees upright: the page gives it to the house and takes it back */
    fov: aspect => (aspect > 1 ? 52 : EYES[type][2]),
    close() { if (dim !== null) { LIGHT.dim.value = dim; dim = null; } if (who) who.g.visible = false; },
    /* draw everything once into a tiny picture nobody sees, so that the first look into a closet does not stand still */
    warm(renderer) {
      if (!who || dim !== null) return; const cam = new THREE.PerspectiveCamera(80, 0.5, 0.05, 20), to = new THREE.WebGLRenderTarget(8, 8), was = renderer.getRenderTarget(); cam.layers.enableAll();
      for (const [t, s] of [['robes', 0.3], ['judge', 1.5], ['chest', 1.5]]) { open(t, 'who'); self.step(cam, s, 0); renderer.setRenderTarget(to); renderer.render(sc, cam); } renderer.setRenderTarget(was); to.dispose(); self.close();
    },
    /* cam: the camera, already in its place for this picture; s: seconds since it began, the first 1.1 s are the cover */
    step(cam, s, t) {
      const k = clamp((s - 0.25) / 0.85, 0, 1), u = Math.max(0, s - 1.1), lean = ss(0.2, 1.6, s), [h, pitch] = EYES[type], up = u >= HIT.who && kind === 'who', j = up ? 0.012 * Math.exp(-(u - HIT.who) * 2) : 0; if (type !== 'hole') LIGHT.dim.value = dim * 0.10;
      if (type === 'hole') { const r = room; eye.set(r.x, r.y, r.z); eul.set(0.01 * Math.sin(t), -r.yaw, 0.008 * Math.sin(t * 0.8)); look.setFromEuler(eul); }
      else { eul.set(pitch + 0.012 * Math.sin(t * 1.1) + j * wob(t, 4), 0.014 * Math.sin(t * 0.8) + j * wob(t, 5), 0.010 * Math.sin(t * 0.7)); look.setFromEuler(eul); eye.set(0, h + 0.008 * Math.sin(t * 1.6) - (type === 'chest' ? 0.12 * lean : 0), (type === 'chest' ? -0.36 : 0.10) - (type === 'chest' ? 0.08 : 0.16) * lean); }
      shut(k, t); const lit = type === 'hole' ? hole(u) : step(u); if (self.thing && self.thing.step) self.thing.step(u);
      cam.position.copy(eye).add(set.position); cam.quaternion.copy(look); cam.updateMatrixWorld(true); sc.updateMatrixWorld(true);
      const f = 0.94 + 0.05 * Math.sin(t * 8.3) + 0.03 * Math.sin(t * 14.9), l = LIGHT.lamp.value[0], at = lit < 0 ? V(0.10, -0.40, -0.12) : type === 'chest' ? V(0.26, -0.12, -0.22) : V(0.27, -0.30, -0.26), p = at.applyQuaternion(look).add(cam.position); l.set(p.x, p.y, p.z, lit < 0 ? 0.62 * (1 + 0.15 * wob(t, 6)) : (type === 'hole' ? 0.02 : 0.80 * f * lit));
    } };
  return self;
}
