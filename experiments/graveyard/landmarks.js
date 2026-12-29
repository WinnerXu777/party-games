// Landmarks of Quarter 9: Graveyard (坟地 — outside the East Gate, 32 x 36 m).
// Matches docs/manor-horror/town.md & antigravity-task-list-seven.md (#56–#60):
// - South Stone Gateway (3 m wide) with pale white paper mourning lanterns
// - Winding 1.4 m stone flagstone ring path climbing the gentle hillside
// - Swept Nameless Grave in the center with a burning clay oil lamp, incense & bamboo broom (#56)
// - Rich Family's Horseshoe-Shaped Stone Tomb at top right (6 x 5 m, #58)
// - Graveyard Keeper's Rammed-Earth Hut at top left (4.4 x 3.6 m, patched thatch/tile roof, torn paper window, spades, rope & firewood, #60)
// - ~32 uneven hillside earth mounds in 3 poor grave variants (#59) + white mourning paper accents
// - Low broken stone/brick perimeter wall with north exit gap (#57)
// - Monumental East City Wall & Two-Storey East Gate Tower closing the western skyline
import {
  U, rnd, mix, smooth, clamp, wob, add, unit, cross, turn,
  within, solid, block, beam, tube, skin, wall, tiled, tuft, cloth,
  chance, mesh, fine, COLS,
  stones, boards, plank, prism, lattice, ridge, WOOD,
  UP, STONE, STONE_WARM, STONE_DARK, MOSSY, BRONZE_DARK, BRONZE_WARM,
  splineTube, relief, contactAO, quad,
  GRAVE_STONE, GRAVE_STONE_MOSS, WHITE_PAPER, EARTH_MOUND, EARTH_FRESH, RAMMED_EARTH, THATCH_TINT,
  hillZ, gravePaper, graveMound, bentPine, oilLamp, mourningLantern,
  spade, ropeCoil, firewoodStack, bambooBroom, ashRing
} from './grave-kit.js';
import { hipped, jarOn } from '../canal-street/landmarks.js';

export { hillZ, bentPine };

// ---- 1. Continuous sculpted hillside terrain mesh covering compound + surrounding hills
export function hillsideTerrain() {
  // Inner high-detail compound terrain (-22..22, -26..24); a->x, b->y gives (+x)x(+y) = +z upward normals!
  skin('earthGround', (a, b) => {
    const x = mix(-22, 22, a), y = mix(-26, 24, b);
    return [x, y, hillZ(x, y)];
  }, fine ? 40 : 18, fine ? 36 : 16, {
    uv: (a, b, p) => [p[0] / 2.2, p[1] / 2.2],
    tint: [0.56, 0.54, 0.44]
  });
  // Outer rolling hillside skirts closing all horizons seamlessly (0.6 m overlap prevents any seam slit)
  const skirt = (x0, x1, y0, y1, nx, ny) => {
    skin('earthGround', (a, b) => {
      const x = mix(x0, x1, a), y = mix(y0, y1, b);
      return [x, y, hillZ(x, y) - 0.03];
    }, nx, ny, { uv: (a, b, p) => [p[0] / 3.2, p[1] / 3.2], tint: [0.48, 0.47, 0.38] });
  };
  skirt(-64, 72, 23.4, 86, 20, 14);
  skirt(21.4, 72, -58, 24.6, 14, 16);
  skirt(-64, 72, -72, -25.4, 16, 10);
  skirt(-64, -21.4, -26.4, 24.6, 10, 14);
}

// ---- 2. Winding 1.4 m mossy granite flagstone ring path + spurs
function stonePathSegment(pts, width = 1.45, step = 0.72) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const dist = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.round(dist / step));
    const ang = Math.atan2(y1 - y0, x1 - x0);
    const cx = Math.cos(ang), sy = Math.sin(ang);
    for (let k = 0; k < n; k++) {
      const f = (k + 0.5) / n;
      const px = mix(x0, x1, f), py = mix(y0, y1, f);
      const pz = hillZ(px, py);
      // Local tangent pitch & roll so flagstones follow hillside slope flush
      const zF = hillZ(px + cx * 0.35, py + sy * 0.35), zB = hillZ(px - cx * 0.35, py - sy * 0.35);
      const zL = hillZ(px - sy * 0.35, py + cx * 0.35), zR = hillZ(px + sy * 0.35, py - cx * 0.35);
      const pitch = Math.atan2(zF - zB, 0.70);
      const roll = Math.atan2(zR - zL, 0.70);
      const slabL = dist / n - 0.04;
      const tint = GRAVE_STONE.map(v => v * U(0.84, 1.04));
      within([px, py, pz + 0.012], { angle: ang }, () => {
        // Two staggered slabs across path width for natural old cobbled look
        const split = (k % 2 === 0 ? 0.14 : -0.14);
        const wA = width * 0.5 + split - 0.02, wB = width * 0.5 - split - 0.02;
        block('stone', [0, -width * 0.25 + split * 0.5, 0], [slabL, wA, 0.12], {
          R: turn(roll, -pitch, 0), grain: 0, r: 0.020, rough: 0.008, tint, keep: true, skip: 'z-'
        });
        block('stone', [0, width * 0.25 + split * 0.5, 0], [slabL, wB, 0.12], {
          R: turn(roll, -pitch, 0), grain: 0, r: 0.020, rough: 0.008, tint: tint.map(v => v * U(0.92, 1.06)), keep: true, skip: 'z-'
        });
      });
    }
  }
}

