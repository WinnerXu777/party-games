// North of the king's small city, as the old books on the plan of a capital have it: the market before the back gate. On its other side the avenue and the shops.
import { FINE, GREAT, H, LOOK, PLACES, PATHS, STANDS, district, herd, open, piece, put, road, rooms, row, trees } from '../plan.js';
import * as K from '../works.js'; import * as T from '../things.js'; import { PI, folk } from '../kit.js'; import { flag, torch } from '../parts.js';
const NAME = { fish: 'a stall with fish', pots: 'a stall with pots', cloth: 'a stall with cloth', greens: 'a stall with greens', rice: 'a stall with rice', salt: 'a stall with salt', meat: 'a stall with meat', bronze: 'a stall with bronze', baskets: 'a stall with baskets', mats: 'a stall with mats and ropes', lacquer: 'a stall with lacquer', wine: 'a stall with wine' };
/** a line of stalls: from x on along y, one every 4.7 m */
const stalls = (y, from, look, goods) => goods.forEach((g, i) => { if (!g) return; const x = from + i * 4.7; piece('stall', x, y, 3, () => K.stall(x, y, 0, LOOK[look], g, g === 'pots' ? 'potter' : g === 'meat' || g === 'wine' ? 'cook' : g === 'bronze' ? 'smith' : i % 2 ? 'woman' : 'elder')); open(['ware', NAME[g], x, y, { look: LOOK[look] }]); });

district('The market', [-60, 57, -4, 87], () => {
  road([-67, 57, -1, 61.6], [-67, 80, -1, 87], [-53, 58, -5, 82]);
  stalls(64.6, -47.4, 'north', ['rice', 'salt', 'greens', 'fish', 'fish', 'baskets', 'mats', 'pots', 'pots']);
  stalls(70, -47.4, 'south', ['rice', 'greens', null, null, null, null, 'cloth', 'cloth', 'lacquer']);
  stalls(75.6, -47.4, 'south', ['meat', 'meat', 'wine', null, null, 'bronze', 'cloth', 'baskets', 'greens']);
  put('measures', H(-31, 71.4, LOOK.south, { ...GREAT, name: 'The hall of the market officer', rooms: rooms('measures6 scribe4.4'), enter: [0], d: 5, porch: 1.4, roof: 'hip', bird: true }));
  row({ id: 'wine', x: -57.6, from: 61.8, look: 'east', list: [['The wine house at the market', 'tavern wine', { ...FINE, enter: [0] }], ['The noodle and millet kitchen', 'kitchen home', { h: 2.7 }]].map(([n, r, m]) => [n.replace('noodle', 'rice'), r, m]) });
  piece('drum', -35.6, 77.4, 5, () => { K.drumtower(-33, 77.6, 0, PI); for (const x of [-52.4, -5.4]) { flag(x, 79, 0, 6, 1); flag(x, 62.2, 0, 6, 2); torch(x, 71, 0); } K.well(-38.6, 70.8, 0); folk(-33, 78, 4.4, 0, 'soldier', 'guard'); });
  piece('marketgoods', -24, 79, 20, () => { for (const [x, y] of [[-26, 79.4], [-18, 79.2], [-10, 79.3]]) { T.basket(x, y, 0); T.basket(x + .6, y - .2, 0); T.bundle(x - .7, y, 0, 0); T.jar(x + 1.2, y, 0); } });
  STANDS.push(...[[-40, 67.2, 1, 'woman', 'talk'], [-39, 67, -1.4, 'farmer', 'talk'], [-24, 67.4, .4, 'porter', 'stand'], [-15, 72.6, 1, 'lady', 'talk'], [-14, 72.4, -1.6, 'elder', 'talk'], [-44, 72.8, 2, 'boatman', 'talk'], [-43, 73.4, -.8, 'cook', 'talk']]);
  herd(['dog', -46, 72.6, 1, 2.5], ['dog', -18, 79, 1, 2.5], ['hen', -52, 78, 4, 1.4], ['ox', -53.4, 82, 1, .4], ['ox', -12, 82.6, 1, .4]);
  open(['market', 'the market', -40, 67.3, { wide: 6 }], ['market', 'the market by the potters', -16, 67.3, { wide: 6 }], ['market', 'the market by the butchers', -43, 72.8, { wide: 5 }], ['market', 'the market by the cloth sellers', -15, 72.8, { wide: 5 }], ['market', 'the place under the market drum', -28, 79, { wide: 5 }], ['square', 'the great street by the market', -36, 84, { wide: 5 }], ['square', 'the road by the moat', -34, 59, { wide: 4 }], ['quay', 'the landing of the market', -24, 86, { wide: 4, also: ['market'] }], ['office', 'the steps of the market officer', -33, 66.8, { wide: 3 }]);
  PATHS.push({ who: 'porter', does: 'carry', n: 2, way: [[2, 59], [-7, 59.4], [-7, 67.2], [-51, 67.2], [-51, 79], [-51.6, 82.8], [-62, 83.4]] }, { who: 'woman', does: 'carry', way: [[-52, 59.4], [-10, 59.6], [2, 62], [2, 83]] });
  PLACES.push({ name: 'Market', at: [-8.4, 67.3, 0], yaw: -1.57, pitch: .01, hint: 'Rice, salt, fish, cloth, bronze and pots. An officer checked the measures, and a drum opened and closed the market' });
});

