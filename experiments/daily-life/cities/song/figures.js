// More figures and the things in people's hands, made from the parts of the Song city's own people.
// They stand in until the new people and their movements are ready; crowd.js only knows their names.
import { skin, tube, disc, block, rope, within, put, beam, fine, span } from './kit.js';
import { T } from './parts.js';
import { FIGURES, TALL, ball, n, cloth, robe, strip, crossed, round, belt, legs, feet, arm, arms, head, lady, seated, HANG, WORK, FOLD } from './people.js';
const { sin, cos, PI } = Math, TAU = PI * 2, BODY = 0.1, HOLD = 0.3;                   // HOLD: moves with the arms, all of it
const child = s => { const P = cloth('short', 0.7); robe(P); round(P); belt(P, 0.585); legs(0.2, 0.9); arms(HANG, HANG, { wide: 0.02 }); within([0, 0, -0.42], () => head({ hair: s, size: 1 }), 0, [1.48, 1.42, 1.30]); };

export const MORE = {
  /** a working man with both hands on his work */
  busy() { const P = cloth('short', 0.8); robe(P); crossed(P); belt(P, 0.585); legs(0, '#77694f'); arms(WORK, WORK, { bare: true, wide: 0, open: 0.052 }); head({ hat: 'wrap', beard: 0.02 }); },
  bare() { const P = cloth('short', 0.8); robe(P); crossed(P); belt(P, 0.585); legs(0, '#6f6654'); arms(HANG, HANG, { bare: true, wide: 0, open: 0.052 }); head({ beard: 0.03 }); },
  straw() { const P = cloth('short', 0.8); robe(P); crossed(P); belt(P, 0.585); legs(0, '#7a6d55'); arms(WORK, WORK, { bare: true, wide: 0, open: 0.052 }); head({ hat: 'straw' }); },
  /** women at work and on their way, hands free */
  maid() { lady(WORK, WORK, 0.03, false); head({ hair: 'low', lady: true }); },
  goodwife() { lady(HANG, HANG, 0.05, false); head({ hair: 'low', lady: true }); },
  elder() { const P = cloth('long', 0.9); robe(P); crossed(P); belt(P, 0.5); feet(-0.03); arm(-1, ...HANG, { wide: 0.12 }); arm(1, ...WORK, { wide: 0.12, still: true }); head({ hat: 'wrap', beard: 0.15, grey: true }); tube('wood', [0.14, -0.33, 0], [0.13, -0.31, 1.12], 0.014, { tint: T.woodDark, sides: 6, wind: BODY }); },
  granny() { lady(HANG, WORK, 0.05, false); head({ hair: 'low', lady: true, grey: true }); },
  guard() { const P = cloth('short', 0.7); robe(P); round(P); belt(P, 0.585, '#33291f', 0); legs(0, '#3c3a38'); arm(-1, ...HANG, { wide: 0.02 }); arm(1, [0.25, -0.03, 1.10], [0.21, -0.24, 1.12], { wide: 0.02, still: true }); head({ hat: 'futou', beard: 0.03 }); if (fine) skin('linen', (a, b) => P(0.10 + 0.38 * a, b, 0.013), n(10, 5, 2), n(28, 14, 6), { wind: BODY, glow: 0, tint: '#5d5148', gloss: 0.35 }); tube('wood', [0.225, -0.29, 0], [0.225, -0.29, 2.05], 0.015, { tint: '#5a3a28', sides: 6, wind: BODY }); tube('clay', [0.225, -0.29, 2.05], [0.225, -0.29, 2.32], 0.026, { r1: 0.003, tint: '#aeb2b4', gloss: 0.95, sides: 4, wind: BODY }); },
  girl() { child('two'); }, boy() { child('knot'); },
  sitMaid() { const Q = cloth('sit', 1.0); robe(Q, { dye: 0.2 }); const P = cloth('sit', 0.5, 0.012); robe(P, { a0: 0.02, a1: 0.42 }); crossed(P); belt(P, 0.40); feet(-0.46, '#8a4a44'); seated(() => { arms(WORK, WORK, { wide: 0.04 }); head({ hair: 'low', lady: true }); }); },
  sitBusy() { const P = cloth('sit', 0.6); robe(P); crossed(P); belt(P, 0.40); feet(-0.47); seated(() => { arms(WORK, WORK, { wide: 0.04 }); head({ hat: 'wrap', beard: 0.03 }); }); }
};
export const SIZE = { ...TALL, maid: 0.95, goodwife: 0.95, granny: 0.92, elder: 0.97, girl: 0.66, boy: 0.66, sitMaid: 0.95 };

