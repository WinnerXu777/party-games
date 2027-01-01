// What draws, carries and runs in and round Jiankang in the time of the Liang. People of rank sat in carriages drawn by an ox, with a roof and curtains, and it was poor taste to be fast; a man on a horse was a soldier, a messenger or somebody from the north.
// Rice came by water and went on by ox cart; the iron money of the Liang was counted by the cartload. Water buffaloes in the fields, black pigs, geese, ducks. No chariots, no camels; donkeys and sheep were things of the north.
// Where the roads lead stands in ways.js; ../../../six-dynasties/tools/roads-test.js checks that they go through nothing.
import { teams, man, driver, VEHICLES, Herds, road, led, COLOUR } from '../../teams.js';
import { V, rod } from 'things.js'; import { all, ball } from 'things_work.js';
import { POND } from './ground.js';
import { WAYS } from './ways.js';
const P = (m, ...g) => ({ m, g: all(...g) }), OX = ['yellow', 'brown', 'yellow', 'red', 'black'], { sin, cos, hypot, PI } = Math, odd = n => { const v = sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
// ---- carts with what each road carries
const oxcart = () => ({ half: .95, ...VEHICLES.oxcart() }), base = () => { const K = oxcart(); return { ...K, body: K.body.filter(b => !/sack|rope|grain/.test(b.m)) }; };
const riceCart = () => { const K = base(); K.body.push(P('sackcloth', ...[[-.34, -.95, 0], [.34, -.95, 1], [-.34, -.3, 2], [.34, -.3, 3], [-.34, .35, 4], [.34, .35, 5], [-.34, .95, 6], [.34, .95, 7]].map(([x, y, i]) => ball(.3, .95, 1.05, .62, x, y, 1.0 + .01 * i, 14)), ...[[-.18, -.6], [.2, 0], [-.16, .6]].map(([x, y]) => ball(.3, .95, 1.1, .6, x, y, 1.3, 14)))); return K; };
/** strings of iron coins, a thousand to a string */
const coinCart = () => { const K = base(); K.body.push(P('iron', ...Array.from({ length: 40 }, (_, i) => { const x = -.44 + (i % 8) * .126, y = -.9 + Math.floor(i / 8) * .46; return rod(V(x, y - .2, .92 + .03 * odd(i)), V(x, y + .2, .92 + .03 * odd(i + 3)), .055, .055, 7); }), ...Array.from({ length: 20 }, (_, i) => { const x = -.3 + (i % 5) * .15, y = -.66 + Math.floor(i / 5) * .46; return rod(V(x, y - .2, 1.03), V(x, y + .2, 1.04), .055, .055, 7); }))); return K; };
const strawCart = () => { const K = base(); K.body.push(P('straw', ball(.7, 1, 1.75, .8, 0, -.05, 1.25, 20), Array.from({ length: 60 }, (_, i) => { const a = i * 2.4, b = Math.acos(1 - 1.6 * (i + .5) / 60), n = [sin(b) * cos(a) * .7, sin(b) * sin(a) * 1.22 - .05, 1.25 + cos(b) * .56]; return rod(V(...n), V(n[0] * 1.14, n[1] * 1.1, n[2] + .02 * sin(i * 3)), .012, .004, 4); }))); return K; };
/** green bowls packed in straw, up from Yuezhou */
const potCart = () => { const K = base(); K.body.push(P('straw', ball(.62, .95, 1.9, .2, 0, -.05, .92, 16)), P('celadon', ...Array.from({ length: 24 }, (_, i) => { const x = -.36 + (i % 4) * .24, y = -.95 + Math.floor(i / 4) * .38; return rod(V(x, y, .98), V(x, y, 1.14 + .1 * (i % 3)), .06, .12, 12); }))); return K; };
/** timber for the temple, three trunks */
const beamCart = () => { const K = base(); K.body.push(P('wood', [[-.3, .96], [.06, .98], [.36, .95], [-.12, 1.22], [.22, 1.23]].map(([x, z], i) => rod(V(x, -1.2 - .1 * (i % 3), z), V(x, 2.5 + .16 * (i % 2), z), .15, .13, 12)))); return K; };

export function traffic({ phone, wild, land, river, ...o }) {
  const flat = o.ground; o.ground = (x, y, z) => flat(x, y, z === 1 ? land(x, y) + 1 : z); // the hill of Changgan is higher than one metre
  const H = new Herds({ ...o, near: phone ? 20 : 45, seen: phone ? 90 : 210 }), day = [5.2, 19], colour = { ...COLOUR, celadon: '#8b9a6c', palm: '#6a5238', curtain: '#3f5a5c', lacquer: '#4a1a14' }, T = teams(H, { hours: day, phone, colour }), way = Object.fromEntries(Object.entries(WAYS).map(([k, p]) => [k, road(p, o.ground, 0)]));
  /** how far along a road the point nearest to x, y lies */
  const at = (w, x, y) => { let b = 0, d = 1e9; for (let s = 0; s < w.long; s += 1) { const q = w.at(s), e = hypot(q.x - x, q.y - y); if (e < d) { d = e; b = s; } } return b; };
  H.narrow(-3, -43.5, 3, -7); H.narrow(-96, 48.6, -79.8, 56); H.narrow(-3.2, 70, 3.2, 80.4); H.narrow(89, -23.4, 98.4, -18.6);
  // ---- ox carts
  const ox = (k, x, y, name, make, coat, stop, more = {}) => T.cart(way[k], at(way[k], x, y), [name, make], coat, stop ? { stops: [[at(way[k], stop[0], stop[1]), stop[2]]], ...more } : more);
  ox('grain', -81.1, 12, 'rice cart', riceCart, OX[0], [-81.1, 30, 20]); ox('coins', -40, 65.6, 'coin cart', coinCart, OX[4], [0, 96, 24]); ox('west', -119, 51, 'ox cart', oxcart, OX[1], [-20, 65.6, 12]); ox('bank', -80, -55, 'straw cart', strawCart, OX[3]); ox('avenue', 5.3, -70, 'pot cart', potCart, OX[2], [1.5, 20, 16]); ox('envoys', 110, -18.5, 'ox cart', oxcart, OX[0], [76, -22.3, 24]);
  if (!phone) { ox('east', 60, 69.6, 'beam cart', beamCart, OX[1], [70, 69.6, 20]); ox('grain', 40, 65.6, 'rice cart', riceCart, OX[3]); ox('home', 90, -49.9, 'straw cart', strawCart, OX[1]); ox('coins', -5.3, 88, 'coin cart', coinCart, OX[2]); ox('avenue', -4.8, -64, 'ox cart', oxcart, OX[0]); ox('grain', -81.1, -5, 'rice cart', riceCart, OX[4]); }
  // ---- the carriages of the great families: a roof, curtains, one fat ox, a servant before and two behind
  const carriage = (k, x, y, coat, back, more = {}) => T.cart(way[k], at(way[k], x, y), 'oxcarriage', coat, { hours: [7, 19], folk: [man({ ahead: 3.5, out: .8, age: 24 }), ...back.map(([age, woman, out], i) => ({ group: 'home', act: 'walk', walks: ['walk', []], stands: ['stand', []], ahead: -2.1 - .5 * i, out, age, woman }))], ...more });
  carriage('rank', 24, -89, OX[2], [[22, false, .5], [19, true, -.5]], { stops: [[at(way.rank, 52, -89), 18]] }); carriage('avenue', -3, 6, OX[0], [[31, false, .5]], { stops: [[at(way.avenue, 1.3, -20), 8]] }); if (!phone) { carriage('east', 20, 69.6, OX[1], [[20, true, .5], [26, false, -.5]], { stops: [[at(way.east, -4, 69.6), 16]] }); carriage('envoys', 69, -22.3, OX[3], [[33, false, .5]]); }
  // ---- riders with saddles and two stirrups: a messenger for the post station, three of the guard, a Hephthalite with his groom
  const who = (group, age, more = {}) => ({ group, age, ...more });
  T.ride(way.avenue, at(way.avenue, 5.3, -90), [{ coat: 'bay', cloth: '#3f4a42', trim: '#1d1916', who: who('guard', 25) }]); T.ride(way.east, at(way.east, -30, 69.6), [{ coat: 'black', cloth: '#5b1d16', trim: '#1d1916', who: who('guard', 40) }, { coat: 'chestnut', cloth: '#3f4a42', trim: '#1d1916', who: who('guard', 27) }, { coat: 'darkbay', cloth: '#3f4a42', trim: '#1d1916', who: who('guard', 31) }]);
  if (!phone) { T.ride(way.envoys, at(way.envoys, 120, -18.5), [{ coat: 'grey', cloth: '#6a2a3a', trim: '#c79a4a', who: who('rank', 36) }], { lead: { age: 21 } }); T.ride(way.home, at(way.home, -60, -53), [{ coat: 'darkbay', cloth: '#6b4a2a', trim: '#2a1d14', who: who('home', 45) }]); T.ride(way.grain, at(way.grain, 20, 65.6), [{ coat: 'chestnut', cloth: '#3f5468', trim: '#8a6a3a', who: who('rank', 52) }], { lead: { age: 18 } }); }
  // ---- droves: black pigs from the landing to the town in the morning, oxen from the market, buffaloes home over the dike with a boy
  T.drove(way.bank, at(way.bank, -110, -55), 'pig', phone ? 5 : 9, { coat: ['black', 'black', 'black', 'pied', 'black'], row: 2, hours: [6, 13] });
  const buffaloes = (k, x, y, n, hours) => H.team(way[k], { from: at(way[k], x, y), hours, wide: 1.2, animals: Array.from({ length: n }, (_, i) => ({ kind: 'ox', ahead: -i * 3.3, out: .08 * sin(i * 2), coat: 'buffalo', wear: ['halter', 'horns'] })), folk: [man({ ahead: 1.9, out: .5, age: 13 }), ...(n > 1 ? [driver({ ahead: -n * 3.3 + .6, out: -.4, age: 44 })] : [])], tied: [led()] });
  buffaloes('dike', 93, -90, 2, [5.5, 18.5]); if (!phone) { buffaloes('home', 30, -56.8, 3, [14, 19]); T.drove(way.home, at(way.home, -20, -56.8), 'ox', 4, { coat: OX, row: 1, hours: [6.5, 13.5] }); T.drove(way.bank, at(way.bank, 20, -59), 'goose', 8, { coat: ['white', 'grey', 'white'], row: 2, hours: [7, 17] }); }
  // ---- the animals the city's own plan puts somewhere: they get the real shapes and a will of their own
  const COATS = ['bay', 'chestnut', 'darkbay', 'black', 'grey'], flock = new Map(), level = (x, y) => hypot((x - POND.x) / 9.4, (y - POND.y) / 10.4) < 1 ? POND.z : river, wet = (x, y) => land(x, y) < level(x, y) - .2;
  const swim = new Herds({ ...o, free: (x, y, z, r) => wet(x, y) && o.free(x, y, z, r), ground: (x, y) => wet(x, y) ? level(x, y) - .075 : -9, name: 'water birds', seen: phone ? 50 : 140 }); swim.room = () => {};
  for (const [i, { who: k, x, y, a }] of wild.entries()) { const c = k + Math.round(x / 8) + ',' + Math.round(y / 8), n = flock.get(c) || 0; flock.set(c, n + 1); const bird = { goose: ['goose', 'white'], goosegrey: ['goose', 'grey'], duck: ['duck', 'brown'], drake: ['duck', 'green'] }[k], yoked = k === 'ox' && !(x < -60 && y < -44);
    if (k === 'horse') H.stay('horse', x, y, a, { coat: COATS[i % 5], wear: ['bridle', 'saddle'], cloth: ['#5b1d16', '#3f4a42', '#6b4a2a'][i % 3], trim: '#1d1916' });
    else if (k === 'ox') H.stay('ox', x, y, a, { coat: OX[i % 5], wear: yoked ? ['halter', 'yoke'] : ['halter'], lie: !yoked });
    else if (k === 'buffalo') H.stay('ox', x, y, a, { coat: 'buffalo', wear: ['halter', 'horns'], lie: true });
    else if (k === 'dog') H.wander('dog', x, y, 4, { coat: ['yellow', 'black', 'pied'][i % 3], quick: 1 });
    else if (k === 'pig') H.wander('pig', x, y, 1.1, { coat: i % 4 ? 'black' : 'pied', size: .8 + .2 * odd(i), lie: true });
    else if (k === 'goat') H.wander('goat', x, y, 1.3, { coat: ['white', 'black', 'brown'][i % 3], lie: true });
    else if (k === 'hen' || k === 'cock') H.wander(k === 'cock' ? 'rooster' : 'hen', x, y, 2.4, { coat: ['brown', 'yellow', 'black'][i % 3], night: true });
    else if (bird) { if (wet(x, y)) swim.wander(bird[0], x, y, 3.4, { coat: bird[1] }); else H.wander(bird[0], x, y, 1.8, { coat: bird[1] }); } }
  // ---- more of them where the quarters want them
  for (const [x, y, n, k] of [[101, 31, 5, 'duck'], [96.6, 44, 4, 'duck'], [97.6, 15, 3, 'goose'], [-88.6, -16, 4, 'duck'], [-38, 7, 4, 'duck'], [40, 74.6, 5, 'duck'], [-30, 74.6, 4, 'duck'], [-76, -31, 5, 'duck'], [64, -38, 4, 'goose'], [20, -39, 4, 'duck']]) for (let i = 0; i < (phone ? 2 : n); i++) { const X = x + cos(i * 2.4) * 1.1, Y = y + sin(i * 2.4) * 1.1; if (wet(X, Y)) swim.wander(k, X, Y, 3.4, { coat: k === 'duck' ? ['green', 'brown', 'brown', 'white'][i % 4] : ['white', 'grey'][i % 2] }); }
  T.flock('goose', 108, -68, 5, 2, ['white', 'grey', 'white']); T.flock('goat', -108, -100, phone ? 2 : 5, 3, ['white', 'black', 'brown'], { lie: true }); T.flock('pig', -66, -49.9, 2, 1, ['black'], { lie: true });
  T.hens([[-46, -86.4, 3], [-20, -80, 3], [99, -98.6, 4], [-79, 86.6, 3], [-104, -6.6, 3], [112, 42.4, 3], [-99, -70.6, 3], [70, 7.6, 3]]); T.dogs([[-33, -70, 4, 'yellow'], [-96.6, -50, 6, 'black'], [98, -96.4, 5, 'yellow'], [-81, 37, 5, 'pied'], [-106, 90.6, 5, 'black'], [-60, 92, 5, 'yellow'], [-76, -73, 5, 'black'], [66, -20, 4, 'pied'], [0, 60.6, 4, 'yellow']]);
  T.parked(-106, 101.4, 1.4, ['coin cart', coinCart], 'black'); T.parked(103.6, -95, PI / 2, ['straw cart', strawCart], 'red');
  return { H, swim, load: () => Promise.all([H.load(), swim.load()]), step: (dt, town, me) => { swim.step(dt, town, null); H.step(dt, town, me); }, draw: () => { H.draw(); swim.draw(); }, lane: (x, y) => H.lane(x, y) };
}
