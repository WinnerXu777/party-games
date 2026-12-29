// Landmarks of City Gate & Gate Tower (望江门 / 城门楼 — canon #10 city_gate):
// - Massive 7 m high x 6 m thick battered grey-brick city wall with crenellations & walkable flagstone rampart deck
// - 4.0 m wide x 4.6 m high stone-and-brick barrel-vaulted gate tunnel with twin iron-studded timber doors (one ajar)
// - 12 m wide two-storey timber Gate Tower (望江楼) peaking at 16.0 m with double upturned eaves, dougong, drum & bell
// - Walkable west rampart stone staircase (0 -> 7.0 m), watchman's sentry box, and glowing cast-iron signal braziers
// - Inner city gate plaza: guardhouse (门房) with recessed doorway & halberd rack, notice pavilion, scholar tree & town houses
// - Outer reflective city moat (护城河), three-arch cut-granite moat bridge, moored canal boat, weeping willows & foothills
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, lantern, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  splineTube, contactAO, quad, chiwen, ridgeBeasts, eaveBell, plinth, column, queti, dougong, bambooClump,
  WALL_H, WALL_T, ARCH_W, ARCH_H, WATER, MOAT_Y0, MOAT_Y1,
  GATE_WOOD, GATE_WOOD_DARK, SLATE_ACCENT, IRON_DARK, BRICK_WALL,
  RAMP, rampAt, BRIDGE, moatBridgeAt,
  ironGateDoor, signalBrazier, sentryBox, weaponRack, noticePavilion, watchDrumAndBell, scholarTree
} from './gate-kit.js';
import { paving, earth, quay, mooring, landing, hipped, boat, willow, lampPost, bench, firewood, streetWall } from '../canal-street/landmarks.js';

export { WALL_H, WALL_T, WATER, MOAT_Y0, MOAT_Y1, RAMP, rampAt, BRIDGE, moatBridgeAt };

