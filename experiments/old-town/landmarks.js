// Six-Archetype Interconnected 1910 Old Town Layout (城中街巷):
//   1. Main Commercial Avenue (大街, y in [-4.2..+4.2], x in [-46..+46]) with shop arcades & curfew gates
//   2. Central Archway Crossroad (牌坊十字口, 0,0) with 3-bay Stone Archway, 4 Corner Two-Face Shops, Notice Wall & Well
//   3. North Secondary Canal Reach (支河街, canal y in [28..34]) with Stone Arch Bridge, Timber Footbridge, 6 Boats & Willows
//   4. West Gentry Courtyard Lane (深宅大院巷, y in [11.8..16.2], x < -4.2) with tall walls, 门楼 gatehouses & peeking bamboo
//   5. East Bridge-House Back Alley (过街楼曲巷, x=25 & y=14) with 3 over-street 过街楼, laundry poles & Earth God Shrine
//   6. South Craftsman & Workshop Row (百工坊街, y in [-18.2..-12.4]) with worn clay/plank workshops, vats & timber stacks
import { U, rnd, clamp, within, block, chance } from '../canal-street/kit.js';
import * as L from '../canal-street/landmarks.js';
import {
  WATER, house, width, drawVariedHouse, placeTownHouse,
  bridgeHouse, courtyardGatehouse, cornerShop, stoneArchway, noticeWall, earthGodShrine, contactAO
} from './town-kit.js';

export { WATER };
export const CANAL_Y = 31.0;

// Deterministic PRNG helper for seeded street generation ("New street" button!)
export function makeRng(seed) {
  let k = (seed * 104729 + 17) | 0;
  return () => {
    k = (Math.imul(k ^ (k >>> 15), 0x2c1b3c6d) + 0x297a2d39) | 0;
    return ((k ^ (k >>> 13)) >>> 0) / 4294967296;
  };
}

// Smooth walkable elevation across BOTH canal bridges (Stone Arch Bridge at x=0, Timber Footbridge at x=25)
export function oldTownGround(x, y) {
  // Stone Arch Bridge centered at (0, 31.0), x in [-1.65..+1.65], y in [26.4..35.6]
  if (Math.abs(x) < 1.65 && Math.abs(y - CANAL_Y) < 4.7) {
    return L.bridgeAt(y - CANAL_Y);
  }
  // Timber Plank Footbridge centered at (25.0, 31.0), x in [24.2..25.8], y in [27.5..34.5]
  if (Math.abs(x - 25.0) < 0.85 && Math.abs(y - CANAL_Y) < 3.6) {
    return 0.04;
  }
  return 0;
}

/**
 * Packs a continuous row of varied houses cleanly along [x0, x1] facing `side` ('north' = sits at +y facing -y;
 * 'south' = sits at -y facing +y). Returns an array of { x, y, side, spec, seed, arcade, dress }.
 */
function planRow(rng, x0, x1, yFront, side, district, baseSeed, { arcade = false, dress = true, depth = 7.4 } = {}) {
  const lots = [];
  let cur = x0, idx = 0;
  let prev = { high: false, sameHeightRun: 0, wall: null, gable: null, noGableRun: 0 };

  while (cur < x1 - 4.1) {
    const rem = x1 - cur;
    let bays = rem >= 12.2 ? (rng() < 0.45 ? 3 : 2) : (rem >= 8.6 ? 2 : (rem >= 6.6 ? 3 : 2));
    if (rem >= 6.6 && rem < 8.6) bays = 3;
    if (rem < 6.4) bays = 2;

    let spec = drawVariedHouse(rng, bays, district, prev);
    // Keep firewall within remaining width
    if (cur + width(spec) > x1 + 0.15) {
      spec.gable = 'timber';
      if (cur + width(spec) > x1 + 0.15 && bays > 2) {
        spec.ground = spec.ground.slice(0, 2);
        if (spec.upper) spec.upper = spec.upper.slice(0, 2);
      }
    }
    const w = width(spec);
    if (cur + w > x1 + 0.25) break;

    spec.depth = depth;
    const setback = arcade ? 0 : (rng() - 0.5) * 0.26;
    const yLot = side === 'north' ? yFront + Math.max(0, setback) : yFront - Math.max(0, setback);
    lots.push({ x: cur, y: yLot, side, spec, seed: baseSeed + idx * 17, arcade, dress });

    // Track anti-repetition history
    const isHigh = !!spec.upper;
    prev = {
      high: isHigh,
      sameHeightRun: isHigh === prev.high ? prev.sameHeightRun + 1 : 1,
      wall: spec.wall,
      gable: spec.gable,
      noGableRun: spec.gable === 'timber' ? prev.noGableRun + 1 : 0
    };
    cur += w + 0.06;
    idx++;
  }
  return lots;
}

