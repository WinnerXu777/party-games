// Living Spring & Autumn Wu-Yue (~500 BCE) people & wetland wildlife.
// Merged vertex-colored articulated geometries (~5 draw calls per person instead of 18!)
// for silky-smooth 30+ fps on iPhone and desktop.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const lifeGroup = new THREE.Group();
const SKIN = [0xd4a47c, 0xc9966e, 0xdcb088];
const lifeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0.08 });
const birdMat = new THREE.MeshBasicMaterial({ color: 0x1b1e22, side: THREE.DoubleSide });

function cg(geo, hex, tx = 0, ty = 0, tz = 0, rx = 0, ry = 0, rz = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (rx) g.rotateX(rx);
  if (ry) g.rotateY(ry);
  if (rz) g.rotateZ(rz);
  if (tx || ty || tz) g.translate(tx, ty, tz);
  const c = new THREE.Color(hex), n = g.attributes.position.count;
  const cols = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g;
}

function makePerson({
  robeCol = 0x9c8662, trimCol = 0x6c241c, hat = 'topknot',
  prop = 'none', scale = 1.0
} = {}) {
  const root = new THREE.Group();
  const skinCol = SKIN[Math.floor(Math.abs(robeCol) % 3)];
  const hairCol = 0x1a1714, woodCol = 0x4a3524, bronzeCol = 0xa48844, strawCol = 0xb89c62;

  // Merged Legs (1 draw call each)
  const legGeo = cg(new THREE.CylinderGeometry(0.065, 0.055, 0.72, 7), trimCol, 0, 0, -0.36, Math.PI / 2);
  const legL = new THREE.Mesh(legGeo, lifeMat); legL.position.set(-0.11, 0, 0.72); legL.castShadow = true;
  const legR = new THREE.Mesh(legGeo, lifeMat); legR.position.set(0.11, 0, 0.72); legR.castShadow = true;
  root.add(legL, legR);

  // Merged Upper Body + Skirt + Sash + Collar + Head + Hair/Hat (1 single draw call!)
  const body = new THREE.Group(); body.position.set(0, 0, 0.72);
  const torsoParts = [
    cg(new THREE.CylinderGeometry(0.19, 0.27, 0.56, 8), robeCol, 0, 0, -0.22, Math.PI / 2),
    cg(new THREE.CylinderGeometry(0.20, 0.17, 0.56, 8), robeCol, 0, 0, 0.28, Math.PI / 2),
    cg(new THREE.CylinderGeometry(0.19, 0.19, 0.10, 8), trimCol, 0, 0, 0.05, Math.PI / 2),
    cg(new THREE.BoxGeometry(0.24, 0.22, 0.16), trimCol, 0, 0.05, 0.44),
    cg(new THREE.SphereGeometry(0.125, 8, 7), skinCol, 0, 0, 0.64),
    cg(new THREE.SphereGeometry(0.13, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.6), hairCol, 0, 0, 0.65, Math.PI / 2)
  ];
  if (hat === 'douli') {
    torsoParts.push(cg(new THREE.CylinderGeometry(0.03, 0.34, 0.16, 10), strawCol, 0, 0, 0.76, Math.PI / 2));
  } else if (hat === 'cap') {
    torsoParts.push(cg(new THREE.BoxGeometry(0.12, 0.18, 0.12), hairCol, 0, 0, 0.77));
    torsoParts.push(cg(new THREE.BoxGeometry(0.22, 0.02, 0.02), bronzeCol, 0, 0, 0.78));
  } else {
    torsoParts.push(cg(new THREE.SphereGeometry(0.055, 7, 6), hairCol, 0, -0.04, 0.77));
  }
  const torsoMesh = new THREE.Mesh(mergeGeometries(torsoParts, false), lifeMat);
  torsoMesh.castShadow = true; torsoMesh.receiveShadow = true;
  body.add(torsoMesh);

  // Merged Left & Right Arms + Held Props (1 draw call each!)
  const armLParts = [cg(new THREE.CylinderGeometry(0.055, 0.045, 0.52, 7), robeCol, 0, 0, -0.24, Math.PI / 2)];
  const armRParts = [cg(new THREE.CylinderGeometry(0.055, 0.045, 0.52, 7), robeCol, 0, 0, -0.24, Math.PI / 2)];
  if (prop === 'halberd') {
    armRParts.push(cg(new THREE.CylinderGeometry(0.02, 0.02, 2.25, 6), woodCol, 0, 0.12, 0.35, Math.PI / 2));
    armRParts.push(cg(new THREE.BoxGeometry(0.26, 0.03, 0.06), bronzeCol, 0.10, 0.12, 1.38));
  } else if (prop === 'hammer') {
    armRParts.push(cg(new THREE.CylinderGeometry(0.018, 0.018, 0.46, 6), woodCol, 0, 0.22, -0.44));
    armRParts.push(cg(new THREE.BoxGeometry(0.11, 0.09, 0.12), bronzeCol, 0, 0.44, -0.44));
  } else if (prop === 'mallet') {
    armRParts.push(cg(new THREE.CylinderGeometry(0.015, 0.015, 0.48, 6), woodCol, 0, 0.24, -0.40));
    armLParts.push(cg(new THREE.CylinderGeometry(0.015, 0.015, 0.48, 6), woodCol, 0, 0.24, -0.40));
  } else if (prop === 'pole') {
    armRParts.push(cg(new THREE.CylinderGeometry(0.016, 0.016, 2.4, 6), woodCol, 0, 0.85, -0.15, Math.PI / 2.6));
  }
  const armL = new THREE.Mesh(mergeGeometries(armLParts, false), lifeMat);
  armL.position.set(-0.24, 0, 0.48); armL.castShadow = true;
  const armR = new THREE.Mesh(mergeGeometries(armRParts, false), lifeMat);
  armR.position.set(0.24, 0, 0.48); armR.castShadow = true;

  body.add(armL, armR);
  root.add(body);
  root.scale.setScalar(scale);
  root.userData = { legL, legR, armL, armR, body };
  return root;
}