export function ringFlagstonePath() {
  // South approach road from East City Gate to the South Stone Gateway and up into the ring split
  stonePathSegment([[0, -24.5], [0, -17.0], [0, -11.6]], 1.65, 0.76);
  // West arc of the ring path climbing past pines up to the Keeper's Hut & north junction
  stonePathSegment([
    [0, -11.6], [-4.2, -10.8], [-7.4, -7.2], [-8.0, -1.2],
    [-7.4, 4.4], [-5.2, 8.8], [-2.0, 12.6], [0, 13.4]
  ], 1.42, 0.74);
  // East arc of the ring path climbing up to the Rich Horseshoe Tomb & north junction
  stonePathSegment([
    [0, -11.6], [4.2, -10.8], [7.4, -7.2], [8.0, -1.2],
    [7.4, 4.8], [5.2, 9.6], [2.0, 12.6], [0, 13.4]
  ], 1.42, 0.74);
  // Short spurs: to Swept Nameless Grave, Keeper's Hut front step, Rich Tomb forecourt, and North Broken-Wall Gap
  stonePathSegment([[0, -11.6], [0, -4.6]], 1.25, 0.70);
  stonePathSegment([[-6.8, 6.2], [-8.4, 7.6], [-9.2, 8.2]], 1.18, 0.62);
  stonePathSegment([[5.4, 9.2], [7.2, 8.8]], 1.35, 0.65);
  stonePathSegment([[0, 13.4], [0, 19.2]], 1.35, 0.72);
  // West spur connecting out toward the East City Gate road
  stonePathSegment([[-1.0, -21.2], [-10.0, -21.0], [-21.5, -20.5]], 2.1, 0.90);
}

// ---- 3. South Stone Gateway (义冢石牌坊, 3 m wide opening at y = -17)
export function stoneGateway() {
  const z0 = hillZ(0, -17.0);
  within([0, -17.0, z0], {}, () => {
    solid(-2.3, -1.5, -0.5, 0.5, 0, 4.1);
    solid(1.5, 2.3, -0.5, 0.5, 0, 4.1);
    solid(-2.5, 2.5, -0.5, 0.5, 3.2, 4.4);
    contactAO(-1.85, 0, 0.01, 0.92, 0.92, 0.48);
    contactAO(1.85, 0, 0.01, 0.92, 0.92, 0.48);

    // Twin weathered granite pillars with carved drum plinths & buttress stones
    for (const sx of [-1.85, 1.85]) {
      block('stone', [sx, 0, 0.20], [0.76, 1.24, 0.40], { r: 0.025, rough: 0.008, tint: STONE_DARK, keep: true });
      block('stone', [sx, 0, 0.52], [0.56, 0.88, 0.28], { r: 0.022, rough: 0.006, tint: GRAVE_STONE_MOSS, keep: true });
      // Front/back stone stabilizer drums (抱鼓石)
      for (const sy of [-0.46, 0.46]) {
        block('stone', [sx, sy, 0.84], [0.26, 0.34, 0.58], { r: 0.035, rough: 0.008, tint: GRAVE_STONE, keep: true });
      }
      // Tall square granite gate post
      block('stone', [sx, 0, 2.15], [0.38, 0.38, 3.30], { r: 0.022, rough: 0.006, tint: GRAVE_STONE, keep: true });
      // Side stone wing stubs linking cleanly into the broken perimeter wall
      block('stone', [sx + Math.sign(sx) * 0.58, 0, 0.85], [0.85, 0.36, 1.70], { r: 0.02, rough: 0.008, tint: STONE_DARK, keep: true });
      // Carved projecting wooden lantern bracket arms + pale white paper mourning lanterns!
      beam([sx, 0, 3.12], [sx + Math.sign(sx) * 0.32, -0.58, 3.12], 0.09, 0.11, { mat: 'timber', tint: WOOD.dark, keep: true });
      mourningLantern(sx + Math.sign(sx) * 0.32, -0.58, 2.66, 0.22);
    }
    // Lower & upper carved granite crossbeams (额枋)
    block('stone', [0, 0, 3.12], [4.55, 0.34, 0.30], { grain: 0, r: 0.02, rough: 0.006, tint: GRAVE_STONE, keep: true });
    block('stone', [0, 0, 3.82], [4.75, 0.38, 0.26], { grain: 0, r: 0.02, rough: 0.006, tint: GRAVE_STONE_MOSS, keep: true });
    // Center carved weathered stone gateway plaque (义冢 / 公墓) set between the two lintels
    block('stone', [0, 0, 3.48], [1.72, 0.24, 0.58], { grain: 0, r: 0.016, tint: STONE_DARK, keep: true });
    quad('gatePlaque',
      [-0.78, -0.132, 3.24], [0.78, -0.132, 3.24],
      [0.78, -0.132, 3.72], [-0.78, -0.132, 3.72],
      [0, -1, 0], { tint: 1 });
    // Weathered black-tiled gateway cap roof + stone ridge
    within([0, 0], {}, () => {
      hipped(2.75, 1.05, 3.92, 1.15, { lift: 0.32, flat: 1.55, tint: 0.68 });
      ridge(-1.55, 1.55, 0, () => 5.12, { kind: 'plain', tint: 0.50 });
    });
    // Fluttering white mourning paper strips tied to the gateway crossbeam
    if (fine) {
      for (const px of [-1.25, -1.05, 1.08, 1.28]) {
        within([px, -0.18, 2.98], { angle: U(-0.2, 0.2) }, () => {
          cloth(-0.032, 0, 0, 0.064, U(0.36, 0.56), WHITE_PAPER, { folds: 2 });
        });
      }
    }
  });
}

