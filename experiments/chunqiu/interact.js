// Interactive hinged doors (11 buildings) & opening discovery chests (5 hidden treasures)
// for Spring & Autumn Wu-Yue River Town (~500 BCE).
// Uses merged vertex-colored BufferGeometries (1 draw call per door leaf, 1 per chest base, 1 per lid!)
// for silky-smooth 30+ fps on iPhone and desktop.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DOORS, CHESTS } from './interiors.js';

export const interactGroup = new THREE.Group();
const doorObjs = [];
const chestObjs = [];

const sharedMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0.12 });
const bronzeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.36, metalness: 0.80 });

function coloredGeo(geo, hex, tx = 0, ty = 0, tz = 0, rx = 0, ry = 0, rz = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (rx) g.rotateX(rx);
  if (ry) g.rotateY(ry);
  if (rz) g.rotateZ(rz);
  if (tx || ty || tz) g.translate(tx, ty, tz);
  const c = new THREE.Color(hex);
  const n = g.attributes.position.count;
  const cols = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g;
}

function makeDoorMesh(d) {
  const pivot = new THREE.Group();
  pivot.position.set(...d.hinge);
  pivot.rotation.z = d.closedYaw;

  const woodCol = d.style === 'lacquer' ? 0x6e2018 : d.style === 'bamboo' ? 0x7e6644 : 0x563f2a;
  const trimCol = d.style === 'lacquer' ? 0x1a1514 : 0x3b2a1c;
  const parts = [
    coloredGeo(new THREE.BoxGeometry(d.w, 0.075, d.h), woodCol, d.w / 2, 0, d.h / 2)
  ];
  for (const fz of [0.22, 0.50, 0.78]) {
    parts.push(coloredGeo(new THREE.BoxGeometry(d.w * 0.94, 0.105, 0.09), trimCol, d.w / 2, 0, d.h * fz));
  }
  if (d.style === 'bamboo') {
    for (let i = 1; i <= 5; i++) {
      parts.push(coloredGeo(new THREE.BoxGeometry(0.035, 0.09, d.h * 0.92), trimCol, (d.w * i) / 6, 0, d.h / 2));
    }
  }
  // Single merged wood mesh + single merged bronze pull-ring mesh!
  const woodMesh = new THREE.Mesh(mergeGeometries(parts, false), sharedMat);
  woodMesh.castShadow = true; woodMesh.receiveShadow = true;
  pivot.add(woodMesh);

  const rings = [
    coloredGeo(new THREE.TorusGeometry(0.055, 0.014, 6, 10), 0xb89648, d.w * 0.82, -0.06, d.h * 0.48, Math.PI / 2),
    coloredGeo(new THREE.TorusGeometry(0.055, 0.014, 6, 10), 0xb89648, d.w * 0.82, 0.06, d.h * 0.48, Math.PI / 2)
  ];
  const ringMesh = new THREE.Mesh(mergeGeometries(rings, false), bronzeMat);
  pivot.add(ringMesh);
  return pivot;
}

function makeChestMesh(c) {
  const root = new THREE.Group();
  root.position.set(...c.pos);
  root.rotation.z = c.yaw;

  const isBasket = c.loot === 'silk';
  const bodyCol = isBasket ? 0x9b8252 : 0x221916;
  const redCol = 0x7c2018;
  const t = 0.045, bh = c.h * 0.76, lootZ = bh * 0.55;

  const woodParts = [
    coloredGeo(new THREE.BoxGeometry(c.w, c.d, t), bodyCol, 0, 0, t / 2),
    coloredGeo(new THREE.BoxGeometry(c.w, t, bh), bodyCol, 0, -c.d / 2 + t / 2, bh / 2),
    coloredGeo(new THREE.BoxGeometry(c.w, t, bh), bodyCol, 0, c.d / 2 - t / 2, bh / 2),
    coloredGeo(new THREE.BoxGeometry(t, c.d - t, bh), bodyCol, -c.w / 2 + t / 2, 0, bh / 2),
    coloredGeo(new THREE.BoxGeometry(t, c.d - t, bh), bodyCol, c.w / 2 - t / 2, 0, bh / 2)
  ];
  const metalParts = [
    coloredGeo(new THREE.BoxGeometry(0.12, 0.03, 0.12), 0xc29e4a, 0, -c.d / 2 - 0.01, bh * 0.85)
  ];

  // Period-authentic treasures merged into the chest base!
  if (c.loot === 'jade') {
    metalParts.push(coloredGeo(new THREE.TorusGeometry(0.14, 0.055, 8, 14), 0x58c48a, -0.18, 0, lootZ));
    metalParts.push(coloredGeo(new THREE.BoxGeometry(0.36, 0.05, 0.025), 0xc8a44e, 0.16, 0.02, lootZ, 0, 0, 0.2));
  } else if (c.loot === 'sword') {
    metalParts.push(coloredGeo(new THREE.BoxGeometry(0.96, 0.065, 0.025), 0xc8a44e, 0.06, 0, lootZ));
    woodParts.push(coloredGeo(new THREE.BoxGeometry(0.20, 0.045, 0.045), redCol, -0.46, 0, lootZ));
    metalParts.push(coloredGeo(new THREE.BoxGeometry(0.05, 0.15, 0.04), 0x58c48a, -0.36, 0, lootZ));
  } else if (c.loot === 'silk') {
    for (let i = 0; i < 3; i++) {
      woodParts.push(coloredGeo(new THREE.CylinderGeometry(0.065, 0.065, 0.42, 8), i % 2 ? redCol : 0xc99c52, 0, (i - 1) * 0.12, lootZ, 0, 0, Math.PI / 2));
    }
  } else if (c.loot === 'oracle') {
    woodParts.push(coloredGeo(new THREE.BoxGeometry(0.28, 0.20, 0.04), 0xc2a66c, -0.10, 0, lootZ));
    woodParts.push(coloredGeo(new THREE.BoxGeometry(0.16, 0.14, 0.05), redCol, 0.16, 0, lootZ));
  } else {
    metalParts.push(coloredGeo(new THREE.BoxGeometry(0.22, 0.09, 0.08), 0xc8a44e, -0.14, 0, lootZ));
    woodParts.push(coloredGeo(new THREE.BoxGeometry(0.28, 0.22, 0.05), 0xbda46e, 0.16, 0, lootZ));
  }

  const baseMesh = new THREE.Mesh(mergeGeometries(woodParts, false), sharedMat);
  baseMesh.castShadow = true; baseMesh.receiveShadow = true;
  root.add(baseMesh);
  root.add(new THREE.Mesh(mergeGeometries(metalParts, false), bronzeMat));

  // Single merged lid mesh pivoting smoothly along back edge (+d/2, bh)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, c.d / 2, bh);
  const lidMesh = new THREE.Mesh(coloredGeo(new THREE.BoxGeometry(c.w + 0.03, c.d + 0.03, c.h * 0.24), isBasket ? bodyCol : redCol, 0, -c.d / 2, c.h * 0.12), sharedMat);
  lidMesh.castShadow = true; lidMesh.receiveShadow = true;
  lidPivot.add(lidMesh);
  root.add(lidPivot);
  return { root, lidPivot };
}