function makeEgret() {
  const g = new THREE.Group();
  const baseParts = [
    cg(new THREE.CylinderGeometry(0.01, 0.01, 0.44, 5), 0x262420, -0.04, 0, 0.22, Math.PI / 2),
    cg(new THREE.CylinderGeometry(0.01, 0.01, 0.44, 5), 0x262420, 0.04, 0, 0.22, Math.PI / 2),
    cg(new THREE.SphereGeometry(0.15, 7, 6), 0xede8dd, 0, 0, 0.48)
  ];
  const base = new THREE.Mesh(mergeGeometries(baseParts, false), lifeMat);
  base.castShadow = true; g.add(base);
  const neckParts = [
    cg(new THREE.CylinderGeometry(0.025, 0.04, 0.36, 6), 0xede8dd, 0, 0.04, 0.18, Math.PI / 2 - 0.22),
    cg(new THREE.SphereGeometry(0.055, 7, 6), 0xede8dd, 0, 0.08, 0.36),
    cg(new THREE.CylinderGeometry(0.004, 0.018, 0.16, 5), 0xc89a38, 0, 0.18, 0.34, 0.15)
  ];
  const neck = new THREE.Mesh(mergeGeometries(neckParts, false), lifeMat);
  neck.position.set(0, 0.14, 0.54);
  g.add(neck);
  g.userData = { neck };
  return g;
}

function makeHound() {
  const g = new THREE.Group();
  const fur = 0x9c7240, dk = 0x322418;
  const parts = [
    cg(new THREE.BoxGeometry(0.24, 0.56, 0.22), fur, 0, 0, 0.34),
    cg(new THREE.BoxGeometry(0.06, 0.06, 0.28), fur, -0.08, -0.20, 0.14),
    cg(new THREE.BoxGeometry(0.06, 0.06, 0.28), fur, 0.08, -0.20, 0.14),
    cg(new THREE.BoxGeometry(0.06, 0.06, 0.28), fur, -0.08, 0.20, 0.14),
    cg(new THREE.BoxGeometry(0.06, 0.06, 0.28), fur, 0.08, 0.20, 0.14),
    cg(new THREE.BoxGeometry(0.16, 0.20, 0.16), fur, 0, 0.34, 0.44),
    cg(new THREE.BoxGeometry(0.09, 0.10, 0.08), dk, 0, 0.46, 0.41)
  ];
  const body = new THREE.Mesh(mergeGeometries(parts, false), lifeMat);
  body.castShadow = true; g.add(body);
  const tail = new THREE.Mesh(cg(new THREE.BoxGeometry(0.04, 0.22, 0.04), fur), lifeMat);
  tail.position.set(0, -0.34, 0.42); tail.rotation.x = 0.5; g.add(tail);
  g.userData = { tail };
  return g;
}

