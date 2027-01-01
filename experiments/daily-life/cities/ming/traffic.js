// What draws, carries and runs in the Ming capital of 1430: riders of rank with a man before them, heavy carts with one ox, water buffaloes in the fields and led along the road, pigs on their way to the southern market, ducks and geese on every water,
// a few pack donkeys, dogs, hens. No camels, no ox carriages, no chariots. SOURCES.md says what was read where. Cats, pigeons, cranes and carp stay those of the city (people.js).
import { teams, man, driver, Herds, road } from '../../teams.js';
import { WATERS } from './places.js';
/** which of the city's own animals are drawn here instead */
export const REAL = new Set(['horse', 'buffalo', 'cart', 'dog', 'hen', 'duck']);
const RIDE = ['bridle', 'saddle'], BUFFALO = { coat: 'buffalo', wear: ['halter', 'horns'] };
/** the roads. Everybody keeps to the left: in from the south through the market, over the bridge and through the gate, out again on the other side. They begin and end in the fields */
export const ROADS = (() => {
  const L = -1.45, R = 1.45, south = [[-.1, -160], [-.1, -127, 4], [L, -121, 4], [-1.6, -112, 8], [L, -96, 8]], away = [[R, -96, 8], [1.6, -112, 8], [R, -121, 4], [.1, -127, 4], [.1, -160]], arch = s => [[s * 1.7, 24, 3], [s * .5, 27, 2], [s * .5, 31, 2], [s * 1.7, 34, 3]];
  const up = [[L, -4, 3], [-2, 0, 3], ...arch(-1), [-1.7, 46, 3], [-1.2, 50.6, 2.5], [1.2, 50.6, 2.5], [1.7, 46, 3], ...arch(1).reverse(), [2, 0, 3], [R, -4, 3]];
  const west = [[-170, -2.6], [-120, -2.8, 4], [-100, -2.8, 4], [-74, -2.9, 6], [-34, -2.3, 6], [-14, -2.6, 5]], out = [[-14, -3.7, 3], [-22, -4.35, 4], [-94, -4.35, 6], [-101, -3.4, 4], [-119, -3.4, 4], [-126, -4.35, 5], [-170, -4.35]], east = [[14, -3.7, 3], [22, -4.2, 5], [40, -3.6, 5], [72, -2.6, 5], [80, -1.7, 5], [127.6, -2, 5]];
  return {
    /** from the south to the head of the avenue and back */
    avenue: [...south, ...up, ...away],
    /** in from the west along the wall, up the avenue, and out over the bridge */
    west: [...west, ...up, ...away],
    /** from the south, east along the wall, up the smiths' street, back by the book market and the lane of the marquis */
    east: [...south, [L, -3.4, 1.6], ...east, [127.8, 9, 5], [128, 40, 6], [128.5, 51, 3], [125.4, 54.4, 3], [124, 57.4, 3], [116, 57.4, 5], [109, 55.4, 5], [98, 55.4, 5], [92, 56.6, 5], [76, 56.6, 5], [75, 50, 4], [75, -1.2, 1.6], [66, -1.7, 3], [14, -1.9, 5], [4, -2.2, 4], [R, -3.4, 1.8], ...away],
    /** the plank lane along the river, over the bridge, out to the west */
    river: [[170, -56.5], [L, -56.5, 5], [L, -3.4, 1.6], ...out],
    /** and the other way: from the west down to the river */
    down: [...west, [R, -3.4, 1.6], [R, -56.5, 5], [170, -57.2]],
    /** the lane between the vegetable gardens */
    fields: [[58.8, 58, 2], [58.8, 76, 4], [60, 84, 5], [66, 96, 5], [80, 97.4, 5], [92, 94, 5], [108, 92, 5], [124, 94, 5], [136, 100, 5]]
  };
})();
export function traffic({ phone, ground, free, ...o }) {
  const H = new Herds({ ...o, ground, free, near: phone ? 20 : 40, seen: phone ? 70 : 120 }), way = p => road(p, ground), W = Object.fromEntries(Object.entries(ROADS).map(([k, p]) => [k, way(p)])), T = teams(H, { hours: [4.8, 19.6], phone });
  const wet = [...[WATERS.canal, WATERS.basin, WATERS.dock, WATERS.ducks].map(w => [w[0], w[2] ?? w[1], w[1], w[3], w[4]]), [-150, -48, 150, -28, -1.5], [-57, 27, -49, 33, -.55]].filter(Boolean);
  const swim = new Herds({ ...o, name: 'water birds', seen: phone ? 45 : 95, ground: (x, y) => { const w = wet.find(w => x > w[0] && x < w[2] && y > w[1] && y < w[3]); return w ? w[4] - .06 : -9; }, free: (x, y) => wet.some(w => x > w[0] + .3 && x < w[2] - .3 && y > w[1] + .3 && y < w[3] - .3) }); swim.room = () => {};
  H.narrow(-2.4, 25, 2.4, 33); H.narrow(-2.4, -140, 2.4, -126); H.narrow(-119, -7, -101, 1);
  // people of rank ride, a servant on foot before them; an officer with two of his men; a lady's maid does not ride
  T.ride(W.avenue, 60, [{ coat: 'black', wear: RIDE, cloth: '#27406b', trim: '#b08a3c', who: { age: 51, group: 'rank' } }], { lead: { age: 24 } });
  T.ride(W.west, 40, [{ coat: 'white', wear: RIDE, cloth: '#7a2318', trim: '#c39a4a', who: { age: 44, group: 'rank' } }, { coat: 'bay', wear: RIDE, cloth: '#3f4a38', trim: '#8a7a58', who: { age: 29 } }], { lead: { age: 19 } });
  T.ride(W.east, 210, [{ coat: 'chestnut', wear: RIDE, cloth: '#2f4b50', trim: '#b9a06a', who: { age: 35, group: 'guard' } }, { coat: 'dun', wear: RIDE, cloth: '#2f4b50', trim: '#b9a06a', who: { age: 27, group: 'guard' } }]);
  T.ride(W.down, 120, [{ coat: 'grey', wear: RIDE, cloth: '#5d4a2a', trim: '#8a7a58', who: { age: 39 } }]);
  // heavy carts with one ox: timber and grain in from the south, charcoal for the smiths, cloth to the river
  T.cart(W.east, 30, 'oxcart', 'yellow'); T.cart(W.east, 330, 'oxcart', 'red'); T.cart(W.avenue, 150, 'oxcart', 'brown'); T.pack(W.river, 90, 3, { coat: ['dark', 'brown', 'grey'] }); T.cart(W.west, 190, 'oxcart', 'black');
  // buffaloes led home, a boy before them
  T.pack(W.river, 190, 2, { ...PACK, first: man({ age: 13 }), last: null }); T.pack(W.fields, 30, 2, { ...PACK, first: man({ age: 12 }), last: null, hours: [6, 18.5] });
  // a few donkeys, with charcoal for the forges and with sacks
  T.pack(W.east, 420, 3, { wear: ['halter', 'pad', 'baskets'], cloth: '#211e1c', coat: ['grey', 'dark', 'brown'] }); T.pack(W.down, 260, 2, { coat: ['brown', 'grey'] });
  if (!phone) T.drove(W.avenue, 8, 'pig', 12, { coat: ['black', 'black', 'pied', 'black'], hours: [6, 11], row: 3, wide: 2.6 });
  // horses that wait on the avenue, before the wine house, at the archery ground and at the gate of the marquis
  for (const [x, y, t, coat, cloth] of [[-9.6, 27.6, 2.6, 'bay', '#5d1c16'], [21.6, 28.0, -1.9, 'black', '#27493f'], [21.9, 26.0, -1.7, 'chestnut', '#6b4a2a'], [104.6, 66.2, .2, 'white', '#7a2318'], [120.6, 66.0, -.3, 'dun', '#27406b'], [140, 3.4, 1.4, 'bay', null], [140.4, 5.8, 1.6, 'black', null], [140.2, 8.0, 1.5, 'grey', null], [77.8, 24.4, 0, 'chestnut', '#27493f']]) H.stay('horse', x, y, t, { coat, wear: cloth ? RIDE : ['bridle'], cloth: cloth || undefined, trim: '#b08a3c' });
  // the cattle market: oxen and buffaloes in the pens, some lying down; the carters' oxen in their stable
  for (const [x, y, t, coat, lie] of [[10.4, -117.4, .4, 'yellow'], [12.4, -122.2, 2.2, 'red', 1], [9.8, -121.2, 1.3, 'brown'], [16.6, -118.2, -.5, 'buffalo'], [18.4, -121.6, 1.9, 'buffalo', 1], [16.2, -122.8, .2, 'buffalo'], [22.8, -88.6, Math.PI, 'yellow'], [26, -88.4, Math.PI, 'black', 1], [29.2, -88.6, Math.PI, 'red']]) H.stay('ox', x, y, t, { coat, wear: coat === 'buffalo' ? ['halter', 'horns'] : ['halter'], lie: !!lie, ...(coat === 'buffalo' && { size: 1.05 }) });
  T.hay(11, -119.2, 0); T.hay(17.6, -119.8, 1);
  T.flock('pig', 27.4, -120.6, phone ? 3 : 8, 3, ['black', 'black', 'pied', 'black'], { size: .8, lie: true });
  // buffaloes by the rice fields and at the edge of the pond, an ox at the wheelwright's
  for (const [x, y, t, lie] of [[93.4, 101.4, 1.2], [90.6, 107.6, 2.6, 1], [-52.4, -57.0, 1.2]]) H.stay('ox', x, y, t, { ...BUFFALO, size: 1.05, lie: !!lie }); H.stay('ox', 23.6, -102.6, 1.7, { coat: 'yellow', wear: ['halter', 'yoke'] });
  // ducks and geese: on the canal, the basin, the river, the pond and before the garden houses
  for (const [k, x, y, n] of [['duck', -109.6, 36, 5], ['duck', -110, 14, 4], ['goose', -110, 84, 5], ['duck', -116, 118, 7], ['duck', 106, 104, 9], ['goose', 102, 109, 4], ['duck', -9, -44.8, 6], ['duck', 33, -30.4, 5], ['duck', 92, -44.8, 5], ['duck', -76, -31, 4], ['duck', -53, 30, 4]]) for (let i = 0; i < (phone ? Math.ceil(n / 2) : n); i++) swim.wander(k, x + 1.6 * Math.cos(i * 2.4), y + 1.6 * Math.sin(i * 2.4), 4, {});
  T.flock('goose', 90.6, 97.6, phone ? 2 : 6, 2.6, undefined); T.flock('duck', -119, 63, phone ? 2 : 5, 2, undefined);
  T.hens([[-43, -58.6, 5], [41.5, -58.4, 4], [-33.2, .2, 4], [60.6, 1.2, 4], [62, 101, 5], [45, 88, 5], [104, 116, 5], [-8.4, -89, 5], [-138.6, 28.4, 4], [-86.6, 28, 3], [118, -58.8, 4]]);
  T.dogs([[-23.6, -56.6, 7], [40.4, -1.4, 6, 'black'], [3, 20, 9, 'pied'], [-80.8, 40, 7], [-129.6, 40, 7, 'black'], [126.6, 30, 7], [96, 58, 8, 'pied'], [60, 88, 7], [4, -108, 8, 'black'], [-92, -62, 7], [110, -57, 8], [-82, 80, 5, 'black']]);
  return { H, swim, load: () => Promise.all([H.load(), swim.load()]), step: (dt, town, me) => { swim.step(dt, town, null); H.step(dt, town, me); }, draw: () => { H.draw(); swim.draw(); }, lane: (x, y) => H.lane(x, y) };
}
const PACK = { beast: 'ox', coat: ['buffalo'], wear: ['halter', 'horns'], cloth: undefined };
