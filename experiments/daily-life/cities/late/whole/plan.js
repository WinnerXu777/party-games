// The whole town of 1910: where the ten quarters lie, which houses of theirs make way for the new streets, and one list of everything, in the frame of the town (x to the east, y to the north, metres).
// The quarters themselves (experiments/market, old-town, ...) are read and never changed. gather.js stands in the place of the engine and only takes their lists.
import '../old-town/quarter.js'; import '../harbour/quarter.js'; import '../market/quarter.js'; import '../temple-quarter/quarter.js'; import '../back-lanes/quarter.js'; import '../courthouse/quarter.js'; import '../manor-approach/quarter.js'; import '../exam-ground/quarter.js'; import '../gate-tower/quarter.js'; import '../graveyard/quarter.js';
import { got } from './gather.js';
import { within } from '../canal-street/kit.js';
import * as S from './streets.js';
import { bridgeAt } from '../canal-street/landmarks.js';
import { broadAt } from './pieces.js';
import { country } from './land.js';

const NAMES = ['old-town', 'harbour', 'market', 'temple-quarter', 'back-lanes', 'courthouse', 'manor-approach', 'exam-ground', 'gate-tower', 'graveyard'];
/** at: where the middle of a quarter lies; turned: by half a turn; drop: parts that make way; open: ways through its ring, in its own frame */
const PUT = {
  'old-town': { at: [0, 0], drop: /^ring(N7|S5|S10|S11|S15)$/ }, harbour: { at: [72.6, -70], drop: /^(northW3|northE0|west4)$/ }, market: { at: [-36, -78], drop: /^town(N0|N7|E7)$/ },
  'temple-quarter': { at: [146, 20], drop: /^(west0|south5|north6|north7)$/ }, 'back-lanes': { at: [146.5, -75], drop: /^town(N5|S4)$/ }, courthouse: { at: [-46, 137], drop: /^townS6$|^townS5$/ }, 'manor-approach': { at: [59, 113], drop: /^laneE/ }, 'exam-ground': { at: [141, 129], drop: /^townS4$/ },
  'gate-tower': { at: [18, -166], turned: true, drop: /^(south7|endW3|endE3)$/ }, graveyard: { at: [213.5, 40], drop: /^(eastWall|eastTower|eastStair|eastWalk|eastPaving|lane\w+)$/ }
};
const inside = (b, x, y) => x > b[0] && x < b[2] && y > b[1] && y < b[3], near = ([a, b], [c, d], x, y) => { const e = c - a, f = d - b, t = Math.max(0, Math.min(1, ((x - a) * e + (y - b) * f) / (e * e + f * f))); return Math.hypot(x - a - t * e, y - b - t * f); };
export const quarters = got.map((cfg, i) => { const name = NAMES[i], { at, turned = false, drop } = PUT[name], k = turned ? -1 : 1, out = (x, y) => [at[0] + k * x, at[1] + k * y], back = (x, y) => [k * (x - at[0]), k * (y - at[1])], flip = ([a, b, c, d]) => { const p = out(a, b), q = out(c, d); return [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[0], q[0]), Math.max(p[1], q[1])]; }, W = cfg.ways, T = cfg.things || [];
  const free = cfg.free || ((x, y) => W.some(b => inside(b, x, y)) && !T.some(b => inside(b, x, y))), ground = cfg.ground || (() => 0);
  const parts = seed => cfg.parts(seed).filter(p => !drop.test(p[0])).map(([n, box, no, make, more = {}]) => [`${name}/${n}`, flip(box), no, () => within(more.at ? [...out(more.at[0], more.at[1]), more.at[2]] : [...at, 0], { quarter: turned ? 2 : 0 }, make), more.at ? { ...more, at: [...out(more.at[0], more.at[1]), more.at[2]] } : more]);
  return { name, title: cfg.title, cfg, at, turned, out, back, free: (x, y) => free(...back(x, y)), ground: (x, y) => ground(...back(x, y)), parts, ways: W.map(flip), things: T.map(flip), box: null,
    places: (cfg.places || []).filter(p => p[1] !== undefined).map(([n, x, y, a, tilt, z]) => [n, ...out(x, y), a + (turned ? Math.PI : 0), tilt, z]), lamps: (cfg.lamps || []).map(([x, y, ...l]) => [...out(x, y), ...l]), cast: { ...cfg.cast, water: (cfg.cast?.water || []).map(w => ({ ...w, box: flip(w.box) })) } }; });
for (const q of quarters) q.box = q.ways.reduce((m, w) => [Math.min(m[0], w[0]), Math.min(m[1], w[1]), Math.max(m[2], w[2]), Math.max(m[3], w[3])], [1e9, 1e9, -1e9, -1e9]);
const by = Object.fromEntries(quarters.map(q => [q.name, q]));

