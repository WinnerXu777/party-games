// Builds Quarter 4: Temple of the City God (城隍庙) part by part with dual LOD (fine near / light far).
// Reuses the modular house kit (../canal-street/pieces.js) for the surrounding street houses so the
// temple precinct sits seamlessly inside the 1910 town plan (docs/manor-horror/town.md).
import * as THREE from 'three';
import { collect, forget, within, tileShapes, openness, tuft, U } from '../canal-street/kit.js';
import { house, width } from '../canal-street/pieces.js';
import { draw as drawHouse } from '../canal-street/plan.js';
import * as L from './landmarks.js';
import { M, shape, plan, shade, phone, rich } from './look.js';

const kinds = tileShapes();
const FLAT = new Set(['mud', 'dye', 'ember', 'ao']);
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

// Surrounding 1910 town context (lightweight far LOD houses enclosing west, north, and south horizons densely)
const SURROUNDING = [
  // South Main Street houses facing north across the Temple Plaza
  [-28, -40, 2, 4, 201], [-19, -40, 2, 4, 202], [-10, -40, 2, 3, 203], [4, -40, 2, 4, 204], [13, -40, 2, 4, 205], [22, -40, 2, 4, 206],
  // West flank (two rows toward Canal Street so aerial view has zero empty brown strip)
  [-29, -24, 1, 4, 211], [-29, -14, 1, 4, 212], [-29, -4, 1, 4, 213], [-29, 6, 1, 4, 214], [-29, 16, 1, 4, 215], [-29, 26, 1, 3, 216],
  [-41, -22, 1, 4, 231], [-41, -11, 1, 4, 232], [-41, 0, 1, 4, 233], [-41, 11, 1, 4, 234], [-41, 22, 1, 4, 235],
  // North flank (behind Main Hall toward Manor / back street)
  [-24, 28, 0, 4, 221], [-14, 28, 0, 4, 222], [-4, 28, 0, 4, 223], [6, 28, 0, 4, 224], [16, 28, 0, 4, 225], [24, 28, 0, 3, 226],
  [-20, 40, 0, 4, 241], [-9, 40, 0, 4, 242], [2, 40, 0, 4, 243], [13, 40, 0, 4, 244]
];