// ---- 1. Massive 7 m Battered Grey-Brick City Wall, 4 x 4.6 m Vaulted Arch & Iron-Studded Doors
export function cityWallAndArch() {
  const halfT = WALL_T / 2; // 3.0 m (y in -3..+3)
  const archR = ARCH_W / 2; // 2.0 m
  const springZ = ARCH_H - archR; // 2.6 m (semicircle center -> apex 4.6 m)
  const WALL_SPAN = 116; // sweeps continuously x = -116..+116 past both aerial edges
  const DETAIL_SPAN = 44;

  // Solid brick & earth core volumes on west and east of the gate tunnel
  for (const [x0, x1] of [[-WALL_SPAN, -archR], [archR, WALL_SPAN]]) {
    const len = x1 - x0, cx = (x0 + x1) * 0.5;
    // Detailed cut-granite plinth band within central 88 m; solid stone base on far horizon wings (saves >1.5M tris!)
    const dx0 = Math.max(x0, -DETAIL_SPAN), dx1 = Math.min(x1, DETAIL_SPAN);
    if (dx1 > dx0) {
      stones(dx0, dx1, 0, 1.35, -halfT - 0.16, 0.34, { long: 1.35, tint: STONE_DARK, grown: 0.30 });
      within([dx1, halfT + 0.16], { quarter: 2 }, () => {
        stones(0, dx1 - dx0, 0, 1.35, 0, 0.34, { long: 1.35, tint: STONE_DARK, grown: 0.32 });
      });
    }
    if (x0 < -DETAIL_SPAN) block('stone', [(-WALL_SPAN - DETAIL_SPAN) * 0.5, 0, 0.68], [WALL_SPAN - DETAIL_SPAN, WALL_T + 0.34, 1.36], { grain: 0, tint: STONE_DARK, keep: true });
    if (x1 > DETAIL_SPAN) block('stone', [(DETAIL_SPAN + WALL_SPAN) * 0.5, 0, 0.68], [WALL_SPAN - DETAIL_SPAN, WALL_T + 0.34, 1.36], { grain: 0, tint: STONE_DARK, keep: true });
    // Main grey-brick city wall faces (south inner & north outer)
    wall('brick', x0, x1, 1.30, WALL_H, -halfT, { tint: BRICK_WALL, shift: x0 * 0.25 });
    within([x1, halfT], { quarter: 2 }, () => {
      wall('brick', 0, len, 1.30, WALL_H, 0, { tint: BRICK_WALL, shift: x0 * 0.31 + 19 });
    });
    // Solid inner masonry body backing (keeps battlements watertight and casts clean solid shadows)
    block('brick', [cx, 0, WALL_H * 0.5 - 0.05], [len - 0.04, WALL_T - 0.28, WALL_H - 0.12], {
      grain: 0, tint: [0.76, 0.75, 0.72], keep: true
    });
  }

  // Central gate bastion masonry OVER the 4.0 x 4.6 m semicircular arch (x in -2.0..+2.0, y in -3.0..+3.0)
  block('brick', [0, 0, 5.84], [ARCH_W + 0.2, WALL_T - 0.12, 2.32], { grain: 0, tint: BRICK_WALL, keep: true });
  // Spandrel brick infill triangles between arch extrados and z = 4.72 on both south & north faces
  for (const sy of [-halfT, halfT]) {
    const sgn = Math.sign(sy);
    for (let i = 0; i < 8; i++) {
      const f0 = i / 8, f1 = (i + 1) / 8;
      const z0 = springZ + f0 * archR, z1 = springZ + f1 * archR;
      const zm = (z0 + z1) * 0.5 - springZ;
      const archX = Math.sqrt(Math.max(0, archR * archR - zm * zm)) + 0.28;
      if (archX < archR + 0.15) {
        const w = (archR + 0.20) - archX;
        for (const sx of [-1, 1]) {
          block('brick', [sx * (archX + w * 0.5), sy - sgn * 0.14, (z0 + z1) * 0.5], [w + 0.06, 0.30, (z1 - z0) + 0.03], {
            grain: 0, tint: BRICK_WALL, keep: true
          });
        }
      }
    }
    // Moulded granite stringcourse ledge above the arch & recessed stone gate plaque (望江门)!
    block('stone', [0, sy + sgn * 0.05, 4.92], [ARCH_W + 1.6, 0.26, 0.18], { grain: 0, r: 0.02, tint: STONE, keep: true });
    block('stone', [0, sy + sgn * 0.02, 5.62], [2.42, 0.24, 0.96], { grain: 0, r: 0.018, tint: STONE_DARK, keep: true });
    if (sgn < 0) {
      quad('gateArchPlaque',
        [-1.08, sy - 0.155, 5.20], [1.08, sy - 0.155, 5.20],
        [1.08, sy - 0.155, 6.04], [-1.08, sy - 0.155, 6.04],
        [0, -1, 0], { tint: 1 });
    } else {
      quad('gateArchPlaque',
        [1.08, sy + 0.155, 5.20], [-1.08, sy + 0.155, 5.20],
        [-1.08, sy + 0.155, 6.04], [1.08, sy + 0.155, 6.04],
        [0, 1, 0], { tint: 1 });
    }
    // 17 carved radial cut-granite arch voussoirs (拱券石) framing the tunnel mouth!
    const Nv = 17;
    for (let i = 0; i < Nv; i++) {
      const a = Math.PI * (i + 0.5) / Nv;
      const rMid = archR + 0.19;
      const isKey = i === 8;
      const thick = isKey ? 0.48 : 0.38;
      block('stone', [Math.cos(a) * rMid, sy + sgn * 0.03, springZ + Math.sin(a) * rMid], [thick, 0.34, Math.PI * archR / Nv * 1.04], {
        R: turn(0, -a, 0), grain: 2, r: 0.02, rough: 0.006, tint: (i % 2 ? STONE : STONE_WARM), keep: true
      });
    }
    // Dressed granite tunnel pier jambs + curved wheel-guard bollards (护门石墩)
    for (const sx of [-1, 1]) {
      block('stone', [sx * (archR + 0.18), sy + sgn * 0.02, springZ * 0.5], [0.40, 0.36, springZ + 0.04], {
        r: 0.02, rough: 0.006, tint: STONE, keep: true
      });
      contactAO(sx * (archR - 0.12), sy + sgn * 0.15, 0.01, 0.42, 0.42, 0.46);
      tube('stone', [sx * (archR - 0.08), sy + sgn * 0.18, 0], [sx * (archR - 0.08), sy + sgn * 0.18, 0.72], 0.22, {
        r1: 0.15, sides: 10, rows: 4, tint: STONE_DARK, keep: true,
        bulge: t => mix(0.22, 0.14, t) + 0.025 * Math.sin(t * Math.PI)
      });
    }
  }

  // Deep 6.0 m stone-and-brick barrel-vault tunnel interior (walls + vaulted stone soffit!)
  for (const sx of [-1, 1]) {
    block('stone', [sx * (archR + 0.08), 0, springZ * 0.5], [0.22, WALL_T - 0.12, springZ + 0.08], {
      grain: 1, r: 0.016, rough: 0.008, tint: STONE_DARK, keep: true
    });
  }
  // Semicircular barrel vault ceiling: a -> theta (0..PI), b -> y (-3..+3) gives inward normal facing tunnel!
  skin('stone', (a, b) => {
    const th = Math.PI * a;
    return [Math.cos(th) * archR, mix(-halfT - 0.02, halfT + 0.02, b), springZ + Math.sin(th) * archR];
  }, fine ? 24 : 12, fine ? 8 : 4, {
    uv: (a, b) => [a * 5.2, b * 4.0], tint: [0.64, 0.63, 0.59], flip: false
  });
  // Recessed stone arch rib & wooden lintel rebate inside tunnel where the massive iron doors mount (y = -1.25)
  block('stone', [0, -1.25, ARCH_H - 0.08], [ARCH_W + 0.1, 0.28, 0.26], { grain: 0, tint: STONE_DARK, keep: true });
  // Hanging iron-cage watch lantern inside the barrel vault
  tube('iron', [0, 0.1, ARCH_H], [0, 0.1, 4.18], 0.018, { sides: 6, tint: IRON_DARK, keep: true });
  lantern(0, 0.1, 3.92, 0.22, [1.0, 0.74, 0.38], 0.34);

  // TWIN MASSIVE IRON-PLATED CITY GATE DOORS (left leaf shut, right leaf pushed partially ajar to walk through!)
  within([-archR + 0.04, -1.25, 0], { angle: 0.06 }, () => ironGateDoor(1.94, 4.46));
  within([archR - 0.04, -1.25, 0], { mirrored: true, angle: -0.64 }, () => ironGateDoor(1.94, 4.46));
  // Heavy oiled timber drop-bar (门栓) leaning against the east tunnel wall pier
  beam([archR - 0.14, -2.55, 0.04], [archR - 0.18, -1.85, 2.35], 0.12, 0.12, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });

  // WALKABLE 7.0 m HIGH RAMPART DECK PAVING, NORTH CRENELLATIONS (城垛) & SOUTH PARAPET (宇墙)
  // Cut-granite flagstone deck paving on top of the city wall (z = WALL_H)
  const deckW = 4.6;
  for (let x = -48; x < 48; x += 1.6) {
    const k = U(0.76, 0.96);
    block('stone', [x + 0.8, 0, WALL_H - 0.06], [1.57, deckW, 0.14], {
      grain: 0, r: 0.015, rough: 0.005, tint: [k * 0.92, k * 0.90, k * 0.85], keep: true, skip: 'z-'
    });
  }
  // Outer (North) crenellated brick parapet & merlons (城垛) with firing loopholes & granite coping!
  block('brick', [0, halfT - 0.32, WALL_H + 0.46], [WALL_SPAN * 2, 0.66, 0.92], { grain: 0, tint: BRICK_WALL, keep: true });
  block('stone', [0, halfT - 0.32, WALL_H + 0.96], [WALL_SPAN * 2, 0.74, 0.10], { grain: 0, tint: STONE, keep: true });
  for (let x = -WALL_SPAN + 1.2; x <= WALL_SPAN - 1.2; x += 2.2) {
    // Individual brick merlon with central embrasure slot & granite cap
    block('brick', [x - 0.38, halfT - 0.32, WALL_H + 1.38], [0.56, 0.62, 0.76], { grain: 0, tint: BRICK_WALL, keep: true });
    block('brick', [x + 0.38, halfT - 0.32, WALL_H + 1.38], [0.56, 0.62, 0.76], { grain: 0, tint: BRICK_WALL, keep: true });
    block('brick', [x, halfT - 0.32, WALL_H + 1.64], [0.26, 0.62, 0.24], { grain: 0, tint: BRICK_WALL, keep: true });
    block('stone', [x, halfT - 0.32, WALL_H + 1.81], [1.44, 0.72, 0.11], { grain: 0, r: 0.018, tint: STONE_WARM, keep: true });
  }
  // Inner (South) low safety parapet (宇墙) — leaving a 2.8 m walkable opening at x = -8.6..-5.8 for the rampart staircase!
  for (const [x0, x1] of [[-WALL_SPAN, -8.6], [-5.8, WALL_SPAN]]) {
    const len = x1 - x0, cx = (x0 + x1) * 0.5;
    block('brick', [cx, -halfT + 0.24, WALL_H + 0.44], [len, 0.48, 0.88], { grain: 0, tint: BRICK_WALL, keep: true });
    block('stone', [cx, -halfT + 0.24, WALL_H + 0.92], [len + 0.06, 0.56, 0.10], { grain: 0, r: 0.015, tint: STONE, keep: true });
  }
  // Carved granite rainwater drainage spouts (吐水石槽) projecting from both wall faces below rampart level
  for (let x = -34; x <= 34; x += 7.5) {
    if (Math.abs(x) < 4.5) continue;
    for (const sy of [-halfT - 0.36, halfT + 0.36]) {
      block('stone', [x, sy, WALL_H - 0.18], [0.24, 0.78, 0.16], { grain: 1, r: 0.02, tint: STONE_DARK, keep: true });
    }
  }
}

