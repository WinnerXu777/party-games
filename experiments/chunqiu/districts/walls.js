// The great outer wall with its gates, the moat of the small city, and the two canals. Everything here belongs to more than one quarter.
// The outer wall is left open in the north-west: Wuyue Chunqiu says that Fan Li built it so, to show the king of Wu that Yue would not shut itself off from him.
import { bank, boatgate, bridge, district, gateway, herd, LOOK, open, piece, PLACES, rampartLine, road, trees, water, WATERS } from '../plan.js';
import { PI, U } from '../kit.js'; import * as K from '../works.js'; import * as P from '../plants.js';
const G = 2.66, B = 4.16;

district('The moat and the canals', [-132, 48, 132, 97], () => {
  // the moat around the king's small city on three sides; the river is the fourth
  water([-66, -13.5, -60, 56, -1.7, .8, .3], [60, -13.5, 66, 56, -1.7, .8, .3], [-66, 50, 66, 56, -1.7, .8, .3]);
  // canal A from west to east, canal B from the river to canal A
  water([-140, 88, 140, 95, -1.9], [80, -27, 87, 92, -1.9]);
  for (const [a, b, id] of [[[-116, 95.1], [-.9, 95.1], 'bankA1'], [[4.9, 95.1], [116, 95.1], 'bankA2'], [[79.9, 87.9], [4.9, 87.9], 'bankA3'], [[-.9, 87.9], [-116, 87.9], 'bankA4'], [[116, 87.9], [87.1, 87.9], 'bankA5'], [[87.1, 87.9], [87.1, -13.8], 'bankB1'], [[79.9, -13.8], [79.9, 87.9], 'bankB2']]) bank(b, a, id);
  // bridges: over the moat before each gate, over the canals where the streets cross
  bridge([-58.4, 28], [-67.6, 28], 4.6, 'moatW', { up: .5 }); bridge([58.4, 37.5], [67.6, 37.5], 4.6, 'moatE', { up: .5 }); bridge([2, 47.6], [2, 58], 4.6, 'moatN', { up: .5 });
  bridge([2, 86.6], [2, 96.4], 5, 'avenueBridge', { up: 1.2 }); bridge([-87, 86.6], [-87, 96.4], 3.4, 'westBridge', { up: 1.2 }); bridge([98, 86.6], [98, 96.4], 3.4, 'eastBridge', { up: 1.2 }); bridge([-44, 86.6], [-44, 96.4], 2.4, 'middleBridge', { up: 1.2 });
  bridge([78.6, 83.5], [88.4, 83.5], 5, 'streetBridge', { up: 1.2 }); bridge([78.6, 37.5], [88.4, 37.5], 4.6, 'eastRoadBridge', { up: 1.2 }); bridge([78.6, 4], [88.4, 4], 2.6, 'bronzeBridge', { up: 1.2 });
  // boats on the canals: rice, wood, pots, fish
  piece('boatsA', 0, 91.5, 60, () => { for (const [x, a, load, who] of [[-101, .05, 3], [-66, 3.1, 1, 'boatman'], [-30, .02, 2], [-15, 3.2, 3], [24, .03, 1, 'boatman'], [47, -.04, 3], [66, 3.1, 2], [108, .02, 3, 'fisher']]) K.dugout(x, 91.5 + (x % 3) * .5, -.55, a, 6.2, { load, ...(who ? { who } : {}) }); });
  piece('boatsB', 83.5, 40, 50, () => { for (const [y, load, who] of [[-6, 3], [14, 1, 'boatman'], [26, 2], [52, 3], [64, 1, 'boatman'], [73, 2]]) K.dugout(83.4 + (y % 3) * .5, y, -.55, PI / 2 + U(-.05, .05), 6, { load, ...(who ? { who } : {}) }); });
  piece('landings', 30, 88, 60, () => { for (const x of [-72, -24, 30, 58]) K.landing(x, 87.4, .06, 0, 2.6, 2.4); for (const x of [-58, 20, 70]) K.landing(x, 95.6, .06, PI, 2.6, 2.4); for (const y of [20, 58]) K.landing(87.6, y, .06, PI / 2, 2.4, 2.2); });
  piece('moatLotus', 0, 53, 70, () => { for (let i = 0; i < 60; i++) { const n = i % 3, t = U(0, 1); P.lotus(n === 0 ? U(-64.5, -61.5) : n === 1 ? U(61.5, 64.5) : -58 + t * 116, n === 2 ? U(51.3, 54.7) : -8 + t * 58, U(.7, 1)); } });
  open(['bridge', 'the bridge at the west gate', -63, 28, { z: .5, wide: 4 }], ['bridge', 'the bridge at the east gate', 63, 37.5, { z: .5, wide: 4 }], ['bridge', 'the bridge at the north gate', 2, 53, { z: .5, wide: 4 }], ['bridge', 'the bridge of the avenue', 2, 91.5, { z: 1.2, wide: 4 }], ['bridge', 'the bridge of the great street', 83.5, 83.5, { z: 1.2, wide: 4 }], ['bridge', 'the bridge in the east road', 83.5, 37.5, { z: 1.2, wide: 4 }]);
  herd(['duck', -63, 8, 5, 2], ['duck', 63, 14, 5, 2], ['duck', 34, 53, 6, 2.5], ['duck', -34, 91.5, 6, 2.6], ['duck', 52, 91.5, 5, 2.6]);
  trees('willow', [[-58.6, 50.6, 1], [-65.6, 58, .8], [30, 48.8, .9], [56, 57.6, .9], [68.4, 24, .9], [67.3, 58.4, .8], [-20, 48.9, .9], [-73, 86.8, .9], [47, 86.6, .8], [-12, 97, .8], [36, 97, .9]]);
});