function makeBird() {
  const g = new THREE.Group();
  const wingGeo = new THREE.BufferGeometry();
  wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.32, -0.08, 0.04, 0.12, 0.10, 0], 3));
  const wL = new THREE.Mesh(wingGeo, birdMat); wL.scale.x = -1;
  const wR = new THREE.Mesh(wingGeo, birdMat);
  g.add(wL, wR);
  g.userData = { wL, wR };
  return g;
}

const actors = [];
const egrets = [];
const birds = [];
let hound = null;

export function initLife(plan, phone = false) {
  actors.length = 0; egrets.length = 0; birds.length = 0; hound = null;
  lifeGroup.clear();

  const roster = [
    // 1. Land-Gate sentries with bronze halberds
    { type: 'guard', robeCol: 0x3b2a22, trimCol: 0x82241c, hat: 'cap', prop: 'halberd', at: [-5.1, -19.2, 0], yaw: 0.15, phase: 0.2 },
    { type: 'guard', robeCol: 0x3b2a22, trimCol: 0x82241c, hat: 'cap', prop: 'halberd', at: [1.1, -19.2, 0], yaw: -0.15, phase: 1.7 },
    // 2. High Terrace Chime-Bell Musician playing the 12-bell Bianzhong!
    { type: 'musician', robeCol: 0x8c2820, trimCol: 0x1d1a18, hat: 'cap', prop: 'mallet', at: [-2.0, 14.1, 5.60], yaw: 0, phase: 0.5 },
    // 3. Bronze Sword Foundry smiths hammering & tending furnace
    { type: 'smith', robeCol: 0x5c4632, trimCol: 0x2a2018, hat: 'topknot', prop: 'hammer', at: [32.1, 3.0, 0.18], yaw: 0.35, phase: 0.0 },
    { type: 'guard', robeCol: 0x6b563c, trimCol: 0x3b281c, hat: 'topknot', prop: 'none', at: [28.4, 3.3, 0.18], yaw: -0.55, phase: 2.3 },
    // 4. Stilt-Village walking villager along elevated boardwalk
    { type: 'walk', robeCol: 0x8a7d5c, trimCol: 0x4b3b28, hat: 'douli', prop: 'none', path: [[-16.5, 3.0, 0.62], [-25.5, 3.0, 0.92], [-36.0, 3.0, 0.92]], speed: 1.15, phase: 0.4 },
    // Desktop-only extra living cast (skipped on phone for 30+ fps!)
    { desktopOnly: true, type: 'walk', robeCol: 0xa49272, trimCol: 0x6c241c, hat: 'cap', prop: 'none', path: [[-4.0, -10.5, 0], [-2.0, 1.5, 0], [3.5, -4.5, 0]], speed: 1.05, phase: 2.1 },
    { desktopOnly: true, type: 'walk', robeCol: 0x7b6a4e, trimCol: 0x3e3224, hat: 'topknot', prop: 'none', path: [[-26.0, -2.5, 0.92], [-26.0, 8.5, 0.92]], speed: 0.95, phase: 1.1 },
    { desktopOnly: true, type: 'smith', robeCol: 0x6a5338, trimCol: 0x2e2218, hat: 'douli', prop: 'hammer', at: [21.6, -6.2, 0], yaw: 2.6, phase: 1.3 },
    { desktopOnly: true, type: 'guard', robeCol: 0x706652, trimCol: 0x383226, hat: 'douli', prop: 'pole', at: [-11.5, -42.0, 0], yaw: 0.1, phase: 3.0 },
    { desktopOnly: true, type: 'walk', robeCol: 0x8d3a2c, trimCol: 0x221b18, hat: 'cap', prop: 'none', path: [[22.0, 0.5, 0], [26.8, -0.5, 0], [24.5, 6.2, 0]], speed: 1.0, phase: 4.1 },
    // Watchtower sentry cleanly positioned beside (not inside!) the war drum
    { desktopOnly: true, type: 'guard', robeCol: 0x453528, trimCol: 0x82241c, hat: 'cap', prop: 'halberd', at: [-0.45, -15.35, 4.58], yaw: 3.14, phase: 2.8 }
  ];

  for (const cfg of roster) {
    if (phone && cfg.desktopOnly) continue;
    const mesh = makePerson(cfg);
    if (cfg.at) { mesh.position.set(...cfg.at); mesh.rotation.z = cfg.yaw || 0; }
    else if (cfg.path) { mesh.position.set(...cfg.path[0]); }
    lifeGroup.add(mesh);
    actors.push({ cfg, mesh });
  }

  const egretSpots = [[-13.5, -39.2, -1.08, 0.8], [7.2, -39.0, -1.08, -1.1], [-22.5, 5.2, -1.08, 2.2], [-33.5, 1.0, -1.08, -0.4]];
  for (let i = 0; i < (phone ? 2 : egretSpots.length); i++) {
    const [ex, ey, ez, yaw] = egretSpots[i];
    const m = makeEgret(); m.position.set(ex, ey, ez); m.rotation.z = yaw;
    lifeGroup.add(m); egrets.push({ mesh: m, phase: i * 1.7 });
  }

  hound = makeHound();
  hound.position.set(-16.0, 1.6, 0.50); hound.rotation.z = 0.72;
  lifeGroup.add(hound);

  const nBirds = phone ? 3 : 6;
  for (let i = 0; i < nBirds; i++) {
    const m = makeBird(); lifeGroup.add(m);
    birds.push({ mesh: m, cx: -2 + (i % 3 - 1) * 14, cy: -8 + (i % 2) * 18, r: 12 + i * 2.4, z: 16 + i * 1.6, spd: 0.36 + i * 0.05, ph: i * 1.1 });
  }
  plan.add(lifeGroup);
}

