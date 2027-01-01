// The river town of Wu and Yue, about 500 BCE: everything together. Metres; x east, y north.
// The plan and its tools are in plan.js; every quarter has its own file in districts/. The order here is the order in which they are made. How to add a street: STREETS.md.
import { C, U, abs, beast, cos, folk, hypot, rnd, sin } from './kit.js'; import * as P from './plants.js';
import { DISTRICTS, EDGE, FIELDS, HERDS, PATHS, PIECES, PLACES, STANDS, TOWN, WATERS, clear, cover, district, feet, high, land, near, piece } from './plan.js';
import './districts/king.js'; import './districts/walls.js'; import './districts/market.js'; import './districts/west.js'; import './districts/east.js'; import './districts/north.js'; import './districts/south.js'; import './districts/faces.js';
export { DISTRICTS, EDGE, OPEN, PATHS, PIECES, PLACES, TOWN, WATERS, feet, high } from './plan.js';

PLACES.push({ name: 'From above', at: [-96, -78, 46], yaw: .62, pitch: -.42, hint: 'The whole town. W, A, S, D to fly' });
// ---- grass, reeds on the banks. One piece for every 16 metres
const SOFT = WATERS.filter(w => (w[5] ?? .3) > .5), soft = (x, y) => abs(y + 33) < 11 || SOFT.some(w => x > w[0] - 2 && x < w[2] + 2 && y > w[1] - 2 && y < w[3] + 2), inTerrace = (x, y) => x > -13.3 && x < 7.6 && y > 2 && y < 30.6;
const field = (x, y) => FIELDS.some(f => x > f[0] - 1 && x < f[2] + 1 && y > f[1] - 1 && y < f[3] + 1), STEP = 16;
for (let gx = EDGE[0] + 4; gx < EDGE[2] - 4; gx += STEP) for (let gy = EDGE[1]; gy < EDGE[3] - 4; gy += STEP) piece('green', gx + 8, gy + 8, 11, () => { for (let i = 0; i < 230; i++) { const x = gx + U(0, STEP), y = gy + U(0, STEP), z = high(x, y); if (z < -.12) { if (z > -.95 && soft(x, y) && rnd() < (abs(y + 33) < 11 ? .5 : .16) && !(x > 7 && x < 17 && y > -20 && y < 17) && !(abs(x + 2) < 4 && abs(y + 33) < 13) && !field(x, y) && !near(x, y) && !PLACES.some(p => hypot(p.at[0] - x, p.at[1] - y) < 5)) P.reeds(x, y, z, U(.7, 1.1)); } else if (clear(x, y, .1) && !inTerrace(x, y) && !near(x, y) && cover(x, y)[0] > .4) P.tuft(x, y, z, U(.7, 1.5)); } });
// ---- the ground in tiles, so that what is out of sight is not drawn; hills and woods far away
const T = 33; for (let x = EDGE[0]; x < EDGE[2]; x += T) for (let y = EDGE[1]; y < EDGE[3]; y += 36) piece('land', x + T / 2, y + 18, 400, () => land(x, y, x + T, y + 36, .75));
piece('land', 0, 0, 400, () => { const [a, b, c, d] = EDGE; for (const q of [[a - 168, b, a, d], [c, b, c + 168, d], [a - 168, d, c + 168, d + 168], [a - 168, b - 160, c + 168, b]]) land(...q, 8); });
piece('woods', 0, 0, 400, () => { for (let i = 0; i < 1500; i++) { const a = U(0, 6.2832), q = Math.sqrt(U(0, 1)), x = cos(a) * (150 + q * 120), y = 28 + sin(a) * (118 + q * 120), z = high(x, y); if (z < .3 || (x > EDGE[0] - 3 && x < EDGE[2] + 3 && y > EDGE[1] - 3 && y < EDGE[3] + 3)) continue; P.farTree(x, y, z - .2, U(1.2, 2.1)); } });
// ---- people and animals; where they go is written in the districts, how they look is in folk.js
piece('people', 0, 0, 400, () => { for (const [x, y, a, who, does] of STANDS) { const z = feet(x, y); folk(x, y, z === null ? (y < -53 ? -.56 : .92) : z, a, who, does); }
  for (const [k, x, y, n, r] of HERDS) for (let i = 0; i < n; i++) beast(x + U(-r, r) * .6, y + U(-r, r) * .6, k === 'duck' ? -.42 : feet(x, y) ?? -.56, U(0, 6.3), k, { roam: r }); });
void C; void DISTRICTS; void PATHS; void TOWN; void PIECES; void district;
/** what lies in the five chests */
export const CHESTS = {
  token: ['A bronze token of command', 'Two halves of cast bronze. Only when both halves meet may the guards lead out the army.'], jade: ['Rings of jade and a belt hook', 'Gifts for a prince: pale jade cut with sand and string, and a hook of gilded bronze.'], silk: ['Three rolls of silk', 'Red, blue and yellow, with small rhombs woven in.'], signs: ['Turtle shells with cracks', 'The diviner burns a small pit in the shell, and reads the crack that opens.'], sword: ['A sword of Yue', 'Dark rhombs run over the blade and the edge is still sharp. Such swords were wrapped and kept like jade.'],
};
