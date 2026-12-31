// The west quarter: two streets of farmers and weavers between the king's small city and the outer wall.
// Yuejue shu names a place at Wu where the king kept oxen, sheep, pigs and hens (牛宮), so the pens stand here, behind the farmers.
import { FINE, PLACES, PATHS, district, herd, open, orchard, piece, road, row, trees } from '../plan.js';
import * as K from '../works.js'; import * as T from '../things.js'; import { PI, folk, pole } from '../kit.js'; import { torch } from '../parts.js';

district('The farmers’ lane', [-116, -14, -67, 30], () => {
  road([-89.6, -14, -84.4, 32], [-116, 25, -67, 31], [-71.2, -10, -67.4, 60], [-104, -2, -89, 1.2]);
  row({ id: 'farmW', x: -93.8, from: -12.6, look: 'east', list: [['The ox driver’s house', 'home grain'], ['The house of the three brothers', 'home sleep'], ['The hen keeper’s house', 'home basketry'], ['The house of the old soldier', 'home arms']] });
  row({ id: 'farmE', x: -80.2, from: -12.6, look: 'west', list: [['The rake maker’s house', 'boat home', { skin: 'bamboo' }], ['The house of the widow', 'weave home'], ['The mud brick maker’s house', 'pottery home'], ['The healer of oxen', 'healer sleep', { straw: [.92, .93, .92] }]] });
  row({ id: 'farmFar', x: -110.4, from: 1.4, look: 'east', list: [['The swineherd’s house', 'home grain', { skin: 'wattle' }]] });
  piece('oxyard', -103, -7.5, 8, () => { K.pen(-104.4, -7.6, 0, 9, 8, 'ox', 4); K.shed(-104.4, -1.4 + 16.4, 0, 0, 7, 4, 2.6, { rise: 1.6 }); T.bundle(-106, 15.6, .1, 0); T.bundle(-105, 15.9, .1, 0); T.bundle(-103, 15.6, .1, 0); T.wood(-102.4, 14.4, .1, 0); T.hoe(-107, 14, .1, 0); });
  piece('pigyard', -103.6, 6, 7, () => { K.pen(-102.8, 6.2, 0, 6.6, 5.4, 'pig', 6); T.mortar(-99.4, 12.4, 0, 0); folk(-99.4, 11.75, 0, PI, 'woman', 'pound'); });
  piece('farmyard', -74, 6, 14, () => { K.pen(-74, 14.6, 0, 4.6, 5, 'pig', 3); T.wood(-75, 21.6, 0, PI / 2); T.jar(-75.4, 2, 0); T.jar(-75.2, 2.8, 0); K.well(-73, -2.4, 0); for (const y of [-6.6, 3.4]) torch(-84, y + 12, 0); });
  orchard('mulberry', -112, 12, -110, 22, 4.6); trees('mulberry', [[-99, 20.6, 1], [-103, 21.4, .9], [-73.4, 21, .9], [-73, 5, 1]]); trees('camphor', [[-74, -9.6, 1], [-112.6, -6, 1]]);
  herd(['hen', -98.6, 17.6, 6, 1.8], ['hen', -75, 8.4, 5, 1.6], ['dog', -87.6, 12, 1, 2], ['ox', -90.6, 28.6, 1, .4], ['pig', -99, -11, 2, 1.4]);
  open(['square', 'the farmers’ lane', -87, 0, { wide: 3 }], ['square', 'the farmers’ lane by the well', -87, 14, { wide: 3 }], ['square', 'the west road', -100, 28, { wide: 4 }], ['square', 'the west road by the bridge', -76, 28, { wide: 4 }], ['yard', 'the ox yard', -99, -4, { wide: 3 }], ['yard', 'the yard behind the swineherd', -101, 12.4, { wide: 3 }], ['yard', 'the farmers’ yards', -75.4, -4.6, { wide: 3 }], ['garden', 'the lane by the moat', -69.4, 8, { wide: 3 }], ['food', 'the threshing shed', -104.4, 11.6, { wide: 3, also: ['yard'] }]);
  PATHS.push({ who: 'farmer', does: 'walk', with: 'ox', way: [[-87, -20], [-87, 27.4], [-70, 28]] }, { who: 'child', does: 'run', n: 3, way: [[-86.4, -8], [-86.2, 22]] }, { who: 'woman', does: 'carry', way: [[-69.4, -8], [-69.4, 27], [-87.6, 28.4], [-87.6, 2]] });
  PLACES.push({ name: 'Farmers’ lane', at: [-87, -11, 0], yaw: 0, pitch: .02, hint: 'Farmers lived inside the walls too. The king kept oxen, pigs and hens in yards of his own' });
});

