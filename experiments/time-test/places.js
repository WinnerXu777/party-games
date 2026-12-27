// The two times in numbers. Metres, x east, y north, zero in the middle of the temple court.
// To change what stood here in 490, change only THEN and OLD (or give THEN another name): nothing else knows it is a monastery.

// box(x, y, wide, deep, high, {z, c, walk}) : middle, size; z = its foot; c = grey 0..1 or a colour; walk = one can go through or under it
export const box = (x, y, w, d, h, o = {}) => ({ x, y, w, d, h, z: 0, c: .55, ...o });
const row = (n, f) => Array.from({ length: n }, (_, i) => f(i)).flat();

// What lasted. It stands in both times.
export const SAME = {
  base: { x: 0, y: -2, w: 10, d: 10, h: .9 },
  bell: { x: -15, y: 7 },
  well: { x: -14, y: -11 },
  stone: { x: 2, y: -7.1 },            // the loose stone in the south face of the base
};
export const PLOTS = [                 // where the seed can go
  { id: 'east', x: 18.6, y: 1, name: 'by the east wall' },
  { id: 'hall', x: 13, y: 9.5, name: 'beside the hall' },
  { id: 'gate', x: 10, y: -20, name: 'near the gate' },
];
export const CHEST = { x: 22.3, y: 1, z: 4.75 };
export const BOX = { x: -8, y: -14 };  // the wooden box of 490
const LAST = '#b08a5a';                // the one warm colour: things that lasted

const shared = [
  box(0, -2, 10, 10, .9, { c: LAST }), box(0, -2, 10.8, 10.8, .25, { c: LAST }),
  box(2, -7.03, 1, .12, .5, { z: .2, c: '#8a6a42' }),
  box(-14, -11, 1.8, .4, .8, { c: LAST, dy: .7 }), box(-14, -11.7, 1.8, .4, .8, { c: LAST }), box(-14, -10.3, 1.8, .4, .8, { c: LAST }),
  box(-14.7, -11, .4, 1.8, .8, { c: LAST }), box(-13.3, -11, .4, 1.8, .8, { c: LAST }), box(-14, -11, 1, 1, .3, { c: .05 }),
];
const bellHouse = (c, roof) => [
  ...[[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]].map(([a, b]) => box(-15 + a, 7 + b, .3, .3, 3.4, { c })),
  box(-15, 7, 3.4, .25, .25, { z: 3.1, c, walk: 1 }), box(-15, 7, 5, 5, 1.5, { z: 3.4, c: roof, roof: 1, walk: 1 }),
  box(-15, 7, 1, 1, 1.3, { z: 1.6, c: LAST, round: 1 }),
];
const wall = (x, y, w, d, h, c, cap) => [box(x, y, w, d, h, { c }), box(x, y, w + .5, d + .5, .3, { z: h, c: cap, walk: 1 })];
// a hall that is open to the south: three walls, posts in front, a roof
const hall = (x, y, w, d, h, over, rise, c, post, roof) => [
  box(x, y + d / 2, w, .4, h, { c }), box(x - w / 2, y, .4, d, h, { c }), box(x + w / 2, y, .4, d, h, { c }),
  box(x - w / 3, y - d / 2, w / 3, .4, h, { c }), box(x + w / 3, y - d / 2, w / 3, .4, h, { c }),
  ...row(6, i => box(x - w / 2 + i * w / 5, y - d / 2 - 1.6, .45, .45, h, { c: post })),
  box(x, y, w + over * 2, d + over * 2 + 1.5, rise, { z: h, c: roof, roof: 1, walk: 1 }),
];