// ---- 4. The Swept Nameless Grave in the Center (无字清扫坟, #56 grave_night + town.md)
// "One single grave in the middle is swept clean, a small oil lamp burns in front of it."
export function sweptNamelessGrave() {
  const gx = 0, gy = -1.2, z0 = hillZ(gx, gy);
  within([gx, gy, z0], {}, () => {
    solid(-1.2, 1.2, -0.2, 1.8, 0, 1.3);
    // Cleanly swept octagonal/square dressed granite forecourt apron (zero weeds!)
    for (let sx = -1.2; sx <= 1.21; sx += 0.80) {
      for (let sy = -1.85; sy <= 0.15; sy += 0.72) {
        block('stone', [sx, sy, -0.04], [0.78, 0.70, 0.12], {
          grain: 0, r: 0.012, rough: 0.003, tint: STONE.map(v => v * U(0.92, 1.02)), keep: true, skip: 'z-'
        });
      }
    }
    // Neat dressed granite curb ring around the freshly mounded dark earth grave
    const rx = 1.12, ry = 1.18, h = 0.88;
    const segs = 12;
    for (let i = 0; i < segs; i++) {
      const a = (i + 0.5) / segs * 6.283;
      block('stone', [Math.cos(a) * rx, 0.95 + Math.sin(a) * ry, 0.09], [0.22, 0.62, 0.20], {
        R: turn(0, 0, a), r: 0.018, rough: 0.004, tint: STONE_DARK, keep: true
      });
    }
    // Freshly tended weed-free dark earth dome
    skin('earthGround', (a, b) => {
      const ang = b * 6.2831853;
      const dome = h * Math.pow(Math.max(0, 1 - a * a), 0.74);
      return [Math.cos(ang) * (rx - 0.06) * a, 0.95 + Math.sin(ang) * (ry - 0.06) * a, 0.06 + dome];
    }, fine ? 6 : 3, fine ? 16 : 8, { uv: (a, b, p) => [p[0] / 1.2, p[1] / 1.2], tint: EARTH_FRESH });
    // Crisp white mourning paper weighted with a smooth stone atop the clean mound
    gravePaper(0, 0.95, 0.06 + h, 99);

    // Tall weathered COMPLETELY BLANK granite headstone (无字碑 — canon: "one grave has no name")
    contactAO(0, -0.32, 0.02, 0.72, 0.44, 0.46);
    block('stone', [0, -0.32, 0.10], [0.96, 0.46, 0.20], { r: 0.02, rough: 0.005, tint: STONE_DARK, keep: true });
    block('stone', [0, -0.32, 0.80], [0.58, 0.16, 1.24], { r: 0.022, rough: 0.005, tint: STONE_WARM, keep: true });
    // Moulded rounded stone cap on the blank headstone
    block('stone', [0, -0.32, 1.44], [0.68, 0.22, 0.10], { grain: 0, r: 0.02, tint: STONE, keep: true });
    tube('stone', [-0.26, -0.32, 1.50], [0.26, -0.32, 1.50], 0.10, { sides: 10, tint: STONE_WARM, keep: true });

    // Low stone offering slab directly in front of the blank tablet
    contactAO(0, -0.96, 0.02, 0.68, 0.42, 0.44);
    block('stone', [0, -0.96, 0.16], [1.08, 0.56, 0.32], { grain: 0, r: 0.02, rough: 0.004, tint: STONE, keep: true });

    // THE BURNING OIL LAMP (small glowing clay oil lamp right in front of the nameless grave!)
    oilLamp(0, -1.04, 0.32);

    // Small stone ash bowl with three burning incense sticks (thin rising smoke in look.js)
    tube('stone', [0.30, -0.92, 0.32], [0.30, -0.92, 0.44], 0.09, { r1: 0.105, sides: 10, tint: STONE_DARK, keep: true });
    tube('ash', [0.30, -0.92, 0.41], [0.30, -0.92, 0.455], 0.085, { r1: 0.04, sides: 10, tint: [0.82, 0.80, 0.76], keep: true });
    for (const [dx, dy] of [[-0.015, 0], [0.004, 0.012], [0.018, -0.008]]) {
      tube('timber', [0.30 + dx, -0.92 + dy, 0.44], [0.30 + dx * 1.4, -0.92 + dy * 1.4, 0.72], 0.004, { sides: 4, tint: [0.5, 0.35, 0.2], keep: true });
      tube('ember', [0.30 + dx * 1.4, -0.92 + dy * 1.4, 0.71], [0.30 + dx * 1.4, -0.92 + dy * 1.4, 0.732], 0.008, { sides: 5, tint: [1.2, 0.26, 0.05], keep: true });
    }
    // Pair of pale white mourning candles + folded white paper offering beside the lamp
    tube('whitePaper', [-0.30, -0.92, 0.32], [-0.30, -0.92, 0.50], 0.022, { sides: 8, tint: WHITE_PAPER, keep: true });
    tube('glow', [-0.30, -0.92, 0.50], [-0.30, -0.92, 0.56], 0.014, { r1: 0.003, sides: 6, tint: [1.1, 0.82, 0.42], keep: true });

    // Bamboo yard broom resting quietly against the east stone curb — someone just swept here!
    bambooBroom(1.06, -0.35, 0.02, { angle: 0.48 });
  });
}

