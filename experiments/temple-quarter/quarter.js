// Temple of the City God (57 x 56 m) with the lanes round it and the East Gate: the list of what stands where. The engine is ../town-1910/town.js.
import * as look from './look.js';
import { within, tuft, U } from '../canal-street/kit.js';
import { house } from '../town-1910/house.js';
import * as L from './landmarks.js';
import { toggleAudio, updateAudio } from './audio.js';
import { run } from '../town-1910/town.js';
import { row } from '../town-1910/rows.js';

const O = { mix: 'market', bays: [2, 4] }, H = { mix: 'homes', bays: [2, 4] }, T = L.TERRACE_Z, B = L.BASIN;
function list() {
  const out = [];
  const part = (name, box, seed, make, more = {}) => out.push([name, box, seed, make, more]);

  // 1. Hero Architecture: Main Hall, Mountain Gate + Opera Stage, Bell & Drum Pavilions, Wide-Spaced Side Galleries
  part('mainHall', [-12, 3, 12, 22], 101, () => L.mainHall());
  part('mountainGate', [-9, -30, 9, -20], 102, () => within([0, -26.5], {}, () => L.mountainGate()));
  part('bellPavilion', [-17.5, -12, -10.5, -5], 103, () => L.bellPavilion(-13.8, -8.5));
  part('drumPavilion', [10.5, -12, 17.5, -5], 104, () => L.drumPavilion(13.8, -8.5));
  // West gallery: front colonnade at x = -20.6 facing EAST (+x); back wall & shrines tucked at x = -24.0
  part('westGallery', [-25.5, -22, -19.5, 6.5], 105, () => within([-20.6, -21.0], { quarter: 1 }, () => L.sideGallery(26.5, 10)));
  // East gallery: front colonnade at x = +20.6 facing WEST (-x); back wall & shrines tucked at x = +24.0
  part('eastGallery', [19.5, -22, 25.5, 6.5], 106, () => within([20.6, 5.5], { quarter: -1 }, () => L.sideGallery(26.5, 10)));

  // 2. Forecourt Focal Landmarks: Ritual Basin & Bridge, Three-Tiered Incense Burner, Ancient Cypresses, Cauldrons, Steles, Lanterns
  part('basin', [-6.5, -18, 6.5, -12], 110, () => L.courtyardBasin());
  part('burner', [-2, -8.5, 2, -4.5], 111, () => L.incenseBurner(0, -6.5));
  part('cypressW', [-12, -5, -4, 3], 112, () => within([-8.4, -1.2], {}, () => L.cypress(8.4, 31)));
  part('cypressE', [4, -5, 12, 3], 113, () => within([8.4, -1.2], {}, () => L.cypress(7.9, 53)));
  part('courtyardProps', [-20, -22, 20, 5.5], 114, () => {
    // Twin cast-bronze temple fire-water cauldrons (太平缸) flanking the Main Hall stairs
    L.cauldron(-5.2, 4.3, 0);
    L.cauldron(5.2, 4.3, 0);
    L.stele(-7.2, -10.8, 0, { angle: -0.25 });
    L.stele(7.2, -10.8, 0, { angle: 0.25 });
    L.stoneLantern(-3.2, -9.8, 0, { lit: true });
    L.stoneLantern(3.2, -9.8, 0, { lit: true });
    L.stoneLantern(-3.5, 1.8, 0, { lit: true });
    L.stoneLantern(3.5, 1.8, 0, { lit: true });
    L.bench(-18.2, -14.5, 0, 1.4);
    L.bench(18.2, -14.5, 0, 1.4);
    L.jarOn(-19.4, 2.2, 1.3, 1);
    L.jarOn(19.4, 2.2, 1.3, 2);
    // Subtle moss & sparse grass tufts tucked into flagstone seams along walls, stair cheeks, steles & pavilion bases
    const spots = [
      [-11.4, -11.3], [-16.3, -11.3], [-11.3, -5.8], [-16.3, -5.8],
      [11.4, -11.3], [16.3, -11.3], [11.3, -5.8], [16.3, -5.8],
      [-7.8, -11.3], [-6.6, -10.5], [7.8, -11.3], [6.6, -10.5],
      [-9.1, 3.2], [-6.3, 3.2], [6.3, 3.2], [9.1, 3.2],
      [-11.8, 5.9], [11.8, 5.9], [-20.2, -17.5], [-20.2, -4.5], [-20.2, 1.5],
      [20.2, -17.5], [20.2, -4.5], [20.2, 1.5], [-5.9, -17.4], [5.9, -17.4],
      [-5.9, -12.6], [5.9, -12.6]
    ];
    for (const [gx, gy] of spots) {
      tuft(gx + U(-0.18, 0.18), gy + U(-0.18, 0.18), 0.005, U(0.08, 0.20), 6);
    }
  });

  // 2b. Lush Bamboo & Cypress Side Gardens flanking & behind the Main Hall (replaces sterile grey gravel margins!)
  part('gardenW', [-26, 5.5, -11.5, 25], 115, () => {
    L.paving(-25.2, -12.0, 5.6, 24.4, { long: 1.1, wide: 0.62, tint: 0.88 });
    within([-18.2, 11.8], {}, () => L.cypress(7.2, 71));
    within([-23.2, 8.8], {}, () => L.bambooClump(5.4, 11));
    within([-23.4, 14.5], {}, () => L.bambooClump(5.8, 12));
    within([-22.8, 20.6], {}, () => L.bambooClump(5.2, 13));
    within([-16.4, 22.8], {}, () => L.bambooClump(5.0, 14));
  });
  part('gardenE', [11.5, 5.5, 26, 25], 116, () => {
    L.paving(12.0, 25.2, 5.6, 24.4, { long: 1.1, wide: 0.62, tint: 0.88 });
    within([18.2, 11.8], {}, () => L.cypress(7.0, 83));
    within([23.2, 8.8], {}, () => L.bambooClump(5.4, 21));
    within([23.4, 14.5], {}, () => L.bambooClump(5.8, 22));
    within([22.8, 20.6], {}, () => L.bambooClump(5.2, 23));
    within([16.4, 22.8], {}, () => L.bambooClump(5.0, 24));
  });

  // 3. Courtyard & Street Flagstone Paving (split cleanly around the Ritual Basin so mud never covers the reflective water!)
  const stairHoles = [[-2.6, 2.6, 3.1, 6.2], [-9.0, -6.4, 3.1, 6.2], [6.4, 9.0, 3.1, 6.2]];
  part('paveSouth', [-21, -24, 21, -11], 120, () => {
    L.templePaving(-20.6, 20.6, -23.6, L.BASIN.y0 - 0.05);
    L.templePaving(-20.6, 20.6, L.BASIN.y1 + 0.05, -11.0);
    L.paving(-20.6, L.BASIN.x0 - 0.05, L.BASIN.y0 - 0.05, L.BASIN.y1 + 0.05, { long: 1.15, wide: 0.62, tint: 0.94 });
    L.paving(L.BASIN.x1 + 0.05, 20.6, L.BASIN.y0 - 0.05, L.BASIN.y1 + 0.05, { long: 1.15, wide: 0.62, tint: 0.94 });
  });
  part('paveNorth', [-21, -11, 21, 6.2], 121, () => {
    L.templePaving(-20.6, 20.6, -11.0, 6.1, { holes: stairHoles });
    L.paving(-12.2, 12.2, 21.6, 24.4, { long: 1.1, wide: 0.62, tint: 0.86 });
  });
  part('pavePlaza', [-26, -37, 26, -25], 122, () => {
    L.templePaving(-33.6, 33, -36.4, -27.0); L.paving(-8, 8, -27, -23.6, { long: 1.15, wide: 0.62, tint: 0.92 });
    L.lampPost(-5.8, -31.2, 1);
    L.lampPost(5.8, -31.2, 1);
  });

  // 4. Perimeter Weathered Ochre-Red Temple Walls enclosing the full 57 x 56 m compound
  part('wallsSouth', [-27, -28, 27, -25], 130, () => {
    within([-19.2, -26.7], {}, () => L.templeWallSegment(11.4, 3.6, { shift: 1 }));
    within([7.8, -26.7], {}, () => L.templeWallSegment(11.6, 3.6, { shift: 17 }));
  });
  part('wallsSides', [-26, -27, 26, 26], 131, () => {
    within([-25.6, 24.8], {}, () => L.templeWallSegment(51.2, 3.8, { shift: 33 }));
    within([-25.6, 24.8], { quarter: -1 }, () => L.templeWallSegment(46.4, 3.6, { shift: 49 }));
    within([25.6, -21.6], { quarter: 1 }, () => L.templeWallSegment(46.4, 3.6, { shift: 67 }));
  });

  // 5. The East Gate, its tower and the walk on the wall
  part('eastWall', [36, -96, 42, 96], 140, L.eastWall); part('eastTower', [34, -8, 44, 8], 141, L.eastTower); part('eastStair', [32, 5, 37, 26], 142, L.eastStair); part('eastWalk', [36, -40, 42, 34], 143, L.eastWalk);

  // 6. The two corner houses at the ends of the temple wall
  part('cornerHouseW', [-26, -28, -19, -21], 150, () => within([-25.6, -27.2], {}, () => house({ ground: ['shop', 'leaves'], upper: ['window', 'balcony'], use: 'lanterns', sign: true, wall: 'lime', wood: 'dark', leafs: 'green', gable: 'step5', ridge: 'fine', lit: true, age: 0.35, depth: 5.6 }, 150)));
  part('cornerHouseE', [19, -28, 26, -21], 151, () => within([19.4, -27.2], {}, () => house({ ground: ['shop', 'window'], upper: ['shutters', 'window'], use: 'incense', sign: true, wall: 'limeOld', tone: 'cream', wood: 'plain', gable: 'round', ridge: 'plain', lit: true, age: 0.55, depth: 5.6 }, 151)));

  // 7. The lanes round the temple with their houses
  part('lanes', [-34, -37, 36, 31], 160, () => { L.paving(-33.6, -25.9, -27, 30.6, { long: 1.2, wide: 0.6, tint: 0.88 }); L.paving(26, 36, -27, 30.6, { long: 1.2, wide: 0.6, tint: 0.88 }); L.paving(-25.9, 26, 25.2, 30.6, { long: 1.2, wide: 0.6, tint: 0.88 }); L.paving(36, 42.4, -2.2, 2.2, { long: 1.1, wide: 0.6, tint: 0.84 }); L.lampPost(-27, -10, -1); L.lampPost(-27, 12, -1); L.lampPost(27, -14, 1); L.lampPost(0, 26.2, 1); });
  part('earth', [-26, -27, 26, 25], 161, () => { L.earth(-40, 44, -46, -36.2, -0.06, 0.7); L.earth(-40, -20.4, -36.3, 40, -0.06, 0.7); L.earth(20.4, 44, -36.3, 40, -0.06, 0.7); L.earth(-20.6, 20.6, 6, 40, -0.06, 0.7); L.earth(-20.6, 20.6, -28, -23.4, -0.06, 0.7); });
  for (const [name, box, seed, make] of [...row('south', 'north', -36.4, -33.6, 35.8, 21, O), ...row('north', 'south', 30.6, -33.6, 35.8, 22, H), ...row('west', 'east', -33.6, -36, 30.2, 23, O)]) part(name, box, seed, make);
  return out;
}
run({
  look, title: 'Temple of the City God', audio: { toggle: toggleAudio, update: updateAudio }, land: { inner: [-40, -46, 44, 40], seed: 12 }, hint: 'The stair beside the gate leads up to the stage; bell, drum and city wall can be climbed too.', parts: list,
  ways: [[-33.2, -36, 35.6, -27.7], [-33.2, -36, -26.3, 30.2], [-33.2, 25.4, 35.6, 30.2], [26.3, -36, 35.8, 4.6], [26.3, 4.6, 32.9, 30.2], [26.3, 24.4, 35.8, 30.2], [35.6, -1.75, 47, 1.75], [-1.7, -29.6, 1.7, -20], [-19.8, -22.9, 19.8, 3.2], [-23.1, -20.6, -19.8, 5.2], [19.8, -20.6, 23.1, 5.2], [-2.35, 3, -0.72, 6.4], [0.72, 3, 2.35, 6.4], [-8.7, 3, -6.7, 6.4], [6.7, 3, 8.7, 6.4], [-11.4, 6.3, 11.4, 8.2], [-1.95, 7.8, 1.95, 9], [-7.8, 8.8, 7.8, 19.95], [-0.62, 19.5, 0.62, 23.6], [-11.4, 20.75, 11.4, 21.4], [-11.4, 6.3, -10.6, 21.4], [10.6, 6.3, 11.4, 21.4], [-12, 22, 12, 24.4], [-24.8, 6.6, -12.2, 24.4], [12.2, 6.6, 24.8, 24.4], [-19.6, 3, -12.2, 7], [12.2, 3, 19.6, 7], [-24.8, 5.2, -12.2, 7], [12.2, 5.2, 24.8, 7]],
  things: [[B.x0 - 0.35, B.y0 - 0.35, -1.48, B.y1 + 0.35], [1.48, B.y0 - 0.35, B.x1 + 0.35, B.y1 + 0.35], [-1.55, -8.05, 1.55, -4.95], [-10.1, -2.9, -6.7, 0.5], [6.7, -2.9, 10.1, 0.5], [-6, 3.5, -4.4, 5.1], [4.4, 3.5, 6, 5.1], [-16.65, -11.35, -10.95, -5.65], [10.95, -11.35, 16.65, -5.65], [-2.1, 15.1, 2.1, 16.5], [-2.5, 16.9, 2.5, 19.5], 
    ...[-6.2, -2.35, 2.35, 6.2].flatMap(x => [12.6, 17].map(y => [x - 0.4, y - 0.4, x + 0.4, y + 0.4])), [-3.3, -23.85, -1.95, -20.6], [1.95, -23.85, 3.3, -20.6], [-7, -22.1, -3, -20.9], [-7.4, -11, -7, -10.6], [7, -11, 7.4, -10.6], ...[[-3.2, -9.8], [3.2, -9.8], [-3.5, 1.8], [3.5, 1.8]].map(([x, y]) => [x - 0.4, y - 0.4, x + 0.4, y + 0.4]), [-2.9, -30.6, -2, -29.2], [2, -30.6, 2.9, -29.2],
    ...[-1, 1].flatMap(s => [[18.2, 11.8, 1.6], [23.2, 8.8, 0.7], [23.4, 14.5, 0.7], [22.8, 20.6, 0.7], [16.4, 22.8, 0.7]].map(([x, y, r]) => [s * x - r, y - r, s * x + r, y + r])), [37.35, -0.1, 38.15, 2], [35.6, 24, 36.4, 24.7]],
  ground: (x, y) => { if (Math.abs(x) < 1.6 && y > B.y0 - 1.2 && y < B.y1 + 1.2) return L.courtyardBridgeAt(y); if (Math.abs(x) < 1.1 && y > 21.55 && y < 23.5) return T * Math.max(0, 1 - (y - 21.55) / 1.8); if (y > 3.1 && y < 21.6) return L.hallStairAt(x, y); if (Math.abs(x) > 20.1 && Math.abs(x) < 24 && y > -21.5 && y < 5.4) return 0.22; return 0; }, reach: 24,
  places: [['Forecourt', -4.2, -19, 0.2, 0.08], ['Bridge', 0, -15, 0, 0.09], ['Incense Burner', -3.6, -11, 0.36, 0.08], ['Main Hall', 0, 1, 0, 0.14], ['Inside Hall', 0, 9.6, 0, 0.02], ['Altar & Judges', -4.2, 11.4, 0.56, 0.03], ['Bell Pavilion', -6.2, -13.2, -0.72, 0.18], ['Beside the Bell', -13.4, -9.9, 0.2, -0.04, 2.64], ['Stage over the Gate', 5, -10.6, 2.7, 0.1], ['Mountain Gate', 0, -33.5, 0, 0.12], ['West Gallery', -21.9, -13.8, -0.14, 0.04], ['East Gate', 28.5, -6.5, 0.95, 0.14], ['From above']], over: { a: 0.56, r: 66, h: 0.64, at: [2, -3, 2] },
  lamps: [[-4.2, 6.8, T + 4, 12, 1.35], [4.2, 6.8, T + 4, 12, 1.35], [0, -6.5, 1.85, 8.5, 0.95, { color: 0xff6b2c, always: true }], [-17.8, -8.5, 2.9, 10, 0.95], [17.8, -8.5, 2.9, 10, 0.95], [0, -21.2, 4.8, 11, 1.15], [-3.2, -9.8, 1.6, 7.5, 0.55], [3.2, -9.8, 1.6, 7.5, 0.55], [-3.1, -29.7, 3.2, 12, 1], [3.1, -29.7, 3.2, 12, 1], [-5.4, -31.2, 2.6, 11, 0.8], [5.4, -31.2, 2.6, 11, 0.8], [-27.4, -10, 2.6, 11, 0.8], [-27.4, 12, 2.6, 11, 0.8], [27.4, -14, 2.6, 11, 0.8], [0, 26.6, 2.6, 11, 0.8], [38.9, 0, 3.85, 14, 1.2], [35.9, 0, 10, 15, 1.1]],
  cast: { crowd: 34, talks: 6, who: { granny: 7, elder: 6, woman: 6, lady: 4 }, beasts: { dog: 2, cat: 4, hen: 0, cock: 0, sparrow: 28 } }
});
