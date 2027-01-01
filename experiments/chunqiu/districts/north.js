// The north bank: an avenue of trees and houses along canal A, a lord's house around a court, the house for envoys, the barracks and the grove of the altar.
import { FINE, GREAT, H, LOOK, PATHS, PILE, PLACES, STANDS, STRAW, WALL, WALKS, bank, district, herd, open, orchard, piece, put, ricefields, road, rooms, row, trees, walk, water } from '../plan.js';
import * as K from '../works.js'; import * as T from '../things.js'; import { C, PI, U, beast, box, folk, stop } from '../kit.js'; import { boards, fence, flag, torch } from '../parts.js';

const one = (id, name, what, x, y, look, more = {}) => put(id, H(x, y, LOOK[look] + (more.end ? PI / 2 : 0), { name, rooms: rooms(what), enter: [0], ...more }));

district('The north bank', [-84, 95, -6, 127], () => {
  road([-90, 96.4, -1, 101.6], [-1.6, 95, 5.6, 126], [-36, 101, -32.4, 111]);
  one('bank1', 'The fish smoker’s house', 'salt home', -76, 111.6, 'south', { skin: 'wattle', straw: STRAW.smoke, d: 4.4, h: 2.3, rise: 2.6 });
  one('bank2', 'The oar maker’s house', 'boat home', -62.6, 108.6, 'south', { skin: 'bamboo', straw: STRAW.dry, d: 4.4, h: 2.8, rise: 1.9, lift: .5, piles: .4, stair: [.02, .7], rail: false });
  one('bank3', 'The potter of green glaze', 'home pottery', -53.6, 107.4, 'south', { end: true, skin: 'daub', tint: WALL.red, straw: STRAW.moss, d: 4.3, h: 2.5, rise: 2.2 });
  one('bank4', 'The house of the bean fields', 'home grain', -44.4, 107, 'south', { end: true, skin: 'daub', tint: WALL.clay, straw: STRAW.grey, d: 4.8, h: 2.7, rise: 3 });
  one('bank5', 'The diviner’s house', 'healer sleep', -22.4, 109.4, 'south', { ...FINE, tint: WALL.white, straw: STRAW.dry, d: 4.8, h: 2.8, rise: 2.5 });
  one('bank6', 'The singer’s house', 'home3.4 instruments', -12.6, 107.4, 'south', { end: true, skin: 'wattle', straw: STRAW.fresh, d: 4.4, h: 2.6, rise: 2.8 });
  one('bank7', 'The gate keeper’s house', 'guard', -6.2, 105.6, 'south', { skin: 'daub', tint: WALL.grey, straw: STRAW.smoke, d: 4.2, h: 2.4, rise: 1.7 });
  put('ancestors', H(-34, 121, LOOK.south, { ...GREAT, name: 'The hall of the forefathers', rooms: rooms('treasury3.6 ancestors8 treasury3.6'), enter: [1], bird: true, d: 6.2 }));
  piece('altarground', -34, 113.6, 8, () => { boards(-38, 111.6, -30, 115.2, .2, {}); T.altar(-34, 113.8, .2, 0, 3); for (const s of [-1, 1]) { T.ding(-34 + s * 3, 113.2, .2, 0, 1.5); torch(-34 + s * 5, 112, 0); flag(-34 + s * 5.4, 114.6, 0, 6.4, s > 0 ? 1 : 0); } folk(-34, 112.6, .2, PI, 'noble', 'bow'); T.drum(-39.4, 113, 0, .5); });
  orchard('mulberry', -78, 116.6, -56, 124, 4.6); trees('camphor', [[-46, 114, 1.1], [-46, 122.4, 1.2], [-22, 114, 1.1], [-22, 121.6, 1.2], [-52, 118, 1], [-15, 118, 1]]); trees('bamboo', [[-26, 105.2, .9], [-17.6, 105, 1], [-10, 115, 1], [-9, 120, 1]]); trees('camphor', [[-83, 104.6, 1], [-68, 97, .55], [-38.6, 97.2, .6], [-28.8, 97.2, .6]]);
  piece('northyards', -60, 106, 24, () => { K.shed(-76, 105.2, 0, 0, 8.4, 3.4, 2.3, { rise: 1.5, straw: STRAW.smoke }); for (const [x, y] of [[-78, 104.6], [-74.2, 104.6], [-76, 106]]) K.rackOfFish(x, y, .08, 0); T.brazier(-76, 104.4, .08); K.rackOfFish(-70, 104, 0, .2); K.upturned(-64.4, 103.2, 0, .08, 6); K.upturned(-57.6, 104, 0, PI / 2 + .1, 5.4); T.bench(-60.4, 103.4, 0, 0); T.jar(-59.4, 102.8, 0); K.greens(-50.6, 104, -47.6, 110); fence([-51, 103.2, 0], [-47.2, 103.2, 0], .8); K.pen(-49, 112.6, 0, 4, 3.4, 'pig', 3); fence([-27.4, 103.6, 0], [-23.6, 103.6, 0], 1.3, 'bamboo'); fence([-21, 103.6, 0], [-16.4, 103.6, 0], 1.3, 'bamboo'); fence([-27.4, 103.6, 0], [-27.4, 111, 0], 1.3, 'bamboo'); K.well(-56, 112.6, 0); });
  herd(['hen', -60, 113.6, 5, 1.6], ['hen', -17, 114, 5, 1.6], ['dog', -48, 99, 1, 2.5], ['egret', -30, 97.4, 1, 1], ['ox', -20, 99.6, 1, .4]);
  STANDS.push([-55, 99.4, 1, 'woman', 'talk'], [-54, 99.2, -1.4, 'potter', 'talk'], [-31, 109, PI, 'elder', 'bow'], [-36, 109.4, PI, 'woman', 'bow']);
  open(['square', 'the north road', -70, 99, { wide: 4 }], ['square', 'the north road by the altar', -34, 99, { wide: 5 }], ['square', 'the north road by the avenue', -10, 99, { wide: 4 }], ['altar', 'the altar in the grove', -34, 110, { wide: 4, also: ['temple'] }], ['garden', 'the grove of the forefathers', -47, 118, { wide: 4 }], ['garden', 'the mulberry grove', -66, 114, { wide: 4 }], ['quay', 'the north landing', -58, 97, { wide: 3, also: ['water'] }], ['yard', 'the yards on the north bank', -70, 113, { wide: 3 }]);
  PATHS.push({ who: 'elder', does: 'walk', way: [[-80, 99], [-34.2, 99.2], [-34.2, 110]] }, { who: 'woman', does: 'carry', way: [[-6, 98.4], [-82, 98.4]] });
  PLACES.push({ name: 'Hall of the forefathers', at: [-34, 104, 0], yaw: 0, pitch: .06, hint: 'Great cauldrons stand before the hall. Here a king told his forefathers of war and of harvest' });
});