// ---- 5. Rich Family's Horseshoe-Shaped Stone Tomb (圈椅墓, 6 x 5 m at NE top right, #58 grave_big)
export function richHorseshoeTomb() {
  const rx = 8.6, ry = 10.6, z0 = hillZ(rx, ry);
  within([rx, ry, z0], { angle: 0.42 }, () => {
    solid(-3.0, 3.0, -1.5, 2.8, 0, 1.8);
    // Paved mossy granite forecourt (4.8 x 3.6 m) with stepped front entrance
    for (let x = -2.2; x <= 2.21; x += 0.90) {
      for (let y = -2.4; y <= 1.21; y += 0.74) {
        block('stone', [x, y, -0.02], [0.87, 0.71, 0.14], {
          grain: 0, r: 0.016, rough: 0.006, tint: GRAVE_STONE.map(v => v * U(0.86, 1.02)), keep: true, skip: 'z-'
        });
      }
    }
    // Front entrance stone step & flanked low cheek curbs
    block('stone', [0, -2.92, -0.09], [2.45, 0.48, 0.16], { grain: 0, r: 0.02, tint: STONE_DARK, keep: true });

    // Curved horseshoe dressed-granite retaining wall (0.92 m high, sweeping ~220° around back & sides!)
    const wallR = 2.65, wallH = 0.94, segs = fine ? 20 : 10;
    for (let i = 0; i < segs; i++) {
      const f0 = i / segs, f1 = (i + 1) / segs, fm = (f0 + f1) / 2;
      // Sweep from west front arm (-0.18π) around the back (+0.5π) to east front arm (+1.18π)
      const ang = mix(-0.16 * Math.PI, 1.16 * Math.PI, fm);
      const segArc = (1.32 * Math.PI) / segs * wallR + 0.08;
      // Stepped height: highest behind tombstone (1.18 m), stepping down gracefully to 0.76 m at front arms
      const h = wallH * (0.76 + 0.42 * Math.sin(fm * Math.PI));
      const wx = Math.cos(ang) * wallR, wy = 0.25 + Math.sin(ang) * wallR;
      block('stone', [wx, wy, h * 0.48], [0.34, segArc, h], {
        R: turn(0, 0, ang), grain: 1, r: 0.022, rough: 0.008, tint: GRAVE_STONE_MOSS, keep: true
      });
      // Bevelled granite coping stone atop each horseshoe wall segment
      block('stone', [wx, wy, h + 0.05], [0.44, segArc + 0.04, 0.11], {
        R: turn(0, 0, ang), grain: 1, r: 0.024, rough: 0.006, tint: STONE_WARM, keep: true
      });
    }
    // Pair of carved granite end-posts with lotus/drum finials anchoring the front arms of the horseshoe!
    for (const sx of [-1, 1]) {
      const ex = sx * Math.cos(-0.16 * Math.PI) * wallR, ey = 0.25 + Math.sin(-0.16 * Math.PI) * wallR - 0.18;
      contactAO(ex, ey, 0.05, 0.55, 0.55, 0.44);
      block('stone', [ex, ey, 0.46], [0.42, 0.42, 0.92], { r: 0.024, rough: 0.006, tint: STONE, keep: true });
      block('stone', [ex, ey, 0.96], [0.48, 0.48, 0.08], { r: 0.018, tint: STONE_WARM, keep: true });
      tube('stone', [ex, ey, 1.00], [ex, ey, 1.26], 0.14, {
        sides: fine ? 14 : 8, rows: 6, tint: STONE_WARM, keep: true,
        bulge: t => 0.07 + 0.095 * Math.sin(Math.PI * Math.pow(t, 0.72)) * (1 - 0.4 * t * t)
      });
      // Low forecourt wing arms curving inward to frame the entrance
      block('stone', [ex - sx * 0.55, ey - 0.95, 0.28], [0.28, 1.65, 0.56], {
        R: turn(0, 0, sx * 0.42), r: 0.02, rough: 0.007, tint: GRAVE_STONE_MOSS, keep: true
      });
    }

    // Large grass-covered tumulus dome rising behind the curved granite collar wall & tombstone slab!
    const tmR = 1.92, tmH = 1.42;
    skin('earthGround', (a, b) => {
      const ang = b * 6.2831853;
      const dome = tmH * Math.pow(Math.max(0, 1 - a * a), 0.72);
      return [Math.cos(ang) * tmR * a, 2.38 + Math.sin(ang) * (tmR * 0.84) * a, 0.22 + dome + 0.04 * wob(a * 4, b * 6, 0, 0.4)];
    }, fine ? 7 : 3, fine ? 18 : 8, { uv: (a, b, p) => [p[0] / 1.5, p[1] / 1.5], tint: [0.44, 0.45, 0.34] });
    gravePaper(0, 2.40, 0.22 + tmH, 158);
    if (fine) {
      for (let i = 0; i < 24; i++) {
        const a = U(0, 6.283), rr = U(0.2, 0.92);
        const gx = Math.cos(a) * tmR * rr, gy = 2.38 + Math.sin(a) * (tmR * 0.84) * rr;
        const gz = 0.22 + tmH * Math.pow(Math.max(0, 1 - rr * rr), 0.72);
        tuft(gx, gy, gz - 0.02, U(0.16, 0.36), 8);
      }
    }

    // Tall carved granite tombstone slab (1.45 m high) centered clearly in front of the tumulus!
    contactAO(0, 0.55, 0.06, 0.96, 0.54, 0.46);
    block('stone', [0, 0.55, 0.16], [1.44, 0.66, 0.28], { r: 0.024, rough: 0.006, tint: STONE_DARK, keep: true });
    block('stone', [0, 0.55, 1.02], [0.96, 0.24, 1.48], { r: 0.02, rough: 0.005, tint: STONE_WARM, keep: true });
    // Sculpted arched tombstone cap & flanking stone ears
    block('stone', [0, 0.55, 1.80], [1.14, 0.32, 0.12], { grain: 0, r: 0.02, tint: STONE, keep: true });
    for (let i = 0; i < 6; i++) {
      const f = i / 6;
      block('stone', [0, 0.55, 1.88 + f * 0.28], [1.02 * Math.sqrt(Math.max(0.08, 1 - f * f)), 0.26, 0.06], { grain: 0, r: 0.015, tint: STONE_WARM, keep: true });
    }
    // Weathered engraved classical epitaph face on the front of the tall slab
    quad('richTombFace',
      [-0.42, 0.422, 0.34], [0.42, 0.422, 0.34],
      [0.42, 0.422, 1.70], [-0.42, 0.422, 1.70],
      [0, -1, 0], { tint: STONE_WARM });

    // Heavy carved granite offering table (供桌) + aged bronze incense bowl & stone wine cups
    contactAO(0, -0.68, 0.06, 1.05, 0.52, 0.48);
    for (const sx of [-0.66, 0.66]) {
      block('stone', [sx, -0.68, 0.34], [0.22, 0.56, 0.64], { r: 0.018, rough: 0.005, tint: STONE_DARK, keep: true });
    }
    block('stone', [0, -0.68, 0.70], [1.74, 0.74, 0.12], { grain: 0, r: 0.02, rough: 0.005, tint: STONE_WARM, keep: true });
    // Aged bronze incense bowl with pale ash
    tube('bronze', [0, -0.66, 0.76], [0, -0.66, 0.98], 0.15, {
      sides: 14, rows: 5, tint: BRONZE_DARK, keep: true,
      bulge: t => 0.13 + 0.055 * Math.sin(Math.PI * t)
    });
    tube('ash', [0, -0.66, 0.93], [0, -0.66, 0.99], 0.13, { r1: 0.07, sides: 10, tint: [0.76, 0.74, 0.70], keep: true });
    // Three tiny stone offering cups & white paper weighed down on the offering table
    for (const cx of [-0.48, -0.34, -0.20]) {
      tube('stone', [cx, -0.78, 0.76], [cx, -0.78, 0.83], 0.032, { r1: 0.04, sides: 8, tint: STONE, keep: true });
    }
    gravePaper(0.46, -0.68, 0.76, 160);
  });
}