// ---- 2. Monumental Two-Storey Timber Gate Tower (望江楼, 12 m wide, roof peak 16.0 m!)
export function gateTowerBuilding() {
  const z0 = WALL_H; // 7.0 m
  const zPlinth = z0 + 0.36; // 7.36 m
  const z1Top = zPlinth + 3.20; // 10.56 m (lower storey eave)
  const z2Floor = z1Top + 0.28; // 10.84 m (upper watch storey deck)
  const z2Top = z2Floor + 2.28; // 13.12 m (upper storey eave -> roof reaches 16.05 m!)

  // Cut-granite foundation terrace atop the wall (12.4 x 5.2 m)
  block('stone', [0, 0, z0 + 0.18], [12.4, 5.2, 0.36], { grain: 0, r: 0.022, rough: 0.005, tint: STONE_DARK, keep: true });
  // East & west stone approach steps up onto the tower colonnade terrace
  for (const sx of [-1, 1]) {
    block('stone', [sx * 6.45, 0, z0 + 0.10], [0.55, 2.4, 0.20], { grain: 0, r: 0.018, tint: STONE, keep: true });
  }

  // LOWER STOREY (z = 7.36..10.56 m): 5-bay wrap-around dark-cedar colonnade + recessed timber core hall
  const colXs = [-5.7, -3.42, -1.14, 1.14, 3.42, 5.7];
  const colYs = [-2.22, 2.22];
  for (const cx of colXs) {
    for (const cy of colYs) {
      column(cx, cy, zPlinth, z1Top, 0.18, { tint: GATE_WOOD, base: true });
      dougong(cx, cy, z1Top - 0.12, { scale: 0.92, tint: GATE_WOOD_DARK, beamTint: SLATE_ACCENT });
    }
  }
  // End-gable center columns on west & east colonnade sides
  for (const cx of [-5.7, 5.7]) {
    column(cx, 0, zPlinth, z1Top, 0.18, { tint: GATE_WOOD, base: true });
    dougong(cx, 0, z1Top - 0.12, { scale: 0.92, tint: GATE_WOOD_DARK, beamTint: SLATE_ACCENT });
  }
  // Perimeter tie beams, aged slate-blue civic frieze band & queti spandrels
  for (const cy of colYs) {
    beam([-5.95, cy, z1Top - 0.14], [5.95, cy, z1Top - 0.14], 0.22, 0.28, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
    beam([-5.85, cy, z1Top - 0.46], [5.85, cy, z1Top - 0.46], 0.18, 0.20, { mat: 'timber', tint: SLATE_ACCENT, keep: true });
    for (let i = 0; i < colXs.length - 1; i++) {
      const a = colXs[i], b = colXs[i + 1];
      queti(a + 0.18, cy, z1Top - 0.34, { dir: 1, w: 0.44, h: 0.28, tint: GATE_WOOD_DARK });
      queti(b - 0.18, cy, z1Top - 0.34, { dir: -1, w: 0.44, h: 0.28, tint: GATE_WOOD_DARK });
    }
  }
  for (const cx of [-5.7, 5.7]) {
    beam([cx, -2.4, z1Top - 0.14], [cx, 2.4, z1Top - 0.14], 0.22, 0.28, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
    beam([cx, -2.3, z1Top - 0.46], [cx, 2.3, z1Top - 0.46], 0.18, 0.20, { mat: 'timber', tint: SLATE_ACCENT, keep: true });
  }
  // Carved timber gallery railings along north & south lower colonnade (leaving central & side entries open)
  for (const cy of colYs) {
    for (const [x0, x1] of [[-5.55, -3.55], [-3.28, -1.28], [1.28, 3.28], [3.55, 5.55]]) {
      for (const rz of [0.26, 0.86]) beam([x0, cy, zPlinth + rz], [x1, cy, zPlinth + rz], 0.06, 0.08, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
      const nB = 7;
      for (let i = 1; i < nB; i++) {
        const bx = mix(x0, x1, i / nB);
        beam([bx, cy, zPlinth + 0.26], [bx, cy, zPlinth + 0.86], 0.036, 0.036, { mat: 'timber', up: UP, tint: GATE_WOOD });
      }
    }
  }
  // Recessed Lower Core Watch Hall (x = -4.2..+4.2, y = -1.32..+1.32) with deep recessed double doors & glowing oiled-paper lattice windows
  for (const sy of [-1.32, 1.32]) {
    const sgn = Math.sign(sy);
    // Grey-brick dado base + timber-framed walls with door & flanking lattice windows
    if (sgn < 0) {
      wall('brick', -4.2, 4.2, zPlinth, zPlinth + 1.05, sy, { holes: [[-0.88, 0.88, zPlinth, zPlinth + 1.05]], tint: BRICK_WALL, shift: 17 });
      wall('lime', -4.2, 4.2, zPlinth + 1.05, z1Top - 0.1, sy, {
        holes: [[-0.88, 0.88, zPlinth, zPlinth + 2.35], [-3.45, -1.65, zPlinth + 1.08, zPlinth + 2.30], [1.65, 3.45, zPlinth + 1.08, zPlinth + 2.30]],
        tint: [0.84, 0.81, 0.75], shift: 23
      });
    } else {
      within([4.2, sy], { quarter: 2 }, () => {
        wall('brick', 0, 8.4, zPlinth, zPlinth + 1.05, 0, { holes: [[3.32, 5.08, zPlinth, zPlinth + 1.05]], tint: BRICK_WALL, shift: 31 });
        wall('lime', 0, 8.4, zPlinth + 1.05, z1Top - 0.1, 0, {
          holes: [[3.32, 5.08, zPlinth, zPlinth + 2.35], [0.75, 2.55, zPlinth + 1.08, zPlinth + 2.30], [5.85, 7.65, zPlinth + 1.08, zPlinth + 2.30]],
          tint: [0.84, 0.81, 0.75], shift: 37
        });
      });
    }
    // Deep recessed wooden double doorway + slightly ajar door leaf
    block('timber', [0, sy - sgn * 0.04, zPlinth + 2.38], [2.04, 0.24, 0.14], { grain: 0, tint: GATE_WOOD_DARK, keep: true });
    for (const dx of [-0.90, 0.90]) block('timber', [dx, sy - sgn * 0.04, zPlinth + 1.18], [0.12, 0.24, 2.38], { tint: GATE_WOOD_DARK, keep: true });
    block('dark', [0, sy - sgn * 0.78, zPlinth + 1.18], [1.78, 0.06, 2.34], { keep: true });
    within([-0.84, sy - sgn * 0.10, zPlinth], { angle: sgn < 0 ? 0.22 : Math.PI - 0.22 }, () => {
      boards(0, 0.82, 0, 0.04, 2.30, GATE_WOOD_DARK, { w: 0.20, thick: 0.06 });
    });
    within([0.84, sy - sgn * 0.10, zPlinth], { mirrored: true, angle: sgn < 0 ? -0.05 : Math.PI + 0.05 }, () => {
      boards(0, 0.82, 0, 0.04, 2.30, GATE_WOOD_DARK, { w: 0.20, thick: 0.06 });
    });
    // Flanking recessed warm oiled-paper lattice windows
    for (const [wx0, wx1] of [[-3.45, -1.65], [1.65, 3.45]]) {
      const wcx = (wx0 + wx1) * 0.5;
      block('timber', [wcx, sy + sgn * 0.04, zPlinth + 1.04], [1.96, 0.24, 0.10], { grain: 0, tint: GATE_WOOD_DARK, keep: true });
      block('timber', [wcx, sy + sgn * 0.04, zPlinth + 2.34], [1.96, 0.24, 0.10], { grain: 0, tint: GATE_WOOD_DARK, keep: true });
      block('oiledPaper', [wcx, sy - sgn * 0.14, zPlinth + 1.69], [1.76, 0.05, 1.22], { keep: true });
      for (let gx = wx0 + 0.30; gx < wx1 - 0.1; gx += 0.30) {
        beam([gx, sy - sgn * 0.08, zPlinth + 1.08], [gx, sy - sgn * 0.08, zPlinth + 2.30], 0.026, 0.032, { mat: 'timber', up: UP, tint: GATE_WOOD_DARK });
      }
      for (const gz of [1.38, 1.68, 1.98]) {
        beam([wx0, sy - sgn * 0.08, zPlinth + gz], [wx1, sy - sgn * 0.08, zPlinth + gz], 0.026, 0.032, { mat: 'timber', tint: GATE_WOOD_DARK });
      }
    }
  }
  // Core side walls (west & east)
  for (const sx of [-4.2, 4.2]) {
    block('brick', [sx, 0, zPlinth + 0.52], [0.28, 2.66, 1.05], { tint: BRICK_WALL, keep: true });
    block('lime', [sx, 0, zPlinth + 2.08], [0.26, 2.66, 2.08], { tint: [0.84, 0.81, 0.75], keep: true });
  }
  // Four warm hanging watch-lanterns under the lower colonnade eaves
  for (const lx of [-2.28, 2.28]) for (const ly of [-2.42, 2.42]) {
    lantern(lx, ly, z1Top - 0.74, 0.21, [1.0, 0.76, 0.42], 0.36);
  }

  // LOWER SKIRT HIPPED ROOF (重檐下檐, upturned eaves sweeping out to 14.8 x 7.7 m!)
  within([0, 0], {}, () => {
    hipped(7.4, 3.85, z1Top - 0.36, 2.35, { lift: 0.48, flat: 3.55, cut: 0.46, tint: 0.68 });
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      eaveBell(sx * 7.45, sy * 3.92, z1Top + 0.02, 1.05);
    }
  });

  // UPPER WATCH STOREY (z = 10.84..13.12 m): 9.2 x 3.8 m open timber gallery with drum, bell & 望江楼 plaques!
  block('board', [0, 0, z2Floor - 0.06], [9.4, 4.0, 0.14], { scale: 2, tint: GATE_WOOD_DARK, keep: true });
  const uColXs = [-4.4, -2.2, 0, 2.2, 4.4];
  const uColYs = [-1.76, 1.76];
  for (const cx of uColXs) for (const cy of uColYs) {
    column(cx, cy, z2Floor, z2Top, 0.15, { tint: GATE_WOOD, base: false });
    dougong(cx, cy, z2Top - 0.10, { scale: 0.84, tint: GATE_WOOD_DARK, beamTint: SLATE_ACCENT });
  }
  for (const cy of uColYs) {
    beam([-4.65, cy, z2Top - 0.12], [4.65, cy, z2Top - 0.12], 0.19, 0.24, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
    beam([-4.55, cy, z2Top - 0.40], [4.55, cy, z2Top - 0.40], 0.15, 0.18, { mat: 'timber', tint: SLATE_ACCENT, keep: true });
    // Continuous carved upper watch balustrade
    for (const rz of [0.22, 0.82]) beam([-4.4, cy, z2Floor + rz], [4.4, cy, z2Floor + rz], 0.06, 0.07, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
    for (let i = 1; i < 24; i++) {
      const bx = mix(-4.4, 4.4, i / 24);
      beam([bx, cy, z2Floor + 0.22], [bx, cy, z2Floor + 0.82], 0.032, 0.032, { mat: 'timber', up: UP, tint: GATE_WOOD });
    }
  }
  for (const cx of [-4.4, 4.4]) {
    beam([cx, -1.9, z2Top - 0.12], [cx, 1.9, z2Top - 0.12], 0.19, 0.24, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
    for (const rz of [0.22, 0.82]) beam([cx, -1.76, z2Floor + rz], [cx, 1.76, z2Floor + rz], 0.06, 0.07, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
    for (let i = 1; i < 10; i++) {
      const by = mix(-1.76, 1.76, i / 10);
      beam([cx, by, z2Floor + 0.22], [cx, by, z2Floor + 0.82], 0.032, 0.032, { mat: 'timber', up: UP, tint: GATE_WOOD });
    }
  }
  // Dark interior watch-gallery ceiling soffit + signal drum & bronze alarm bell inside!
  block('dark', [0, 0, z2Top + 0.08], [8.8, 3.5, 0.06], { keep: true });
  watchDrumAndBell(z2Floor);
  // Hero Carved Dark-Wood Gate Tower Plaques (望 江 楼) on BOTH South (inside city) and North (over moat) faces!
  for (const sy of [-1.88, 1.88]) {
    const sgn = Math.sign(sy);
    block('timber', [0, sy, z2Top - 0.56], [2.88, 0.14, 0.94], { grain: 0, r: 0.014, tint: GATE_WOOD_DARK, keep: true });
    if (sgn < 0) {
      quad('towerPlaque',
        [-1.34, sy - 0.078, z2Top - 0.98], [1.34, sy - 0.078, z2Top - 0.98],
        [1.34, sy - 0.078, z2Top - 0.14], [-1.34, sy - 0.078, z2Top - 0.14],
        [0, -1, 0], { tint: 1 });
    } else {
      quad('towerPlaque',
        [1.34, sy + 0.078, z2Top - 0.98], [-1.34, sy + 0.078, z2Top - 0.98],
        [-1.34, sy + 0.078, z2Top - 0.14], [1.34, sy + 0.078, z2Top - 0.14],
        [0, 1, 0], { tint: 1 });
    }
  }
  // Warm lanterns flanking the upper watch gallery
  for (const lx of [-3.3, 3.3]) for (const ly of [-1.96, 1.96]) {
    lantern(lx, ly, z2Top - 0.68, 0.19, [1.0, 0.76, 0.42], 0.34);
  }

  // GRAND UPPER UPTURNED HIPPED ROOF peaking cleanly at z = 16.0 m + seated chiwen & ridgeBeasts!
  const roofZ = z2Top - 0.12; // 13.00 m
  const roofRise = 3.00; // peak = 16.00 m exact canon height!
  const flatHalf = 2.95;
  within([0, 0], {}, () => {
    hipped(6.2, 3.35, roofZ, roofRise, { lift: 0.68, flat: flatHalf, tint: 0.64 });
    ridge(-flatHalf, flatHalf, 0, () => roofZ + roofRise + 0.04, { kind: 'fine', tint: 0.48 });
    // Seated dragon-tail chiwen finials at both main ridge ends
    chiwen(-flatHalf, 0, roofZ + roofRise + 0.02, { dir: -1, scale: 1.05 });
    chiwen(flatHalf, 0, roofZ + roofRise + 0.02, { dir: 1, scale: 1.05 });
    // Seated corner ridge beasts (with concave sag matching hipped() curve!) & bronze eave bells
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      eaveBell(sx * 6.32, sy * 3.44, roofZ + 0.42, 1.0);
      ridgeBeasts(
        [sx * 6.08, sy * 3.32, roofZ + 0.72],
        [sx * flatHalf, 0, roofZ + roofRise + 0.04],
        { count: 5, scale: 0.85, sag: 0.28 }
      );
    }
  });
}

// ---- 3. Walkable West Rampart Stone Staircase (0 -> 7.0 m), Sentry Box & Signal Braziers
export function rampartStaircaseAndProps() {
  const { x0, x1, y0, y1 } = RAMP; // x: -24.0 -> -8.0, y: -5.8 -> -3.0
  const stairW = y1 - y0; // 2.8 m wide stone stairs
  const midY = (y0 + y1) * 0.5;
  const steps = 32;
  const run = (x1 - x0) / steps; // 0.50 m per tread
  const dz = WALL_H / steps; // 0.219 m per riser

  // Solid brick structural ramp base supporting the stairs flush against the south city wall face
  for (let i = 0; i < steps; i++) {
    const sx = x0 + (i + 0.5) * run;
    const h = (i + 1) * dz;
    block('brick', [sx, midY, h * 0.5 - 0.08], [run + 0.06, stairW - 0.24, Math.max(0.16, h - 0.14)], {
      grain: 0, tint: BRICK_WALL, keep: true
    });
    // Cut-granite stair tread slab
    block('stone', [sx, midY, h - 0.09], [run + 0.06, stairW, 0.18], {
      grain: 0, r: 0.018, rough: 0.005, tint: (i % 2 ? STONE : STONE_WARM), keep: true
    });
  }
  // Top rampart stair landing (x = -8.0..-5.8, y = -5.8..-3.0, z = 7.0 m) turning smoothly into the rampart!
  block('brick', [-6.9, midY, WALL_H * 0.5 - 0.08], [2.25, stairW - 0.20, WALL_H - 0.14], { grain: 0, tint: BRICK_WALL, keep: true });
  block('stone', [-6.9, midY, WALL_H - 0.07], [2.32, stairW + 0.08, 0.16], { grain: 0, r: 0.018, tint: STONE, keep: true });

  // Solid stepped grey-brick outer stair parapet wall extending cleanly down to z=0 + granite coping along south edge
  for (let i = 0; i < 8; i++) {
    const segX0 = mix(x0, x1, i / 8), segX1 = mix(x0, x1, (i + 1) / 8);
    const zTop = mix(0, WALL_H, (i + 0.5) / 8) + 0.94;
    block('brick', [(segX0 + segX1) * 0.5, y0 - 0.18, zTop * 0.5], [segX1 - segX0 + 0.08, 0.36, zTop], { grain: 0, tint: BRICK_WALL, keep: true });
    block('stone', [(segX0 + segX1) * 0.5, y0 - 0.18, zTop + 0.04], [segX1 - segX0 + 0.14, 0.44, 0.10], { grain: 0, r: 0.015, tint: STONE, keep: true });
  }
  // Solid landing south & east safety parapet down to z=0
  block('brick', [-6.9, y0 - 0.18, (WALL_H + 0.88) * 0.5], [2.4, 0.38, WALL_H + 0.88], { grain: 0, tint: BRICK_WALL, keep: true });
  block('stone', [-6.9, y0 - 0.18, WALL_H + 0.92], [2.48, 0.46, 0.10], { grain: 0, r: 0.015, tint: STONE, keep: true });
  block('brick', [-5.78, midY, (WALL_H + 0.88) * 0.5], [0.38, stairW + 0.2, WALL_H + 0.88], { grain: 0, tint: BRICK_WALL, keep: true });
  block('stone', [-5.78, midY, WALL_H + 0.92], [0.46, stairW + 0.28, 0.10], { grain: 0, r: 0.015, tint: STONE, keep: true });

  // Foot of stairs granite newel piers & warm street lamp post
  for (const sy of [y0 - 0.18, y1 - 0.16]) {
    block('stone', [x0 - 0.24, sy, 0.56], [0.46, 0.46, 1.12], { r: 0.025, tint: STONE_WARM, keep: true });
  }
  lampPost(x0 - 1.2, y0 - 0.5, 1);

  // RAMPART STORYTELLING PROPS (at z = 7.0 m)
  // Twin glowing cast-iron signal braziers flanking the Gate Tower!
  signalBrazier(-10.4, 1.45, WALL_H);
  signalBrazier(10.4, 1.45, WALL_H);
  // Watchman's timber sentry box on the west rampart overlooking the moat & approach
  sentryBox(-16.2, 0.65, WALL_H, { angle: -Math.PI / 2 });
  // Stacked dressed stone repair blocks & timber watch-lantern pole on the east rampart
  for (let i = 0; i < 4; i++) {
    block('stone', [15.5 + (i % 2) * 0.72, 1.2 + Math.floor(i / 2) * 0.48, WALL_H + 0.18], [0.66, 0.42, 0.34], {
      R: turn(0, 0, U(-0.08, 0.08)), r: 0.02, tint: STONE_DARK, keep: true
    });
  }
  within([15.8, -1.6, WALL_H], {}, () => lampPost(0, 0, -1));
}

// ---- 4. Inner Gate Plaza, Guardhouse (门房), Notice Pavilion, Scholar Tree & 1910 Town Houses
function simpleTownHouse(x, y, { w = 6.2, d = 7.8, quarter = 0, seed = 1, rich = false } = {}) {
  chance(seed, 31, w);
  const H1 = 3.1, H2 = 5.6, ridgeH = 7.6;
  within([x, y, 0], { quarter }, () => {
    contactAO(w * 0.5, d * 0.5, 0.01, w * 0.6, d * 0.6, 0.35);
    // Stone base plinth + ground floor boarded shopfront or brick/lime wall
    stones(0, w, 0, 0.42, -0.06, 0.24, { long: 1.0, tint: STONE_DARK, grown: 0.22 });
    if (rich) {
      wall('brick', 0, w, 0.40, H1, 0, { holes: [[w * 0.5 - 0.75, w * 0.5 + 0.75, 0.20, 2.28]], tint: [0.82, 0.80, 0.76], shift: seed * 7 });
    } else {
      boards(0.25, w - 0.25, 0.06, 0.22, H1 - 0.18, GATE_WOOD, { w: 0.26, thick: 0.05 });
      for (const sx of [0.12, w - 0.12]) beam([sx, 0, 0.2], [sx, 0, H1], 0.18, 0.18, { mat: 'timber', up: UP, tint: GATE_WOOD_DARK, keep: true });
    }
    // Recessed doorway (0.88 m deep dark vestibule — zero flat cutout!)
    const dx = w * 0.5;
    block('stone', [dx, -0.18, 0.10], [1.75, 0.44, 0.20], { grain: 0, r: 0.02, tint: STONE, keep: true });
    block('dark', [dx, 0.86, 1.24], [1.48, 0.06, 2.08], { keep: true });
    for (const sx of [dx - 0.76, dx + 0.76]) block('timber', [sx, 0.04, 1.24], [0.10, 0.24, 2.12], { tint: GATE_WOOD_DARK, keep: true });
    block('timber', [dx, 0.04, 2.30], [1.68, 0.26, 0.12], { grain: 0, tint: GATE_WOOD_DARK, keep: true });
    within([dx - 0.70, 0.16, 0.20], { angle: 0.24 }, () => boards(0, 0.68, 0, 0, 2.04, GATE_WOOD_DARK, { w: 0.22, thick: 0.05 }));
    within([dx + 0.70, 0.16, 0.20], { mirrored: true, angle: -0.06 }, () => boards(0, 0.68, 0, 0, 2.04, GATE_WOOD_DARK, { w: 0.22, thick: 0.05 }));

    // Upper lime-plaster storey + two recessed shuttered lattice windows
    wall('lime', 0, w, H1, H2, 0, {
      holes: [[w * 0.26 - 0.55, w * 0.26 + 0.55, H1 + 0.65, H1 + 1.85], [w * 0.74 - 0.55, w * 0.74 + 0.55, H1 + 0.65, H1 + 1.85]],
      tint: [0.88, 0.85, 0.79], shift: seed * 13
    });
    for (const wx of [w * 0.26, w * 0.74]) {
      block('timber', [wx, -0.02, H1 + 0.62], [1.22, 0.20, 0.08], { grain: 0, tint: GATE_WOOD_DARK, keep: true });
      block('timber', [wx, -0.02, H1 + 1.88], [1.22, 0.20, 0.08], { grain: 0, tint: GATE_WOOD_DARK, keep: true });
      block('oiledPaper', [wx, 0.18, H1 + 1.25], [1.08, 0.05, 1.18], { keep: true });
      for (const gx of [wx - 0.34, wx, wx + 0.34]) beam([gx, 0.12, H1 + 0.65], [gx, 0.12, H1 + 1.85], 0.025, 0.03, { mat: 'timber', up: UP, tint: GATE_WOOD_DARK });
      for (const gz of [H1 + 1.05, H1 + 1.45]) beam([wx - 0.54, 0.12, gz], [wx + 0.54, 0.12, gz], 0.025, 0.03, { mat: 'timber', tint: GATE_WOOD_DARK });
    }
    // Lower shop eave canopy + side/back solid enclosure + stepped white horse-head firewalls (马头墙)!
    const eL = Math.hypot(1.05, 0.42);
    tiled((u, s) => [u, -1.05 * (1 - s / eL), H1 - 0.38 + 0.42 * (s / eL)], -0.1, w + 0.1, eL, { tint: 0.72, slip: 0.02, rafters: 0.5 });
    prism('lime', 0, w, 0.15, d, 0, H2, { tint: [0.84, 0.81, 0.76], sides: 'blr' });
    // Stepped firewalls on left & right gable ends
    for (const sx of [0.14, w - 0.14]) {
      block('lime', [sx, d * 0.5, H2 + 1.15], [0.28, d + 0.3, 2.3], { tint: [0.88, 0.85, 0.80], keep: true });
      block('stone', [sx, d * 0.5, H2 + 2.34], [0.42, d + 0.44, 0.10], { grain: 0, tint: STONE_DARK, keep: true });
      block('lime', [sx, d * 0.5, H2 + 2.68], [0.28, d * 0.52, 0.68], { tint: [0.88, 0.85, 0.80], keep: true });
      block('stone', [sx, d * 0.5, H2 + 3.06], [0.42, d * 0.52 + 0.16, 0.10], { grain: 0, tint: STONE_DARK, keep: true });
    }
    // Black-tiled pitched main roof between the firewalls
    const rL = Math.hypot(d * 0.5 + 0.55, ridgeH - H2 + 0.15);
    for (const s of [-1, 1]) {
      tiled((u, v) => [u, d * 0.5 + s * (d * 0.5 + 0.55) * (1 - v / rL), H2 - 0.15 + (ridgeH - H2 + 0.15) * (v / rL)], 0.28, w - 0.28, rL, { tint: 0.68, slip: 0.02, rafters: 0.4 });
    }
    ridge(0.24, w - 0.24, d * 0.5, () => ridgeH + 0.05, { kind: 'plain', tint: 0.48 });
    lantern(dx, -0.82, H1 - 0.68, 0.18, [1.0, 0.78, 0.44], 0.32);
  });
}

export function innerGatePlazaAndHouses() {
  // Rain-dappled granite plaza paving covering the inner city gate square & south street
  paving(-15.5, 15.5, -36.0, -3.0, { long: 1.25, wide: 0.62, tint: 0.92 });
  // Worn stone paving running straight through the 4 m wide gate barrel vault & out to the outer bridge approach!
  paving(-2.2, 2.2, -3.2, 7.6, { long: 1.15, wide: 0.65, tint: 0.86 });
  // Wide ground skirt planes closing south, east & west horizons seamlessly (zero exposed edges from above!)
  const flatGround = (x0, x1, y0, y1, tint = 0.70) => skin('mud', (a, b) => [mix(x0, x1, a), mix(y0, y1, b), -0.03], 8, 8, { uv: (a, b, p) => [p[0] / 3.0, p[1] / 3.0], tint });
  flatGround(-126, -15.0, -96, -2.8, 0.70);
  flatGround(15.0, 126, -96, -2.8, 0.70);
  flatGround(-126, 126, -96, -35.6, 0.68);

  // GUARDHOUSE / WATCHMAN'S DUTY ROOM (门房, tucked flush against the inner east city wall x = 7.4..13.4, y = -6.8..-3.0)
  within([7.4, -6.8, 0], {}, () => {
    const W = 6.0, D = 3.8, H = 3.15;
    contactAO(W * 0.5, D * 0.5, 0.01, 3.6, 2.5, 0.46);
    stones(0, W, 0, 0.52, -0.06, 0.24, { long: 0.9, tint: STONE_DARK, grown: 0.28 });
    // Front wall facing south into the plaza with deep recessed door & warm oiled-paper lattice window
    wall('brick', 0, W, 0.50, 1.35, 0, { holes: [[1.05, 2.05, 0.22, 2.24]], tint: BRICK_WALL, shift: 71 });
    wall('lime', 0, W, 1.35, H, 0, {
      holes: [[1.05, 2.05, 0.22, 2.24], [3.25, 4.95, 1.18, 2.22]], tint: [0.85, 0.82, 0.76], shift: 73
    });
    // Side walls (west & east)
    within([0, D], { quarter: -1 }, () => { wall('brick', 0, D, 0, 1.35, 0, { tint: BRICK_WALL, shift: 77 }); wall('lime', 0, D, 1.35, H + 0.5, 0, { tint: [0.85, 0.82, 0.76], shift: 79 }); });
    within([W, 0], { quarter: 1 }, () => { wall('brick', 0, D, 0, 1.35, 0, { tint: BRICK_WALL, shift: 83 }); wall('lime', 0, D, 1.35, H + 0.5, 0, { tint: [0.85, 0.82, 0.76], shift: 89 }); });
    // Deep recessed plank doorway (0.95 m deep vestibule + ajar plank door)
    block('stone', [1.55, -0.20, 0.11], [1.26, 0.44, 0.22], { grain: 0, r: 0.02, tint: STONE, keep: true });
    for (const sx of [1.02, 2.08]) block('timber', [sx, 0.04, 1.24], [0.10, 0.24, 2.08], { tint: GATE_WOOD_DARK, keep: true });
    block('timber', [1.55, 0.04, 2.28], [1.24, 0.26, 0.12], { grain: 0, tint: GATE_WOOD_DARK, keep: true });
    block('dark', [1.55, 0.96, 1.24], [1.04, 0.06, 2.04], { keep: true });
    within([1.08, 0.16, 0.22], { angle: 0.34 }, () => boards(0, 0.94, 0, 0, 2.00, GATE_WOOD_DARK, { w: 0.22, thick: 0.05 }));
    // Recessed warm oiled-paper lattice window
    block('timber', [4.10, -0.02, 1.14], [1.86, 0.22, 0.09], { grain: 0, tint: GATE_WOOD_DARK, keep: true });
    block('timber', [4.10, -0.02, 2.26], [1.86, 0.22, 0.09], { grain: 0, tint: GATE_WOOD_DARK, keep: true });
    block('oiledPaper', [4.10, 0.18, 1.70], [1.68, 0.05, 1.04], { keep: true });
    for (const gx of [3.55, 3.85, 4.10, 4.35, 4.65]) beam([gx, 0.12, 1.18], [gx, 0.12, 2.22], 0.024, 0.03, { mat: 'timber', up: UP, tint: GATE_WOOD_DARK });
    for (const gz of [1.52, 1.88]) beam([3.26, 0.12, gz], [4.94, 0.12, gz], 0.024, 0.03, { mat: 'timber', tint: GATE_WOOD_DARK });
    // Single-slope lean-to tiled roof sloping down from city wall face (y=D, z=H+1.25) over front porch (y=-0.85, z=H-0.18)
    const rL = Math.hypot(D + 0.95, 1.45);
    tiled((u, s) => [u, -0.85 + (D + 0.95) * (s / rL), H - 0.18 + 1.45 * (s / rL)], -0.35, W + 0.35, rL, { tint: 0.68, slip: 0.025, rafters: 0.6 });
    // Porch posts, warm guardhouse lantern, wooden bench, firewood & halberd weapon rack!
    for (const px of [0.15, 2.95, 5.85]) {
      beam([px, -0.68, 0], [px, -0.68, H - 0.14], 0.13, 0.13, { mat: 'timber', up: UP, tint: GATE_WOOD_DARK, keep: true });
    }
    beam([0.1, -0.68, H - 0.18], [5.9, -0.68, H - 0.18], 0.13, 0.15, { mat: 'timber', tint: GATE_WOOD_DARK, keep: true });
    lantern(1.55, -0.84, H - 0.62, 0.19, [1.0, 0.78, 0.44], 0.34);
    bench(4.15, -0.58, 0, 1.35);
    weaponRack(6.25, 1.65, 0, { angle: Math.PI / 2 });
    firewood(6.2, 2.7, 1.3);
  });

  // Civic Notice Pavilion (官府告示亭) on west plaza & Ancient Scholar Tree (古槐) on east plaza
  noticePavilion(-9.2, -12.6, 0, { angle: 1.48 });
  scholarTree(10.2, -13.4, 0, { high: 8.6, seed: 77, planter: true });

  // Stone horse-hitching posts (拴马桩) & street watch-lantern posts framing the inner approach street
  for (const [hx, hy] of [[-5.6, -9.5], [5.6, -9.5], [-5.6, -18.5], [5.6, -18.5]]) {
    contactAO(hx, hy, 0.01, 0.38, 0.38, 0.36);
    block('stone', [hx, hy, 0.68], [0.22, 0.22, 1.36], { r: 0.024, rough: 0.006, tint: STONE_DARK, keep: true });
    tube('stone', [hx, hy, 1.36], [hx, hy, 1.56], 0.12, { r1: 0.06, sides: 8, tint: STONE_WARM, keep: true });
  }
  lampPost(-6.8, -10.5, 1);
  lampPost(6.8, -10.5, -1);
  lampPost(-6.8, -22.5, 1);
  lampPost(6.8, -22.5, -1);

  // Flanking 2-Storey 1910 Jiangnan Town Houses lining the main street entering the city (West & East rows)
  simpleTownHouse(-12.5, -16.2, { w: 6.4, d: 7.8, quarter: 1, seed: 101, rich: false });
  simpleTownHouse(-12.5, -23.0, { w: 6.4, d: 7.8, quarter: 1, seed: 102, rich: true });
  simpleTownHouse(-12.5, -29.8, { w: 6.4, d: 7.8, quarter: 1, seed: 103, rich: false });

  simpleTownHouse(12.5, -22.6, { w: 6.4, d: 7.8, quarter: -1, seed: 104, rich: false });
  simpleTownHouse(12.5, -29.4, { w: 6.4, d: 7.8, quarter: -1, seed: 105, rich: true });
  simpleTownHouse(12.5, -36.2, { w: 6.4, d: 7.8, quarter: -1, seed: 106, rich: false });

  // Side street walls enclosing east/west gaps behind guardhouse & stair
  within([-25.0, -10.2], {}, () => streetWall(12.2, 3.0, { shift: 12 }));
  within([13.6, -10.2], {}, () => streetWall(14.0, 3.0, { shift: 19 }));
}

// ---- 5. Outer Reflective City Moat (护城河), Three-Arch Cut-Granite Bridge & Willow Country Bank
export function outerMoatBridgeAndBank() {
  // Outer city gate stone apron (y = 3.0..8.0) & mossy granite moat quay walls along both banks (y = 8.0 & y = 22.0)
  paving(-12.0, 12.0, 3.0, MOAT_Y0 - 0.1, { long: 1.2, wide: 0.62, tint: 0.90 });
  const flatGround = (x0, x1, y0, y1, tint = 0.66) => skin('mud', (a, b) => [mix(x0, x1, a), mix(y0, y1, b), -0.03], 8, 6, { uv: (a, b, p) => [p[0] / 3.2, p[1] / 3.2], tint });
  flatGround(-126, -11.6, 2.8, MOAT_Y0 + 0.2, 0.68);
  flatGround(11.6, 126, 2.8, MOAT_Y0 + 0.2, 0.68);
  // South & north moat quay walls along central 96 m + solid granite embankments on far wings
  within([48, MOAT_Y0], { quarter: 2 }, () => quay(0, 96, { gaps: [[45.5, 50.5]] }));
  within([-48, MOAT_Y1], {}, () => quay(0, 96, { gaps: [[45.5, 50.5], [32, 37]] }));
  for (const [qx0, qx1] of [[-126, -47.8], [47.8, 126]]) {
    block('stone', [(qx0 + qx1) * 0.5, MOAT_Y0 - 0.15, -0.8], [qx1 - qx0, 0.5, 1.7], { grain: 0, tint: STONE_DARK, keep: true });
    block('stone', [(qx0 + qx1) * 0.5, MOAT_Y1 + 0.15, -0.8], [qx1 - qx0, 0.5, 1.7], { grain: 0, tint: STONE_DARK, keep: true });
  }
  // Stone water-landing steps down into the moat & mooring post on north-west bank
  within([-14.5, MOAT_Y1], {}, () => landing(4.6, 1.5));
  mooring(-15.5, MOAT_Y1 + 0.6);
  // Moored covered Jiangnan canal boat floating peacefully on the moat water!
  within([-11.8, 12.6, WATER + 0.02], { angle: 0.18 }, () => boat({ long: 5.4, wide: 1.28, cover: true }));

  // THREE-ARCH CUT-GRANITE MOAT BRIDGE (护城河石桥, x = -2.35..+2.35, y = 6.4..23.6)
  const { cy, half, flat, top, side } = BRIDGE;
  const deckN = 28;
  const dy = (half * 2) / deckN;
  for (let i = 0; i < deckN; i++) {
    const py = cy - half + (i + 0.5) * dy;
    const pz = moatBridgeAt(py);
    const zF = moatBridgeAt(py + 0.25), zB = moatBridgeAt(py - 0.25);
    const pitch = Math.atan2(zF - zB, 0.50);
    for (const sx of [-1.15, 0, 1.15]) {
      block('stone', [sx, py, pz - 0.11], [1.46, dy + 0.04, 0.22], {
        R: turn(pitch, 0, 0), grain: 0, r: 0.018, rough: 0.005, tint: (i % 2 ? STONE : STONE_WARM), keep: true
      });
    }
  }
  // Three stone arches: center main arch (y=15.0, R=2.40) + two lower flanking arches seated cleanly beneath the sloping deck
  const arches = [
    { ay: cy, R: 2.35, cz: WATER - 0.04 },
    { ay: cy - 4.75, R: 1.12, cz: WATER - 0.10 },
    { ay: cy + 4.75, R: 1.12, cz: WATER - 0.10 }
  ];
  // Solid stone cutwater piers standing firmly in the moat bed between the arches!
  for (const py of [cy - 3.05, cy + 3.05]) {
    block('stone', [0, py, WATER + 0.45], [side * 2 + 0.25, 1.15, 2.35], { grain: 0, r: 0.03, rough: 0.010, tint: MOSSY, keep: true });
    // Pointed triangular cutwater noses upstream & downstream
    for (const sx of [-1, 1]) {
      block('stone', [sx * (side + 0.32), py, WATER + 0.32], [0.58, 0.58, 1.85], {
        R: turn(0, 0, Math.PI / 4), r: 0.03, tint: MOSSY, keep: true
      });
    }
  }
  // Curved granite arch voussoirs + vaulted stone arch soffits + spandrel side masonry + solid stone bridge parapets!
  for (const ar of arches) {
    skin('stone', (a, b) => {
      const th = Math.PI * a;
      return [mix(-side + 0.08, side - 0.08, b), ar.ay + Math.cos(th) * ar.R, ar.cz + Math.sin(th) * ar.R];
    }, fine ? 18 : 10, 4, { uv: (a, b) => [a * 5.0, b * 2.5], tint: [0.62, 0.62, 0.56], flip: true });
    const Nv = ar.R > 2 ? 15 : 11;
    for (const sx of [-1, 1]) {
      for (let i = 0; i < Nv; i++) {
        const a = Math.PI * (i + 0.5) / Nv;
        const rMid = ar.R + 0.16;
        block('stone', [sx * (side - 0.14), ar.ay + Math.cos(a) * rMid, ar.cz + Math.sin(a) * rMid], [0.34, 0.34, Math.PI * ar.R / Nv * 1.06], {
          R: turn(a - Math.PI / 2, 0, 0), grain: 1, r: 0.02, rough: 0.006, tint: (i % 2 ? STONE : STONE_WARM), keep: true
        });
      }
    }
  }
  // Bridge side spandrel skirts & solid carved stone parapets with lotus-bud posts!
  for (const sx of [-1, 1]) {
    const segs = 12;
    for (let i = 0; i < segs; i++) {
      const ya = mix(cy - half, cy + half, i / segs), yb = mix(cy - half, cy + half, (i + 1) / segs);
      const za = moatBridgeAt(ya), zb = moatBridgeAt(yb);
      const ym = (ya + yb) * 0.5, zm = (za + zb) * 0.5;
      const L = Math.hypot(yb - ya, zb - za), pitch = Math.atan2(zb - za, yb - ya);
      block('stone', [sx * (side - 0.12), ym, zm + 0.36], [0.22, L - 0.02, 0.64], {
        R: turn(pitch, 0, 0), grain: 1, r: 0.02, rough: 0.005, tint: STONE, keep: true
      });
      block('stone', [sx * (side - 0.12), ym, zm + 0.72], [0.30, L + 0.02, 0.11], {
        R: turn(pitch, 0, 0), grain: 1, r: 0.022, rough: 0.005, tint: STONE_WARM, keep: true
      });
      const hUnder = Math.max(0.20, zm - (WATER + 0.35));
      if (Math.abs(ym - cy) > 1.8 && Math.abs(ym - (cy - 5.1)) > 1.2 && Math.abs(ym - (cy + 5.1)) > 1.2) {
        block('stone', [sx * (side - 0.14), ym, zm - hUnder * 0.5 - 0.10], [0.28, L + 0.04, hUnder], {
          grain: 1, r: 0.02, rough: 0.008, tint: MOSSY, keep: true
        });
      }
    }
    for (const py of [cy - half, cy - 5.8, cy - 2.6, cy, cy + 2.6, cy + 5.8, cy + half]) {
      const pz = moatBridgeAt(py);
      block('stone', [sx * (side - 0.12), py, pz + 0.44], [0.28, 0.28, 0.94], { r: 0.024, rough: 0.005, tint: STONE, keep: true });
      tube('stone', [sx * (side - 0.12), py, pz + 0.92], [sx * (side - 0.12), py, pz + 1.14], 0.11, {
        sides: 10, rows: 5, tint: STONE_WARM, keep: true,
        bulge: t => 0.05 + 0.075 * Math.sin(Math.PI * Math.pow(t, 0.7))
      });
    }
  }
  // Moat bed floor under water
  skin('mud', (a, b) => [mix(-126, 126, a), mix(MOAT_Y0 - 0.5, MOAT_Y1 + 0.5, b), WATER - 1.35], 6, 4, {
    uv: (a, b, p) => [p[0] / 3, p[1] / 3], tint: [0.16, 0.20, 0.18]
  });

  // NORTH COUNTRY ROAD, MILEPOST, WEEPING WILLOWS & BOUNDED ROLLING FOOTHILLS (360° horizon closure!)
  paving(-2.4, 2.4, MOAT_Y1 + 0.1, 40.0, { long: 1.35, wide: 0.72, tint: 0.84 });
  flatGround(-126, 126, MOAT_Y1 - 0.1, 44.0, 0.66);
  // Bounded gentle rolling foothills beyond y = 43 spanning x = -140..+140 (a->x, b->y -> upward +Z normals!)
  skin('mud', (a, b) => {
    const x = mix(-140, 140, a), y = mix(43.2, 128.0, b);
    const d = Math.max(0, y - 43.2);
    const h = 7.4 * Math.tanh(d / 32.0) * (0.68 + 0.32 * Math.sin(x * 0.055 + 1.1));
    return [x, y, -0.04 + h];
  }, 26, 14, { uv: (a, b, p) => [p[0] / 4.2, p[1] / 4.2], tint: [0.44, 0.46, 0.36] });

  // Stone country milepost (官道界碑) & watch lantern on the north bridgehead
  block('stone', [3.4, 25.0, 0.55], [0.46, 0.18, 1.10], { r: 0.022, rough: 0.008, tint: STONE_DARK, keep: true });
  lampPost(-3.4, 24.4, -1);
  lampPost(3.4, 24.4, -1);

  // Waterside weeping willows overhanging the outer moat banks + wild reeds & bamboo copses!
  for (const [wx, wy, h, sd] of [
    [-9.2, MOAT_Y1 + 1.4, 6.8, 21],
    [10.4, MOAT_Y1 + 1.6, 7.2, 22],
    [22.5, MOAT_Y1 + 1.8, 6.6, 23],
    [-24.0, MOAT_Y1 + 1.5, 6.4, 24],
    [16.5, MOAT_Y0 - 1.6, 6.2, 25],
    [-19.5, MOAT_Y0 - 1.5, 6.0, 26]
  ]) {
    chance(sd, 19);
    within([wx, wy, -0.04], { angle: U(0, 6.28) }, () => willow(h));
  }
  for (const [bx, by, sd] of [[-18.5, 29.0, 31], [17.5, 28.5, 32], [28.0, 32.0, 33]]) {
    within([bx, by, -0.02], {}, () => bambooClump(5.4, sd));
  }
  // Waterline tufts & reeds along moat banks
  if (fine) {
    chance(404, 17);
    for (let i = 0; i < 42; i++) {
      const rx = U(-28, 28);
      if (Math.abs(rx) < 3.4) continue;
      const ry = (i % 2 ? MOAT_Y0 + 0.18 : MOAT_Y1 - 0.18);
      tuft(rx, ry, WATER + 0.04, U(0.32, 0.68), 8);
    }
  }
}

// ---- 6. Distant 1910 Town Roofs Closing the Southern Horizon (back: true)
export function distantSouthTown() {
  const specs = [
    [-26, -34, 6.4, 7.8, 0, 201], [-18, -38, 6.4, 7.8, 0, 202], [-8, -42, 6.8, 8.0, 0, 203],
    [2, -43, 6.8, 8.0, 0, 204], [14, -40, 6.4, 7.8, 0, 205], [24, -34, 6.4, 7.8, 0, 206],
    [-24, -18, 6.2, 7.6, 0, 207], [22, -18, 6.2, 7.6, 0, 208]
  ];
  for (const [x, y, w, d, q, sd] of specs) {
    simpleTownHouse(x, y, { w, d, quarter: q, seed: sd, rich: sd % 2 === 0 });
  }
}
