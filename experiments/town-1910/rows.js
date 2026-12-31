// Rows of houses: a line, a side to look to, and a number. Every house is one part of the quarter, so that only the near ones are drawn finely.
import { within, reseed, rnd } from '../canal-street/kit.js';
import { draw } from '../canal-street/plan.js';
import { house, width } from './house.js';
import { TRADES } from './furnish.js';

const dice = seed => { let k = Math.imul(seed + 17, 7919) | 0; const r = () => { k = Math.imul(k ^ k >>> 15, 0x2c1b3c6d) + 0x297a2d39 | 0; return ((k ^ k >>> 13) >>> 0) / 4294967296; }; r(); r(); return r; };
/** a house by chance. mix: 'market' (many shops), 'homes', 'poor', 'rich' */
export function plan(seed, bays, mix = 'market') {
  const r = dice(seed), h = draw(r, bays), pick = a => a[Math.floor(r() * a.length)]; if (mix === 'poor') Object.assign(h, { wall: pick(['clay', 'clay', 'limeOld']), wallUp: 'limeOld', gable: 'timber', age: 0.92, sag: 0.13, wood: pick(['grey', 'plain']), plankGable: r() < 0.6, ridge: 'plain', upper: r() < 0.3 ? h.ground.map(() => pick(['planks', 'shutters', 'blank'])) : null, slope: 0.5, tone: pick(['ochre', 'grey', 'cream']), sign: null, jut: 0 });
  if (mix === 'rich') Object.assign(h, { wall: 'brick', wallUp: 'brick', gable: pick(['step5', 'round', 'step3']), age: 0.12, wood: pick(['dark', 'red']), ridge: 'fine', foot: 0.6, jut: 0, pent: false, upper: h.ground.map(() => 'window'), sign: null });
  const shops = { market: 0.72, homes: 0.2, poor: 0.12, rich: 0 }[mix]; if (r() < shops) { h.ground = h.ground.map(g => (g === 'gate' ? 'leaves' : g)); if (!h.ground.includes('shop')) h.ground[Math.floor(r() * h.ground.length)] = 'shop'; h.use = pick(TRADES); if (h.use === 'pawn') Object.assign(h, { wall: 'brick', wallUp: 'brick' }); if (h.wall === 'brick' && !h.use) h.use = 'tea'; h.sign = true; } else { h.ground = h.ground.map(g => (g === 'shop' || g === 'hatch' ? pick(['window', 'leaves', 'door']) : g)); h.sign = null; if (r() < 0.3 && mix !== 'rich') h.use = pick(['weaving', 'store', 'study', 'kitchen', 'laundry']); }
  h.lit = r() < 0.5; return h;
}
/** houses side by side. line: the front stands on y = at (look 'south' or 'north') or on x = at ('west', 'east'); from and to: along it. Gives back parts */
export function row(name, look, at, from, to, seed, { mix = 'market', gap = 0.05, deep = null, bays = [2, 4], specs = [] } = {}) {
  const r = dice(seed * 31 + 7), out = []; let u = from, i = 0; while (u < to - 3.9) { let n = bays[0] + Math.floor(r() * (bays[1] - bays[0] + 1)), s = seed * 100 + i, h; for (;;) { h = { ...plan(s, n, mix), ...(specs[i] || {}) }; if (deep) h.depth = deep; if (h.ground.length && u + width(h) <= to + 0.02) break; if (--n < 1 || specs[i]) { h = null; break; } } if (!h) break; const X = width(h), D = h.depth || 8, a = u;
    const put = { south: { at: [a, at], quarter: 0, box: [a, at, a + X, at + D] }, north: { at: [a + X, at], quarter: 2, box: [a, at - D, a + X, at] }, east: { at: [at, a], quarter: 1, box: [at - D, a, at, a + X] }, west: { at: [at, a + X], quarter: -1, box: [at, a, at + D, a + X] } }[look], spec = h, no = s;
    out.push([`${name}${i}`, put.box, no, () => within(put.at, { quarter: put.quarter }, () => house(spec, no))]); u += X + (r() < 0.12 ? 1.1 : gap); i++; } return out;
}
/** a ring of rows round a rectangle: the fronts stand on its sides and look inwards */
export function ring(name, [x0, y0, x1, y1], seed, o = {}) { return [...row(`${name}N`, 'south', y1, x0, x1, seed + 1, o), ...row(`${name}S`, 'north', y0, x0, x1, seed + 2, o), ...row(`${name}W`, 'east', x0, y0 + 1, y1 - 1, seed + 3, o), ...row(`${name}E`, 'west', x1, y0 + 1, y1 - 1, seed + 4, o)]; }
/** where one can walk in front of such a ring: lanes w wide */
export const lanes = ([x0, y0, x1, y1], w = 3.4) => [[x0 + 0.45, y1 - w, x1 - 0.45, y1 - 0.45], [x0 + 0.45, y0 + 0.45, x1 - 0.45, y0 + w], [x0 + 0.45, y0 + 0.45, x0 + w, y1 - 0.45], [x1 - w, y0 + 0.45, x1 - 0.45, y1 - 0.45]];
