// Chunked dual-LOD scene assembler for Old Town Streets (城中街巷).
// Builds compact ~20x20 m blocks in near + far LODs so the full 150x112 m multi-street town stays fast,
// and supports live procedural regeneration of all ordinary streets via another(seed)!
import * as THREE from 'three';
import { collect, forget, tileShapes, openness } from '../canal-street/kit.js';
import { buildTownParts, WATER } from './landmarks.js';
import { M, shape, plan, shade, phone, rich } from './look.js';

const kinds = tileShapes();
const FLAT = new Set(['mud', 'ao', 'dye']);
export const parts = [];
export const facts = { ms: 0, seed: 0 };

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
      own.set(
        [c[0] * 160, c[1] * 160, c[2] * 160, openness([m[9], m[10], m[11] + 0.04], n) * 255].map(v => Math.min(255, v)),
        i * 4
      );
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
  g.traverse(o => {
    o.geometry?.dispose();
    if (o.isInstancedMesh) o.dispose();
  });
};

function build(p) {
  drop(p.near);
  drop(p.far);
  p.far = group(collect(false, p.seed, p.make));
  p.near = p.back ? null : group(collect(true, p.seed, p.make));
  plan.add(p.far);
  if (p.near) {
    plan.add(p.near);
    p.near.visible = false;
  }
  if (p.at) {
    for (const g of [p.near, p.far]) g?.position.set(...p.at);
  }
}

export async function make(tell, pause, townSeed = 0) {
  const t0 = performance.now();
  facts.seed = townSeed;
  const all = buildTownParts(townSeed);
  forget();
  for (const p of all) collect(false, p.seed, p.make);
  for (const [i, p] of all.entries()) {
    const old = parts.find(q => q.name === p.name);
    if (old) {
      drop(old.near);
      drop(old.far);
      parts.splice(parts.indexOf(old), 1);
    }
    build(p);
    parts.push(p);
    tell?.(i + 1, all.length);
    await pause?.();
  }
  facts.ms = performance.now() - t0;
  shade();
}

/**
 * Live procedural street regenerator ("New street" button):
 * Re-rolls all ordinary street rows (Avenue, Canal Waterfront, Craftsman Row) for a brand-new city seed
 * while keeping the Stone Archway, Canal Bridges, Corner Shops, Gentry Gatehouses, and Bridge-Houses anchored!
 */
export async function another(townSeed, pause) {
  facts.seed = townSeed;
  const all = buildTownParts(townSeed);
  forget();
  for (const p of all) if (!p.back) collect(false, p.seed, p.make);
  for (const p of all) {
    if (!p.street) continue;
    const idx = parts.findIndex(q => q.name === p.name);
    if (idx < 0) continue;
    drop(parts[idx].near);
    drop(parts[idx].far);
    build(p);
    parts[idx] = p;
    await pause?.();
  }
  shade();
}

// Compact near-LOD radius keeps active triangles ~2.5-3.8M & smooth FPS across 55+ buildings!
let reach = phone ? 12 : rich ? 21 : 16;
export const setReach = r => { reach = r; };
export const getReach = () => reach;

export function choose(x, y, z, t) {
  for (const p of parts) {
    if (p.near) {
      const [a, b, c, d] = p.box;
      const e = Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d), Math.max(0, z - 10));
      const was = p.close;
      p.close = e < reach + (was ? 1.8 : 0);
      p.near.visible = p.close;
      p.far.visible = !p.close;
    }
    if (p.at) {
      for (const g of [p.near, p.far]) {
        if (!g) continue;
        g.position.z = WATER + 0.018 * Math.sin(t * 0.9 + p.bob * 2.1);
        g.rotation.x = 0.012 * Math.sin(t * 0.72 + p.bob * 1.4);
      }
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