district('The avenue and the shops', [-4, 57, 79, 87], () => {
  road([-1.6, 48, 5.6, 88], [5, 57, 72, 61.4], [5, 79.8, 79, 87], [66.6, 40, 72, 87], [35.4, 60, 38.6, 82]);
  row({ id: 'shopN', y: 75.6, from: 9, look: 'north', gap: 1.4, list: [['The shop of the jade ring', 'jade sleep', { ...FINE }], ['The house of hot rice wine', 'tavern'], ['The butcher’s house', 'butcher home', { skin: 'wattle' }], 4.4, ['The bow maker’s shop', 'arms sleep'], ['The herb seller’s shop', 'healer home', { skin: 'bamboo' }], ['The lacquer shop', 'lacquer sleep', { ...FINE }]] });
  row({ id: 'shopS', y: 65.2, from: 9, look: 'south', gap: 1.4, list: [['The tortoise shell reader', 'healer scribe'], ['The musician’s house', 'instruments home', { ...FINE }], ['The house of the ferry master', 'home boat', { skin: 'bamboo' }], 3, ['The ropemaker’s house', 'rope home'], ['The salt trader’s house', 'salt chamber', { ...FINE }], ['The wood seller’s house', 'boat home', { skin: 'wattle' }]] });
  piece('avenue', 2, 70, 16, () => { for (const y of [60.4, 68, 76]) for (const x of [-2.6, 6.6]) { flag(x, y, 0, 5.8, y > 70 ? 0 : x > 0 ? 1 : 2); torch(x, y + 3, 0); } });
  piece('shopyards', 36, 70.4, 30, () => { for (const [x, n] of [[14, 3], [27, 4], [47, 3], [60, 4]]) { for (let i = 0; i < n; i++) T.jar(x + i * .7, 70.2 + (i % 2) * .5, 0); T.wood(x + 4, 70.6, 0, 0); } K.well(37, 70.6, 0); T.basket(24, 70, 0); T.basket(55, 70.6, 0); });
  trees('mulberry', [[19.4, 70.4, .8], [33.4, 70.6, .8], [52, 70.4, .8]]); trees('willow', [[62, 80.4, .5]]);
  herd(['dog', 30, 80.8, 1, 2], ['hen', 43, 70.4, 5, 1.5], ['pig', 22, 70.4, 2, 1], ['ox', 64.6, 81.6, 1, .4]);
  open(['square', 'the avenue', 2, 66, { wide: 5 }], ['square', 'the avenue by the great street', 2, 78, { wide: 5 }], ['square', 'the great street by the shops', 22, 83.4, { wide: 5 }], ['square', 'the great street by the bow maker', 50, 83.4, { wide: 5 }], ['square', 'the moat road in the east', 26, 59.2, { wide: 4 }], ['square', 'the corner by the wood seller', 69, 60, { wide: 4 }], ['yard', 'the well between the shops', 37, 73.4, { wide: 2.6 }], ['quay', 'the landing of the shops', 30, 86, { wide: 4 }], ['quay', 'the landing by the canal', 58, 86, { wide: 4 }]);
  PATHS.push({ who: 'soldier', does: 'march', n: 5, way: [[2.6, 40], [2.6, 120]] }, { who: 'lord', does: 'walk', way: [[4, 60], [4, 82], [40, 83], [64, 83]] }, { who: 'porter', does: 'carry', way: [[8, 84.4], [76, 84.4], [92, 84]] }, { who: 'child', does: 'run', n: 3, way: [[12, 81.4], [58, 81.6]] });
  PLACES.push({ name: 'The avenue', at: [2, 60, 0], yaw: 0, pitch: .03, hint: 'From the small city to the great north gate. Shops stand on the right, the market lies on the left' });
});