// ---- 6. Graveyard Keeper's Hut (守墓人小屋, 4.4 x 3.6 m at NW top left, #60 keeper_hut)
// "rammed earth walls, thatched roof patched with tiles, one plank door, one small window with torn paper,
//  a lean-to with spades and a coil of rope, firewood along the wall" — completely UNLIT at night!
export function keeperHut() {
  const hx = -8.8, hy = 10.2, z0 = hillZ(hx, hy);
  const W = 4.4, D = 3.6, H = 2.25, halfW = W / 2, halfD = D / 2;

  within([hx, hy, z0], { angle: -0.36 }, () => {
    solid(-halfW, halfW, -halfD, halfD, 0, H + 0.8);
    contactAO(0, 0, 0.02, 3.4, 2.8, 0.48);

    // Rough fieldstone foundation plinth all around
    block('stone', [0, 0, 0.16], [W + 0.24, D + 0.24, 0.36], { grain: 0, r: 0.03, rough: 0.012, tint: STONE_DARK, keep: true });

    // Front rammed-earth wall (y = -halfD) with recessed plank door (0.9 x 1.9 m) & small torn-paper window
    const doorHole = [-1.18, -0.24, 0.26, 2.08];
    const winHole = [0.46, 1.32, 1.02, 1.78];
    wall('clay', -halfW, halfW, 0.30, H, -halfD, { holes: [doorHole, winHole], tint: RAMMED_EARTH, shift: 13 });
    // Back & side rammed-earth walls + smooth triangular gable ends
    within([halfW, halfD], { quarter: 2 }, () => wall('clay', 0, W, 0.30, H, 0, { tint: RAMMED_EARTH, shift: 29 }));
    within([-halfW, halfD], { quarter: -1 }, () => wall('clay', 0, D, 0.30, H, 0, { tint: RAMMED_EARTH, shift: 41 }));
    within([halfW, -halfD], { quarter: 1 }, () => wall('clay', 0, D, 0.30, H, 0, { tint: RAMMED_EARTH, shift: 57 }));
    // Smooth fine-stepped rammed-earth gable ends flush up into the roof ridge
    for (const sx of [-halfW + 0.12, halfW - 0.12]) {
      const steps = 14;
      for (let i = 0; i < steps; i++) {
        const f = i / steps;
        const gw = D * (1 - f * 0.96);
        block('clay', [sx, 0, H + 0.04 + f * 1.24], [0.24, gw, 0.14], { grain: 1, r: 0.01, tint: RAMMED_EARTH, keep: true });
      }
    }
    // Weathered rough timber corner posts & wall-plate beams
    for (const sx of [-halfW + 0.05, halfW - 0.05]) for (const sy of [-halfD + 0.05, halfD - 0.05]) {
      beam([sx, sy, 0.28], [sx, sy, H + 0.05], 0.14, 0.14, { mat: 'timber', up: UP, tint: WOOD.dark, keep: true });
    }
    for (const sy of [-halfD, halfD]) beam([-halfW - 0.1, sy, H], [halfW + 0.1, sy, H], 0.14, 0.16, { mat: 'timber', tint: WOOD.dark, keep: true });

    // RECESSED PLANK DOORWAY (0.94 x 1.82 m, deep 0.95 m unlit interior vestibule — ZERO flat cutout!)
    const dx = -0.71;
    block('stone', [dx, -halfD - 0.10, 0.18], [1.14, 0.42, 0.22], { grain: 0, r: 0.02, tint: STONE, keep: true });
    for (const sx of [-1.18, -0.24]) block('timber', [sx, -halfD + 0.04, 1.18], [0.11, 0.26, 1.84], { r: 0.01, tint: WOOD.dark, keep: true });
    block('timber', [dx, -halfD + 0.04, 2.11], [1.16, 0.28, 0.12], { grain: 0, r: 0.01, tint: WOOD.dark, keep: true });
    // Deep recessed dark interior reveals & unlit room shadow
    for (const sx of [-1.14, -0.28]) block('clay', [sx, -halfD + 0.48, 1.16], [0.10, 0.86, 1.80], { tint: [0.36, 0.31, 0.25], keep: true });
    block('dark', [dx, -halfD + 0.96, 1.16], [0.96, 0.06, 1.82], { keep: true });
    // Slightly ajar rough weathered plank door with timber cross-battens & iron ring pull
    within([-1.14, -halfD + 0.16, 0.28], { angle: -0.34 }, () => {
      boards(0, 0.86, 0, 0, 1.78, WOOD.plain, { w: 0.21, thick: 0.045, loose: 0.008 });
      for (const rz of [0.24, 1.48]) beam([0, -0.03, rz], [0.86, -0.03, rz], 0.03, 0.08, { mat: 'timber', tint: WOOD.dark, keep: true });
      tube('iron', [0.72, -0.025, 0.92], [0.72, -0.055, 0.92], 0.042, { sides: 8, keep: true });
    });

    // RECESSED SMALL WINDOW WITH TORN YELLOWED PAPER (0.86 x 0.76 m)
    const wx = 0.89;
    block('timber', [wx, -halfD - 0.03, 0.98], [0.98, 0.22, 0.09], { grain: 0, r: 0.01, tint: WOOD.dark, keep: true });
    block('timber', [wx, -halfD + 0.04, 1.81], [0.98, 0.22, 0.09], { grain: 0, r: 0.01, tint: WOOD.dark, keep: true });
    for (const sx of [0.43, 1.35]) block('timber', [sx, -halfD + 0.04, 1.40], [0.08, 0.22, 0.82], { r: 0.01, tint: WOOD.dark, keep: true });
    block('dark', [wx, -halfD + 0.24, 1.40], [0.86, 0.05, 0.76], { keep: true });
    // Torn yellowed window paper texture quad + wooden cross mullions
    quad('tornPaper',
      [0.47, -halfD + 0.14, 1.03], [1.31, -halfD + 0.14, 1.03],
      [1.31, -halfD + 0.14, 1.77], [0.47, -halfD + 0.14, 1.77],
      [0, -1, 0], { tint: 1 });
    for (const gx of [0.68, 0.89, 1.10]) beam([gx, -halfD + 0.12, 1.03], [gx, -halfD + 0.12, 1.77], 0.025, 0.03, { mat: 'timber', up: UP, tint: WOOD.dark, keep: true });
    for (const gz of [1.26, 1.52]) beam([0.47, -halfD + 0.12, gz], [1.31, -halfD + 0.12, gz], 0.025, 0.03, { mat: 'timber', tint: WOOD.dark, keep: true });

    // THATCHED ROOF PATCHED WITH SALVAGED BLACK ROOF TILES (#60 keeper_hut!)
    const overX = halfW + 0.52, overY = halfD + 0.62, rise = 1.36;
    const slopeL = Math.hypot(overY, rise);
    const roofAt = (s, zOff = 0) => (u, v) => {
      const t = clamp(v / slopeL, 0, 1);
      const y = s * (overY * (1 - t));
      const sag = -0.07 * Math.sin(t * Math.PI);
      return [u, y, H - 0.10 + rise * t + sag + zOff];
    };
    // Thick organic layered straw thatch sheets on both roof slopes
    for (const s of [-1, 1]) {
      skin('thatch', (a, b) => {
        const u = mix(-overX, overX, b), v = a * slopeL;
        const p = roofAt(s, 0.06)(u, v);
        const fluff = 0.032 * wob(u * 2.5, v * 2.5, s * 7, 0.4);
        return [p[0], p[1], p[2] + fluff];
      }, fine ? 10 : 4, fine ? 14 : 6, { uv: (a, b) => [b * 4.5, a * 2.8], tint: THATCH_TINT, flip: s > 0 });
      // Under-eave timber rafters visible beneath the thatch
      if (fine) {
        for (let rx = -overX + 0.25; rx <= overX - 0.2; rx += 0.62) {
          const p0 = roofAt(s, -0.02)(rx, 0), p1 = roofAt(s, -0.02)(rx, slopeL);
          beam([p0[0], p0[1], p0[2]], [p1[0], p1[1], p1[2]], 0.06, 0.07, { mat: 'timber', tint: WOOD.dark });
        }
      }
    }
    // Salvaged black roof tile patch laid cleanly ON TOP of the east half of the front thatch slope!
    tiled(roofAt(-1, 0.12), 0.15, overX - 0.15, slopeL * 0.72, { tint: 0.68, slip: 0.04, moss: 0.65, rafters: 0 });
    // Weathered bamboo/thatch ridge beam along the roof crest
    tube('thatch', [-overX - 0.05, 0, H + rise + 0.06], [overX + 0.05, 0, H + rise + 0.06], 0.14, { sides: 8, tint: [0.54, 0.48, 0.36], keep: true });

    // SIDE TIMBER LEAN-TO SHED (east side x = +halfW to +halfW + 1.55) sheltering spades, coiled rope & coffin planks!
    const lx0 = halfW, lx1 = halfW + 1.55;
    for (const sy of [-halfD + 0.25, halfD - 0.25]) {
      beam([lx1 - 0.1, sy, 0.02], [lx1 - 0.1, sy, 1.72], 0.10, 0.10, { mat: 'timber', up: UP, tint: WOOD.dark, keep: true });
    }
    beam([lx1 - 0.1, -halfD, 1.70], [lx1 - 0.1, halfD, 1.70], 0.10, 0.11, { mat: 'timber', tint: WOOD.dark, keep: true });
    // Lean-to patched board & tile roof sloping down from main wall
    const ltL = Math.hypot(1.75, 0.46);
    tiled((u, v) => [lx0 + 1.75 * (1 - v / ltL), u, 1.68 + 0.46 * (v / ltL)], -halfD - 0.12, halfD + 0.12, ltL, { tint: 0.66, slip: 0.05, moss: 0.55, rafters: 0.7 });
    // Two digging spades leaning against the hut wall under the lean-to
    spade(lx0 + 0.34, -0.45, 0.04, { angle: Math.PI / 2, lean: 0.20 });
    spade(lx0 + 0.38, 0.18, 0.04, { angle: Math.PI / 2 + 0.18, lean: 0.16 });
    // Low wooden workbench + coiled hemp rope
    plank(lx0 + 0.78, -0.95, 0.44, 0.96, 0.46, 0.05, WOOD.plain, { grain: 0, keep: true });
    for (const sx of [lx0 + 0.38, lx0 + 1.16]) beam([sx, -0.95, 0.02], [sx, -0.95, 0.42], 0.07, 0.07, { mat: 'timber', up: UP, tint: WOOD.dark, keep: true });
    ropeCoil(lx0 + 0.78, -0.95, 0.465);
    // Unfinished pine coffin planks leaning quietly against the back corner of the lean-to
    for (let i = 0; i < 3; i++) {
      block('board', [lx0 + 0.26 + i * 0.08, 0.95, 0.92], [0.05, 0.42, 1.88], {
        R: turn(0, -0.14, 0), grain: 2, r: 0.008, tint: [0.64, 0.54, 0.40], keep: true
      });
    }

    // Stacked split firewood along the front-west wall + old clay jars
    firewoodStack(-halfW - 0.38, -0.25, 0.02, { angle: Math.PI / 2, len: 2.1 });
    jarOn(halfW + 0.65, -halfD + 0.35, 0.02, 1);
  });
}

