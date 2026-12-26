// The trapdoor in the middle of the stage, as it lies there once it is loose: boards, a ring, and the carpet pushed aside. What is below it is a room of its own (web/cellar), which is never seen from up here.
import * as THREE from 'three';
import { canvas } from './props.js';
import { cloth } from './cast.js';

const rnd = seed => { let a = seed >>> 0; return (x, y) => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return x + (y - x) * (((t ^ t >>> 14) >>> 0) / 4294967296); }; };
const boards = () => canvas(256, 512, (c, W, H) => {
  const r = rnd(5), n = 5; c.fillStyle = '#120b07'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < n; i++) { const x = 8 + i * (W - 16) / n, w = (W - 16) / n - 4; c.fillStyle = ['#5d4128', '#523821', '#654730', '#4c331f', '#5a3e26'][i]; c.fillRect(x, 8, w, H - 16); for (let k = 0; k < 46; k++) { c.strokeStyle = `rgba(${r(0, 1) < 0.5 ? '20,10,4' : '150,112,70'},${r(0.05, 0.22)})`; c.lineWidth = r(0.6, 2.2); const q = x + r(1, w - 1); c.beginPath(); c.moveTo(q, 8); c.bezierCurveTo(q + r(-5, 5), H * 0.3, q + r(-5, 5), H * 0.7, q + r(-3, 3), H - 8); c.stroke(); } for (const y of [40, H - 40]) { c.fillStyle = '#1c1512'; c.beginPath(); c.arc(x + w / 2, y + r(-5, 5), 3.6, 0, 7); c.fill(); } }
});
/* at: [x, y] of its middle; z: how high the floor is there */
export function createHatch([x, y], z) {
  const sc = new THREE.Scene(), g = new THREE.Group(); g.position.set(x, z + 0.004, -y); sc.add(g); const add = (geo, m, px, py, pz) => { const q = new THREE.Mesh(geo, m); q.position.set(px, py, pz); q.frustumCulled = false; g.add(q); return q; };
  const wood = cloth('#fff', { map: boards() }), iron = cloth('#2b2623'), rug = cloth('#6e1512', { folds: 0.3 }), dark = cloth('#0c0705');
  add(new THREE.BoxGeometry(1.0, 0.012, 1.82), dark, 0, 0.004, 0); const lid = add(new THREE.PlaneGeometry(0.9, 1.72), wood, 0, 0.03, 0); lid.rotation.set(-Math.PI / 2 + 0.012, 0, 0); add(new THREE.BoxGeometry(0.9, 0.018, 1.72), dark, 0, 0.012, 0);      // not quite shut
  const ring = add(new THREE.TorusGeometry(0.06, 0.009, 8, 22), iron, 0, 0.042, 0.62); ring.rotation.x = -Math.PI / 2 + 0.2; for (const s of [-0.28, 0.28]) add(new THREE.BoxGeometry(0.06, 0.012, 0.24), iron, s, 0.038, -0.7);
  const roll = add(new THREE.CylinderGeometry(0.055, 0.06, 1.9, 14), rug, 0.62, 0.05, 0.02); roll.rotation.set(Math.PI / 2, 0, 0.04);
  return { sc };
}