export function initInteract(plan) {
  doorObjs.length = 0; chestObjs.length = 0;
  interactGroup.clear();
  for (const d of DOORS) {
    const pivot = makeDoorMesh(d);
    interactGroup.add(pivot);
    doorObjs.push({ cfg: d, pivot, open: false, angle: d.closedYaw });
  }
  for (const c of CHESTS) {
    const { root, lidPivot } = makeChestMesh(c);
    interactGroup.add(root);
    chestObjs.push({ cfg: c, root, lidPivot, open: false, angle: 0 });
  }
  plan.add(interactGroup);
}

export function stepInteract(dt) {
  const k = Math.min(1, dt * 7.5);
  for (const d of doorObjs) {
    const target = d.open ? d.cfg.openYaw : d.cfg.closedYaw;
    d.angle += (target - d.angle) * k;
    d.pivot.rotation.z = d.angle;
  }
  for (const c of chestObjs) {
    const target = c.open ? 1.55 : 0;
    c.angle += (target - c.angle) * k;
    c.lidPivot.rotation.x = c.angle;
  }
}

function doorCenter(d) {
  const midA = d.cfg.closedYaw;
  return [
    d.cfg.hinge[0] + Math.cos(midA) * (d.cfg.w * 0.5),
    d.cfg.hinge[1] + Math.sin(midA) * (d.cfg.w * 0.5),
    d.cfg.hinge[2] + 1.0
  ];
}

export function nearestInteract(x, y, z) {
  let best = null, bestD = 2.65;
  for (const c of chestObjs) {
    const dist = Math.hypot(x - c.cfg.pos[0], y - c.cfg.pos[1], (z - 1.2) - c.cfg.pos[2]);
    if (dist < bestD) { bestD = dist; best = { kind: 'chest', item: c, dist }; }
  }
  for (const d of doorObjs) {
    const [cx, cy, cz] = doorCenter(d);
    const dist = Math.hypot(x - cx, y - cy, (z - 0.8) - cz);
    if (dist < bestD) { bestD = dist; best = { kind: 'door', item: d, dist }; }
  }
  return best;
}

export function autoOpenDoorNear(x, y, z) {
  for (const d of doorObjs) {
    if (d.open) continue;
    const [cx, cy, cz] = doorCenter(d);
    if (Math.hypot(x - cx, y - cy) < 1.55 && Math.abs((z - 1.0) - cz) < 1.6) {
      d.open = true;
      return d.cfg.label;
    }
  }
  return null;
}

export function toggleNearest(x, y, z) {
  const hit = nearestInteract(x, y, z);
  if (!hit) return null;
  hit.item.open = !hit.item.open;
  if (hit.kind === 'chest') {
    return { kind: 'chest', open: hit.item.open, text: hit.item.open ? hit.item.cfg.discovery : `Closed ${hit.item.cfg.label}` };
  }
  return { kind: 'door', open: hit.item.open, text: `${hit.item.open ? 'Opened' : 'Closed'} ${hit.item.cfg.label}` };
}

export function setDoorState(id, open = true, instant = false) {
  const d = doorObjs.find(o => o.cfg.id === id);
  if (!d) return false;
  d.open = open;
  if (instant) { d.angle = open ? d.cfg.openYaw : d.cfg.closedYaw; d.pivot.rotation.z = d.angle; }
  return true;
}

export function setAllDoors(open = true, instant = false) {
  for (const d of doorObjs) {
    d.open = open;
    if (instant) { d.angle = open ? d.cfg.openYaw : d.cfg.closedYaw; d.pivot.rotation.z = d.angle; }
  }
}

export function setChestState(id, open = true, instant = false) {
  const c = chestObjs.find(o => o.cfg.id === id);
  if (!c) return false;
  c.open = open;
  if (instant) { c.angle = open ? 1.55 : 0; c.lidPivot.rotation.x = c.angle; }
  return true;
}