export const NOW = {
  year: 1910, start: { x: 0, y: -22, look: 0 },
  bounds: [-30, 30, -35, 28],
  boxes: [...shared, ...bellHouse(.3, .16),
    ...wall(-28.3, 0, .6, 56, 4, .5, .16), ...wall(28.3, 0, .6, 56, 4, .5, .16), ...wall(0, 28, 57, .6, 4, .5, .16),
    ...wall(-16, -28, 25, .6, 4, .5, .16), ...wall(16, -28, 25, .6, 4, .5, .16),
    box(-4.6, -26, 2.2, 4, 3.4, { c: .4 }), box(4.6, -26, 2.2, 4, 3.4, { c: .4 }), box(0, -26, 11.4, 4.6, .3, { z: 3.4, c: .3, walk: 1 }),
    ...[-5, 5].flatMap(x => [box(x, -28, .3, .3, 2.6, { z: 3.7, c: .3, walk: 1 }), box(x, -24, .3, .3, 2.6, { z: 3.7, c: .3, walk: 1 })]),
    box(0, -26, 13, 7, 2.2, { z: 6.3, c: .16, roof: 1, walk: 1 }),
    ...hall(0, 19, 20, 12, 5, 1.6, 3.4, .42, .28, .15),
    box(0, 23, 5, 2.4, 1.2, { c: .35 }), box(0, 23.2, 1.7, 1.2, 1.9, { z: 1.2, c: .62 }), box(0, 23.2, .8, .7, .8, { z: 3.1, c: .7, round: 1 }),
    ...row(5, i => [-8.6, 8.6].flatMap(x => [box(x, 14.6 + i * 2.1, 1, 1, 1.5, { c: .5 }), box(x, 14.6 + i * 2.1, .45, .45, .5, { z: 1.5, c: .62, round: 1 })])),
    ...[-1, 1].flatMap(s => [box(s * 26.2, -2, 3, 24, 4, { c: .45 }), box(s * 24.6, -2, .3, 24, .3, { z: 3.7, c: .3 }), box(s * 25, -2, 7, 25, .7, { z: 4, c: .15, walk: 1 }),
      ...row(6, i => box(s * 22.4, -13 + i * 4.4, .3, .3, 4, { c: .3 }))]),
    box(0, -2, 2.4, 2.4, .5, { z: .9, c: .2 }), box(0, -2, 1.8, 1.8, .9, { z: 1.5, c: .2, round: 1 }), box(0, -2, 2.6, 2.6, .8, { z: 2.6, c: .2, roof: 1 }),
    // the lane: shut houses
    ...row(9, i => { const h = 4.6 + (i * 7 % 4) * .5; return [box(-32 + i * 8, -39.5, 7.6, 8, h, { c: .38 + (i * 5 % 4) * .06 }), box(-32 + i * 8, -39.5, 8.4, 9, 1.8, { z: h, c: .15, roof: 1, walk: 1 }), box(-32 + i * 8, -35.45, 1.6, .15, 2.4, { c: .2 })]; }),
    ...[-30.5, 30.5].map(x => box(x, -31.7, .5, 7.4, 4.5, { c: .3 })),
  ],
};

const RED = '#8d5248', PALE = .86, TILE = .34;
export const THEN = {
  year: 490, start: { x: -11.5, y: 3.5, look: 2.3 },
  bounds: [-44, 44, -45, 28],
  boxes: [...shared, ...bellHouse(RED, TILE),
    // the covered walk all round
    ...wall(-28.3, 0, .5, 56, 4, PALE, TILE), ...wall(28.3, 0, .5, 56, 4, PALE, TILE), ...wall(0, 28, 57, .5, 4, PALE, TILE),
    ...wall(-17.5, -28, 21.5, .5, 4, PALE, TILE), ...wall(17.5, -28, 21.5, .5, 4, PALE, TILE),
    ...[-1, 1].flatMap(s => [...row(12, i => box(s * 24, -24.5 + i * 4.4, .3, .3, 3.4, { c: RED })), box(s * 26.1, 0, 5.4, 56, 1.1, { z: 3.5, c: TILE, walk: 1 })]),
    ...[-1, 1].flatMap(s => [...row(4, i => box(s * (9 + i * 4.4), -24, .3, .3, 3.4, { c: RED })), box(s * 16.6, -26, 18, 5, 1.1, { z: 3.5, c: TILE, walk: 1 })]),
    // gate of two floors
    ...[-6, -2.4, 2.4, 6].flatMap(x => [-29.5, -24.5].map(y => box(x, y, .5, .5, 4.4, { c: RED }))),
    box(0, -27, 16, 8.6, 1.6, { z: 4.4, c: TILE, roof: 1, walk: 1 }), box(0, -27, 9, 4, 2.4, { z: 5.4, c: PALE, walk: 1 }), box(0, -27, 14, 8, 2.4, { z: 7.8, c: TILE, roof: 1, walk: 1 }),
    // the Buddha hall
    ...hall(0, 19, 20, 12, 5.4, 2.6, 3.6, PALE, RED, TILE),
    ...[-1, 1].map(s => box(s * 8.6, 19, .7, .4, 1.7, { z: 8.6, c: .28, walk: 1 })),
    box(0, 22.8, 6, 3, 1, { c: .7 }), box(0, 22.9, 3.6, 2.2, .9, { z: 1, c: '#c9a24a', round: 1 }), box(0, 23, 2, 1.5, 1.7, { z: 1.8, c: '#c9a24a', round: 1 }), box(0, 23, .95, .9, 1.05, { z: 3.5, c: '#c9a24a', round: 1 }),
    // the pagoda, five floors
    ...row(5, i => { const w = 7 - i * .95, z = .9 + i * 4.1; return [box(0, -2, w, w, 3.1, { z, c: PALE, walk: i > 0 }),
      ...[-1, 1].flatMap(a => [-1, 1].map(b => box(a * w / 2, -2 + b * w / 2, .4, .4, 3.1, { z, c: RED, walk: 1 }))),
      box(0, -2, w + 3.2, w + 3.2, 1.3, { z: z + 3.1, c: TILE, roof: 1, walk: 1 })]; }),
    box(0, -2, .3, .3, 5, { z: 21.5, c: '#c9a24a', walk: 1 }), ...row(5, i => box(0, -2, 1.3 - i * .18, 1.3 - i * .18, .16, { z: 22.6 + i * .6, c: '#c9a24a', round: 1, walk: 1 })),
    box(-8, -14, 1.1, .7, .7, { c: '#7a6148' }), box(-8, -14, 1.2, .8, .12, { z: .7, c: '#6a523c' }),
    // the avenue: 15 m wide, between walled blocks with gates
    ...wall(-27, -46, 36, .8, 3.4, '#b39a7c', TILE), ...wall(27, -46, 36, .8, 3.4, '#b39a7c', TILE),
    ...[-7, 7].map(x => box(x, -46, 1.6, 1.6, 5, { c: '#b39a7c' })), box(0, -46, 19, 4, 1.8, { z: 5, c: TILE, roof: 1, walk: 1 }), box(0, -46.2, 12.6, .3, 5, { c: RED }),
    ...[-1, 1].flatMap(s => wall(s * 37, -28, 16.8, .8, 3.4, '#b39a7c', TILE)),
    ...row(10, i => box(-40.5 + i * 9, -43.6, .5, .5, 3, { c: '#6b5a48' })).concat(row(10, i => box(-40.5 + i * 9, -43.6, 3.4, 3.4, 3.6, { z: 2.6, c: '#7f8f63', round: 1, walk: 1 }))),
    // the ox cart
    box(16, -34, 2.4, 1.6, .3, { z: .8, c: '#7a6148' }), box(16, -34, 2.2, 1.6, 1.5, { z: 1.1, c: '#9a8468' }), box(16, -34, 3, 2, .3, { z: 2.6, c: .4 }), box(15.6, -34.9, 1.5, .2, 1.5, { c: '#5f4c39', round: 1 }), box(15.6, -33.1, 1.5, .2, 1.5, { c: '#5f4c39', round: 1 }),
    box(19, -34, 2, .9, 1, { z: .7, c: .5 }), box(20.2, -34, .7, .6, .7, { z: 1.2, c: .5 }), ...[[18.3, -34.3], [18.3, -33.7], [19.7, -34.3], [19.7, -33.7]].map(([x, y]) => box(x, y, .22, .22, .8, { c: .45 })),
    // far away: roofs and pagodas of a large city, not to be reached
    ...row(26, i => { const x = -130 + i * 10.4, y = -62 - (i * 37 % 60), w = 9 + i * 13 % 8; return [box(x, y, w, 7, 4, { c: PALE, walk: 1 }), box(x, y, w + 3, 10, 2.6, { z: 4, c: TILE, roof: 1, walk: 1 })]; }),
    ...[[-70, -95, 7], [48, -120, 9], [95, -60, 5], [-60, 80, 7], [40, 95, 5]].flatMap(([x, y, n]) => row(n, i => [box(x, y, 8 - i * .7, 8 - i * .7, 3.2, { z: i * 4.4, c: PALE, walk: 1 }), box(x, y, 11.5 - i * .7, 11.5 - i * .7, 1.3, { z: 3.2 + i * 4.4, c: TILE, roof: 1, walk: 1 })])),
  ],
};

