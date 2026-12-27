// Who walks here: a list of people from a number, so that every computer in a game makes the same crowd and nothing has to be sent.
import { Kind, picture } from './people.js';
export const DYES = { porter: ['#474c55', '#5a5346', '#6d6350', '#4a4f50', '#7a705e'], clerk: ['#33363b', '#3b4a5a', '#6a6c68', '#463a37', '#807a66'], elder: ['#3a3630', '#48505a', '#54463a', '#2f3b42'], woman: ['#5a7080', '#8a938a', '#8e625a', '#6a7280', '#a89f8c'] }, LEGS = ['#26272b', '#3a3d42', '#5a5346', '#2c3a4a', '#6c6455'];
export async function crowdOn(town, { n = 8, who = 'porter,clerk,elder,woman', from = -13, to = 13, lanes = [2.1, 1.2, .35, -.55, -1.5, -2.5], row = null, turn = 0, seed = 7, base = '' }) {
  let s = seed; const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const kinds = await Promise.all(who.split(',').map(k => new Kind(k, base).load())), g = n => picture(`${base}ground/${n}.jpg`, false, true), cloth = { col: g('rough_linen_diff'), nor: g('rough_linen_nor'), straw: g('wicker_basket_01_diff') }, LONG = to - from; let tri = 0;
  const people = kinds.map(() => []);
  for (let i = 0; i < n; i++) {
    const j = row === null ? Math.floor(rnd() * .999 * kinds.length + i * 1.0) % kinds.length : i % kinds.length, k = kinds[j], lane = lanes[i % lanes.length] + (rnd() - .5) * .3, dir = i % lanes.length % 2 ? 1 : -1, start = ((i * .618034 + rnd() * .06) % 1) * LONG;
    people[j].push({ phase: row === null ? rnd() : row, size: .95 + rnd() * .08, a: DYES[k.name][people[j].length % DYES[k.name].length], b: LEGS[Math.floor(rnd() * LEGS.length)],
      way: row === null ? d => [dir > 0 ? from + (start + d) % LONG : to - (start + d) % LONG, lane, dir > 0 ? Math.PI / 2 : -Math.PI / 2] : () => [(j - (kinds.length - 1) / 2) * .95, 0, turn] });
  }
  kinds.forEach((k, j) => { if (!people[j].length) { k.people = []; return; } tri += people[j].length * Object.values(k.h.parts).reduce((a, p) => a + p[1] / 3, 0); town.add(k.crowd(people[j], cloth)); }); return { kinds, tri };
}