/** what stands in the way in the new streets */
const THINGS = [[-91, 69.4, -90, 75.4], ...[66.9, 69.6, 74.4, 77.1].map(y => [30.4, y - 0.45, 31.6, y + 0.45])];
/** the new streets: free and ground */
const nowhere = (x, y) => S.SOUTH.slice(1).some((p, i) => near(S.SOUTH[i], p, x, y) < S.HALF) || S.WAYS.some(b => inside(b, x, y)), streetFree = (x, y) => nowhere(x, y) && !THINGS.some(b => inside(b, x, y)) && !S.POND.some(b => inside(b, x, y));
const inWater = (x, y) => (inside([67.4, -51, 77.8, -17.2], x, y) && !(y < -46 && y > -51.5)) || (inside([69.45, -17.2, 75.75, 182], x, y) && !S.HUMP.some(([, h]) => Math.abs(y - h) < 1.32) && Math.abs(y - S.BROAD[1]) > 4.95) || (inside([-104, 27.9, 69.6, 34.1], x, y) && Math.abs(x - S.CROSS[0]) > 1.35 && Math.abs(x + 67.6) > 1.7 && x < 200 && !inside([-57, 20, 57, 40], x, y));
function streetGround(x, y) { for (const [a, b] of S.HUMP) if (Math.abs(y - b) < 1.7 && Math.abs(x - a) < 5) return bridgeAt(x - a); if (Math.abs(x - S.CROSS[0]) < 1.7 && Math.abs(y - S.CROSS[1]) < 5) return bridgeAt(y - S.CROSS[1]); if (Math.abs(y - S.BROAD[1]) < 5.2 && Math.abs(x - S.BROAD[0]) < 6.4) return broadAt(x - S.BROAD[0]); if (inside([-69.5, 27.2, -65.7, 34.8], x, y)) return 0.07; return 0; }
/** which quarter a place belongs to, or none: the streets between them */
export const quarterAt = (x, y) => quarters.find(q => inside(q.box, x, y));
export const free = (x, y) => (!inWater(x, y) && streetFree(x, y)) || quarters.some(q => inside(q.box, x, y) && q.free(x, y) && !(q.name === 'harbour' && y > -33.8 && inWater(x, y)));
export const ground = (x, y) => { for (const q of quarters) if (inside(q.box, x, y) && q.free(x, y)) return q.ground(x, y); return streetGround(x, y); };
export const ways = [...quarters.flatMap(q => q.ways), ...S.WAYS];
const LOOK = [['Main Street, the banks', -26, 72, -1.57, 0.06], ['Main Street, the arch', 8, 71, 1.57, 0.08], ['The broad bridge', 63, 74, 1.7, 0.02], ['Main Street, the pilgrims', 100, 72.6, 1.6, 0.05], ['Water Lane', 77.4, -9.6, -0.2, 0], ['The roofed walk', 67, 1, 0, 0.02], ['South Street', 18.4, -44, 3.1, 0.05], ['South Street, the bend', 18.6, -88, 3.3, 0.06], ["Dyers' Street", -67.8, -30, -0.35, 0.06], ['The bleaching ground', -72, -20, -1.2, 0.05], ['Mat Alley', 97, 1, 0, 0.04], ['Harbour Street', 118, -33.2, 1.57, 0.05], ['The gardens', 119.8, -118, 3.0, 0.02], ['Under the town wall', 78, -139, 1.9, 0.05]];
export const streetPlaces = LOOK;
export const places = [LOOK[1], ...LOOK.filter((_, i) => i !== 1), ...quarters.flatMap(q => q.places.map(p => [`${p[0]} · ${q.title}`, ...p.slice(1)]))];
export const lamps = [...quarters.flatMap(q => q.lamps), ...[[-82, 68.5, 2.6], [-60, 68.5, 2.6], [-30, 68.5, 2.6], [-72, 75.6, 2.6], [-36, 75.6, 2.6], [6, 70, 4.4], [6, 74, 4.4], [44, 72, 4.4], [56, 71, 4.4], [66, 5, 2.4], [66, 18, 2.4], [66, 42, 2.4], [66, 58, 2.4], [77, -25.5, 2.5], [77, 2.5, 2.5], [77, 28.5, 2.5], [77, 61.5, 2.5], [-67.6, 31, 2.4], ...[-22, -11.6, 1, 11.4, 27, 37.4, 47.8].map(y => [97, y, 2.4]), [15.3, -61, 2.5], [21, -91, 2.5], [15.3, -110, 2.5], [112, -31.8, 2.5], [128, -31.8, 2.5], [151, -31.8, 2.5], [175, -31.8, 2.5]].map(p => [...p, 12, 1])];
/** the waters, each a box with its height */
export const waters = [[-150, 28, 69.6, 34, -1.05], [69.6, -17.3, 75.6, 240, -1.05], [58.4, -89.2, 86.8, -50.8, -1.2], [67.2, -51, 78, -17.3, -1.2], [-120, -188.4, 156, -173.6, -1.05], ...S.POND.map(p => [...p, -0.62]), [-5.8 + 146, -17.2 + 20, 5.8 + 146, -12.8 + 20, -0.32], [-32 + 59, 12.75 + 113, -14 + 59, 26.25 + 113, -1.05]];
export const INNER = [-113, -210, 285, 190];
export function parts(seed = 0) { const l = [...quarters.flatMap(q => q.parts(seed)), ...S.streets().map(([n, box, no, make, more]) => [`streets/${n}`, box, no, more?.at ? () => within(more.at, {}, make) : make, more])].map(([name, box, no, make, more = {}]) => ({ name, box, seed: no, make, ...more })); l.push({ name: 'streets/country', box: [-999, -999, 999, 999], seed: 9, back: true, make: () => country(INNER, { seed: 9, far: 520, groves: 150 }) }); return l; }
export const cast = { crowd: 0, talks: 0, beasts: quarters.reduce((o, q) => { for (const [k, v] of Object.entries(q.cfg.cast?.beasts || {})) o[k] = (o[k] || 0) + v; return o; }, {}), water: [...quarters.flatMap(q => q.cast.water || []), { kind: 'duck', n: 8, box: [70.4, 5, 74.8, 24], z: -1.05 }, { kind: 'goose', n: 4, box: [-96, 28.8, -76, 33.2], z: -1.05 }, { kind: 'duck', n: 9, box: [95, -149, 115, -133], z: -0.62 }, { kind: 'duck', n: 6, box: [-83, -145, -65, -135], z: -0.62 }] };
export const title = 'the town of 1910';