// People of 490. way = points they walk between; without a second point they stand or sit.
const p = (kind, way, o = {}) => ({ kind, way, ...o });
export const PEOPLE = [
  p('monk', [[8, -11]], { id: 'novice', look: Math.PI, young: 1 }), p('monk', [[4.2, 17.6]], { id: 'keeper', look: Math.PI }),
  ...row(3, i => [-3.6, -1.8].map(x => p('monk', [[x, 15.6 + i * 1.6]], { sit: 1, look: 0 }))),
  p('monk', [[-20, -20], [-20, 17]]), p('monk', [[21, 14], [21, -19], [-19, -19]]), p('monk', [[-11, -8], [-11, 9], [11, 9]]),
  p('lady', [[-3, -40], [-3, -21], [-9, -9]]), p('gentleman', [[3, -20], [3, -42]]), p('lady', [[-40, -32.2], [40, -32.2]]), p('gentleman', [[38, -37], [-38, -37]]),
  p('porter', [[-42, -40], [42, -40]]), p('porter', [[42, -31], [-42, -31]]), p('porter', [[-30, -42], [25, -42]]), p('gentleman', [[-25, -36], [30, -36]]),
  p('lady', [[12, -41], [-32, -41]]), p('gentleman', [[-15, -31.5]], { look: 1.2, id: 'poet' }), p('gentleman', [[-13.4, -31]], { look: -1.8 }), p('lady', [[10, -36]], { look: 2.6, id: 'mother' }),
  p('porter', [[21.6, -34.6]], { look: -1.2, id: 'driver' }), p('porter', [[30, -39], [-12, -39]]), p('lady', [[5, 6], [17, 6], [17, -12]]),
];

export const solids = t => t.boxes.filter(b => !b.walk && b.z < 1.6);
export function free(t, x, y, r = .35) {
  const [a, b, c, d] = t.bounds;
  if (x < a + r || x > b - r || y < c + r || y > d - r) return false;
  t.solid ||= solids(t);
  return !t.solid.some(s => Math.abs(x - s.x) < s.w / 2 + r && Math.abs(y - s.y) < s.d / 2 + r);
}
