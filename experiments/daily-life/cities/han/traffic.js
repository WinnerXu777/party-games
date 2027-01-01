// What draws, carries and runs in and round Luoyang about the year 130. The light carriage with one horse and an umbrella is on half of all Han pictures of roads; heavy loads go by ox; riders sit on a pad, without stirrups;
// donkeys had come from the west and were in fashion (the emperor Ling will drive four of them); camels bring what comes over the desert. The middle way of the great gate belongs to the emperor: carts take the side ways, in on the east, out on the west.
import { teams, man, driver, VEHICLES, Herds, road, reins, onCart, COLOUR } from '../../teams.js';
import { V, rod } from 'things.js'; import { all, ball } from 'things_work.js';
const P = (m, ...g) => ({ m, g: all(...g) }), OX = ['yellow', 'red', 'brown', 'yellow', 'black'];
/** ox carts with what each road carries */
const jar = (x, y, z, s = 1) => [ball(.21 * s, 1, 1, 1.15, x, y, z + .24 * s, 14), rod(V(x, y, z + .42 * s), V(x, y, z + .5 * s), .1 * s, .12 * s, 12)], base = () => { const K = VEHICLES.oxcart(); return { ...K, half: .95, body: K.body.filter(b => !/sack|rope|grain/.test(b.m)) }; };
const jarCart = () => { const K = base(); K.body.push(P('brick', [-.8, -.35, .1, .55].flatMap(y => [-.36, .02, .4].flatMap(x => jar(x - .02, y, .92)))), P('straw', ball(.5, 1.05, 1.9, .16, 0, -.1, .93, 16))); return K; };
const timberCart = () => { const K = base(); K.body.push(P('wood', [[-.34, .98], [0, .98], [.34, .98], [-.17, 1.26], [.17, 1.26], [0, 1.52]].map(([x, z], i) => rod(V(x, -1.1 - .1 * (i % 3), z), V(x, 2.9 + .14 * (i % 2), z), .155, .14, 12))), P('rope', [-.4, .9].flatMap(y => [rod(V(-.55, y, .95), V(0, y, 1.7), .014, .014, 5), rod(V(.55, y, .95), V(0, y, 1.7), .014, .014, 5)]))); return K; };
const hayCart = () => { const K = base(), tied = []; for (const [n, z, w] of [[6, 1.06, .78], [6, 1.38, .84], [5, 1.7, .8], [4, 1.98, .66]]) for (let i = 0; i < n; i++) { const y = (i - (n - 1) / 2) * .44 - .05, d = .05 * Math.sin(i * 5 + z * 9); tied.push(rod(V(-w, y + d, z + d), V(-.12, y, z), .25, .17, 9), rod(V(.12, y, z), V(w, y - d, z - d), .17, .25, 9), rod(V(-.13, y, z), V(.13, y, z), .175, .175, 9)); } K.body.push(P('straw', ...tied), P('rope', [-.7, .6].flatMap(y => [rod(V(-.86, y, .95), V(-.5, y, 2.24), .016, .016, 5), rod(V(-.5, y, 2.24), V(.5, y, 2.24), .016, .016, 5), rod(V(.5, y, 2.24), V(.86, y, .95), .016, .016, 5)]))); return K; };
const carriage = () => ({ half: .92, ...VEHICLES.carriage() });