district('The outer wall', [-124, -20, 124, 134], () => {
  rampartLine({ y: -16.2, from: -118, to: -58.1, out: -1, holes: [[-87, G]], id: 'outSW' }); gateway(-87, -16.2, LOOK.south, 'outGateSW');
  rampartLine({ y: -16.2, from: 58.1, to: 118, out: -1, holes: [[83.5, B]], id: 'outSE' }); boatgate(83.5, -16.2, LOOK.south, 'boatGateS');
  rampartLine({ x: 118, from: -18.4, to: 130.1, out: 1, holes: [[37.5, G], [91.5, B]], id: 'outE' }); gateway(118, 37.5, LOOK.east, 'outGateE'); boatgate(118, 91.5, LOOK.east, 'boatGateE');
  rampartLine({ x: -118, from: -18.4, to: 97, out: -1, holes: [[91.5, B]], id: 'outW' }); boatgate(-118, 91.5, LOOK.west, 'boatGateW');
  rampartLine({ y: 128, from: -72, to: 118, out: 1, holes: [[2, G]], id: 'outN' }); gateway(2, 128, LOOK.north, 'outGateN');
  // the road outside, between the wall and the river
  road([-116, -22.5, -24, -18.8], [28, -22.5, 79, -18.8], [88, -22.5, 116, -18.8], [-89.6, -24, -84.4, -12], [112, 34.8, 124, 40.2], [-.6, 124, 4.6, 134]);
  bridge([79, -20.6], [88, -20.6], 3.4, 'roadBridge', { up: 1.1 }); bridge([6.4, -20.4], [17.6, -20.4], 2.4, 'waterGateBridge', { up: 1.1 });
  open(['gate', 'the south-west gate', -87, -21, { wide: 4 }], ['gate', 'the east gate', 113.6, 37.5, { wide: 4 }], ['gate', 'the great north gate', 2, 123.4, { wide: 4 }], ['edge', 'the road at the east gate', 115.4, 37.5], ['edge', 'the road at the north gate', 2, 125.2], ['square', 'the road under the outer wall', -60, -20.6, { wide: 3 }], ['square', 'the river road in the east', 60, -20.6, { wide: 3 }],
    ['water', 'the bank of the river in the west', -70, -23.2, { wide: 4, face: 0, also: ['well'] }], ['water', 'the bank of the river in the east', 66, -23.2, { wide: 4, face: 0, also: ['well'] }], ['site', 'where the outer wall is being raised', -76, 122, { wide: 4 }]);
  trees('willow', [[-104, -23.4, 1], [-74, -23.2, 1.1], [-64, -22.9, .9], [46, -23.4, 1], [58, -23.4, 1.1], [72, -23.2, 1], [96, -23.4, 1], [108, -23.2, 1.1]]);
  trees('bamboo', [[-114.4, -10, 1], [-114.6, 27, 1], [-114.4, 70, 1.1], [114.4, 122, 1], [114.6, 70, 1], [114.4, -10, 1], [-20, 124.8, 1], [66, 124.6, 1]]);
  PLACES.push({ name: 'Great north gate', at: [2, 101, 0], yaw: 0, pitch: .05, hint: 'The outer wall has gates for feet and gates for boats. In the north-west it was left open on purpose' });
});
void WATERS;
