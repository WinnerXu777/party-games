// What draws, carries and is ridden in Chang'an about 750: camel trains of Central Asian traders with bales, donkeys for hire and with sacks, men and women on saddle horses, the bowed ox carriages of people of rank, ox carts and
// horse carts with grain, sheep driven to the market, a roller mill with a donkey. SOURCES.md says what was read where.
import { teams, man, Herds, road } from '../../teams.js';
const PI = Math.PI, E = PI / 2;
/** the roads. Everybody keeps to the right. They begin and end outside the gates, out of sight. [x, y, how wide the bend is] */
export const ROADS = (() => {
  // over the bridge and through the gate, up the avenue, round before the palace and back. The passage of the gate is narrow
  const N = 1.5, FAR = 195, LOOP = [[2.6, -1, 4], [2.9, 21, 3], [2.4, 25.6, 3], [-2.4, 25.6, 3], [-2.9, 21, 3], [-2.6, -1, 4]], up = [[N, -24, 3], [.35, -20, 2], [.35, -5, 3], ...LOOP, [-.35, -5, 3], [-.35, -20, 2], [-N, -24, 3]];
  const saw = [[-149.4, -62.2, 3], [-147.3, -67, 3], [-147.3, -88, 4], [-147.4, -102.4, 4], [-143, -104.8, 4], [-134, -106, 5], [-116, -104.8, 5], [-99, -105.6, 5], [-90.4, -98.4, 5], [-83.4, -84.4, 5], [-81.4, -74, 5], [-82, -65.6, 2.4], [-79, -62.2, 2.4]];
  const shore = [[110.4, -66, 3], [109.4, -71.6, 3], [96, -72.4, 5], [80, -73.4, 5], [69.4, -73, 4], [67.3, -80, 4], [67.4, -94, 5], [67.2, -104, 5], [69.4, -117, 5], [78, -126, 5], [96, -127.4, 5], [116, -127.2, 5], [136, -128.6, 4], [148, -126.6, 4], [153.4, -119, 5], [155, -106, 5], [154.6, -90, 5], [154.4, -76, 4], [146, -71.6, 4], [126, -71.4, 5], [113, -72.6, 3], [111.6, -66, 3]];
  // the field of the polo players: round and round, each time a little different
  const laps = Array.from({ length: 9 }, (_, k) => { const d = 3 * Math.sin(k * 2.3), e = 2.5 * Math.sin(k * 1.7 + 1); return [[-112 + d, 131 + e, 6], [-102 + e, 139 + d, 6], [-112 - d, 147 - e, 6], [-128, 141 + d, 9], [-138 + d, 148 - e, 6], [-146.6 - e, 140, 6], [-138, 131 + e, 6], [-125 + d, 137 - d, 9]]; }).flat();
  return {
    /** from the south through the town and back */
    avenue: [[N, -FAR], ...up, [-N, -FAR]],
    west: [[-FAR, -62.2], [N, -62.2, 4], ...up, [-N, -59.8, 4], [-FAR, -59.8]],
    east: [[FAR, -59.8], [N, -59.8, 4], ...up, [-N, -62.2, 4], [FAR, -62.2]],
    /** the caravans: from the south road into the yard of their inn, then up to the town */
    caravan: [[N, -FAR], [N, -97.2, 3], [12, -97.1, 3], [19, -94.8, 4], [27, -94.4, 4], [30, -91.6, 2.6], [27, -88.9, 2.6], [18.4, -90, 3], [15.4, -94.4, 2], [11, -94.9, 2], [N, -94, 3], ...up, [-N, -FAR]],
    /** the long street behind the palace, from gate to gate */
    north: [[-FAR, 61.2], [FAR, 61.2]], south: [[FAR, 63.4], [-FAR, 63.4]],
    /** in by the east gate, up the street of the inns and out by the north gate, and the other way */
    inns: [[FAR, 63.4], [N, 63.4, 3.4], [N, FAR]], innsBack: [[-N, FAR], [-N, 63.4, 3.4], [-FAR, 63.4]],
    /** the Sogdians: in by the west gate, down their street and back */
    sogdian: [[-FAR, 61.2], [-124.3, 61.2, 3], [-124.3, 24, 3], [-122.6, 20.6, 1.6], [-120.9, 24, 3], [-120.9, 63.4, 3], [-FAR, 63.4]],
    /** through the iron and cloth streets of the East Market */
    iron: [[-FAR, 61.2], [74.8, 61.2, 3], [74.8, 50, 2], [74.1, 47, 2], [74.1, 36, 2], [74.9, 32, 2], [74.9, 16, 2], [76.2, 13.4, 1.6], [77.4, 16, 2], [77.4, 32, 2], [78.4, 36, 2], [78.4, 47, 2], [77.5, 50, 2], [77.5, 61.2, 3], [FAR, 61.2]],
    /** the droves for the livestock market */
    beasts: [[FAR, 63.4], [118.6, 63.4, 3], [117.8, 31, 3], [120.6, 28.6, 2], [125, 28.6, 2], [126.4, 30.4, 1.4], [124.6, 32.4, 1.4], [119.2, 32.8, 2], [118.6, 61.2, 3], [FAR, 61.2]],
    /** the second street, west and east of the north gate */
    mulberry: [[-N, FAR], [-N, 117.2, 3], [-148, 117.2, 3], [-151, 116, 1.4], [-148, 114.8, 3], [N, 114.8, 3], [N, FAR]], kilns: [[-N, FAR], [-N, 114.8, 3], [150, 114.8, 3], [153, 116, 1.4], [150, 117.2, 3], [N, 117.2, 3], [N, FAR]],
    timber: [[-FAR, -62.2], ...saw, [N, -62.2, 4], ...up, [-N, -59.8, 4], [-FAR, -59.8]],
    lake: [[FAR, -59.8], [112, -59.8, 3], ...shore, [112.6, -62.2, 2], [FAR, -62.2]],
    polo: [[-N, FAR], [-N, 117.2, 3], [-122.6, 117.2, 3], [-123.4, 124, 3], ...laps, [-125, 124, 3], [-125, 117, 2], [-123, 114.8, 2], [N, 114.8, 3], [N, FAR]]
  };
})();
export function traffic(o) {
  const { ground, phone } = o, H = new Herds({ ...o, name: 'beasts', near: phone ? 20 : 40, seen: phone ? 70 : 150 }), day = [5, 19.5], T = teams(H, { hours: day, phone }), W = Object.fromEntries(Object.entries(ROADS).map(([k, p]) => [k, road(p, ground)]));
  H.narrow(-2.6, -21, 2.6, -4); H.narrow(11, -98, 13, -94);
  const west_ = { group: 'sogdian', age: 41 }, SILK = ['#7a2318', '#27493f', '#8a6420'];
  const TRAIN = { beast: 'camel', wear: ['halter', 'pad', 'pack'], cloth: SILK, trim: '#b08a3c', first: man(west_) }, NEXT = { ...man({ group: 'sogdian', age: 29 }), walks: ['walk', []] };
  T.pack(W.caravan, 20, 4, { ...TRAIN, coat: ['sand', 'dark', 'pale'], last: NEXT }); T.pack(W.caravan, 330, 3, { ...TRAIN, coat: ['pale', 'sand'], last: null }); T.pack(W.sogdian, 30, 4, { ...TRAIN, coat: ['dark', 'sand', 'pale'], last: NEXT }); T.pack(W.sogdian, 190, 2, { ...TRAIN, coat: ['sand', 'pale'], last: null });
  T.pack(W.east, 40, 4, { coat: ['grey', 'dark', 'brown'] }); T.pack(W.south, 70, 3, { wear: ['halter', 'pad', 'baskets'], cloth: '#4b3a26', coat: ['brown', 'grey'] }); T.pack(W.west, 330, 3, { wear: ['halter', 'pad', 'baskets'], cloth: '#8a6a3a' }); T.pack(W.kilns, 90, 3, { wear: ['halter', 'pad', 'baskets'], cloth: '#8a5a3a', coat: ['dark', 'brown'] }); T.pack(W.mulberry, 200, 2, { wear: ['halter', 'pad', 'baskets'], cloth: '#4b5a36', coat: ['grey', 'brown'] }); T.pack(W.timber, 120, 3, { wear: ['halter', 'pad', 'baskets'], cloth: '#211e1c', coat: ['dark', 'grey', 'brown'] });
  // ladies of the palace out riding in spring, round the lake, their groom on foot; an official with a man before him; a man on a hired donkey, its owner behind
  const lady = (coat, cloth, trim, age) => ({ coat, cloth, trim, who: { woman: true, age } });
  T.ride(W.lake, 120, [lady('white', '#8c2f22', '#c39a4a', 24), lady('chestnut', '#2f5b50', '#b9a06a', 31), lady('dun', '#6b3a5a', '#c39a4a', 22)], { lead: { age: 20 } }); T.ride(W.inns, 120, [lady('grey', '#2f4b66', '#b9a06a', 27), lady('bay', '#8c2f22', '#c39a4a', 19)], { lead: { age: 23 } });
  T.ride(W.west, 165, [{ coat: 'black', cloth: '#5d1c16', trim: '#b08a3c', who: { age: 46 } }], { lead: { age: 27 } }); T.ride(W.north, 190, [{ coat: 'dun', cloth: '#3d4f66', trim: '#a08a5a', who: { age: 33 } }]); T.ride(W.avenue, 120, [{ coat: 'bay', cloth: '#27493f', trim: '#b08a3c', who: { age: 38 } }]);
  T.ride(W.innsBack, 110, [{ coat: 'grey', cloth: '#6b4a2a', trim: '#8a7a58', who: { age: 52 } }], { beast: 'donkey', hours: day, lead: { age: 16 } }); T.ride(W.iron, 260, [{ coat: 'brown', cloth: '#5b4a66', trim: '#8a7a58', who: { age: 29 } }], { beast: 'donkey', hours: day, lead: { age: 41 } });
  // the polo ground: two sides, one in red and one in blue saddle cloths, their horses with the tails tied
  const side = (group, cloth, coats) => coats.map((coat, i) => ({ coat, cloth, trim: '#c39a4a', out: 1.6 * Math.sin(i * 2.4), ahead: -i * 4.2, who: { group, age: 22 + i * 3 } }));
  T.ride(W.polo, 420, side('red', '#8c1f18', ['bay', 'chestnut', 'black']), { pace: 1.9, hours: [8, 17.5] }); T.ride(W.polo, 480, side('blue', '#1f3a6b', ['white', 'dun', 'grey']), { pace: 1.9, hours: [8, 17.5] });
  T.cart(W.west, 440, 'oxcarriage', 'red', { folk: [man({ ahead: 3.6, out: .8 }), { woman: true, act: 'stand', walks: ['walk_f', []], stands: ['stand', []], ahead: -.4, out: 1.4, age: 22 }] });
  T.cart(W.south, 150, 'oxcarriage', 'black', { folk: [man({ ahead: 3.6, out: .8 }), { woman: true, act: 'stand', walks: ['walk_f', []], stands: ['stand', []], ahead: -.4, out: 1.4, age: 30 }] });
  T.cart(W.east, 460, 'oxcart', 'yellow'); T.cart(W.iron, 150, 'oxcart', 'brown'); T.cart(W.north, 100, 'cart', 'bay', { beast: 'horse' }); T.cart(W.timber, 30, 'oxcart', 'red'); T.cart(W.timber, 260, 'oxcart', 'brown'); T.cart(W.kilns, 240, 'oxcart', 'yellow'); T.cart(W.innsBack, 250, 'oxcart', 'red');
  if (!phone) { T.drove(W.beasts, 30, 'sheep', 15, { row: 3, wide: 2.3, coat: ['white', 'cream', 'white'], dogs: 1, hours: [6, 17] }); T.drove(W.avenue, 15, 'goat', 7, { coat: ['black', 'white', 'brown'], row: 2, wide: 2.2, hours: [6, 12] }); }
  // horses that wait: by the wine house, on the avenue, before the inns, at the academy, at the gate of the minister and in the stands by the polo ground
  const wait = (x, y, t, coat, cloth) => H.stay('horse', x, y, t, { coat, wear: cloth ? ['bridle', 'saddle'] : ['halter'], ...(cloth && { cloth, trim: '#b08a3c' }) }), bare = (x, y, t, coat) => wait(x, y, t, coat, null);
  wait(30.4, 10.6, 0, 'chestnut', '#27493f'); wait(12.4, 12, 0, 'white', '#7a2318'); wait(-137.6, 65.3, PI, 'bay', '#5d1c16'); wait(-135.4, 65.3, PI, 'black', '#27406b'); wait(-112, 123.6, PI, 'chestnut', '#8c1f18'); wait(-109, 123.7, PI, 'dun', '#1f3a6b'); wait(-104.6, 123.6, PI, 'white', '#8c1f18'); wait(5.6, 79.2, 1.4, 'dun', '#5b4a66');
  // the livestock market: horses from the steppe in the pens, oxen, camels; the stables of the minister and of the caravan inn
  for (const [x, y, t, c] of [[136.4, 1.4, .4, 'bay'], [138, -2.4, 2.1, 'dun'], [134.6, -3, -1, 'black'], [146.6, 2.4, 1.2, 'white'], [150.4, 4, -.6, 'chestnut'], [149, -2, 2.6, 'bay'], [153, .4, .2, 'grey']]) bare(x, y, t, c); for (const [x, y, t, c, lie] of [[123.4, 1, .6, 'yellow'], [126.6, -2.4, 2.4, 'red', 1], [127.6, 3, -1.2, 'black'], [122.8, -3.4, 1.6, 'brown', 1]]) H.stay('ox', x, y, t, { coat: c, wear: ['halter'], lie: !!lie });
  for (const [x, y, t, c] of [[-153.6, 74.2, PI, 'bay'], [-150.6, 74.3, PI, 'white'], [-144.6, 74.2, PI, 'black'], [-141.6, 74.3, PI, 'dun']]) bare(x, y, t, c); for (const [x, y, t, coat, lie] of [[24.6, -112.9, PI, 'sand'], [32.4, -113, PI, 'dark'], [36, -113, PI, 'pale'], [18.4, -110.6, .5, 'sand', 1], [34, -101.4, 1.3, 'dark', 1], [45.6, -101, -.6, 'pale', 1], [26, -104.4, 2.2, 'sand', 1], [127, 10.6, 1.1, 'dark', 1], [150.4, 25.4, -.8, 'sand', 1], [-130, 21.6, 1.3, 'pale', 1]]) H.stay('camel', x, y, t, { coat, wear: ['halter', 'pad'], cloth: '#7a2318', lie: !!lie });
  // camels that rest on the south bank, as caravans did before the gate opened
  for (const [x, y, t, coat] of [[-19, -53.4, .5, 'sand'], [-22.5, -52, 1.4, 'dark'], [-27.6, -54.2, -.4, 'pale']]) { H.stay('camel', x, y, t, { coat, wear: ['halter', 'pad'], cloth: '#7a2318', lie: true }); T.hay(x + 2.9 * Math.sin(t), y - 2.9 * Math.cos(t), t); }
  T.parked(24, -53.6, 1.62, 'oxcart', 'yellow'); T.parked(-43, 57.2, -1.5, 'oxcart', 'black'); T.parked(-110, -101.6, .2, 'oxcart', 'red'); H.mill(56, -52.6, undefined); H.mill(-33.4, -85.4, undefined);
  // the village: oxen by their shed and on the field way, goats, hens, geese; pigs behind the houses of the poor
  H.stay('ox', -35.6, -83, -E, { coat: 'yellow', wear: ['halter'] }); H.stay('ox', -35.4, -86.2, -E, { coat: 'black', wear: ['halter'], lie: true }); T.flock('goat', -28, -102.6, phone ? 2 : 5, 3, ['white', 'black', 'brown']); if (!phone) T.flock('sheep', 138, 30.4, 6, 2, ['white', 'cream']);
  T.hens([[12, 64.8, 4], [-52, 66, 4], [38, -62.2, 4], [-27, -97.6, 5], [-64.6, 137, 5], [-31.4, 147, 4], [-96, 45, 4], [149, 140.4, 4], [-77.6, -71.6, 4], [58, -75.6, 4], [26, 92.6, 3]]);
  T.dogs([[29, 4.5, 7], [-20, 66, 7, 'black'], [8, -56, 6, 'pied'], [76, 24, 8], [-122, 40, 8, 'black'], [-60, 142, 7, 'pied'], [-24, -93, 7], [22, -100, 8, 'black'], [-90, -70, 7, 'pied'], [112, 132, 8], [132, 30, 6, 'pied'], [-54, 97, 6], [-122, -101, 7, 'black'], [30, 134, 9]]);
  return H;
}