const pole = (a, b, r = 0.014, o = {}) => tube('wood', a, b, r, { tint: T.straw, sides: 6, rows: 3, wind: HOLD, ...o }), iron = (at, size, o = {}) => block('clay', at, size, { tint: '#4a4d50', gloss: 0.7, wind: HOLD, r: 0.004, ...o });
/** what is in the hands, in the measures of the person who holds it. `sit`: made for a seated person */
export const TOOLS = {
  broom() { pole([0.10, -0.24, 1.22], [0.05, -0.62, 0.32]); tube('mat', [0.05, -0.62, 0.34], [0.03, -0.74, 0.02], 0.035, { r1: 0.10, sides: 8, tint: '#b29a5c', wind: HOLD }); },
  hoe() { pole([0.10, -0.12, 0.92], [0.0, -1.25, 1.02]); iron([0, -1.25, 0.93], [0.13, 0.015, 0.2]); },
  axe() { pole([0.10, -0.2, 0.98], [0.02, -0.92, 1.0]); iron([0.02, -0.88, 0.95], [0.02, 0.09, 0.2]); },
  hammer() { pole([0.14, -0.22, 0.98], [0.10, -0.62, 1.0], 0.012); iron([0.10, -0.62, 1.0], [0.07, 0.08, 0.14]); },
  pestle() { pole([0.02, -0.34, 1.45], [0.02, -0.40, 0.42], 0.022); tube('wood', [0.02, -0.40, 0.42], [0.02, -0.41, 0.16], 0.075, { tint: T.woodDark, sides: 10, wind: HOLD }); },
  rod() { pole([0.12, -0.2, 0.98], [0.02, -3.0, 2.1], 0.012, { r1: 0.004 }); rope('linen', [[0.02, -3.0, 2.1], [0.02, -3.05, 0.8], [0.02, -3.08, -1.2]], 0.0035, { sides: 3, tint: '#d8d2c0', wind: HOLD }); },
  net() { rope('linen', [[0.1, -0.3, 1.0], [0.05, -0.8, 0.7], [0.02, -1.5, -0.5]], 0.01, { sides: 4, tint: T.hemp, wind: HOLD }); skin('mat', (a, b) => { const w = b * TAU, r = 0.05 + 0.5 * a; return [0.02 + r * cos(w), -1.3 + r * 0.6 * sin(w), 0.2 - 1.0 * a]; }, 5, 12, { both: true, tint: '#8c8468', wind: HOLD }); },
  ladle() { pole([0.14, -0.27, 1.0], [0.04, -0.62, 0.86], 0.011); disc('wood', [0.04, -0.63, 0.86], [0, 0, 1], 0.055, 10, { tint: T.wood, wind: HOLD, both: true }); },
  book() { for (const s of [-1, 1]) skin('linen', (a, b) => [s * (0.005 + 0.12 * a), -0.335 - 0.07 * b, 1.0 + 0.16 * b + 0.015 * sin(a * PI)], 3, 2, { both: true, tint: '#e6dcc0', wind: HOLD }); },
  gong() { rope('linen', [[-0.14, -0.31, 1.02], [-0.14, -0.36, 0.92]], 0.006, { sides: 4, tint: T.red, wind: BODY }); disc('clay', [-0.14, -0.36, 0.77], [0, -1, 0], 0.17, 20, { tint: T.gold, gloss: 0.95, wind: BODY, both: true }); pole([0.14, -0.28, 1.0], [0.02, -0.46, 0.86], 0.012); ball([0.02, -0.46, 0.86], [0.035, 0.035, 0.035], { tint: T.red, wind: HOLD }, 6, 8); },
  basket() { within([0, -0.36, 0.84], () => put('basketPear', [0, 0, 0], { size: 0.62 })); }, tray() { block('wood', [0, -0.43, 1.0], [0.5, 0.34, 0.025], { tint: T.red, wind: HOLD }); for (const [x, y] of [[-0.14, -0.40], [0.14, -0.46], [0.02, -0.36]]) put('bowl', [x, y, 1.01], { size: 0.85 }); },
  goods() { block('linen', [0, -0.42, 1.05], [0.36, 0.26, 0.2], { tint: '#8c6f4a', wind: HOLD, r: 0.03 }); if (fine) rope('linen', [[-0.18, -0.42, 1.16], [0, -0.42, 1.165], [0.18, -0.42, 1.16]], 0.008, { sides: 4, tint: T.red, wind: HOLD }); },
  sack() { within([0, 0.24, 1.0], () => put('sack', [0, 0, 0], { size: 0.85 })); }, crate() { within([0, -0.5, 0.78], () => put('crate', [0, 0, 0], { size: 0.62 })); },
  bowl() { put('bowl', [0.10, -0.34, 1.0], { size: 0.85 }); }, sitBowl() { put('bowl', [0.10, -0.34, 0.64], { size: 0.85 }); }, sitBook() { within([0, 0, -0.36], TOOLS.book); }, sitSew() { skin('linen', (a, b) => [0.42 * (a - 0.5), -0.2 - 0.32 * b, 0.62 + 0.03 * sin(a * 9 + b * 4) - 0.25 * Math.max(0, b - 0.6)], 6, 6, { both: true, glow: 0.2, tint: 1, wind: BODY }); },
  lute() { within([-0.02, -0.26, 0.72], () => { ball([0, 0, 0], [0.12, 0.045, 0.17], { mat: 'wood', tint: T.wood, wind: BODY }); beam('wood', [0, 0, 0.1], [0.04, 0, 0.62], 0.04, 0.03, { tint: T.woodDark, wind: BODY }); }, 0, 1, [0, 0.5, 0]); },
  flute() { tube('wood', [-0.06, -0.19, 1.46], [0.42, -0.22, 1.42], 0.012, { tint: T.straw, sides: 6, wind: BODY }); },
  incense() { for (const x of [0.02, 0.05, -0.01]) pole([x, -0.33, 0.98], [x * 1.6, -0.40, 1.28], 0.003, { tint: '#a5402c' }); },
  barrow() { within([0, -1.45, 0], () => { put('barrow', [0, 0, 0]); for (const [x, y] of [[-0.12, -0.1], [0.14, 0.35]]) put('sack', [x, y, 0.66], { size: 0.8 }); }); },
  stick() { pole([0.12, -0.24, 1.0], [0.05, -0.5, 1.1], 0.012); }, balls() { for (let i = 0; i < 3; i++) ball([0.16 * cos(i * 2.1), -0.36, 1.45 + 0.22 * sin(i * 2.1)], [0.04, 0.04, 0.04], { tint: ['#c23b2a', '#d9b23c', '#3d7a8c'][i], wind: BODY }, 6, 8); },
  kite() { rope('linen', [[0.12, -0.3, 1.0], [0.6, -3, 5], [1.2, -8, 13]], 0.004, { sides: 3, tint: '#d8d2c0', wind: BODY }); skin('linen', (a, b) => [1.2 + (a - 0.5) * 1.1 * (1 - Math.abs(2 * b - 1) * 0.8), -8, 12.7 + b * 1.1], 3, 4, { both: true, tint: '#c8452f', wind: BODY }); for (const s of [-1, 1]) rope('linen', [[1.2 + s * 0.1, -8, 12.8], [1.25 + s * 0.2, -7.8, 12], [1.1 + s * 0.25, -7.9, 11.2]], 0.03, { sides: 4, tint: '#e0b64a', wind: BODY }); },
  ball() { ball([0.2, -0.55, 0.12], [0.11, 0.11, 0.11], { tint: '#8a5a34', wind: BODY }, 8, 10); }, tops() { for (const [x, y, c] of [[-0.1, -0.5, '#c23b2a'], [0.14, -0.42, '#d9b23c'], [0.02, -0.62, '#3d7a8c']]) ball([x, y, 0.42], [0.035, 0.035, 0.045], { tint: c, wind: BODY }, 5, 7); },
  wash() { put('basket', [0.38, -0.3, 0.36], { size: 0.7 }); skin('linen', (a, b) => [0.4 * (a - 0.5), -0.45 - 0.4 * b, 0.42 + 0.03 * sin(a * 9 + b * 5)], 6, 5, { both: true, glow: 0.2, tint: 1, wind: BODY }); },
  quilt() { skin('linen', (a, b) => { const x = (b - 0.5), h = 0.17 * Math.sqrt(Math.max(0, 1 - (2 * x) ** 4)); return [x * 0.62, -h - 0.012 * sin(a * 17 + b * 6), 0.02 + 1.2 * a]; }, n(14, 6, 2), n(14, 8, 4), { both: true, glow: 0.2, tint: 1, wind: BODY }); }
};
/** lanterns shine, so they are drawn like the lamps of the houses */
export const SHINE = { lantern() { put('lantern', [0.14, -0.62, 0.86], { size: 0.6 }); beam('wood', [0.14, -0.26, 1.0], [0.14, -0.64, 1.1], 0.014, 0.014, { tint: T.wood }); } };
export { FIGURES };