function drawRowLots(lots) {
  for (const h of lots) {
    const X = width(h.spec);
    within(h.side === 'south' ? [h.x + X, h.y] : [h.x, h.y], { quarter: h.side === 'south' ? 2 : 0 }, () => {
      placeTownHouse(h.spec, h.seed, { dress: h.dress, arcade: h.arcade });
    });
  }
}

/**
 * Generates all chunked parts for the entire 150 x 112 m Old Town Streets expansion for a given `townSeed`!
 * Ordinary street rows carry `street: true` so the "New street" button can regenerate them cleanly in place.
 */
export function buildTownParts(townSeed = 0) {
  const rng = makeRng(townSeed + 1);
  const out = [];
  const part = (name, box, seed, make, more = {}) => out.push({ name, box, seed, make, ...more });

  // ---- 1. CENTRAL ARCHWAY CROSSROAD LANDMARKS (always anchored)
  part('crossroad_hero', [-12, -12, 12, 16], 101, () => {
    // 3-Bay Carved Stone Memorial Archway spanning the north mouth of the Crossroad!
    stoneArchway(0, 6.2, 0, { angle: 0 });
    // Public Brick Notice Wall along the East edge of North Archway Street
    noticeWall(4.35, 13.8, 0, { angle: Math.PI * 0.5 });
    // Street-corner stone well on SW plaza margin
    L.well(-3.2, -5.6);
    // Four Corner Two-Face Shops (转角楼) anchoring the 4 corners of the crossroad!
    cornerShop(-11.8, 4.2, { w: 7.6, d: 7.6, angle: 0, seed: 401, tone: 'cream', woodKey: 'dark', lit: true });
    cornerShop(-4.2, -11.8, { w: 7.6, d: 7.6, angle: Math.PI * 0.5, seed: 402, tone: 'white', woodKey: 'red', lit: true });
    cornerShop(11.8, -4.2, { w: 7.6, d: 7.6, angle: Math.PI, seed: 403, tone: 'rose', woodKey: 'dark', lit: true });
    cornerShop(4.2, 11.8, { w: 7.6, d: 7.6, angle: -Math.PI * 0.5, seed: 404, tone: 'cream', woodKey: 'plain', lit: true });
    // Crossroad corner lantern posts & tea/noodle stalls
    L.lampPost(-3.6, 3.6, -1);
    L.lampPost(3.6, 3.6, -1);
    L.lampPost(-3.6, -3.6, 1);
    L.lampPost(3.6, -3.6, 1);
  });

  // ---- 2. MAIN COMMERCIAL AVENUE STREET ROWS (Archetype 1 — regenerated by townSeed!)
  const aveRows = [
    ['ave_nw_a', -23.6, -11.8, 4.2, 'north', 'avenue', 1100, { arcade: true, dress: false }],
    ['ave_nw_b', -44.0, -26.4, 4.2, 'north', 'avenue', 1200, { arcade: false, dress: true }],
    ['ave_sw_a', -23.6, -11.8, -4.2, 'south', 'avenue', 1300, { arcade: false, dress: true }],
    ['ave_sw_b', -44.0, -26.4, -4.2, 'south', 'avenue', 1400, { arcade: false, dress: true }],
    ['ave_ne_a', 11.8, 23.6, 4.2, 'north', 'avenue', 1500, { arcade: true, dress: false }],
    ['ave_ne_b', 26.4, 44.0, 4.2, 'north', 'avenue', 1600, { arcade: false, dress: true }],
    ['ave_se_a', 11.8, 23.6, -4.2, 'south', 'avenue', 1700, { arcade: false, dress: true }],
    ['ave_se_b', 26.4, 44.0, -4.2, 'south', 'avenue', 1800, { arcade: false, dress: true }]
  ];
  for (const [name, x0, x1, yF, side, dist, sd, opts] of aveRows) {
    const lots = planRow(rng, x0, x1, yF, side, dist, sd + townSeed * 313, opts);
    const box = side === 'north' ? [x0, yF - 1.6, x1, yF + 8.0] : [x0, yF - 8.0, x1, yF + 1.6];
    part(name, box, sd + townSeed * 313, () => drawRowLots(lots), { street: true });
  }

  // ---- 3. NORTH SECONDARY CANAL REACH ROWS (Archetype 2 — regenerated by townSeed!)
  const canalRows = [
    ['canal_sw_a', -23.6, -4.2, 24.4, 'south', 'canal', 2100, { dress: true }],
    ['canal_sw_b', -44.0, -26.4, 24.4, 'south', 'canal', 2200, { dress: true }],
    ['canal_se_a', 4.2, 23.6, 24.4, 'south', 'canal', 2300, { dress: true }],
    ['canal_se_b', 26.4, 44.0, 24.4, 'south', 'canal', 2400, { dress: true }],
    ['canal_nw_b', -44.0, -22.0, 37.8, 'north', 'canal', 2500, { dress: true }],
    ['canal_nw_a', -22.0, 0.0, 37.8, 'north', 'canal', 2600, { dress: true }],
    ['canal_ne_a', 0.0, 22.0, 37.8, 'north', 'canal', 2700, { dress: true }],
    ['canal_ne_b', 22.0, 44.0, 37.8, 'north', 'canal', 2800, { dress: true }]
  ];
  for (const [name, x0, x1, yF, side, dist, sd, opts] of canalRows) {
    const lots = planRow(rng, x0, x1, yF, side, dist, sd + townSeed * 313, opts);
    const box = side === 'north' ? [x0, yF - 1.5, x1, yF + 8.0] : [x0, yF - 8.0, x1, yF + 1.5];
    part(name, box, sd + townSeed * 313, () => drawRowLots(lots), { street: true });
  }

  // ---- 4. WEST GENTRY COURTYARD LANE (Archetype 4 — tall walls, 门楼 gatehouses & peeking bamboo!)
  part('gentry_lane', [-44, 11.4, -3.8, 17.5], 301, () => {
    // Tall compound walls & projecting tile-hood gatehouses fronting South onto the quiet 4.4 m Gentry Lane (y = +16.2)
    within([-23.6, 16.2, 0], {}, () => courtyardGatehouse(19.4, { wallH: 3.55, gateAt: 0.34, seed: 311 }));
    within([-43.5, 16.2, 0], {}, () => courtyardGatehouse(17.1, { wallH: 3.55, gateAt: 0.56, seed: 322 }));
    // Quiet lantern posts & mossy curb stones along Gentry Lane
    L.lampPost(-8.5, 12.2, 1);
    L.lampPost(-18.5, 15.6, -1);
    L.lampPost(-33.0, 12.2, 1);
  });

  // ---- 5. EAST & WEST BRIDGE-HOUSE ALLEYS (Archetype 6 — 过街楼, laundry poles & Earth God Shrine!)
  part('bridge_alleys', [-27.5, 3.8, 43.0, 24.8], 350, () => {
    // Three iconic over-street Bridge-Houses (过街楼) spanning the narrow 2.8 m alleys!
    bridgeHouse(25.0, 8.0, { span: 2.8, depth: 3.8, zClear: 3.18, angle: 0, seed: 351 });
    bridgeHouse(25.0, 20.2, { span: 2.8, depth: 3.6, zClear: 3.15, angle: 0, seed: 352 });
    bridgeHouse(-25.0, 8.0, { span: 2.8, depth: 3.8, zClear: 3.18, angle: 0, seed: 353 });
    bridgeHouse(14.5, 14.0, { span: 2.8, depth: 3.6, zClear: 3.15, angle: Math.PI * 0.5, seed: 354 });
    // Overhead bamboo drying laundry poles & domestic alley clutter
    L.laundry(23.7, 26.3, 13.8, 3.45);
    L.laundry(23.7, 26.3, 16.8, 3.35);
    L.laundry(-26.3, -23.7, 14.2, 3.50);
    L.laundry(-26.3, -23.7, 20.5, 3.40);
    within([18.5, 12.8, 0], { quarter: 1 }, () => L.laundry(0, 2.6, 0, 3.35));
    // Recessed Street-Corner Earth God Shrine (土地龛) at the East Alley junction (23.6, 15.6)
    earthGodShrine(23.1, 15.6, 0, { angle: -Math.PI * 0.5 });
    L.firewood(23.9, 11.4, 1.3);
    L.basket(26.0, 12.4, 0.25);
    L.lampPost(23.9, 16.2, 1);
  });

  // ---- 6. SOUTH CRAFTSMAN & WORKSHOP ROW (Archetype 5 — regenerated by townSeed!)
  const craftRows = [
    ['craft_sw_a', -23.6, -4.2, -18.2, 'south', 'craft', 4100, { dress: true }],
    ['craft_sw_b', -42.0, -26.4, -18.2, 'south', 'craft', 4200, { dress: true }],
    ['craft_se_a', 4.2, 23.6, -18.2, 'south', 'craft', 4300, { dress: true }],
    ['craft_se_b', 26.4, 42.0, -18.2, 'south', 'craft', 4400, { dress: true }]
  ];
  for (const [name, x0, x1, yF, side, dist, sd, opts] of craftRows) {
    const lots = planRow(rng, x0, x1, yF, side, dist, sd + townSeed * 313, opts);
    part(name, [x0, yF - 8.0, x1, yF + 1.8], sd + townSeed * 313, () => drawRowLots(lots), { street: true });
  }
  part('craft_props', [-42, -18.5, 42, -11.6], 450, () => {
    // Artisan street props along the north curb of Craftsman Row (y = -12.4)
    L.firewood(-18.0, -12.5, 2.0);
    L.firewood(10.5, -12.5, 1.8);
    L.stall(-11.5, -13.1, 2.1, [0.24, 0.16, 0.10]);
    L.stall(15.5, -13.1, 2.0, [0.10, 0.16, 0.24]);
    L.lampPost(-15.0, -12.6, -1);
    L.lampPost(13.0, -12.6, -1);
    L.lampPost(-32.0, -12.6, -1);
    L.lampPost(32.0, -12.6, -1);
    for (let i = 0; i < 4; i++) L.jarOn(-7.8 + i * 0.52, -12.5, 1.35 - i * 0.08, i);
    for (let i = 0; i < 3; i++) L.jarOn(6.8 + i * 0.55, -12.5, 1.25, i + 1);
  });

  // ---- 7. CANAL BRIDGES, QUAY WALLS, WILLOWS & 6 BOBBING BOATS
  part('canal_bridge_main', [-3, 25.5, 3, 36.5], 501, () => within([0, CANAL_Y, 0], {}, L.bridge));
  part('canal_bridge_east', [23.8, 27.0, 26.2, 35.0], 502, () => within([25.0, CANAL_Y, 0], {}, () => L.plankBridge(3.45)));

  // Canal quay walls & flagstone walks (chunked into 4 East-West segments)
  for (let i = 0; i < 4; i++) {
    const a = -46 + i * 23, b = a + 23;
    part(`canal_quay_${i}`, [a, 24.2, b, 38.0], 510 + i, () => {
      L.paving(a, b, 24.4, 27.7, { long: 1.2, wide: 0.65 });
      L.paving(a, b, 34.3, 37.8, { long: 1.2, wide: 0.65 });
      within([0, 34.0, 0], {}, () => L.quay(a, b, { gaps: [[-1.6, 1.6], [24.1, 25.9]] }));
      within([0, 28.0, 0], { quarter: 2 }, () => L.quay(-b, -a, { gaps: [[-25.9, -24.1], [-1.6, 1.6]] }));
    });
  }
  part('canal_landings_trees', [-44, 24.5, 44, 37.8], 520, () => {
    // Stone water-steps descending into the canal
    within([-11.0, 28.0, 0], { quarter: 2 }, () => L.landing(3.2, 1.25));
    within([13.0, 34.0, 0], {}, () => L.landing(3.2, 1.25));
    // Weeping willows along both canal quays
    for (const [wx, wy, wh] of [[-14.5, 27.0, 6.2], [11.8, 27.0, 5.8], [-21.5, 35.1, 6.4], [8.5, 35.1, 6.0], [33.5, 27.0, 5.9]]) {
      within([wx, wy, 0], {}, () => L.willow(wh));
    }
    // Quay lanterns, mooring posts, benches & riverside stall
    for (const lx of [-34, -18, -6, 9, 19, 34]) {
      L.lampPost(lx, 27.3, -1);
      L.mooring(lx + 2.4, 27.5);
      L.mooring(lx - 2.2, 34.5);
    }
    for (const lx of [-28, -9, 14, 31]) L.lampPost(lx, 34.7, 1);
    L.stall(-16.2, 35.6, 2.0, [0.08, 0.14, 0.24]);
    L.bench(6.4, 25.4, 0, 1.4);
    L.bench(-6.8, 36.6, 0, 1.4);
  });

  // 6 Moored black-awning cargo boats gently bobbing on the North Canal!
  const boats = [
    [-29.5, CANAL_Y + 1.45, 0.04, { long: 5.4 }],
    [-10.5, CANAL_Y + 1.50, -0.05, { long: 5.0, load: [0.72, 0.62, 0.48], cover: false }],
    [10.2, CANAL_Y - 1.55, 3.16, { long: 5.6 }],
    [-18.8, CANAL_Y - 1.50, 3.10, { long: 4.8, cover: false, wide: 1.1 }],
    [18.2, CANAL_Y + 1.48, 0.03, { long: 5.2 }],
    [35.0, CANAL_Y - 1.52, 3.14, { long: 5.4 }]
  ];
  boats.forEach(([x, y, a, o], i) => {
    part(`boat_${i}`, [x - 3, y - 1, x + 3, y + 1], 540 + i, () => within([0, 0, 0], { angle: a }, () => L.boat(o)), { at: [x, y, WATER], bob: i });
  });

  // ---- 8. STREET PAVING CHUNKS & CURFEW GATES
  part('pave_ave_w', [-48, -4.4, -4, 4.4], 601, () => {
    L.paving(-48, -4, -4.3, 4.3, { long: 1.35, wide: 0.72 });
    L.lampPost(-17.5, 3.6, -1); L.lampPost(-34.0, 3.6, -1);
    L.lampPost(-15.0, -3.6, 1); L.lampPost(-31.0, -3.6, 1);
    within([-45.0, -4.0, 0], { quarter: 1 }, () => L.gate(8.0, { open: 1.25 }));
  });
  part('pave_ave_e', [4, -4.4, 48, 4.4], 602, () => {
    L.paving(4, 48, -4.3, 4.3, { long: 1.35, wide: 0.72 });
    L.lampPost(17.5, 3.6, -1); L.lampPost(34.0, 3.6, -1);
    L.lampPost(15.0, -3.6, 1); L.lampPost(31.0, -3.6, 1);
    within([45.0, -4.0, 0], { quarter: 1 }, () => L.gate(8.0, { open: 1.25 }));
  });
  part('pave_axis_ns', [-4.4, -29, 4.4, 24.6], 603, () => {
    L.paving(-4.3, 4.3, -28.5, 24.6, { long: 1.3, wide: 0.70 });
    within([-4.0, -27.5, 0], {}, () => L.gate(8.0, { open: 0.35 }));
  });
  part('pave_mid_lanes', [-44, 11.6, 44, 16.6], 604, () => {
    L.paving(-43.5, -4.2, 11.8, 16.3, { long: 1.2, wide: 0.65, tint: 0.94 });
    L.paving(4.2, 43.5, 11.8, 16.3, { long: 1.1, wide: 0.62, tint: 0.86 });
    // West & East N-S alley paving strips
    L.paving(-26.5, -23.5, -18.2, 24.6, { long: 1.05, wide: 0.60, tint: 0.88 });
    L.paving(23.5, 26.5, -18.2, 24.6, { long: 1.05, wide: 0.60, tint: 0.86 });
  });
  part('pave_craft_row', [-44, -18.5, 44, -12.0], 605, () => {
    L.paving(-43.5, 43.5, -18.3, -12.2, { long: 1.25, wide: 0.68, tint: 0.88 });
  });

  // ---- 9. 360-DEGREE FAR-LOD TOWN SKYLINE & STREET-END VISTA CLOSURE (4 merged quadrant chunks = ultra-low draw calls!)
  const backdropGroups = {
    back_north: [
      [-44, 50, 0, 4, 701], [-32, 51, 0, 3, 702], [-20, 50, 0, 4, 703], [-8, 52, 0, 4, 704],
      [4, 50, 0, 4, 705], [16, 51, 0, 3, 706], [28, 50, 0, 4, 707], [40, 51, 0, 3, 708]
    ],
    back_south: [
      [-42, -32, 2, 4, 711], [-28, -33, 2, 3, 712], [-16, -32, 2, 4, 713],
      [6, -32, 2, 4, 714], [18, -33, 2, 3, 715], [30, -32, 2, 4, 716], [-4, -40, 2, 4, 717]
    ],
    back_west: [
      [-58, 4.2, 0, 3, 721], [-58, -4.2, 2, 3, 722], [-58, 24.4, 2, 3, 723], [-58, 37.8, 0, 3, 724],
      // Cross-street vista-closure houses closing West end of Gentry Lane, Main Ave, and Craftsman Row!
      [-54, 18.2, 1, 4, 726], [-62, 5.2, 1, 5, 725], [-50, -11.5, 1, 4, 727]
    ],
    back_east: [
      [50, 4.2, 0, 3, 731], [50, -4.2, 2, 3, 732], [50, 24.4, 2, 3, 733], [50, 37.8, 0, 3, 734],
      // Cross-street vista-closure houses closing East end of Main Ave, Alley, and Craftsman Row!
      [62, -5.2, -1, 5, 735], [52, 9.8, -1, 4, 736], [49, -20.5, -1, 4, 737]
    ]
  };
  for (const [gName, list] of Object.entries(backdropGroups)) {
    part(gName, [-90, -70, 90, 80], list[0][4], () => {
      for (const [x, y, q, bays, sd] of list) {
        const br = makeRng(sd);
        const h = drawVariedHouse(br, bays, 'canal');
        const X = width(h);
        within(q === 2 ? [x + X, y] : [x, y], { quarter: q }, () => house(h, sd));
      }
    }, { back: true });
  }

  // Earth apron & far canal continuation quays so no void is ever visible from any angle or aerial camera
  part('outer_apron', [-95, -75, 95, 85], 799, () => {
    for (const [a, b] of [[-88, -46], [46, 88]]) {
      L.paving(a, b, 24.4, 27.7, { long: 2.2, wide: 1.4 });
      L.paving(a, b, 34.3, 37.8, { long: 2.2, wide: 1.4 });
      within([0, 34.0, 0], {}, () => L.quay(a, b));
      within([0, 28.0, 0], { quarter: 2 }, () => L.quay(-b, -a));
      L.paving(a, b, -4.3, 4.3, { long: 2.2, wide: 1.4 });
    }
    L.earth(-95, 95, -75, 28.0, -0.06, 0.72);
    L.earth(-95, 95, 34.0, 85, -0.06, 0.72);
    // Dark canal bed beneath WATER = -1.05
    block('mud', [0, CANAL_Y, WATER - 0.85], [180, 7.2, 0.2], { tint: [0.18, 0.20, 0.16], keep: true });
  }, { back: true });

  return out;
}