district('The weavers’ lane', [-116, 30, -67, 87], () => {
  road([-89.6, 30, -84.4, 87], [-116, 80, -67, 87], [-104, 56, -89, 59]);
  row({ id: 'weaveW', x: -93.8, from: 34, look: 'east', list: [['The house of white silk', 'weave silk'], ['The hemp spinner’s house', 'rope home', { skin: 'bamboo' }], ['The dyer in indigo', 'dye home', { straw: [.94, .95, .95] }], 2.2, ['The house of the mat weavers', 'basketry sleep'], ['The silk trader’s house', 'silk chamber', { ...FINE }]] });
  row({ id: 'weaveE', x: -80.2, from: 34, look: 'west', list: [['The house of ramie cloth', 'weave home'], ['The dyer in madder', 'dye sleep', { skin: 'daub' }], ['The house of two sisters', 'reel weave', { skin: 'wattle' }], ['The tailor’s house', 'silk home'], ['The bean seller’s house', 'kitchen home', { skin: 'bamboo' }]] });
  row({ id: 'weaveFar', x: -110.4, from: 38, look: 'east', list: [['The silkworm mother’s house', 'silk home', { skin: 'wattle' }], ['The gardener’s house', 'home grain']] });
  piece('weaveyards', -73.6, 56, 24, () => { for (const [y, n] of [[40, 5], [51, 6], [66, 5]]) { T.cloth([-76, y, 2.1], [-76, y + 6.4, 2.1], n); for (const q of [y, y + 6.4]) pole('log', [-76, q, 0], [-76, q, 2.15], .05); } for (let i = 0; i < 4; i++) T.dyeVat(-73.6 + (i % 2) * 1.3, 47 + (i >> 1) * 1.3, 0, 0); K.well(-73.4, 61.6, 0); T.wood(-74, 73.6, 0, 0); });
  piece('weaveback', -102, 60, 24, () => { for (const [y, n] of [[41, 5], [68, 6]]) { T.cloth([-100.4, y, 2.1], [-100.4, y + 6, 2.1], n); for (const q of [y, y + 6]) pole('log', [-100.4, q, 0], [-100.4, q, 2.15], .05); } for (let i = 0; i < 3; i++) T.cocoonRack(-103.4, 50 + i * 1.7, 0, 0); T.dyeVat(-99, 60.6, 0, 0); T.dyeVat(-100.4, 61, 0, 0); for (const y of [44, 60, 76]) torch(-84, y, 0); });
  orchard('mulberry', -112.6, 60, -104, 77, 4.3); orchard('mulberry', -73.2, 66.4, -71, 78, 4.6, .9); trees('camphor', [[-107, 34.6, 1]]);
  herd(['hen', -103, 47, 6, 1.8], ['hen', -74, 57, 5, 1.4], ['dog', -87.8, 52, 1, 2], ['dog', -90, 84, 1, 2], ['pig', -101, 64.6, 2, 1.4]);
  open(['square', 'the weavers’ lane', -87, 42, { wide: 3 }], ['square', 'the weavers’ lane by the dyers', -87, 57, { wide: 3 }], ['square', 'the head of the weavers’ lane', -87, 74, { wide: 3 }], ['square', 'the great street in the west', -100, 83.6, { wide: 4 }], ['dye', 'the dye vats in the yard', -72.8, 45.6, { wide: 2.6 }], ['yard', 'the drying ground', -102.6, 57.4, { wide: 3, also: ['cloth'] }], ['garden', 'the mulberry trees', -108, 57, { wide: 4 }], ['quay', 'the landing of the weavers', -72, 86, { wide: 3, also: ['water'] }], ['yard', 'the weavers’ yards', -73.6, 58, { wide: 3 }]);
  PATHS.push({ who: 'woman', does: 'carry', way: [[-87.6, 34], [-87.6, 82.6], [-60, 83.4]] }, { who: 'porter', does: 'carry', n: 2, way: [[-112, 83.6], [-60, 83.8], [-20, 83.8]] });
  PLACES.push({ name: 'Weavers’ lane', at: [-87, 34, 0], yaw: 0, pitch: .02, hint: 'Hemp, ramie and silk. Yue sent cloth of ramie to the king of Wu as a gift' });
});
