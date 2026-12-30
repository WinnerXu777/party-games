// Dual-LOD chunk assembler for Six Dynasties River Town (六朝古城 · ~450 CE).
import * as THREE from 'three';
import { collect, forget, tileShapes, openness } from '../canal-street/kit.js';
import {
  riverAndWharf, gateAndWall, avenueAndWards,
  pagodaMonastery, walledMarket, bambooVilla, perimeterClosure
} from './landmarks.js';
import { M, shape, plan, shade, phone, rich } from './look.js';

const kinds = tileShapes();
const FLAT = new Set(['mud', 'ao', 'earthRoad']);
export const parts = [];
export const facts = { ms: 0 };

function group(made) {
  const g = new THREE.Group();
  g.tri = 0;
  for (const [k, m] of Object.entries(made.shapes)) {
    if (!m.f.length || !M[k]) continue;
    const o = new THREE.Mesh(shape(m), M[k]);
    o.castShadow = !FLAT.has(k);
    o.receiveShadow = k !== 'ao';
    o.name = k;
    g.add(o);
    g.tri += m.f.length / 3;
  }
  for (const [k, list] of Object.entries(made.tiles)) {
    if (!list.length) continue;
    const s = shape(kinds[k]);
    const o = new THREE.InstancedMesh(s, M.tile, list.length);
    const own = new Uint8Array(list.length * 4);
    const x = new THREE.Matrix4();
    list.forEach(({ m, c, n }, i) => {
      x.set(m[0], m[3], m[6], m[9], m[1], m[4], m[7], m[10], m[2], m[5], m[8], m[11], 0, 0, 0, 1);
      o.setMatrixAt(i, x);
      own.set([c[0] * 160, c[1] * 160, c[2] * 160, openness([m[9], m[10], m[11] + 0.04], n) * 255].map(v => Math.min(255, v)), i * 4);
    });
    s.setAttribute('own', new THREE.InstancedBufferAttribute(own, 4, true));
    o.castShadow = o.receiveShadow = true;
    o.computeBoundingSphere();
    g.add(o);
    g.tri += (kinds[k].f.length / 3) * list.length;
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
  return [
    { name: 'wharf',     box: [-46, -50, 46, -20], seed: 101, make: riverAndWharf },
    { name: 'gate',      box: [-58, -24, 58, -12], seed: 201, make: gateAndWall },
    { name: 'avenue',    box: [-9, -13, 9, 25],    seed: 301, make: avenueAndWards },
    { name: 'pagoda',    box: [8, -12, 46, 23],    seed: 401, make: pagodaMonastery },
    { name: 'market',    box: [-25, 24, 25, 50],   seed: 501, make: walledMarket },
    { name: 'villa',     box: [-52, -12, -8, 23],  seed: 601, make: bambooVilla },
    { name: 'perimeter', box: [-120, -100, 120, 110], seed: 701, make: perimeterClosure, back: true }
  ];
}

export async function make(tell, pause) {
  const t0 = performance.now(), all = list();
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

let reach = phone ? 15 : rich ? 22 : 18;
export const setReach = r => { reach = r; };
export const getReach = () => reach;

export function choose(x, y, z) {
  for (const p of parts) {
    if (p.near) {
      const [a, b, c, d] = p.box;
      const e = Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d), Math.max(0, z - 12));
      const was = p.close;
      p.close = e < reach + (was ? 2.0 : 0);
      p.near.visible = p.close;
      p.far.visible = !p.close;
    }
  }
}

export const onlyFar = on => {
  for (const p of parts) {
    if (p.near) {
      p.near.visible = !on && p.close;
      p.far.visible = on || !p.close;
    }
  }
};
