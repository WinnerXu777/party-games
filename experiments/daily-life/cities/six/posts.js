// Who stays where the work is, in the quarters round the old middle: [x, y, height, the way they look (degrees, 0 south, 90 east), what they do, who, more]. The others of the town come and go as they like (town.js).
// A place that is taken moves to the nearest free one; nobody stands on a road of the ox carts (ways.js).
import { WAYS } from './ways.js';
const { hypot, cos, sin, PI } = Math, W = 'worker', C = 'craft', R = 'rank', G = 'guard', M = 'monk', H = 'home', F = 'foreign', LIGHT = [6, 18.5], LATE = [8, 17];
const he = (group, hours = LIGHT, more = {}) => ({ group, hours, ...more }), she = (group, hours = LIGHT, more = {}) => ({ group, hours, woman: true, ...more }), watch = { group: G };
/** rows of people who sit before somebody and listen */
const rows = (x0, y0, nx, ny, dx, dy, turn, f) => Array.from({ length: nx * ny }, (_, i) => { const k = i % nx, j = Math.floor(i / nx); return [x0 + k * dx + (j % 2) * dx * .4, y0 + j * dy, 0, turn, ...f(i, j)]; });
export const STAY = [
  // the palace: the guard, people with letters for the two boxes, clerks with armfuls of paper
  [-3.3, 83.2, 0, 0, 'guard_stand', watch], [3.3, 83.2, 0, 0, 'guard_stand', watch], [-9, 83.4, 0, 0, 'guard_stand', watch], [9, 83.4, 0, 0, 'guard_stand', watch], [-9.2, 80.8, 0, 180, 'write', he(R, LATE, { age: 58 })], [-10.8, 79.4, 0, 120, 'stand_wait', he(H, LATE)], [-11.9, 79, 0, 110, 'stand_wait', she('old', LATE, { age: 67 })], [9.2, 80.8, 0, 180, 'write', he(H, LATE)], [11, 79.5, 0, 240, 'talk', he(R, LATE)], [11.9, 79.1, 0, 60, 'listen', he(W, LATE)],
  [-7, 94, 0, 90, 'talk', he(R, LATE)], [-5.9, 94.1, 0, 270, 'listen', he(R, LATE, { age: 61 })], [7.4, 93.4, 0, 200, 'read_aloud', he(R, LATE)], [-11.6, 92.6, 0, 30, 'sweep', he(H)],
  // Tongtai Temple in the ninth month: the great assembly, monks in front, everybody behind them, men and women, rich and poor
  ...rows(67, 92.4, 8, 2, 1.7, 1.5, 180, i => ['chant', he(M, [7, 18], { age: 22 + i * 3 % 45 })]), ...rows(65.4, 86.6, 10, 3, 1.7, 1.5, 180, i => [['kneel_pray', 'listen', 'chant', 'kneel_pray'][i % 4], { group: [H, R, W, 'old', H][i % 5], woman: i % 3 === 1, hours: [7.5, 17.5], age: 18 + i * 7 % 50 }]), [60, 90, 0, 120, 'hold_lantern', he(M, [17.5, 22])], [89, 96.6, 0, 200, 'beat_drum', he(M, [8, 16])],
  // the green brook: friends, wine cups on the water, a zither
  [87.4, 30, 0, 90, 'float_cups', he(R, LATE)], [87.5, 33, 0, 90, 'float_cups', he(R, LATE, { age: 55 })], [87.3, 36.4, 0, 90, 'write', he(R, LATE)], [86.6, 40, 0, 100, 'play_music', she(R, LATE)], [106, 22, 0, 270, 'sing', he(R, LATE)], [107, 26, 0, 260, 'toast', he(R, LATE)], [108.4, 17, 0, 200, 'sweep', he(W)],
  // the quay of the guests: envoys who look at the town, one who is being painted, chests that come ashore
  [70, -23.4, 0, 100, 'talk', he(F, LATE)], [71.2, -23.5, 0, 260, 'listen', he(R, LATE)], [80.4, -19.8, 0, 200, 'stand_wait', he(F, LATE)], [81.6, -19.9, 0, 200, 'stand_wait', he(F, LATE)], [75.6, -19.6, 0, 90, 'paint', he(R, LATE)], [106, -23.4, 0, 0, 'load_unload', he(W)], [108.6, -23.4, 0, 20, 'load_unload', he(W)], [112, -23.3, 0, 180, 'count', he(R)], [87.4, -24, 0, 300, 'guard_stand', watch],
  // the canal: sacks from the barges to the granaries, a clerk who counts them, somebody at the rope
  [-83.6, 11, 0, 90, 'load_unload', he(W)], [-83.7, 24, 0, 90, 'load_unload', he(W)], [-84.2, 14.6, 0, 90, 'weigh', he(C)], [-84.3, 27.4, 0, 80, 'count', he(R)], [-95.2, 8, 0, 90, 'load_unload', he(W)], [-95.6, 20, 0, 60, 'load_unload', he(W)], [-95.4, 33, 0, 80, 'haul_stone', he(W)], [-95.4, 35, 0, 80, 'haul_stone', he(W)], [-84.5, 36.8, 0, 90, 'sit_ground', he('old')], [-84.4, 4, 0, 90, 'fish_rod', he('old', LIGHT, { age: 70 })],
  // the mint: bellows, moulds, iron
  [-108, 68, 0, 180, 'bellows', he(W)], [-104, 68, 0, 180, 'bellows', he(W)], [-101.6, 69, 0, 200, 'pour_bronze', he(C)], [-107.6, 94.6, 0, 90, 'mould_clay', he(C)], [-106, 96, 0, 270, 'mould_clay', he(C)], [-103, 100, 0, 180, 'hammer_forge', he(C)], [-101, 94, 0, 0, 'count', he(R)], [-110.4, 103.4, 0, 90, 'guard_stand', watch],
  // the drying field of the paper makers
  [-62, 84, 0, 90, 'sweep', he(C)], [-61.4, 88, 0, 270, 'dye_stir', he(C)], [-62.4, 93, 0, 90, 'carry_arms', she(C), 1], [-60.6, 97, 0, 180, 'make_paper', she(C)],
  // the people of the shells
  [-112, -17, .8, 0, 'haul_net', he(W)], [-106, -17, .8, 180, 'cast_net', he(W)], [-99, -17.3, .8, 20, 'carve', she(W)], [-97.8, -17.2, .8, 340, 'carve', she('old')], [-75, -20.6, 0, 0, 'carve', she(W)], [-73.4, -20.8, 0, 10, 'carve', he(W)], [-71, -21.6, 0, 300, 'child_squat_play', he('child', LIGHT, { age: 8 })], [-70, -21.9, 0, 120, 'child_squat_play', she('child', LIGHT, { age: 7 })],
  // dealers in horses and oxen: the price is told with the fingers inside the sleeve
  [-88.4, -47.2, 0, 90, 'haggle', he(H)], [-87.2, -47.2, 0, 270, 'talk', he(C)], [-83.4, -46.8, 0, 200, 'watch', he(R)], [-92.4, -47.6, 0, 120, 'feel_pulse', he(C)], [-99.6, -49.6, 0, 20, 'watch', he('child', LIGHT, { age: 10 })], [-101.4, -51, 0, 90, 'call_wares', he(W)],
  // dyers and fullers
  [71, -49, 0, 90, 'dye_stir', he(C)], [74.6, -49, 0, 270, 'dye_stir', she(C)], [69, -53, 0, 0, 'wash_clothes', she(W)], [72.8, -53, 0, 0, 'wash_clothes', she(W)], [97, -48.7, 0, 90, 'dye_stir', he(C)], [102, -48.8, 0, 0, 'pound_grain', he(W)], [103.4, -49, 0, 0, 'pound_grain', he(W)],
  // up the hill of Changgan
  [-36.4, -70, 1, 60, 'sit_ground', he('old')], [-33.6, -82.4, 2.6, 270, 'carve', he(C)], [-36.4, -84.6, 2.6, 90, 'play_music', he('old')], [-36.2, -102.2, 5.2, 180, 'kneel_pray', she('old')], [-34.4, -102, 5.2, 180, 'kneel_pray', he(H)], [-33.2, -101.6, 5.2, 180, 'offer_incense', she(H)],
  // before the National Gate: the guard, the passes, those who wait with their bundles
  [-3, -96.4, 0, 0, 'guard_stand', watch], [3, -96.4, 0, 0, 'guard_stand', watch], [-3, -99.6, 0, 0, 'guard_stand', watch], [3, -99.6, 0, 0, 'guard_stand', watch], [-2.2, -101.6, 0, 90, 'check_pass', { group: G }], [-1, -101.7, 0, 270, 'stand_wait', he(H)], [-.8, -103.2, 0, 180, 'stand_wait', she(H)], [.2, -104.3, 0, 180, 'stand_wait', he(W)], [8.4, -80, 0, 270, 'sit_ground', he(W)], [-8.2, -74, 0, 90, 'sit_ground', he(H)],
  // the lane of the black coats: nothing loud
  [37, -90.9, 0, 180, 'board_game', he(R, LATE)], [33.4, -82, 0, 90, 'read_aloud', he(R, LATE)], [32, -80.6, 0, 160, 'play_music', she(R, LATE)], [54, -90.7, 0, 180, 'sweep', he(H)], [29.6, -90.9, 0, 160, 'kick_ball', he('child', LATE, { age: 9 })], [31.2, -90.8, 0, 200, 'kick_ball', he('child', LATE, { age: 11 })],
  // rice in autumn
  [89.6, -84, -.1, 90, 'reap', he(W)], [90.4, -81.6, -.1, 90, 'reap', she(W)], [90, -78.8, -.1, 90, 'reap', he(W)], [97, -76, -.1, 270, 'reap', he(W)], [96.2, -78.4, -.1, 270, 'reap', she(W)], [99.6, -96.8, 0, 0, 'thresh', he(W)], [101, -98.6, 0, 90, 'winnow', she(W)], [96.6, -99, 0, 180, 'draw_water', she(H)],
  // the spirit road and the yard where its beasts are cut
  [-76.4, -73, 0, 60, 'carve', he(C)], [-73, -74.8, 0, 300, 'hammer_forge', he(C)], [-71.6, -72, 0, 200, 'carve', he(C)], [-84, -86.7, 0, 180, 'sweep', he('old')], [-92, -87.6, 0, 270, 'bow_deep', he(R, LATE)]
];
const SEG = Object.values(WAYS).flatMap(w => w.slice(1).map((b, i) => [w[i][0], w[i][1], b[0], b[1]])), road = (x, y) => { let d = 9; for (const [a, b, c, e] of SEG) { const u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, hypot(x - a - u * t, y - b - v * t)); } return d; };
/** puts them there; gives back those for whom there was no room */
export function stay(put, { ground, free }) {
  const none = [], taken = [];
  for (const [x, y, z, a, act, who, still] of STAY) { let at = null; for (let r = 0; r < 2.2 && !at; r += .25) for (let k = 0; k < (r ? 12 : 1); k++) { const X = x + r * cos(k * PI / 6), Y = y + r * sin(k * PI / 6), g = ground(X, Y, z + .5); if (Math.abs(g - z) < .6 && free(X, Y, g) && road(X, Y) > 1.55 && !taken.some(q => hypot(q[0] - X, q[1] - Y) < .8)) { at = [X, Y, g]; break; } }
    if (!at) { none.push(`${act} ${x} ${y}`); continue; } taken.push(at); put({ x: at[0], y: at[1], z: at[2], turn: a * PI / 180, act, ...who, ...(still ? { still: true } : {}) }); }
  return none;
}