district('The lord’s house', [6, 95, 80, 127], () => {
  road([5, 96.4, 82, 101.6], [24, 101, 30, 107], [60, 101, 66, 108]);
  // three houses around a court, a pond with a small pavilion, a gate to the road
  put('lordhall', H(27, 119.6, LOOK.south, { ...GREAT, name: 'The lord’s hall', rooms: rooms('chamber4.6 hall7 scribe4.4'), enter: [1], bird: true }));
  put('lordwest', H(12.8, 111.4, LOOK.east, { ...FINE, name: 'The rooms of the lord’s wives', rooms: rooms('chamber4.4 silk4.4'), enter: [0, 1], d: 4.6 }));
  put('lordeast', H(41.2, 111.4, LOOK.west, { ...FINE, name: 'The lord’s kitchen and cellar', rooms: rooms('kitchen4.6 wine4.2'), enter: [0, 1], d: 4.6 }));
  water([30, 108.6, 35.4, 113, -1.1, .7, .4]); WALKS.push([30, 108, 36, 113.4]);
  piece('lordcourt', 27, 110, 14, () => { fence([9, 103.6, 0], [24, 103.6, 0], 1.8); fence([30, 103.6, 0], [45, 103.6, 0], 1.8); fence([9, 103.6, 0], [9, 124.4, 0], 1.8); fence([45, 124.4, 0], [45, 103.6, 0], 1.8); fence([45, 124.4, 0], [9, 124.4, 0], 1.8); for (const s of [-1, 1]) { torch(27 + s * 3.6, 102.8, 0); flag(27 + s * 4.4, 102.7, 0, 5.6, 1); T.ding(27 + s * 2.6, 112.3, 0, .3, 1.4); } K.chariot(20.4, 107.4, 0, -.2); beast(33, 107.4, 0, 1, 'crane', {}); beast(34.6, 106.8, 0, 2.4, 'crane', {}); });
  trees('willow', [[37, 107, .8]]); trees('camphor', [[18.6, 122, .6], [37, 122.4, .6]]); trees('bamboo', [[11.4, 119.4, .9], [43, 119.6, .9]]);
  // the house for envoys of other states
  put('guests', H(63, 112.6, LOOK.south, { ...GREAT, name: 'The house for envoys', rooms: rooms('guest4.8 hall6.4 guest4.8'), enter: [1], roof: 'hip' }));
  put('guestcook', H(52.6, 107, LOOK.east, { ...FINE, name: 'The envoys’ kitchen', rooms: rooms('kitchen4.4'), enter: [0], d: 4.4 })); put('guestmen', H(73.8, 107, LOOK.west, { ...FINE, name: 'The house of the envoys’ men', rooms: rooms('guest5'), enter: [0], d: 4.4 }));
  piece('guestcourt', 63, 105, 12, () => { fence([49.4, 103.6, 0], [60, 103.6, 0], 1.6); fence([66, 103.6, 0], [77, 103.6, 0], 1.6); for (const s of [-1, 1]) { flag(63 + s * 3.8, 102.8, 0, 6, s > 0 ? 2 : 0); torch(63 + s * 3.2, 104.6, 0); } K.chariot(57.6, 118.4, 0, .1); T.bundle(66, 118, 0, 0); T.bundle(66.8, 118.2, 0, 0); K.shed(70, 119.6, 0, 0, 8, 4.4, 2.7, { rise: 1.6 }); for (const x of [68, 71]) beast(x, 119.4, .08, PI, 'horse', { does: 'stand' }); });
  trees('mulberry', [[52, 116, 1], [76, 114, 1]]); trees('camphor', [[52, 121.6, 1], [77.4, 121, .9]]);
  herd(['dog', 47, 100, 1, 2], ['duck', 32.6, 110.8, 3, 1], ['hen', 74, 116.6, 4, 1.4]);
  STANDS.push([26, 106.2, 1, 'noble', 'talk'], [27.2, 106.4, -1.4, 'scribe', 'talk'], [62, 105.6, 1.2, 'lord', 'talk'], [63.2, 105.8, -1.4, 'noble', 'talk']);
  open(['square', 'the north road by the lord’s gate', 27, 99, { wide: 4 }], ['square', 'the north road by the envoys', 63, 99, { wide: 4 }], ['garden', 'the lord’s court', 25, 109.4, { wide: 4 }], ['garden', 'the court of the envoys', 63, 106.6, { wide: 3 }], ['yard', 'the stable of the envoys', 66, 116.4, { wide: 3, also: ['store'] }], ['quay', 'the landing of the envoys', 70, 97, { wide: 3 }], ['quay', 'the lord’s landing', 20, 97, { wide: 3, also: ['water'] }]);
  PATHS.push({ who: 'lady', does: 'walk', n: 2, way: [[25, 105.6], [22.6, 113.8], [28.4, 113.9], [28.6, 106]] }, { who: 'noble', does: 'walk', way: [[63, 107], [63, 99.4], [6, 99.2]] });
  PLACES.push({ name: 'The lord’s house', at: [27, 101, 0], yaw: 0, pitch: .03, hint: 'A hall and two side houses around a court with a pond' });
});