// ---- 7. Low Broken Stone & Brick Perimeter Wall (32 x 36 m) with North Exit Gap (#57 grave_above)
function brokenWallRun(pts, seedBase = 1) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const len = Math.hypot(x1 - x0, y1 - y0);
    const segs = Math.max(2, Math.round(len / 2.2));
    const ang = Math.atan2(y1 - y0, x1 - x0);
    for (let s = 0; s < segs; s++) {
      chance(seedBase * 31 + i * 17 + s, 73);
      const f0 = s / segs, f1 = (s + 1) / segs, fm = (f0 + f1) / 2;
      const mx = mix(x0, x1, fm), my = mix(y0, y1, fm);
      const mz = hillZ(mx, my);
      const segL = len / segs;
      const ruined = rnd() < 0.24;
      const h = ruined ? U(0.55, 0.98) : U(1.22, 1.48);
      within([mx, my, mz - 0.14], { angle: ang }, () => {
        // Rough stone base course + weathered grey-brick upper course
        block('stone', [0, 0, 0.26], [segL + 0.04, 0.44, 0.54], { grain: 0, r: 0.024, rough: 0.012, tint: STONE_DARK, keep: true });
        block('brick', [0, 0, 0.50 + (h - 0.46) * 0.5], [segL + 0.02, 0.34, Math.max(0.18, h - 0.46)], {
          grain: 0, r: 0.018, rough: 0.008, tint: [0.80, 0.79, 0.74], keep: true
        });
        // Intact segments get broken black-tile coping; ruined dips get scattered rubble stones
        if (!ruined) {
          block('stone', [0, 0, h + 0.06], [segL + 0.06, 0.46, 0.10], { grain: 0, r: 0.018, tint: [0.46, 0.46, 0.43], keep: true });
        } else if (fine) {
          for (let r = 0; r < 4; r++) {
            block('stone', [U(-segL * 0.4, segL * 0.4), U(-0.55, 0.55), 0.18], [U(0.18, 0.34), U(0.16, 0.28), U(0.12, 0.22)], {
              R: turn(U(-0.3, 0.3), U(-0.3, 0.3), U(0, 6.28)), r: 0.02, tint: GRAVE_STONE_MOSS
            });
          }
        }
      });
    }
  }
}

