// The south bank: the ship palace of the king of Wu (Yuejue shu: 船宮) in the east, a farming village with burial mounds in the west.
import { FINE, MOUNDS, PATHS, PLACES, STANDS, bridge, district, herd, open, orchard, piece, ricefields, road, row, trees } from '../plan.js';
import * as K from '../works.js'; import * as T from '../things.js'; import { PI, folk } from '../kit.js'; import { flag, torch } from '../parts.js';

district('The ship palace', [42, -72, 116, -42], () => {
  road([32, -46.2, 114, -43.2], [44, -64, 48.4, -44], [84.6, -66, 88.6, -44], [44, -68.4, 88, -65]);
  for (const [i, x] of [53.4, 62.4, 71.4, 80.4].entries()) piece('shipshed' + i, x, -56, 9, () => K.shipshed(x, -56.6, 0, PI / 2, 15));
  row({ id: 'ship', y: -49.8, from: 90.6, look: 'north', list: [['The shipwright’s house', 'boat chamber', { ...FINE }], ['The house of sails and ropes', 'rope home', { skin: 'bamboo' }], ['The oarsmen’s house', 'barracks guard', { enter: [0] }]] });
  row({ id: 'ship2', y: -69.4, from: 92, look: 'north', list: [['The tar boiler’s house', 'dye home', { skin: 'wattle' }], ['The sawyers’ house', 'home boat']] });
  piece('shipriver', 74, -36, 40, () => { K.warship(64, -34.6, -.95, .03); K.landing(74, -43, .3, 0, 4.4, 2.2, 3); K.landing(56, -43, .3, 0, 4, 2.2, 3); K.dugout(90, -38.6, -.55, .1, 6.4, { load: 3 }); K.dugout(101, -36.4, -.55, 3, 6.4, { who: 'boatman', load: 1 }); K.landing(98, -43, .1, 0, 3.6, 1.6, 3); });
  piece('shipyard', 66, -47, 22, () => { for (const x of [58, 67, 76]) { for (let i = 0; i < 4; i++) T.log(x, -67 - i * .4 + 19.8, i === 3 ? .3 : 0, .02, 4.4, .18); } for (const x of [49.4, 84]) { flag(x, -47.6, 0, 6.2, 1); torch(x, -46.8, 0); } K.rackOfFish(110, -47, 0, 0); });
  piece('shipmen', 66, -56, 20, () => { for (const [x, y, a, d] of [[51.6, -54, PI / 2, 'chop'], [55.4, -59, -PI / 2, 'hammer'], [60.4, -58, PI / 2, 'hammer'], [64.4, -53, -PI / 2, 'chop'], [69.4, -55, PI / 2, 'hammer'], [82.4, -57, -PI / 2, 'chop']]) folk(x, y, 0, a, 'boatman', d); });
  ricefields([91, -65, 101, -57], [102.4, -65, 113, -57]); trees('willow', [[48, -44.4 - 2.6, .8], [104, -44.4 + 1.8, .8]]); trees('camphor', [[113, -53.4, .8]]); trees('bamboo', [[44, -70, 1], [58, -70.6, 1], [72, -70.6, 1], [112.6, -70, 1]]);
  herd(['hen', 98, -46.8, 4, 1.4], ['dog', 86.6, -50, 1, 2], ['duck', 84, -40.4, 6, 2.4], ['egret', 107, -61, 2, 3], ['ox', 86.4, -58, 1, .4]);
  STANDS.push([74, -45, 1, 'boatman', 'talk'], [75, -44.8, -1.4, 'soldier', 'talk'], [99, -61, 0, 'farmer', 'hoe']);
  open(['shipyard', 'the ship palace', 57.9, -50, { wide: 3, also: ['workshop'] }], ['shipyard', 'the third slip', 66.9, -50, { wide: 3, also: ['workshop'] }], ['shipyard', 'the last slip', 75.9, -50, { wide: 3, also: ['workshop'] }], ['quay', 'the landing of the great ship', 74, -44.6, { wide: 4 }], ['quay', 'the oarsmen’s landing', 98, -44.6, { wide: 4, also: ['water'] }], ['square', 'the south road by the ship palace', 60, -44.8, { wide: 4 }], ['square', 'the south road in the east', 108, -44.8, { wide: 4 }], ['field', 'the shipwrights’ rice', 96, -61, { z: -.56, wide: 4 }], ['field', 'the last rice field', 108, -61, { z: -.56, wide: 4 }], ['yard', 'the road behind the slips', 70, -66.6, { wide: 4 }]);
  PATHS.push({ who: 'porter', does: 'carry', n: 2, way: [[36, -44.8], [112, -44.8]] }, { who: 'boatman', does: 'carry', way: [[86.6, -46], [86.6, -66.6], [46.4, -66.8], [46.2, -46]] });
  PLACES.push({ name: 'Ship palace', at: [46.6, -45.4, 0], yaw: 2.3, pitch: .03, hint: 'The king of Wu had a palace for his ships. Four hulls stand on their slips' });
});