district('The barracks', [80, 95, 116, 127], () => {
  road([82, 96.4, 116, 101.6], [88, 101, 108, 116]);
  row({ id: 'campN', y: 120.6, from: 84.4, look: 'south', gap: 2, list: [['The first barracks', 'barracks barracks guard', { d: 5, enter: [0, 1, 2] }], ['The second barracks', 'barracks arms', { d: 5, enter: [0, 1] }]] });
  put('general', H(111.6, 109.4, LOOK.west, { ...FINE, name: 'The general’s house', rooms: rooms('chamber4.4 scribe4.2'), enter: [0, 1] }));
  put('bows', H(84.6, 109, LOOK.east, { name: 'The house of bows and shields', rooms: rooms('arms4.4 polish4'), enter: [0, 1], d: 4.6 }));
  piece('drill', 98, 108, 12, () => { for (const x of [90.4, 105.4]) for (const y of [103.4, 114.4]) flag(x, y, 0, 6, y > 110 ? 1 : 2); T.rack(93, 115.6, 0, 0, 'halberd'); T.rack(96, 115.6, 0, 0, 'sword'); T.drum(103.4, 114.8, 0, .55); K.chariot(100.4, 104.2, 0, PI); for (const y of [106, 109, 112]) { T.shield(106.6, y, 0, -PI / 2); } for (const [x, y] of [[94, 107], [96, 107], [98, 107], [94, 109.4], [96, 109.4], [98, 109.4]]) folk(x, y, 0, PI, 'soldier', 'guard'); folk(96, 111.6, 0, 0, 'lord', 'stand'); for (const s of [-1, 1]) torch(98 + s * 6, 102.6, 0); });
  trees('camphor', [[87, 114.6, .5], [114, 116.4, .7]]);
  open(['camp', 'the drill ground of the great barracks', 97, 109, { wide: 5 }], ['camp', 'the racks of halberds', 94.4, 113.6, { wide: 3 }], ['camp', 'the chariot of the general', 103.8, 107.6, { wide: 3 }], ['square', 'the road by the barracks', 98, 99, { wide: 4 }]);
  herd(['dog', 107, 103, 1, 2]);
  PATHS.push({ who: 'soldier', does: 'march', n: 6, way: [[97, 104.6], [97, 99], [66, 99.6], [8, 99.6]] });
  PLACES.push({ name: 'Drill ground', at: [97.4, 100, 0], yaw: 0, pitch: .02, hint: 'Halberds, shields and swords. The king of Yue is said to have trained his men for ten years' });
});