export function traffic({ phone, ...o }) {
  const H = new Herds({ ...o, near: phone ? 20 : 45, seen: phone ? 110 : 230 }), day = [5, 19.4], T = teams(H, { hours: day, phone }), way = pts => road(pts, o.ground, 0);
  // ---- the roads. Everybody keeps to the right
  const DOWN = [[-1.6, 2, 3], [-7.8, -1.6, 2.5], [-7.8, -22.6, 2.2], [-2, -25.3, 2.4], [-1.7, -31, 4]], UP = [[1.7, -31, 4], [2, -25.3, 2.4], [7.8, -22.6, 2.2], [7.8, -1.6, 2.5], [1.6, 2, 3]], EAST_IN = [[179, 15.6], [123, 16.2, 5], [115.8, 19.4, 4], [105.2, 19.4, 4], [99, 15, 6]], EAST_OUT = [[99, 12.9, 6], [104.8, 8.1, 4], [116, 8.1, 4], [122.6, 12.7, 5], [179, 12.6]];
  const main = way([...EAST_IN, [-1.6, 15, 4], ...DOWN, [-1.6, -67.4, 4], [-182, -67.2]]), back = way([[-182, -69.2], [1.6, -69.4, 4], ...UP, [1.6, 12.9, 4], ...EAST_OUT]);
  const loop = way([[168, -67], [32, -67, 8], [21, -70.8, 8], [1.6, -70.8, 4], ...UP, [1.6, 40, 5], [0, 43.4, 2], [-1.6, 40, 5], ...DOWN, [-1.6, -73, 4], [21, -73, 8], [33, -69.4, 8], [168, -69.4]]);
  const west = way([[-182, 41], [-98.6, 41, 2.5], [-94.6, 42, 2.5], [-62, 42, 2.5], [-57.4, 41.2, 2.5], [-16, 41.3, 4], [-11, 41.7, 4], [-1.6, 41.7, 5], ...DOWN, [-1.6, -67.4, 4], [-182, -67.2]]), home = way([[-182, -69.2], [1.6, -69.4, 4], ...UP, [1.6, 43.7, 5], [-11, 43.7, 4], [-16, 43.4, 4], [-57.4, 43.35, 2.5], [-62, 42, 2.5], [-94.6, 42, 2.5], [-98.6, 43.4, 2.5], [-182, 43.4]]);
  const tow = way([[-82.2, 128], [-82.2, -24, 5], [-76, -29, 4], [-14.4, -29, 3], [-10.4, -24, 3], [-2, -24.6, 2.4], [-1.7, -31, 4], [-1.6, -67.4, 4], [-182, -67.2]]), clay = way([[-182, -69.2], [-124.8, -69.2, 4], [-124.8, -91, 5], [-128, -99, 5], [-128.4, -104.2, 4], [-150.4, -104.2, 4], [-150.4, -97, 4], [-146.4, -91, 5], [-146.4, -67.2, 4], [-182, -67.2]]);
  const build = way([[168, -67], [32, -67, 8], [21, -70.8, 8], [0, -70.8, 4], [0, -84.4, 4], [42, -85, 5], [47.4, -90, 5], [47.4, -105, 4], [51, -108.7, 4], [77, -108.7, 4], [81, -111.5, 3], [84.6, -111, 4], [86, -106, 4], [86, -69.4, 4], [168, -69.4]]);
  const deal = way([...EAST_IN.slice(0, 2), [116.8, 14, 4], [116.8, 1.4, 2], [118, -2.6, 2], [118, -60, 2], [116.8, -63.6, 2], [116.8, -69.4, 3], [168, -69.4]]), fair = way([[168, -67], [119.2, -67, 3], [119.2, -63.6, 2], [118, -60, 2], [118, -2.6, 2], [119.2, 1.4, 2], [119.2, 9, 4], [123, 12.7, 4], [179, 12.6]]);
  H.narrow(-99.6, 38.6, -56.4, 45.4); H.narrow(114.6, -63, 121.4, 0);
  // ---- carriages: the driver kneels on the left, whoever is driven sits on the right
  const drive = (w, from, coat, guest = {}, o = {}) => H.team(w, { from, hours: [6, 18.6], wide: 1.9, cart: { name: 'carriage', make: carriage, paint: { ...COLOUR, lacquer: '#4a160e', umbrella: '#4d120b' } }, animals: [{ kind: 'horse', ahead: 2.05, coat, wear: ['bridle', 'yoke'] }], folk: [{ group: 'worker', age: 30, seat: [-.27, -.20, .785], walks: ['drive_kneel', []], stands: ['drive_kneel', []] }, ...(guest ? [{ group: 'rank', age: 45, ...guest, seat: [.27, .02, .785], walks: ['sit_floor', []], stands: ['sit_floor', []] }] : [])], tied: reins(0, 0), ...o });
  const ox = (w, from, name, make, coat, o = {}) => T.cart(w, from, [name, make], coat, o), oxcart = () => ({ half: .95, ...VEHICLES.oxcart() });
  drive(main, 60, 'bay', { age: 50 }); drive(back, 250, 'black', { woman: true, age: 32 }, { stops: [[330, 12]] }); drive(loop, 330, 'darkbay', { age: 60 }); if (!phone) { drive(home, 150, 'chestnut', { age: 38 }); drive(west, 215, 'bay', { woman: true, age: 26 }); }
  // ---- ox carts: grain sacks from the east, jars from the potters, beams for the academy, hay for the horse market
  ox(main, 128, 'oxcart', oxcart, OX[0], { stops: [[150, 14]] }); ox(back, 60, 'jar cart', jarCart, OX[1]); ox(clay, 96, 'jar cart', jarCart, OX[2], { stops: [[122, 25]] }); ox(build, 60, 'timber cart', timberCart, OX[3]); ox(loop, 40, 'hay cart', hayCart, OX[4]);
  if (!phone) { ox(build, 215, 'timber cart', timberCart, OX[1], { stops: [[262, 30]] }); ox(west, 60, 'oxcart', oxcart, OX[1]); ox(home, 320, 'oxcart', oxcart, OX[2]); ox(clay, 210, 'oxcart', oxcart, OX[0]); ox(fair, 20, 'hay cart', hayCart, OX[2]); }
  // ---- donkeys along the canal with what the grain boats brought, with charcoal from the hills
  T.pack(tow, 45, 4, { coat: ['grey', 'brown', 'dark'] }); T.pack(tow, 190, 3, { wear: ['halter', 'pad', 'baskets'], coat: ['brown', 'grey'], cloth: '#7a5c34' }); T.pack(clay, 20, 3, { wear: ['halter', 'pad', 'baskets'], coat: ['dark', 'grey'], cloth: '#211e1c' }); if (!phone) T.pack(back, 160, 3, { coat: ['brown', 'grey'] });
  // ---- camels: one line in the morning, on its way from the western road to the avenue
  T.pack(west, 120, 4, { beast: 'camel', wear: ['halter', 'pad', 'pack'], coat: ['sand', 'dark', 'pale'], cloth: null, first: man({ group: 'foreign' }), last: null, hours: [6.5, 14] });
  // ---- riders on pads: officers of the guard, a courier, horse dealers with a horse led along
  const pad = { wear: ['bridle', 'pad'] }, who = (group, age, o = {}) => ({ group, age, pad: true, ...o });
  T.ride(main, 200, [{ ...pad, coat: 'black', cloth: '#6e2018', trim: '#1d1916', who: who('guard', 35) }, { ...pad, coat: 'bay', cloth: '#6e2018', trim: '#1d1916', who: who('guard', 28) }]); T.ride(deal, 30, [{ ...pad, coat: 'chestnut', cloth: '#7a5a2c', trim: '#3a2a1c', who: who('home', 45) }, { ...pad, coat: 'grey', cloth: '#36465a', trim: '#8a6a3a', who: who('home', 33) }]);
  if (!phone) { T.ride(home, 60, [{ ...pad, coat: 'darkbay', cloth: '#4f5a64', trim: '#1d1916', who: who('rank', 40) }], { lead: { age: 18 } }); T.ride(fair, 110, [{ ...pad, coat: 'bay', cloth: '#8c6a34', trim: '#4a2c1a', who: who('worker', 26) }]); }
  // ---- droves: black pigs to the market in the afternoon, goats from the western meadow in the evening
  if (!phone) { T.drove(home, 100, 'pig', 16, { coat: ['black', 'black', 'black', 'pied', 'black'], hours: [14, 19] }); T.drove(west, 20, 'goat', 14, { coat: ['white', 'black', 'white', 'brown'], dogs: 1, hours: [6, 11] }); T.drove(back, 20, 'sheep', 18, { coat: ['white'], dogs: 1, hours: [6, 12] }); }
  // ---- those that wait
  T.parked(5.6, 6.4, .06, ['carriage', carriage], 'bay', 'horse'); T.parked(-5.4, 27, 3.2, 'oxcart', 'yellow'); T.parked(147.6, 8.2, 1.5, ['carriage', carriage], 'chestnut', 'horse'); T.parked(-108.4, 8, 0, 'oxcart', 'red'); T.parked(24, -78.6, -1.57, ['timber cart', timberCart], 'black'); T.parked(135.6, -77, 0, ['carriage', carriage], 'darkbay', 'horse'); T.parked(-104.6, -75, 1.6, ['jar cart', jarCart], 'brown');
  // the horse market: each pen its own kind
  const COAT = ['bay', 'chestnut', 'darkbay', 'black', 'grey', 'bay', 'white', 'chestnut'];
  for (const [i, [x, y, r]] of [[94.4, -87.4, 2], [97, -86.8, 2], [100, -87, 2], [94, -99, 3.4], [97, -104, 3.4], [95, -107.6, 3], [98, -98.6, 3], [130, -90, 3.4], [134, -94, 3.6], [136, -89, 3], [145, -100, 3.6], [150, -104, 3.6], [147, -106.6, 3], [151, -99.4, 3]].entries()) if (!phone || i % 3 === 0) H.wander('horse', x, y, r, { coat: COAT[(i * 3) % 8], wear: ['bridle'] });
  for (const [x, y, t, c] of [[107.4, -95.2, .4, 'black'], [106.6, -103.2, 2, 'white'], [125.2, -103.2, -1.2, 'bay'], [132.4, -112.6, .1, 'grey'], [111, -84.4, 1, 'darkbay']]) H.stay('horse', x, y, t, { coat: c, wear: ['bridle'] });
  // camels rest among the tents, two still with their loads
  for (const [i, [x, y, t]] of [[-128.6, 18.4, .5], [-132.8, 15.8, -.4], [-126, 23.6, 1.8], [-134.6, 21.8, 2.6], [-119.6, 14.2, .2], [-128.4, 13.2, 1.3]].entries()) if (!phone || i < 3) H.stay('camel', x, y, t, { coat: ['sand', 'dark', 'pale'][i % 3], lie: true, wear: i % 3 === 1 ? ['halter', 'pad', 'pack'] : ['halter'] });
  for (const [x, y, t, c, k = 'ox'] of [[46.2, 56.4, .5, 'yellow'], [-60.8, 90, -.4, 'brown'], [-140, -126.4, 1, 'black'], [-160, 78, .8, 'yellow'], [-156, 84, 2.4, 'red'], [-163, 92, -1, 'brown']]) H.stay(k, x, y, t, { coat: c, lie: true });
  for (const [x, y, t] of [[139.4, -.8, .2], [142.6, -.9, -.2], [-122, 10.6, 3], [-160.4, 49.6, .7]]) H.stay('donkey', x, y, t, { coat: x < 0 ? 'grey' : 'brown', wear: ['halter'] });
  // ---- small ones about their own business
  T.dogs([[-54, 11.5, 6, 'yellow'], [37.4, 15.4, 5, 'black'], [-51, 61, 7, 'yellow'], [9.6, 19.8, 6, 'pied'], [104, 40, 5, 'yellow'], [118, 14, 8, 'black'], [-96, 48, 6, 'yellow'], [-136, 26, 7, 'black'], [-124, -102, 8, 'yellow'], [116, -98, 8, 'pied'], [96, -28, 4, 'yellow'], [40, -100, 7, 'yellow']]);
  T.hens([[-54.6, 60.4, 6], [57.4, 48.8, 5], [-51.4, 88.2, 5], [52.2, 82.2, 5], [101, 32, 4], [110, 52.4, 3], [145, 90.6, 2], [-98.4, 92, 4], [-103, -104, 5], [-134, -118, 4], [-106, -132, 4], [121, -106, 3], [-162, 35, 3]]);
  T.flock('goat', -59, 57, 3, 3, ['white', 'brown', 'black'], { lie: true }); T.flock('goat', -167, 76, 7, 6, ['white', 'black', 'white', 'brown'], { lie: true }); T.flock('duck', -97, 81.4, phone ? 5 : 14, 4.6, ['green', 'brown', 'brown', 'white']); T.flock('goose', 144, 56, 5, 3, ['white', 'grey', 'white']); T.flock('goose', -156, 26, 4, 3, ['grey', 'white']);
  T.flock('pig', 57.6, 59.6, 3, 1.2, ['black', 'pied']); T.flock('pig', -119, -124.4, 4, 3, ['black', 'black', 'pied'], { lie: true }); T.flock('pig', 154, 94, 3, 3, ['black', 'pied'], { lie: true }); T.flock('sheep', 44, -61.5, 6, 6, ['white'], { lie: true });
  /** those who sit in a carriage go up and down with it */
  H.seated = () => { for (const t of H.teams) if (t.cart && !t.away) for (const p of t.folk) if (p.seat) { const q = onCart(t, ...p.seat); p.x = q.x; p.y = q.y; p.z = q.z; p.turn = t.cart.turn; p.go = 0; } };
  return H;
}
void driver;
