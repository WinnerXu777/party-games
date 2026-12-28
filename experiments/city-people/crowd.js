// Who walks here: a list of people from a number, so that every computer in a game makes the same crowd and nothing has to be sent.
import { Kind, picture } from './people.js';
export const DYES = { porter: ['#474c55', '#5a5346', '#6d6350', '#4a4f50', '#7a705e'], clerk: ['#33363b', '#3b4a5a', '#6a6c68', '#463a37', '#807a66'], elder: ['#3a3630', '#48505a', '#54463a', '#2f3b42'], woman: ['#5a7080', '#8a938a', '#8e625a', '#6a7280', '#a89f8c'], granny: ['#4b4654', '#3d4a52', '#5c5148', '#43403f'], boy: ['#7d8a86', '#8a6f52', '#5f7488', '#8c8474'], keeper: ['#5b626a', '#77705f', '#4d5852', '#6b6560'], lady: ['#7c2f3f', '#2f5f58', '#4a4478', '#8a5a2e'] }, SKIRTS = ['#3c2430', '#23343a', '#5a4a32', '#30304a'], LEGS = ['#26272b', '#3a3d42', '#5a5346', '#2c3a4a', '#6c6455'];
export async function crowdOn(town, { n = 8, who = 'porter,clerk,elder,woman,granny,boy,keeper,lady', from = -13, to = 13, lanes = [2.1, 1.2, .35, -.55, -1.5, -2.5], row = null, act = 'walk', show = false, turn = 0, seed = 7, base = '' }) {
  let s = seed; const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const kinds = await Promise.all(who.split(',').map(k => new Kind(k, base).load())), g = n => picture(`${base}ground/${n}.jpg`, false, true), cloth = { col: g('rough_linen_diff'), nor: g('rough_linen_nor'), straw: g('wicker_basket_01_diff') }, LONG = to - from; let tri = 0;
  const people = kinds.map(() => []);
  for (let i = 0; i < n; i++) {
    const j = row === null && !show ? Math.floor(rnd() * .999 * kinds.length + i * 1.0) % kinds.length : i % kinds.length, k = kinds[j], lane = lanes[i % lanes.length] + (rnd() - .5) * .3, dir = i % lanes.length % 2 ? 1 : -1, start = ((i * .618034 + rnd() * .06) % 1) * LONG;
    const p = { phase: row === null ? rnd() : row, rate: k.name === 'boy' ? 1.12 : 1, size: row === null ? .95 + rnd() * .08 : 1, a: DYES[k.name][people[j].length % DYES[k.name].length], b: k.name === 'lady' ? SKIRTS[people[j].length % SKIRTS.length] : LEGS[Math.floor(rnd() * LEGS.length)] }, x = (i - (n - 1) / 2) * .95;
    if (show) { const day = k.day([['stand', 1], ['left'], ['right'], ['start'], ['walk', 1], ['stop'], ['stand', 1], ['left'], ['left'], ['start'], ['walk', 1], ['stop'], ['left'], ['left']], [x * 1.05, 1.6, 0], p); p.at = t => day(t + k.acts.stand.seconds / p.rate - 1.5); }      // everybody shows what they can do, all at the same time
    else if (row !== null) { p.act = act; p.still = true; p.at = t => { const m = k.moment(act, row + t / k.acts[act].seconds); return { ...m, x, y: 0, turn: turn + m.ground[2] }; }; }
    else if (i % 5 < 2) {                                                          // two of five have something to do here: they stand, go a little way, stand, and come back
      const go = 1 + Math.floor(rnd() * 3), l = ['left', 'left'], r = ['right', 'right'], side = rnd() < .5 ? l : r, long = (go + 1.6) * k.h.stride, x0 = Math.min(to - 1, Math.max(from + 1 + long, from + start * .8 + LONG * .1)); const day = k.day([['stand', 4 + rnd() * 9], ['start'], ['walk', go], ['stop'], ['stand', 3 + rnd() * 8], ...side.map(q => [q]), ['start'], ['walk', go], ['stop'], ...side.map(q => [q])], [x0, lane + (dir > 0 ? .3 : -.3), -Math.PI / 2], p), late = rnd() * 40; p.at = t => day(t + late);
    } else p.way = d => [dir > 0 ? from + (start + d) % LONG : to - (start + d) % LONG, lane, dir > 0 ? Math.PI / 2 : -Math.PI / 2];
    people[j].push(p);
  }
  kinds.forEach((k, j) => { if (!people[j].length) { k.people = []; return; } tri += people[j].length * Object.values(k.h.parts).reduce((a, p) => a + p[1] / 3, 0); town.add(k.crowd(people[j], cloth)); }); return { kinds, tri };
}
