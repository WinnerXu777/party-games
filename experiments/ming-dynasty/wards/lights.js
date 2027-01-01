// The lights of the new streets at night, each street its own: paper lanterns on iron arms, palace lanterns along the long walls, baskets of fire where people work, bamboo poles by the river, stone lanterns on the steps.
import { put, bar, rope, turned, stop, lamp, smoke } from '../kit.js';
import * as P from '../parts.js'; import { C } from '../parts.js';
const face = (nx, ny) => Math.atan2(nx, -ny); // the turn that looks along n
/** a lantern on an iron arm in a wall; x, y on the wall, n looks away from it */
function arm([x, y, z, nx, ny], make, h = 2.95, out = 0.62) { put([x, y, z], { turn: face(nx, ny) }, () => { bar('dark', [0, 0.04, h], [0, -out - 0.06, h], 0.03, 0.03, {}); bar('dark', [0, 0.03, h - 0.42], [0, -out * 0.72, h - 0.02], 0.022, 0.022, {}); make(0, -out, h); }); }
const paper = (tint, r = 0.2, power = 0.95) => (x, y, z) => P.lantern(x, y, z, r, { tint, power, reach: 6.5 }), palace = (x, y, z) => P.palaceLantern(x, y, z, 0.8, { power: 1.25, reach: 7 });
/** an iron basket of burning pine on three legs */
export function fire(x, y, s = 1, z = 0) { put([x, y, z], { scale: s }, () => { for (let i = 0; i < 3; i++) { const g = i * 2.094 + 0.4; bar('dark', [Math.cos(g) * 0.36, Math.sin(g) * 0.36, 0], [Math.cos(g) * 0.1, Math.sin(g) * 0.1, 1.05], 0.035, 0.035, {}); } turned('dark', 0, 0, 0.95, [[0.12, 0], [0.24, 0.12], [0.28, 0.26]], { sides: 9, both: true }); turned('bark', 0, 0, 1.1, [[0.25, 0], [0.16, 0.1], [0, 0.13]], { sides: 7, tint: [0.1, 0.075, 0.06] }); turned('torch', 0, 0, 1.14, [[0.2, 0], [0.17, 0.12], [0.09, 0.3], [0, 0.44]], { sides: 7 }); lamp(0, 0, 1.55, { tint: [1, 0.42, 0.12], power: 1.5, reach: 8.5, halo: 1.3 }); stop(-0.3, 0.3, -0.3, 0.3); }); }
/** a bamboo pole with a lantern at its bent end */
export function pole(x, y, turn, tint, h = 3.1) { put([x, y, 0], { turn }, () => { rope('timber', [[0, 0, 0], [0.02, -0.03, h * 0.6], [0, -0.3, h * 0.95], [0, -0.75, h]], t => 0.036 - t * 0.02, { sides: 6, tint: [0.42, 0.44, 0.2] }); P.lantern(0, -0.74, h, 0.21, { tint, power: 1, reach: 7.5 }); stop(-0.1, 0.1, -0.1, 0.1); }); }
const WHITE = [0.95, 0.82, 0.58], YELLOW = [1, 0.62, 0.16], RED = [1, 0.13, 0.04], BLUSH = [1, 0.4, 0.2];
export function lights() {
  for (const a of [[-137.25, 6, 0, 1, 0], [-132.05, 46, 0.18, 1, 0], [-133.3, 69, 0.18, -1, 0], [-133.15, 80, 0.18, -1, 0]]) arm(a, paper(YELLOW, 0.19)); // weavers
  for (const a of [[-94, 51.05, 0, 0, 1], [-78.5, 52.85, 0, 0, 1], [-65.5, 61.3, 0, 0, -1], [-52.5, 61.1, 0, 0, -1], [-39.5, 61.3, 0, 0, -1], [79.8, 10.5, 0, -1, 0], [69.2, 23.5, 0, 1, 0], [79.8, 36.5, 0, -1, 0], [69.2, 49.5, 0, 1, 0]]) arm(a, palace, 3.05, 0.7); // mosque, marquis
  for (const a of [[-98.95, 8.5, 0.18, -1, 0], [-99.1, 34, 0.18, -1, 0], [22, 1.5, 0, 0, -1], [52, -7.8, 0, 0, 1], [67, -7.8, 0, 0, 1]]) arm(a, paper(WHITE, 0.22)); // dyers, quiet houses under the wall
  for (const a of [[19.5, -61.45, 0.18, 0, 1], [32.5, -61.05, 0.18, 0, 1], [52, -61.55, 0.18, 0, 1], [66.5, -61.05, 0.18, 0, 1]]) arm(a, paper(RED, 0.2)); for (const a of [[-19, -61.5, 0.18, 0, 1], [-34, -61.55, 0.18, 0, 1], [-51.5, -61.7, 0, 0, 1]]) arm(a, paper(BLUSH, 0.17)); // the two halves of the south bank
  for (const a of [[-76.55, 5.5, 0.18, -1, 0], [-76.55, 15, 0.18, -1, 0]]) arm(a, paper(WHITE, 0.18), 2.7, 0.45); // umbrella lane
  for (const [x, y] of [[-27, -7.2], [-59.4, -7.2], [124.9, 8.2], [124.9, 41.4], [-5.4, -84.6], [9.6, -98], [-9.6, -113], [6.6, -125], [-105, -64.4], [-105, -84], [89, 8.6], [118, 8.6], [-102, 110]]) fire(x, y); // food under the wall, smiths, market, shipyard, drill ground, granary
  for (const [x, y, t] of [[84, -59.4, 0], [97, -59.4, 0], [110, -59.4, 0], [123, -59.4, 0], [137, -59.4, 0]]) pole(x, y, t + Math.PI, BLUSH); for (const [x, y, t] of [[-131.7, 30.4, Math.PI / 2], [62.4, 83, 1.57], [71, 99.4, 0], [95, 95.6, 0]]) pole(x, y, t, YELLOW, 2.7); // plank lane, gardens
  for (const [x, y, z] of [[-85.9, 61.6, 0], [-78.5, 61.4, 0], [-85.6, 77.6, 1.38], [-78.6, 74.6, 1.28], [-85.6, 89.4, 2.58], [-78.6, 86.6, 2.58]]) { P.stoneLantern(x, y, z, 1.05); lamp(x, y, z + 1.5, { tint: [1, 0.55, 0.24], power: 1, reach: 7.5, halo: 0.6 }); stop(x - 0.3, x + 0.3, y - 0.3, y + 0.3, z - 0.5, z + 1.8); } // the steps
}