export function brokenPerimeterWall() {
  // South wall (leaving 3.6 m opening for South Stone Gateway at x = -1.8..+1.8)
  brokenWallRun([[-16.0, -17.0], [-2.2, -17.0]], 11);
  brokenWallRun([[2.2, -17.0], [16.0, -17.0]], 12);
  // East wall
  brokenWallRun([[16.0, -17.0], [16.0, 17.5]], 13);
  // West wall (facing the East City Wall)
  brokenWallRun([[-16.0, -17.0], [-16.0, 17.5]], 14);
  // North wall (leaving a crumbled second exit gap at x = -1.8..+2.0 per #57!)
  brokenWallRun([[-16.0, 17.5], [-1.9, 17.5]], 15);
  brokenWallRun([[2.1, 17.5], [16.0, 17.5]], 16);
}

// ---- 8. ~32 Poor Graves Field + Charred Joss-Paper Ash Rings + Hillside Grass & Rocks (#57, #59)
export const MOUND_LIST = [
  // Inner ring uneven rows (south & north of the Swept Nameless Grave at (0, -1.2))
  [-4.0, -7.4, 'standard', 0.12], [-1.8, -8.2, 'sunken', -0.18], [2.4, -7.8, 'standard', 0.08], [4.6, -6.4, 'stake', -0.22],
  [-4.8, -3.6, 'sunken', 0.25], [4.6, -3.4, 'standard', -0.10],
  [-4.4, 2.2, 'standard', -0.14], [-1.6, 3.6, 'stake', 0.18], [1.8, 3.4, 'sunken', -0.24], [4.4, 2.4, 'standard', 0.10],
  [-3.2, 6.8, 'standard', 0.06], [0.2, 7.6, 'sunken', -0.12], [3.2, 6.6, 'stake', 0.20],

  // West outer rows (between west ring path & west broken wall, south of Keeper's Hut)
  [-12.6, -13.4, 'standard', 0.14], [-9.2, -13.8, 'stake', -0.16], [-5.4, -14.0, 'sunken', 0.08],
  [-13.0, -9.2, 'sunken', -0.20], [-11.8, -4.6, 'standard', 0.12], [-13.2, -0.4, 'stake', -0.14],
  [-12.4, 3.8, 'standard', 0.18],

  // East outer rows (between east ring path & east broken wall, south of Rich Horseshoe Tomb)
  [5.4, -14.2, 'standard', -0.10], [9.4, -13.6, 'sunken', 0.16], [12.8, -13.2, 'stake', -0.18],
  [12.4, -8.8, 'standard', 0.06], [11.8, -4.2, 'sunken', -0.22], [13.0, 0.2, 'standard', 0.14],
  [12.6, 4.4, 'stake', -0.08],

  // Upper north-edge graves near the broken wall & behind the Rich Tomb / Keeper's Hut
  [-13.2, 14.6, 'sunken', 0.20], [-5.2, 15.2, 'standard', -0.14], [4.2, 15.4, 'stake', 0.12], [13.4, 15.2, 'standard', -0.16],
  // A couple of weathered outsider graves beyond the north broken gap
  [-4.2, 21.4, 'sunken', 0.22], [4.6, 21.8, 'stake', -0.18]
];

