// Builds Quarter 9: Graveyard (坟地 — outside the East Gate, 32 x 36 m) with dual LOD (near / far).
import * as THREE from 'three';
import { collect, forget, tileShapes, openness, within } from '../canal-street/kit.js';
import { bambooClump } from '../temple-quarter/temple-kit.js';
import * as L from './landmarks.js';
import { M, shape, plan, shade, phone, rich } from './look.js';

const kinds = tileShapes();
const FLAT = new Set(['earthGround', 'ash', 'ember', 'ao', 'whitePaper']);
export const parts = [], facts = { ms: 0 };

function group(made) {
  const g = new THREE.Group();
  g.tri = 0;
  for (const [k, m] of Object.entries(made.shapes)) {
    if (!m.f.length) continue;
    const mat = M[k];
    if (!mat) continue;
    const o = new THREE.Mesh(shape(m), mat);
    o.castShadow = !FLAT.has(k);
    o.receiveShadow = k !== 'ember' && k !== 'ao';
    if (k === 'ao') o.renderOrder = 2;
    o.name = k;
    g.add(o);
    g.tri += m.f.length / 3;
  }
  for (const [k, list] of Object.entries(made.tiles)) {
    if (!list.length) continue;
    const s = shape(kinds[k]);
    const o = new THREE.InstancedMesh(s, M.tile, list.length);
    const own = new Uint8Array(list.length * 4), x = new THREE.Matrix4();
    list.forEach(({ m, c, n }, i) => {
      x.set(m[0], m[3], m[6], m[9], m[1], m[4], m[7], m[10], m[2], m[5], m[8], m[11], 0, 0, 0, 1);
      o.setMatrixAt(i, x);
      own.set([c[0] * 160, c[1] * 160, c[2] * 160, openness([m[9], m[10], m[11] + 0.04], n) * 255].map(v => Math.min(255, v)), i * 4);
    });
    s.setAttribute('own', new THREE.InstancedBufferAttribute(own, 4, true));
    o.castShadow = o.receiveShadow = true;
    o.computeBoundingSphere();
    g.add(o);
    g.tri += kinds[k].f.length / 3 * list.length;
  }
  return g;
}

const drop = g => {
  if (!g) return;
  plan.remove(g);
  g.traverse(o => { o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); });
};

function build(p) {
  drop(p.near); drop(p.far);
  p.far = group(collect(false, p.seed, p.make));
  p.near = p.back ? null : group(collect(true, p.seed, p.make));
  plan.add(p.far);
  if (p.near) { plan.add(p.near); p.near.visible = false; }
}

function list() {
  const out = [];
  const part = (name, box, seed, make, more = {}) => out.push({ name, box, seed, make, ...more });

  // 1. Sculpted hillside terrain & 1.4 m winding stone ring path
  part('terrain', [-24, -26, 24, 24], 301, () => L.hillsideTerrain());
  part('path', [-16, -24, 16, 20], 302, () => L.ringFlagstonePath());

  // 2. Canon Graveyard Landmarks (#56-#60)
  part('gateway', [-4, -19, 4, -15], 303, () => L.stoneGateway());
  part('sweptGrave', [-3, -4, 3, 2], 304, () => L.sweptNamelessGrave());
  part('richTomb', [4, 6, 14, 16], 305, () => L.richHorseshoeTomb());
  part('keeperHut', [-14, 6, -4, 15], 306, () => L.keeperHut());
  part('brokenWall', [-17, -18, 17, 18], 307, () => L.brokenPerimeterWall());
  part('mounds', [-16, -16, 16, 22], 308, () => L.graveyardMoundsField());

  // 3. Two Hero Wind-Bent Mountain Pines (#56, #57) framing the graveyard ring with white mourning paper strips
  part('pineW', [-11, -3, -2, 7], 311, () => L.bentPine(-6.8, 2.2, { high: 8.8, leanAngle: -0.45, leanDist: 2.8, seed: 41, ribbons: true }));
  part('pineE', [2, -7, 11, 2], 312, () => L.bentPine(6.6, -2.6, { high: 8.2, leanAngle: 2.55, leanDist: 2.4, seed: 59, ribbons: true }));

  // 4. Perimeter Wooded Hillside Pines & Wild Bamboo Copses (360° horizon closure on north, east & south hills)
  part('hillTreesN', [-22, 18, 26, 36], 320, () => {
    L.bentPine(-14.5, 22.0, { high: 8.5, leanAngle: -0.3, leanDist: 1.8, seed: 71, ribbons: false });
    L.bentPine(-5.8, 25.5, { high: 9.2, leanAngle: 0.4, leanDist: 1.6, seed: 72, ribbons: false });
    L.bentPine(6.5, 24.8, { high: 8.8, leanAngle: 2.6, leanDist: 1.9, seed: 73, ribbons: false });
    L.bentPine(16.8, 21.5, { high: 8.2, leanAngle: 2.9, leanDist: 2.0, seed: 74, ribbons: false });
    for (const [bx, by, sd] of [[-17.5, 16.5, 11], [17.5, 15.0, 12], [18.2, 4.5, 13], [18.5, -7.5, 14]]) {
      within([bx, by, L.hillZ(bx, by) - 0.08], {}, () => bambooClump(5.4, sd));
    }
  }, { back: true });

  part('hillTreesE', [18, -22, 34, 18], 321, () => {
    L.bentPine(21.5, 11.0, { high: 8.6, leanAngle: 2.8, leanDist: 2.0, seed: 81, ribbons: false });
    L.bentPine(22.5, -2.5, { high: 9.0, leanAngle: 2.4, leanDist: 2.2, seed: 82, ribbons: false });
    L.bentPine(20.5, -14.5, { high: 8.0, leanAngle: 2.2, leanDist: 1.8, seed: 83, ribbons: false });
    L.bentPine(-14.5, -22.5, { high: 7.8, leanAngle: 0.6, leanDist: 1.7, seed: 84, ribbons: false });
    L.bentPine(11.5, -23.5, { high: 8.2, leanAngle: 2.1, leanDist: 1.9, seed: 85, ribbons: false });
  }, { back: true });

  // 5. Monumental East City Wall & Two-Storey East Gate Tower looming on the western skyline!
  part('cityWall', [-34, -58, -22, 58], 330, () => L.eastCityWallBackdrop(), { back: true });

  return out;
}

export async function make(tell, pause) {
  const t0 = performance.now();
  const all = list();
  forget();
  for (const p of all) collect(false, p.seed, p.make);
  for (const [i, p] of all.entries()) {
    const old = parts.find(q => q.name === p.name);
    if (old) { drop(old.near); drop(old.far); parts.splice(parts.indexOf(old), 1); }
    build(p);
    parts.push(p);
    tell?.(i + 1, all.length);
    await pause?.();
  }
  facts.ms = performance.now() - t0;
  shade();
}

let reach = phone ? 18 : rich ? 50 : 30;
export const setReach = r => { reach = r; };
export const getReach = () => reach;

export function choose(x, y, z) {
  for (const p of parts) {
    if (!p.near) continue;
    const [a, b, c, d] = p.box;
    const e = Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d), Math.max(0, z - 12));
    const was = p.close;
    p.close = e < reach + (was ? 2.0 : 0);
    p.near.visible = p.close;
    p.far.visible = !p.close;
  }
}

export const onlyFar = on => {
  for (const p of parts) {
    if (!p.near) continue;
    p.near.visible = !on && p.close;
    p.far.visible = on || !p.close;
  }
};
