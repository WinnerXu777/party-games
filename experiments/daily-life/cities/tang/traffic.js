// What draws, carries and is ridden in Chang'an about 750: camel trains of Central Asian traders with bales, donkeys for hire and with sacks, men and women on saddle horses, the bowed ox carriages of people of rank, ox carts and
// horse carts with grain, sheep driven to the market, a roller mill with a donkey. SOURCES.md says what was read where.
import { teams, man, driver, Herds, road } from '../../teams.js';
export function traffic(o) {
  const { ground, phone } = o, H = new Herds({ ...o, name: 'tiles', near: phone ? 20 : 40, seen: phone ? 70 : 170 }), day = [5, 19.5], T = teams(H, { hours: day, phone }), way = pts => road(pts, ground);
  // over the bridge and through the gate, up the avenue, round before the palace and back. The passage of the gate is narrow
  H.narrow(-2.6, -21, 2.6, -4); const N = 1.5, LOOP = [[2.6, -1, 4], [2.9, 21, 3], [2.4, 25.6, 3], [-2.4, 25.6, 3], [-2.9, 21, 3], [-2.6, -1, 4]];
  const up = [[N, -24, 3], [.35, -20, 2], [.35, -5, 3], ...LOOP, [-.35, -5, 3], [-.35, -20, 2], [-N, -24, 3]], fromWest = way([[-107, -59.9], [N, -59.9, 5], ...up, [-N, -57.5, 5], [-107, -57.5]]), fromEast = way([[107, -57.5], [N, -57.5, 5], ...up, [-N, -59.9, 5], [107, -59.9]]);
  const north = way([[-107, 60.6], [107, 60.6]]), south = way([[107, 63.4], [-107, 63.4]]), back = way([[107, 77.8], [-107, 77.8]]), west = way([[-59.8, 96], [-59.8, 64, 5], [-62, 45, 5], [-62, 36, 5], [-60.6, 24, 5], [-60.6, 9, 5], [-107, 9.4]]), field = way([[-107, -77], [107, -77]]);
  const west_ = { group: 'sogdian', age: 41 }, SILK = ['#7a2318', '#27493f', '#8a6420'];
  T.pack(fromWest, 60, 4, { beast: 'camel', wear: ['halter', 'pad', 'pack'], coat: ['sand', 'dark', 'pale'], cloth: SILK, trim: '#b08a3c', first: man(west_), last: { ...man({ group: 'sogdian', age: 29 }), walks: ['walk', []] } });
  T.pack(fromEast, 215, 3, { beast: 'camel', wear: ['halter', 'pad', 'pack'], coat: ['pale', 'sand'], cloth: SILK, trim: '#b08a3c', first: man(west_), last: null });
  T.pack(fromEast, 40, 4, { coat: ['grey', 'dark', 'brown'] }); T.pack(south, 70, 3, { wear: ['halter', 'pad', 'baskets'], cloth: '#4b3a26', coat: ['brown', 'grey'] }); T.pack(fromWest, 268, 3, { wear: ['halter', 'pad', 'baskets'], cloth: '#8a6a3a' });
  // two women out riding, their groom on foot; an official with a man before him; a man on a hired donkey, its owner behind
  T.ride(fromEast, 140, [{ coat: 'white', cloth: '#8c2f22', trim: '#c39a4a', who: { woman: true, age: 24 } }, { coat: 'chestnut', cloth: '#2f5b50', trim: '#b9a06a', who: { woman: true, age: 31 } }], { lead: { age: 20 } });
  T.ride(fromWest, 165, [{ coat: 'black', cloth: '#5d1c16', trim: '#b08a3c', who: { age: 46 } }], { lead: { age: 27 } }); T.ride(north, 140, [{ coat: 'dun', cloth: '#3d4f66', trim: '#a08a5a', who: { age: 33 } }]);
  T.ride(north, 45, [{ coat: 'grey', cloth: '#6b4a2a', trim: '#8a7a58', who: { age: 52 } }], { beast: 'donkey', hours: day, lead: { age: 16 } });
  T.cart(fromWest, 330, 'oxcarriage', 'red', { folk: [man({ ahead: 3.6, out: .8 }), { woman: true, act: 'stand', walks: ['walk_f', []], stands: ['stand', []], ahead: -.4, out: 1.4, age: 22 }] });
  T.cart(fromEast, 320, 'oxcart', 'yellow'); T.cart(back, 60, 'oxcart', 'brown'); T.cart(north, 100, 'cart', 'bay', { beast: 'horse' }); T.cart(field, 150, 'oxcart', 'red');
  if (!phone) { T.drove(field, 60, 'sheep', 18, { coat: ['white', 'cream', 'white'], dogs: 1, hours: [6, 18] }); T.drove(west, 40, 'goat', 7, { coat: ['black', 'white', 'brown'], row: 2, wide: 2.2, hours: [7, 17] }); }
  // horses that wait: by the wine house and at the avenue, camels that rest at the south bank
  H.stay('horse', 30.4, 10.6, 0, { coat: 'chestnut', wear: ['bridle', 'saddle'], cloth: '#27493f', trim: '#b08a3c' }); H.stay('horse', 12.4, 12, 0, { coat: 'white', wear: ['bridle', 'saddle'], cloth: '#7a2318', trim: '#c39a4a' });
  for (const [x, y, t, coat] of [[-19, -53.4, .5, 'sand'], [-22.5, -52, 1.4, 'dark'], [-27.6, -54.2, -.4, 'pale']]) { H.stay('camel', x, y, t, { coat, wear: ['halter', 'pad'], cloth: '#7a2318', lie: true }); T.hay(x + 2.9 * Math.sin(t), y - 2.9 * Math.cos(t), t); }
  T.parked(24, -53.6, 1.62, 'oxcart', 'yellow'); T.parked(-43, 57.2, -1.5, 'oxcart', 'black'); H.mill(56, -52.6, undefined);
  T.dogs([[29, 4.5, 7, 'yellow'], [-20, 66, 7, 'black'], [8, -56, 6, 'pied'], [60, 30, 8, 'yellow']]); T.hens([[12, 65.6, 5], [-52, 66, 5], [38, -61.2, 4], [-62, 30, 5]]);
  return H;
}