export function graveyardMoundsField() {
  MOUND_LIST.forEach(([mx, my, kind, ang], i) => {
    graveMound(mx, my, { kind, angle: ang, seed: 200 + i * 7, paper: i % 3 !== 2 });
  });

  // Three charred roadside joss-paper burning ash rings (one still faintly smouldering near the path!)
  ashRing(-2.1, -13.4, { lit: true, seed: 501 });
  ashRing(2.4, -4.4, { lit: false, seed: 502 });
  ashRing(5.4, 6.6, { lit: false, seed: 503 });

  // Scattered hillside moss-covered rocks & windswept dead autumn grass clumps across the graveyard
  chance(909, 17);
  if (fine) {
    for (let i = 0; i < 145; i++) {
      const gx = U(-15.5, 15.5), gy = U(-16.5, 17.0);
      // Keep the swept nameless grave forecourt completely clean of weeds!
      if (Math.hypot(gx, gy + 1.2) < 2.6) continue;
      // Keep main ring path largely clear (weeds hug path edges!)
      const gz = hillZ(gx, gy);
      tuft(gx, gy, gz - 0.01, U(0.18, 0.46), 8);
    }
    for (let i = 0; i < 18; i++) {
      const rx = U(-15.0, 15.0), ry = U(-16.0, 16.5);
      if (Math.hypot(rx, ry + 1.2) < 3.0 || Math.hypot(rx - 8.6, ry - 10.6) < 4.0 || Math.hypot(rx + 8.8, ry - 10.2) < 3.6) continue;
      const rz = hillZ(rx, ry);
      block('stone', [rx, ry, rz + 0.08], [U(0.28, 0.56), U(0.24, 0.48), U(0.20, 0.38)], {
        R: turn(U(-0.2, 0.2), U(-0.2, 0.2), U(0, 6.28)), r: 0.06, rough: 0.018, tint: GRAVE_STONE_MOSS
      });
    }
  }
}

// ---- 9. Monumental East City Wall & Two-Storey East Gate Tower closing the Western Skyline!
// Canon: Graveyard sits right outside the East Gate (east of the East City Wall, so the wall looms at x = -25).
export function eastCityWallBackdrop() {
  const wallX = -25.5, wallH = 7.0, wallT = 6.2;
  // Battered grey-brick city wall running north-south from y = -95 to y = +95, facing east (+x) toward graveyard!
  for (const [y0, y1] of [[-95, -26], [-14, 95]]) {
    const len = y1 - y0, midY = (y0 + y1) * 0.5;
    // Solid thick grey-brick wall core & walkable parapet deck so aerial views see true city-wall mass
    block('brick', [wallX - wallT * 0.5, midY, wallH * 0.5], [wallT, len, wallH], { grain: 0, tint: 0.78, keep: true });
    block('stone', [wallX - wallT * 0.5, midY, wallH + 0.04], [wallT - 0.2, len, 0.14], { grain: 0, tint: STONE_DARK, keep: true });
    within([wallX, y0], { quarter: 1 }, () => {
      wall('brick', 0, len, 0, wallH, 0, { tint: 0.84, shift: y0 * 0.3 });
      stones(0, len, 0, 1.4, -0.08, 0.32, { long: 1.4, tint: STONE_DARK, grown: 0.25 });
      block('brick', [len / 2, 0.35, wallH + 0.45], [len, 0.7, 0.9], { grain: 0, tint: 0.80, keep: true });
      for (let x = 0.6; x < len - 0.6; x += 2.2) {
        block('brick', [x, 0.35, wallH + 1.25], [1.35, 0.68, 0.78], { grain: 0, tint: 0.82, keep: true });
        block('stone', [x, 0.35, wallH + 1.66], [1.44, 0.76, 0.10], { grain: 0, tint: STONE, keep: true });
      }
    });
  }
  // East Gate Bastion (y = -26 to -14, centered at y = -20 aligned with the west approach road!)
  within([wallX, -26], { quarter: 1 }, () => {
    wall('brick', 0, 12, 0, wallH + 0.5, 0, { holes: [[4, 8, 0, 4.6]], tint: 0.84, shift: 11 });
    block('dark', [6, 0.5, 2.3], [4.1, 0.2, 4.6], { keep: true });
    block('stone', [6, 0.0, 4.75], [4.5, 0.4, 0.32], { grain: 0, tint: STONE_WARM, keep: true });
  });
  block('brick', [wallX - wallT / 2, -20, wallH / 2], [wallT, 12.2, wallH + 0.5], { tint: 0.80, keep: true });

  // Towering Two-Storey East Gate Tower (城楼) rising over the western horizon!
  within([wallX - wallT / 2, -20, wallH + 0.5], { quarter: 1 }, () => {
    const gw = 11.4, gd = 5.4, h1 = 3.2, h2 = 5.8;
    prism('brick', -gw / 2 + 0.4, gw / 2 - 0.4, -gd / 2 + 0.4, gd / 2 - 0.4, 0, h1, { tint: 0.80 });
    hipped(gw / 2 + 1.2, gd / 2 + 1.2, h1 - 0.1, 2.0, { lift: 0.52, flat: gw / 2 - 2.2, cut: 0.46, tint: 0.66 });
    prism('timber', -gw / 2 + 1.2, gw / 2 - 1.2, -gd / 2 + 0.9, gd / 2 - 0.9, h1 + 0.4, h2, { tint: [0.46, 0.24, 0.19] });
    hipped(gw / 2 + 0.5, gd / 2 + 0.6, h2 - 0.05, 3.1, { lift: 0.72, flat: gw / 2 - 2.4, tint: 0.64 });
    ridge(-(gw / 2 - 2.4), gw / 2 - 2.4, 0, () => h2 + 3.12, { kind: 'fine', tint: 0.50 });
  });
}
