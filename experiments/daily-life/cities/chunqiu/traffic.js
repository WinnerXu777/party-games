// The animals of the Chunqiu city. The districts say which animals live where (notes.beasts of experiments/chunqiu); here they get the real shapes and movements of experiments/moves and a will of their own (../../herds.js).
// Wu and Yue about 500 BCE, after experiments/world-data/animals (branch ag/world-animals): water buffaloes in the wet fields, ox carts at the quays and in the great streets, black pigs, hens, dogs, ducks and geese on the water,
// a few goats; horses only before war chariots. No donkeys, no camels, nobody rides.
import { Horses } from 'horses.js';
import { VEHICLES } from 'rides.js';
import { Herds, road, led } from '../../herds.js';
import { CARTS as WAYS } from './plan.js';
const odd = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }, OX = ['yellow', 'red', 'brown', 'yellow', 'black'], COLOUR = { wood: '#7a6047', dark: '#4a3828', rope: '#9a865c', sackcloth: '#a3906b' };
/** which of the city's own animals are drawn by this file; herons and cranes stay as they were */
export const REAL = new Set(['pig', 'hen', 'dog', 'duck', 'ox', 'buffalo', 'horse']);
export function traffic({ plan, camera, paint, post, free, ground, high, wet, notes, phone, water }) {
  // carts also go a little way outside the gates, where nobody else walks
  const near = (x, y, z) => { const h = ground(x, y, z); return h > -3 ? h : high(x, y); }, H = new Herds({ plan, camera, paint, post, free, ground: near, near: phone ? 20 : 45, seen: phone ? 90 : 190 });
  const swim = new Herds({ plan, camera, paint, post, free: (x, y, z, r) => wet(x, y) && free(x, y, z, r), ground: (x, y) => wet(x, y) ? water - .075 : -9, name: 'water birds', seen: phone ? 60 : 150 }); swim.room = () => {};
  const flock = new Map(); for (const [i, b] of notes.beasts.entries()) { if (!REAL.has(b.kind) || phone && i % 2) continue; const { x, y, a } = b, r = Math.max(b.roam || 0, .8), k = Math.round(x / 7) + ',' + Math.round(y / 7), n = flock.get(b.kind + k) || 0; flock.set(b.kind + k, n + 1);
    if (b.kind === 'pig') H.wander('pig', x, y, r + .4, { coat: i % 5 === 4 ? 'pied' : 'black', size: .78 + .2 * odd(i), lie: true });
    else if (b.kind === 'hen') H.wander(n ? 'hen' : 'rooster', x, y, r + 1.2, { coat: ['brown', 'yellow', 'black'][i % 3], night: true });
    else if (b.kind === 'dog') H.wander('dog', x, y, r + 4, { coat: ['yellow', 'black', 'pied'][i % 3], quick: 1 });
    else if (b.kind === 'duck') { if (wet(x, y)) swim.wander(i % 23 < 6 ? 'goose' : 'duck', x, y, r + 1.6, {}); }
    else if (b.kind === 'horse') { const h = H.animal('horse', { x, y, z: near(x, y, 1), turn: a, coat: i % 2 ? 'bay' : 'darkbay', wear: b.does === 'stand' ? ['bridle', 'yoke'] : ['bridle'] }); h.K.load = async function (base) { this.B = await new Horses().load(base); for (const [n, m] of [['stand', 'h_stand'], ['eat', 'h_graze'], ['head_down', 'h_head_down'], ['head_up', 'h_head_up'], ['walk', 'h_walk']]) this.B.clips[n] = this.B.clips[m]; return this; }; h.does = 'stand'; H.idle.push(h); h.left = 1e9; }
    else H.stay('ox', x, y, a, b.kind === 'buffalo' ? { coat: 'buffalo', wear: ['halter', 'horns'], size: 1.05 } : { coat: OX[i % 5], wear: ['halter'], lie: true }); }
  for (const [x, y] of [[-108, -57], [-106.6, -58.4], [-100, 22.6], [103, 28.4], [-78, 113.6]]) H.wander('goat', x, y, 3, { coat: x > 0 ? 'black' : 'white', lie: true });
  // ---- carts, and animals led to the fields
  const day = [5.5, 19], men = (more = {}) => ({ act: 'lead_animal', walks: ['lead_animal', []], stands: ['stand', []], ...more }), way = Object.fromEntries(Object.entries(WAYS).map(([k, p]) => [k, road(p, near, 0)]));
  const cart = (w, from, coat, o = {}) => H.team(way[w], { from, hours: day, wide: 1.9, cart: { name: 'ox cart', make: () => ({ ...VEHICLES.oxcart(), half: .95 }), paint: COLOUR }, animals: [{ kind: 'ox', ahead: 2.35, coat, wear: ['halter', 'yoke'] }], folk: [men({ ahead: 3.35, out: .8 })], tied: [led()], ...o });
  cart('south', 60, 'yellow'); cart('south', 170, 'red', { stops: [[138, 20]] }); cart('west', 150, 'brown', { stops: [[230, 16]] }); cart('back', 90, 'yellow', { stops: [[215, 18]] }); cart('north', 40, 'black', { stops: [[118, 24]] }); if (!phone) { cart('west', 320, 'yellow'); cart('back', 260, 'red'); cart('north', 170, 'yellow'); }
  const led_ = (w, from, coat, n = 1) => H.team(way[w], { from, hours: [5.2, 18.6], wide: 1.3, animals: Array.from({ length: n }, (_, i) => ({ kind: 'ox', ahead: -i * 3, coat, wear: coat === 'buffalo' ? ['halter', 'horns'] : ['halter'] })), folk: [men({ ahead: 1.4, out: .75, age: 16 + from % 30 })], tied: [led()] }); led_('south', 112, 'buffalo'); led_('west', 40, 'buffalo'); led_('back', 400, 'yellow');
  if (!phone) H.team(way.north, { from: 100, hours: [7, 17], wide: 2.6, pace: .6, animals: Array.from({ length: 9 }, (_, i) => ({ kind: 'pig', ahead: -Math.floor(i / 3) * 1.3 - (i % 2) * .4, out: (i % 3 - 1) * .8, stray: 1, coat: i % 5 === 4 ? 'pied' : 'black', size: .85 + .15 * odd(i) })), folk: [[-4.6, .8], [-2, 1.9]].map(([ahead, out]) => ({ act: 'herd_beasts', ahead, out, walks: ['herd_beasts', ['whip']], stands: ['stand', []] })) });
  return { H, swim, load: () => Promise.all([H.load(), swim.load()]), step: (dt, town, me) => { swim.step(dt, town, null); H.step(dt, town, me); }, draw: () => { H.draw(); swim.draw(); }, lane: (x, y) => H.lane(x, y), set visible(v) { H.visible = v; swim.visible = v; } };
}