district('The south-west village', [-116, -72, -40, -42], () => {
  road([-114, -46.2, -34, -43.2], [-89.2, -72, -84.8, -42]); bridge([-87, -45], [-87, -23.8], 4.2, 'bridge2', { up: .85, z: .12 });
  row({ id: 'swA', y: -49.8, from: -82.6, look: 'north', list: [['The village elder’s house', 'home sleep', { h: 2.7 }], ['The bamboo cutter’s house', 'basketry home', { skin: 'bamboo' }], ['The rice wine maker’s house', 'wine home'], ['The singing girl’s house', 'home weave', { skin: 'wattle' }]] });
  row({ id: 'swB', y: -49.8, from: -112, look: 'north', list: [['The grave keeper’s house', 'home sleep', { straw: [.9, .9, .92] }], ['The frog catcher’s house', 'fisher home', { skin: 'wattle' }]] });
  // over two hundred burial mounds lie around the old town of Yancheng
  MOUNDS.push([-108, -64, 7, 3.4], [-97.6, -66.4, 5, 2.2], [-98.6, -57.8, 3.6, 1.4]);
  ricefields([-82, -62.6, -70, -55], [-68.6, -62.6, -57, -55], [-55.6, -62.6, -43, -55], [-82, -71, -70, -63.8], [-68.6, -71, -57, -63.8], [-55.6, -71, -43, -63.8]);
  piece('swyards', -76, -46, 40, () => { K.pen(-94, -51, 0, 5, 4.4, 'pig', 4); T.mortar(-91, -47.6, 0, 0); folk(-91, -48.25, 0, PI, 'woman', 'pound'); K.rackOfFish(-60, -45.2 + 2.4, 0, 0); K.landing(-70, -43, .1, 0, 3.6, 1.6, 3); K.dugout(-66, -39.4, -.55, .2, 6, { load: 2 }); K.dugout(-104, -38.4, -.55, 3, 6, { who: 'fisher', load: 3 }); for (const s of [-1, 1]) { torch(-87 + s * 3, -45.4, 0); torch(-87 + s * 3, -22.6, 0); } });
  trees('camphor', [[-91.6, -60.6, 1.2], [-113, -55, 1], [-46.6, -52, 1]]); trees('willow', [[-79, -44 + 1.6, .8], [-52, -42.6, .8]]); trees('bamboo', [[-93, -70, 1], [-113.6, -70.4, 1]]); orchard('mulberry', -91.6, -55.6, -91.6, -55.6, 5);
  herd(['hen', -72, -47, 5, 1.6], ['buffalo', -63, -59, 1, 1.4], ['buffalo', -76, -67.4, 1, 1.4], ['egret', -50, -59, 3, 4], ['egret', -64, -68, 2, 4], ['dog', -98, -45, 1, 2], ['duck', -76, -40.4, 6, 2.4], ['duck', -50, -67, 5, 2.4]);
  STANDS.push([-76, -59, 1, 'farmer', 'hoe'], [-62, -57, 2, 'woman', 'hoe'], [-49, -60, .4, 'farmer', 'hoe'], [-64, -67, 1, 'farmer', 'hoe'], [-66, -45, 1, 'elder', 'talk'], [-65, -44.8, -1.4, 'woman', 'talk']);
  open(['square', 'the road of the south-west village', -70, -44.8, { wide: 4 }], ['square', 'the road by the second bridge', -87, -46, { wide: 4 }], ['square', 'the road to the mounds', -104, -44.8, { wide: 4 }], ['bridge', 'the second bridge over the river', -87, -33, { z: .95, wide: 4 }], ['field', 'the fields of the elder', -76, -59, { z: -.56, wide: 4 }], ['field', 'the fields behind the village', -62, -59, { z: -.56, wide: 4 }], ['field', 'the wet fields', -50, -67, { z: -.56, wide: 4 }], ['altar', 'the great mound', -101.6, -61.4, { wide: 4, also: ['garden'] }], ['edge', 'the road far to the south', -87, -70.6], ['quay', 'the landing of the south-west village', -70, -44, { wide: 4, also: ['water'] }], ['yard', 'the yard with the pigs', -90.8, -50.4, { wide: 2.4 }]);
  PATHS.push({ who: 'farmer', does: 'walk', with: 'buffalo', way: [[-86, -46.4], [-86, -70]] }, { who: 'child', does: 'run', n: 3, way: [[-106, -44.4], [-62, -44.6]] }, { who: 'woman', does: 'carry', way: [[-88, -46], [-88, -20.6], [-60, -20.6]] });
  PLACES.push({ name: 'Burial mounds', at: [-90.6, -46, 0], yaw: -2.4, pitch: .02, hint: 'Great families of Wu and Yue raised mounds of earth over their dead' });
});