function list() {
  const out = [];
  const part = (name, box, seed, make, more = {}) => out.push({ name, box, seed, make, ...more });

  // 1. Hero Architecture: Main Hall, Mountain Gate + Opera Stage, Bell & Drum Pavilions, Wide-Spaced Side Galleries
  part('mainHall', [-12, 3, 12, 22], 101, () => L.mainHall());
  part('mountainGate', [-9, -30, 9, -20], 102, () => within([0, -26.5], {}, () => L.mountainGate()));
  part('bellPavilion', [-17.5, -12, -10.5, -5], 103, () => L.bellPavilion(-13.8, -8.5));
  part('drumPavilion', [10.5, -12, 17.5, -5], 104, () => L.drumPavilion(13.8, -8.5));
  // West gallery: front colonnade at x = -20.6 facing EAST (+x); back wall & shrines tucked at x = -24.0
  part('westGallery', [-25.5, -22, -19.5, 6.5], 105, () => within([-20.6, -21.0], { quarter: 1 }, () => L.sideGallery(26.5, 10)));
  // East gallery: front colonnade at x = +20.6 facing WEST (-x); back wall & shrines tucked at x = +24.0
  part('eastGallery', [19.5, -22, 25.5, 6.5], 106, () => within([20.6, 5.5], { quarter: -1 }, () => L.sideGallery(26.5, 10)));

  // 2. Forecourt Focal Landmarks: Ritual Basin & Bridge, Three-Tiered Incense Burner, Ancient Cypresses, Cauldrons, Steles, Lanterns
  part('basin', [-6.5, -18, 6.5, -12], 110, () => L.courtyardBasin());
  part('burner', [-2, -8.5, 2, -4.5], 111, () => L.incenseBurner(0, -6.5));
  part('cypressW', [-12, -5, -4, 3], 112, () => within([-8.4, -1.2], {}, () => L.cypress(8.4, 31)));
  part('cypressE', [4, -5, 12, 3], 113, () => within([8.4, -1.2], {}, () => L.cypress(7.9, 53)));
  part('courtyardProps', [-20, -22, 20, 5.5], 114, () => {
    // Twin cast-bronze temple fire-water cauldrons (太平缸) flanking the Main Hall stairs
    L.cauldron(-5.2, 4.3, 0);
    L.cauldron(5.2, 4.3, 0);
    L.stele(-7.2, -10.8, 0, { angle: -0.25 });
    L.stele(7.2, -10.8, 0, { angle: 0.25 });
    L.stoneLantern(-3.2, -9.8, 0, { lit: true });
    L.stoneLantern(3.2, -9.8, 0, { lit: true });
    L.stoneLantern(-3.5, 1.8, 0, { lit: true });
    L.stoneLantern(3.5, 1.8, 0, { lit: true });
    L.bench(-18.2, -14.5, 0, 1.4);
    L.bench(18.2, -14.5, 0, 1.4);
    L.jarOn(-19.4, 2.2, 1.3, 1);
    L.jarOn(19.4, 2.2, 1.3, 2);
    // Subtle moss & sparse grass tufts tucked into flagstone seams along walls, stair cheeks, steles & pavilion bases
    const spots = [
      [-11.4, -11.3], [-16.3, -11.3], [-11.3, -5.8], [-16.3, -5.8],
      [11.4, -11.3], [16.3, -11.3], [11.3, -5.8], [16.3, -5.8],
      [-7.8, -11.3], [-6.6, -10.5], [7.8, -11.3], [6.6, -10.5],
      [-9.1, 3.2], [-6.3, 3.2], [6.3, 3.2], [9.1, 3.2],
      [-11.8, 5.9], [11.8, 5.9], [-20.2, -17.5], [-20.2, -4.5], [-20.2, 1.5],
      [20.2, -17.5], [20.2, -4.5], [20.2, 1.5], [-5.9, -17.4], [5.9, -17.4],
      [-5.9, -12.6], [5.9, -12.6]
    ];
    for (const [gx, gy] of spots) {
      tuft(gx + U(-0.18, 0.18), gy + U(-0.18, 0.18), 0.005, U(0.08, 0.20), 6);
    }
  });

  // 2b. Lush Bamboo & Cypress Side Gardens flanking & behind the Main Hall (replaces sterile grey gravel margins!)
  part('gardenW', [-26, 5.5, -11.5, 25], 115, () => {
    L.paving(-25.2, -12.0, 5.6, 24.4, { long: 1.1, wide: 0.62, tint: 0.88 });
    within([-18.2, 11.8], {}, () => L.cypress(7.2, 71));
    within([-23.2, 8.8], {}, () => L.bambooClump(5.4, 11));
    within([-23.4, 14.5], {}, () => L.bambooClump(5.8, 12));
    within([-22.8, 20.6], {}, () => L.bambooClump(5.2, 13));
    within([-16.4, 22.8], {}, () => L.bambooClump(5.0, 14));
  });
  part('gardenE', [11.5, 5.5, 26, 25], 116, () => {
    L.paving(12.0, 25.2, 5.6, 24.4, { long: 1.1, wide: 0.62, tint: 0.88 });
    within([18.2, 11.8], {}, () => L.cypress(7.0, 83));
    within([23.2, 8.8], {}, () => L.bambooClump(5.4, 21));
    within([23.4, 14.5], {}, () => L.bambooClump(5.8, 22));
    within([22.8, 20.6], {}, () => L.bambooClump(5.2, 23));
    within([16.4, 22.8], {}, () => L.bambooClump(5.0, 24));
  });

  // 3. Courtyard & Street Flagstone Paving (split cleanly around the Ritual Basin so mud never covers the reflective water!)
  const stairHoles = [[-2.6, 2.6, 3.1, 6.2], [-9.0, -6.4, 3.1, 6.2], [6.4, 9.0, 3.1, 6.2]];
  part('paveSouth', [-21, -24, 21, -11], 120, () => {
    L.templePaving(-20.6, 20.6, -23.6, L.BASIN.y0 - 0.05);
    L.templePaving(-20.6, 20.6, L.BASIN.y1 + 0.05, -11.0);
    L.paving(-20.6, L.BASIN.x0 - 0.05, L.BASIN.y0 - 0.05, L.BASIN.y1 + 0.05, { long: 1.15, wide: 0.62, tint: 0.94 });
    L.paving(L.BASIN.x1 + 0.05, 20.6, L.BASIN.y0 - 0.05, L.BASIN.y1 + 0.05, { long: 1.15, wide: 0.62, tint: 0.94 });
  });
  part('paveNorth', [-21, -11, 21, 6.2], 121, () => {
    L.templePaving(-20.6, 20.6, -11.0, 6.1, { holes: stairHoles });
    L.paving(-12.2, 12.2, 21.6, 24.4, { long: 1.1, wide: 0.62, tint: 0.86 });
  });
  part('pavePlaza', [-26, -37, 26, -25], 122, () => {
    L.templePaving(-25, 25, -36, -25.2);
    L.lampPost(-5.8, -31.2, 1);
    L.lampPost(5.8, -31.2, 1);
  });

  // 4. Perimeter Weathered Ochre-Red Temple Walls enclosing the full 57 x 56 m compound
  part('wallsSouth', [-27, -28, 27, -25], 130, () => {
    within([-25.6, -26.7], {}, () => L.templeWallSegment(17.8, 3.6, { shift: 1 }));
    within([7.8, -26.7], {}, () => L.templeWallSegment(17.8, 3.6, { shift: 17 }));
  });
  part('wallsSides', [-26, -27, 26, 26], 131, () => {
    within([-25.6, 24.8], {}, () => L.templeWallSegment(51.2, 3.8, { shift: 33 }));
    within([-25.6, 24.8], { quarter: -1 }, () => L.templeWallSegment(51.5, 3.6, { shift: 49 }));
    within([25.6, -26.7], { quarter: 1 }, () => L.templeWallSegment(51.5, 3.6, { shift: 67 }));
  });

  // 5. Monumental East City Wall & Two-Storey East Gate Tower (closes the eastern horizon!)
  part('cityWall', [30, -68, 46, 64], 140, () => L.cityWallAndGate());

  // 6. Flanking Town Houses (South Main Street corners in full near/far LOD)
  part('cornerHouseW', [-28, -35, -18, -26], 150, () => {
    within([-25.6, -27.2], {}, () => house({
      ground: ['shop', 'leaves', 'boards'], upper: ['window', 'balcony', 'window'],
      wall: 'lime', wood: 'dark', leafs: 'green', gable: 'step5', ridge: 'fine',
      trade: 'lanterns', lit: true, age: 0.35
    }, 150));
  });
  part('cornerHouseE', [18, -35, 28, -26], 151, () => {
    within([19.4, -27.2], {}, () => house({
      ground: ['door', 'window', 'shop'], upper: ['shutters', 'window', 'shutters'],
      wall: 'limeOld', tone: 'cream', wood: 'plain', gable: 'round', ridge: 'plain',
      trade: 'jars', lit: true, age: 0.55
    }, 151));
  });

  // Distant town roofline backdrop (lightweight far LOD only, closes 360° horizon)
  SURROUNDING.forEach(([x, y, q, bays, seed]) => {
    part(`town${seed}`, [x - 4, y - 4, x + 10, y + 10], seed, () => {
      let k = seed * 7919;
      const r = () => { k = Math.imul(k ^ k >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0; return ((k ^ k >>> 13) >>> 0) / 4294967296; };
      r();
      const h = drawHouse(r, bays), X = width(h);
      within(q === 2 ? [x + X, y] : [x, y], { quarter: q }, () => house(h, seed));
    }, { back: true });
  });

  // Ground earth apron around & behind the temple precinct (leaves the Ritual Basin at z = -0.32 completely unobstructed!)
  part('earthApron', [-80, -80, 80, 80], 190, () => {
    L.earth(-68, -20.2, -68, 64, -0.08, 0.72);
    L.earth(20.2, 42, -68, 64, -0.08, 0.72);
    L.earth(-20.4, 20.4, 6.0, 64, -0.08, 0.72);
    L.earth(-20.4, 20.4, -68, -23.4, -0.08, 0.72);
  }, { back: true });

  return out;
}

export async function make(tell, pause) {
  const t0 = performance.now();
  const all = list();
  forget();
  // Pass 1: register all light-blocking solids so vertex sky occlusion knows every neighbouring building
  for (const p of all) collect(false, p.seed, p.make);
  // Pass 2: build both LODs cleanly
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

let reach = phone ? 18 : rich ? 54 : 32;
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
