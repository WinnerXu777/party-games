// Builds Quarter 7: Harbour Basin (河港码头, 58 x 49 m) with dual LOD (near / far) split into fast spatial chunks.
import * as THREE from 'three';
import { collect, forget, tileShapes, openness } from '../canal-street/kit.js';
import * as L from './landmarks.js';
import { M, shape, plan, shade, phone, rich } from './look.js';

const kinds = tileShapes();
const FLAT = new Set(['mud', 'ao', 'net']);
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
    o.receiveShadow = k !== 'ao';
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

  part('basinQuays', [-30, -28, 30, 28], 701, () => L.harbourBasinAndQuays());
  part('fleetEast', [1, -18, 14, 5], 702, () => L.mooredFleetPart([0, 1, 2, 3]));
  part('fleetWest', [-14, -18, 2, 17], 703, () => L.mooredFleetPart([4, 5, 6, 7]));
  part('gangplanks', [-15, -20, 15, 8], 704, () => L.gangplanksAndMoorings());
  part('grainWarehouse', [15, -11, 26, 11], 705, () => L.grainWarehouse());
  part('westShedsProps', [-26, -24, -13, 18], 706, () => L.westShedsAndQuayProps());
  part('townBackdrop', [-44, -42, 44, 40], 707, () => L.perimeterTownBackdrop(), { back: true });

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

let reach = phone ? 16 : rich ? 34 : 24;
export const setReach = r => { reach = r; };
export const getReach = () => reach;

export function choose(x, y, z) {
  for (const p of parts) {
    if (!p.near) continue;
    const [a, b, c, d] = p.box;
    const e = Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d), Math.max(0, z - 14));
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