// ---- people who move with the recordings (../../rig.js, ../../moves.js). They stand with hanging arms; [lengths of the body, figure]
const short = (hat, o = {}) => () => { const P = cloth('short', 0.8); robe(P); crossed(P); belt(P, 0.585); legs(0, o.legs || '#77694f'); arms(HANG, HANG, { bare: true, wide: 0, open: 0.052 }); head({ hat, ...o }); };
const long = (o = {}) => () => { const P = cloth('long', o.folds || 0.8); robe(P); o.round ? round(P) : crossed(P); belt(P, 0.5, ...(o.belt || [])); if (o.shawl) strip(P, t => [0.05 + 0.44 * t, 0.62 - 0.44 * t], 0.13, { tint: 0.8, off: 0.017 }); feet(-0.03, o.shoes); arms(HANG, HANG, { wide: o.wide ?? 0.05, open: o.wide > 0.1 ? 0.055 : 0.045 }); head(o); };
const her = (o, wide = 0.05) => () => { lady(HANG, HANG, wide, false); head({ lady: true, ...o }); };
export const FOLK = {
  worker: ['M', short('wrap')], bare: ['M', short(null, { beard: 0.03, legs: '#6f6654' })], straw: ['M', short('straw', { legs: '#7a6d55' })], busy: ['M', short('wrap', { beard: 0.04, legs: '#5d5a4c' })],
  townsman: ['M', long({ round: true, belt: ['#33291f', 0], hat: 'futou', beard: 0.02 })], keeper: ['M', long({ hat: 'wrap', beard: 0.03 })], scholar: ['M', long({ wide: 0.11, folds: 1.1, hat: 'tall', beard: 0.09 })], elder: ['M', long({ wide: 0.07, hat: 'wrap', beard: 0.15, grey: true })], monk: ['M', long({ wide: 0.10, folds: 1, shawl: true, hair: 'none', shoes: '#7b6a4e' })],
  guard: ['M', () => { const P = cloth('short', 0.7); robe(P); round(P); belt(P, 0.585, '#33291f', 0); legs(0, '#3c3a38'); arms(HANG, HANG, { wide: 0.02 }); head({ hat: 'futou', beard: 0.03 }); if (fine) skin('linen', (a, b) => P(0.10 + 0.38 * a, b, 0.013), n(10, 5, 2), n(28, 14, 6), { wind: BODY, glow: 0, tint: '#5d5148', gloss: 0.35 }); }],
  goodwife: ['F', her({ hair: 'low' })], maid: ['F', her({ hair: 'two' }, 0.03)], lady: ['F', her({ hair: 'high' }, 0.08)], granny: ['F', her({ hair: 'low', grey: true })], boy: ['M', () => child('knot')], girl: ['F', () => child('two')]
};
// what they hold, in the space of the hand: z runs along the handle towards the head of the tool. Metres of the skeleton
const stick = (a, b, r = 0.014, o = {}) => tube('wood', [0, 0, a], [0, 0, b], r, { tint: T.straw, sides: 7, ...o }), metal = (at, size, o = {}) => block('clay', at, size, { tint: '#4a4d50', gloss: 0.7, r: 0.004, ...o }), dish = (r, h, tint) => { skin('clay', (a, b) => { const w = b * TAU, q = r * (0.42 + 0.58 * sin(a * 1.57)); return [q * cos(w), q * sin(w), h * a - h]; }, n(6, 3, 2), n(18, 10, 6), { both: true, tint, gloss: 0.8 }); };
export const HANDS = {
  broom() { stick(-0.6, 0.6); tube('mat', [0, 0, 0.5], [0, 0, 0.96], 0.035, { r1: 0.10, sides: 8, tint: '#b29a5c' }); }, axe() { stick(-0.34, 0.56, 0.016); metal([0, -0.05, 0.5], [0.03, 0.17, 0.09]); }, hoe() { stick(-0.62, 0.76, 0.016); metal([0, -0.1, 0.72], [0.15, 0.2, 0.012]); },
  hammer() { stick(-0.12, 0.33); metal([0, 0, 0.3], [0.06, 0.14, 0.06]); }, tongs() { for (const s of [-1, 1]) tube('clay', [s * 0.012, 0, -0.1], [s * 0.012, 0, 0.33], 0.007, { tint: '#4a4d50', gloss: 0.7, sides: 5 }); block('clay', [0, 0, 0.37], [0.03, 0.018, 0.15], { tint: '#ff7a35' }); },
  ladle() { stick(-0.09, 0.31, 0.009); disc('wood', [0, 0, 0.35], [0, -1, 0], 0.055, 10, { tint: T.wood, both: true }); disc('wood', [0, 0.004, 0.35], [0, 1, 0], 0.055, 10, { tint: T.wood }); }, beater() { stick(-0.09, 0.1, 0.017); block('wood', [0, 0, 0.23], [0.075, 0.034, 0.28], { tint: T.wood }); },
  bowl() { within([0, 0, 0.03], () => dish(0.068, 0.065, '#cfdccb')); disc('linen', [0, 0, 0.012], [0, 0, 1], 0.055, 12, { tint: '#ece6d6' }); }, sticks() { for (const s of [-1, 1]) tube('wood', [s * 0.006, 0, -0.085], [s * 0.003, 0, 0.175], 0.0035, { tint: T.woodDark, sides: 4 }); }, cup() { within([0, 0, 0.035], () => dish(0.036, 0.07, '#dfe6dc')); },
  purse() { ball([0, 0, -0.01], [0.045, 0.045, 0.045], { tint: '#8c3b2e' }, 6, 8); }, cloth() { tube('linen', [-0.13, 0, 0], [0.13, 0, 0], 0.036, { tint: 1, glow: 0.2, sides: 10 }); }, goods() { block('linen', [0, 0, 0.02], [0.36, 0.26, 0.2], { tint: '#8c6f4a', r: 0.03 }); if (fine) rope('linen', [[-0.18, 0, 0.13], [0, 0, 0.135], [0.18, 0, 0.13]], 0.008, { sides: 4, tint: T.red }); },
  basket() { put('basketPear', [0, 0, -0.13], { size: 0.8 }); }, dishes() { block('wood', [0, -0.05, 0.02], [0.5, 0.34, 0.025], { tint: T.red }); for (const [x, y] of [[-0.14, -0.02], [0.14, -0.08], [0.02, 0.02]]) put('bowl', [x, y, 0.03], { size: 0.85 }); },
  bucket() { rope('linen', [[0.12, 0, -0.19], [0, 0, 0], [-0.12, 0, -0.19]], 0.006, { sides: 4, tint: T.hemp }); tube('wood', [0, 0, -0.43], [0, 0, -0.17], 0.11, { r1: 0.135, sides: 14, tint: T.wood }); }, lamp() { stick(-0.1, 0.02, 0.012); put('lantern', [0, 0, -0.22], { size: 0.62 }); },
  pack() { for (const [y, z] of [[0.12, -0.06], [0.12, 0.1], [0.24, 0.02]]) tube('wood', [-0.36, y, z], [0.36, y, z], 0.075, { tint: T.woodDark, sides: 8 }); for (const s of [-1, 1]) rope('linen', [[0.13 * s, 0.02, 0.12], [0.12 * s, -0.24, 0.13], [0.12 * s, -0.31, 0], [0.16 * s, -0.02, -0.14]], 0.011, { sides: 4, tint: T.hemp }); },
  pole() { rope('wood', [[0, 0.05, -0.8], [0, 0.0, -0.4], [0, 0, 0], [0, 0.0, 0.4], [0, 0.05, 0.8]], 0.019, { tint: T.straw, sides: 7 }); }, load() { for (let i = 0; i < 4; i++) { const a = i * PI / 2 + 0.78; rope('linen', [[0, 0, 0.04], [0.2 * cos(a), 0.2 * sin(a), -0.72]], 0.006, { sides: 4, rows: 1, tint: T.hemp }); } put('basketGreens', [0, 0, -0.95], { size: 1 }); },
  cart() { within([0, -0.9, -0.86], () => { put('barrow', [0, 0, 0]); for (const [x, y] of [[-0.12, -0.1], [0.14, 0.35]]) put('sack', [x, y, 0.66], { size: 0.8 }); }, PI); }
};
/** what stands on the ground in front of somebody at work */
export const GROUND = {
  block() { tube('bark', [0, -0.82, 0], [0, -0.82, 0.42], 0.24, { r1: 0.22, sides: 14, tint: T.wood }); tube('bark', [0, -0.82, 0.42], [0.01, -0.82, 0.62], 0.06, { sides: 9 }); for (const [x, y, z, w] of [[0.55, -0.6, 0.05, 0.1], [0.68, -0.6, 0.05, -0.1], [0.61, -0.62, 0.13, 0.05], [-0.45, -0.85, 0.05, 0.6]]) tube('bark', [x - 0.17 * sin(w), y - 0.17 * cos(w), z], [x + 0.17 * sin(w), y + 0.17 * cos(w), z], 0.048, { sides: 8 }); },
  stone() { ball([0.02, -0.62, 0.0], [0.38, 0.28, 0.12], { mat: 'rock' }, 8, 16); ball([0.04, -0.58, 0.14], [0.2, 0.15, 0.05], { mat: 'linen', tint: '#9fb0b5' }, 7, 12); put('basket', [-0.6, -0.4, 0], { size: 0.8 }); },
  anvil() { tube('bark', [-0.03, -0.66, 0], [-0.03, -0.66, 0.56], 0.2, { r1: 0.18, sides: 14, tint: T.woodDark }); metal([-0.03, -0.66, 0.6], [0.14, 0.26, 0.1]); metal([-0.03, -0.66, 0.735], [0.16, 0.34, 0.1]); },
  stool() { block('wood', [0, 0.03, 0.435], [0.4, 0.3, 0.035], { tint: T.wood }); for (const x of [-1, 1]) for (const y of [-1, 1]) tube('wood', [0.18 * x, 0.03 + 0.13 * y, 0], [0.155 * x, 0.03 + 0.105 * y, 0.42], 0.018, { sides: 6, tint: T.wood }); }
};
