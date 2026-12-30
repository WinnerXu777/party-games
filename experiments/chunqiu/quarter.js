// Dual-LOD chunk assembler for Spring & Autumn Wu-Yue River Town (春秋 · 吴越水城, ~500 BCE).
import * as THREE from 'three';
import { collect, forget, tileShapes, openness } from '../canal-street/kit.js';
import {
  riverAndCauseway, palisadeAndGates, highTerraceAndCourt,
  ganlanStiltVillage, bronzeFoundryAndBoatyard, perimeterClosure
} from './landmarks.js';
import { INTERIORS } from './interiors.js';
import { M, shape, plan, shade, phone, rich } from './look.js';

const kinds = tileShapes();
const FLAT = new Set(['mud', 'ao', 'earthRoad']);
export const parts = [];
export const facts = { ms: 0, interiorsBuilt: 0 };

// Proximity-loaded building interiors (built ONLY when player walks near, hidden when far!)
const interiorPool = INTERIORS.map(spec => ({ ...spec, built: false, group: null }));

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
    { name: 'river',     box: [-50, -50, 50, -20], seed: 101, make: riverAndCauseway },
    { name: 'palisade',  box: [-56, -22, 56, -12], seed: 201, make: palisadeAndGates },
    { name: 'terrace',   box: [-18, -12, 16, 32],  seed: 301, make: highTerraceAndCourt },
    { name: 'stilt',     box: [-48, -12, -14, 20], seed: 401, make: ganlanStiltVillage },
    { name: 'foundry',   box: [8, -14, 48, 22],    seed: 501, make: bronzeFoundryAndBoatyard },
    { name: 'perimeter', box: [-120, -100, 120, 110], seed: 601, make: perimeterClosure, back: true }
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

let reach = phone ? 15 : rich ? 24 : 18;
export const setReach = r => { reach = r; };
export const getReach = () => reach;

const LOAD_DIST = phone ? 13.5 : 20.0;
const DRAW_DIST = phone ? 11.5 : 17.5;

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
  // Lazy proximity load & draw for building interiors (zero wasted tris when far away!)
  let newlyBuilt = false;
  for (const item of interiorPool) {
    const [cx, cy, cz] = item.center;
    const dist = Math.hypot(x - cx, y - cy, (z - cz) * 0.6);
    if (!item.built && dist < LOAD_DIST) {
      item.group = group(collect(true, item.seed, item.make));
      plan.add(item.group);
      item.built = true;
      facts.interiorsBuilt++;
      newlyBuilt = true;
    }
    if (item.group) {
      item.group.visible = dist < DRAW_DIST;
    }
  }
  if (newlyBuilt) shade();
}

export const onlyFar = on => {
  for (const p of parts) {
    if (p.near) {
      p.near.visible = !on && p.close;
      p.far.visible = on || !p.close;
    }
  }
};