export function stepLife(time) {
  for (const { cfg, mesh } of actors) {
    const u = mesh.userData;
    const t = time + cfg.phase;
    if (cfg.type === 'walk' && cfg.path) {
      const pts = cfg.path, segs = pts.length - 1;
      const cycle = (time * cfg.speed * 0.14 + cfg.phase) % (segs * 2);
      const rev = cycle > segs;
      const p = rev ? (segs * 2 - cycle) : cycle;
      const idx = Math.min(segs - 1, Math.floor(p)), f = p - idx;
      const a = pts[idx], b = pts[idx + 1];
      mesh.position.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f);
      const dx = (b[0] - a[0]) * (rev ? -1 : 1), dy = (b[1] - a[1]) * (rev ? -1 : 1);
      mesh.rotation.z = Math.atan2(dy, dx) - Math.PI / 2;
      const stride = Math.sin(time * 5.2 + cfg.phase);
      u.legL.rotation.x = stride * 0.42; u.legR.rotation.x = -stride * 0.42;
      u.armL.rotation.x = -stride * 0.32; u.armR.rotation.x = stride * 0.32;
      u.body.position.z = 0.72 + Math.abs(stride) * 0.025;
    } else if (cfg.type === 'smith') {
      const beat = Math.pow(0.5 + 0.5 * Math.sin(time * 3.8 + cfg.phase), 2.0);
      u.armR.rotation.x = -0.35 - beat * 1.15;
      u.armL.rotation.x = -0.45;
      u.body.rotation.x = 0.12 + beat * 0.12;
    } else if (cfg.type === 'musician') {
      u.armR.rotation.x = -0.55 + Math.sin(time * 2.1) * 0.38;
      u.armL.rotation.x = -0.55 + Math.cos(time * 1.7) * 0.34;
      u.body.rotation.z = Math.sin(time * 0.9) * 0.14;
    } else {
      u.body.position.z = 0.72 + Math.sin(t * 1.8) * 0.008;
      u.body.rotation.z = Math.sin(t * 0.7) * 0.12;
      u.armL.rotation.x = Math.sin(t * 1.1) * 0.05;
    }
  }
  for (const e of egrets) {
    e.mesh.userData.neck.rotation.x = -Math.max(0, Math.sin(time * 0.9 + e.phase) - 0.55) * 1.4;
  }
  if (hound) hound.userData.tail.rotation.z = Math.sin(time * 5.5) * 0.35;
  for (const b of birds) {
    const a = time * b.spd + b.ph;
    b.mesh.position.set(b.cx + Math.cos(a) * b.r, b.cy + Math.sin(a) * b.r, b.z + Math.sin(a * 2.0) * 0.9);
    b.mesh.rotation.z = a;
    const flap = Math.sin(time * 9.5 + b.ph * 3) * 0.55;
    b.mesh.userData.wL.rotation.y = flap; b.mesh.userData.wR.rotation.y = -flap;
  }
}