district('The lake village', [-116, 97, -84, 128], () => {
  // where the wall was left open the lake comes in; six houses stand on piles
  water([-122, 101.6, -89, 125, -1.25, 1.3, .7]); road([-116, 96.4, -84, 99.4]);
  const z = .92, walks = [walk([-103, 98.6], [-103, 101.4], 2.2, .05, z), walk([-103, 101.4], [-103, 122], 1.8, z), walk([-112, 112], [-94, 112], 1.6, z)];
  piece('lakewalks', -103, 111, 14, () => { walks.forEach(w => w()); for (const y of [104, 112.9, 121]) torch(-102.3, y, z, 1.3, .8); K.dugout(-99, 119.8, -.55, .3, 5.4, { load: 3 }); K.dugout(-107.4, 109.6, -.55, 1.5, 4.8, { load: 1 }); K.dugout(-93, 109.4, -.55, 2.8, 5.4, { who: 'fisher', load: 2 }); K.rackOfFish(-111.4, 113.4, .9, 0, 0.01); });
  for (const [id, x, y, look, name, what] of [['lake1', -108.2, 104.4, 'east', 'The eel catcher’s house', 'fisher3.6 home3.2'], ['lake2', -97.8, 104.4, 'west', 'The water caltrop picker’s house', 'home3.4 basketry3.2'], ['lake3', -108.2, 118.4, 'east', 'The net knotter’s house', 'fisher3.6 rope3.4'], ['lake4', -97.8, 118.4, 'west', 'The duck egg seller’s house', 'home3.4 salt3.4']]) put(id, H(x, y, LOOK[look], { ...PILE, name, rooms: rooms(what), enter: [0], skin: id === 'lake2' ? 'bamboo' : 'wattle' }));
  herd(['duck', -94, 115, 7, 2.6], ['duck', -113, 116, 6, 2.4], ['egret', -90, 121, 2, 1.6], ['hen', -90, 98.6, 3, 1.2]);
  open(['square', 'the walk of the lake village', -103, 107, { z, wide: 3 }], ['square', 'the head of the lake walk', -103, 120, { z, wide: 3, also: ['water'] }], ['quay', 'the shore of the lake', -96, 98.4, { wide: 4 }], ['edge', 'the road to the lake', -114.6, 98]);
  PATHS.push({ who: 'fisher', does: 'carry', way: [[-103, 121.4], [-103, 98.2], [-88, 98.2]] });
  PLACES.push({ name: 'Lake village', at: [-103, 99, .3], yaw: 0, pitch: -.02, hint: 'The outer wall was left open here, and the lake comes into the town' });
});
void bank; void ricefields; void box; void stop; void C; void U;
