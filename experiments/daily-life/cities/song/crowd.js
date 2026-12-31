// The people of the Song city, living. Takes the place of the city's own crowd.js (build.mjs swaps the two) and has the same exports.
// Who does what comes from ../../town.js; here every person gets a figure, a movement and something in the hands.
import * as THREE from 'three';
import { collect, colour } from './kit.js';
import { ANIMALS } from './animals.js';
import { FLOCKS } from './city.js';
import { figures, mesh, plan, camera, phone } from './look.js';
import { FIGURES, MORE, SIZE, TOOLS, SHINE } from './figures.js';
import { makeNet, field } from '../../nav.js';
import { Town } from '../../town.js';
import { drawn } from '../../life.js';
import { person, held, ground as standing } from './cast.js';
import { load, MOVES, movement, known, shown, run as advance } from '../../moves.js';
import { SCALE } from '../../rig.js';
import { FEEL } from '../../feel.js';
import CITY from './places.json';
const NEAR = phone ? 6 : 13, MID = phone ? 20 : 42, FAR = phone ? 70 : 190, SMALL = phone ? 14 : 48, PEOPLE = phone ? 300 : 620, { sin, cos, PI, hypot, abs, min, max } = Math, TAU = PI * 2;
const CLOTH = { rank: ['#d9d3c2', '#b9c0b4', '#8d9aa0', '#cfc3a2', '#a9a08c', '#7f8f92'], craft: ['#5b6f7d', '#7b5a4a', '#8b7d5c', '#4f6357', '#7d4b43', '#6a6673', '#a08a62', '#3f5668'], worker: ['#8a7c62', '#6f7a80', '#9a8d74', '#5e6b72', '#7a6650', '#6b5b4a', '#8d9488'], lady: ['#c98a83', '#7fa08f', '#d8b77d', '#a7799a', '#86a3bb', '#c5ccb0', '#b9584f'], wife: ['#8f9c86', '#a8806c', '#7d8c9c', '#b39c6c', '#8c6f80', '#9aa68a', '#a5626a', '#6f8794'], monk: ['#a4713c', '#8d7a5a', '#9a6238'], child: ['#b8473a', '#c79a3f', '#5f8d7b', '#a86a86', '#4f7396', '#c26b3d'], guard: ['#7d2f28', '#83382c', '#6f2b2a'], stage: ['#b23a3a', '#2f6b6a', '#c08a2e', '#6b3f78', '#d0c4a4'] };
const EDGE = { rank: ['#2f2c2a', '#3d4a52', '#4b4034'], craft: ['#2d2a28', '#d1c6ab', '#3a3230', '#5a4636'], worker: ['#4d4437', '#39464d', '#b3a583', '#6b4a3a'], lady: ['#e3d9c1', '#c9d2c0', '#ddb8a6', '#93a9a2', '#b86a5c'], wife: ['#cfc4a8', '#8d7f69', '#a9b2a4', '#7a5a5e', '#5d6d78'], monk: ['#6b4a2a', '#59472f'], child: ['#e0d4b6', '#33454d', '#7a4a34'], guard: ['#26221f', '#2f2c33'], stage: ['#e6d8b0', '#2b2b38', '#d8a23a'] };
const BEAST = { ox: 1, cat: 1, drake: 1, duck: 1, goose: 1.5, crane: 1.15 }, odd = n => { const v = sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }, of = (l, v) => colour(l[Math.floor(v * l.length)]);

// ---- how each activity looks: [thing in hand, arms at rest, arms swing, beats a second, lean, lean swing]
const DO = {
  sweep: ['broom', 0, 0.22, 0.6, 0.10, 0.03], hoe: ['hoe', 0.35, 0.75, 0.42, 0.16, 0.14], chop_wood: ['axe', 0.45, 0.85, 0.5, 0.12, 0.12], hammer_forge: ['hammer', 0.35, 0.55, 1.1, 0.10, 0.05], ram_earth: ['pestle', 0.25, 0.35, 0.55, 0.06, 0.06], pound_grain: ['pestle', 0.25, 0.35, 0.6, 0.06, 0.05], fish_rod: ['rod', 0.05, 0.05, 0.08, 0, 0], cast_net: ['net', 0.35, 0.4, 0.2, 0.08, 0.1], haul_net: ['net', 0.1, 0.3, 0.45, 0.08, 0.14],
  cook: ['ladle', 0, 0.14, 0.7, 0.07, 0.02], draw_water: [null, 0.2, 0.45, 0.5, 0.12, 0.08], load_unload: ['crate', 0.05, 0.12, 0.35, 0.12, 0.12], saw: [null, 0.1, 0.35, 0.9, 0.22, 0.05], plane: [null, 0.1, 0.4, 0.7, 0.25, 0.06], bellows: [null, 0.1, 0.3, 0.6, 0.08, 0.06], sow: ['basket', 0.1, 0.3, 0.5, 0.05, 0.02], feed_hens: ['basket', 0.1, 0.2, 0.5, 0.1, 0.02], print: [null, 0.05, 0.2, 0.5, 0.12, 0.04],
  sell: [null, 0.0, 0.16, 0.22, 0.03, 0.02], call_wares: [null, 0.55, 0.25, 0.35, 0, 0.01], haggle: [null, 0.15, 0.2, 0.3, 0.07, 0.02], talk: [null, 0.12, 0.22, 0.45, 0.01, 0.015], greet: [null, 0.35, 0.1, 0.3, 0.12, 0.08], bow_deep: [null, 0.2, 0.05, 0.12, 0.22, 0.2], offer_incense: ['incense', 0.35, 0.12, 0.15, 0.10, 0.10], clap: [null, 0.5, 0.14, 1.6, 0, 0], beg: [null, 0.1, 0.08, 0.25, 0.05, 0.03],
  strike_gong: ['gong', 0, 0.25, 0.8, 0, 0], strike_plate: ['gong', 0, 0.25, 0.9, 0, 0], beat_drum: ['stick', 0.1, 0.4, 1.3, 0.04, 0.02], juggle: ['balls', 0.15, 0.2, 1.5, 0, 0.01], fly_kite: ['kite', 0.4, 0.12, 0.3, -0.05, 0.02], kick_ball: ['ball', 0.1, 0.1, 0.8, 0, 0.04], kneel_pray: [null, 0.25, 0.05, 0.12, 0.16, 0.16], chant: [null, 0, 0, 0.3, 0.02, 0.02],
  eat: ['bowl', 0.12, 0.12, 0.4, 0.03, 0.01], drink: ['bowl', 0.2, 0.22, 0.12, 0, 0.01], toast: ['bowl', 0.55, 0.12, 0.2, 0, 0.02], read_aloud: ['book', 0, 0.03, 0.2, 0.03, 0.04], write: [null, 0, 0.07, 0.9, 0.10, 0.01], sew: ['sew', 0, 0.12, 0.5, 0.06, 0.01], spin: ['sew', 0.05, 0.2, 0.6, 0.04, 0.01], weave: [null, 0.05, 0.25, 0.7, 0.06, 0.02], wash_clothes: ['wash', 0.0, 0.35, 0.9, 0.16, 0.06], child_squat_play: ['tops', 0, 0.25, 0.4, 0.14, 0.04], play_music: ['lute', 0, 0.1, 1.2, 0.02, 0.02], board_game: [null, 0, 0.12, 0.15, 0.08, 0.02],
  carry_pole: [null, 0, 0, 0, 0, 0], carry_back: ['sack', 0, 0, 0, 0.12, 0], carry_arms: ['basket', 0, 0.02, 0, 0, 0], push_cart: ['barrow', 0, 0, 0, 0.08, 0], push_barrow: ['barrow', 0, 0, 0, 0.08, 0], deliver_food: ['tray', 0.05, 0.02, 0, 0, 0], hold_lantern: ['lantern', 0, 0.02, 0.3, 0, 0], patrol: [null, 0, 0, 0, 0, 0], act_on_stage: [null, 0.5, 0.45, 0.35, 0, 0.05], dance: [null, 0.6, 0.5, 0.5, 0, 0.06], tell_story: [null, 0.35, 0.4, 0.4, 0.02, 0.03], sing: [null, 0.2, 0.15, 0.3, 0, 0.02],
  weigh: ['stick', 0.15, 0.08, 0.3, 0.02, 0.01], count: ['book', 0, 0.05, 0.6, 0.06, 0.01], grind_medicine: [null, 0, 0.2, 0.9, 0.12, 0.03], feel_pulse: [null, 0.05, 0.02, 0.1, 0.10, 0.01], whisk_tea: ['bowl', 0, 0.08, 2, 0.06, 0], dye_stir: ['pestle', 0, 0.15, 0.4, 0.08, 0.04], mould_clay: [null, 0, 0.12, 0.6, 0.12, 0.02], nurse_child: [null, 0.1, 0.06, 0.3, 0.02, 0.03], flute: ['flute', 0, 0, 0.3, 0, 0.02]
};
const SITS = new Set(['sit', 'write', 'music', 'weave']), DOWN = new Set(['sit_floor', 'sit_ground', 'child_squat_play', 'kneel_pray', 'sit_stool']), has = a => a in DO || DOWN.has(a) || a === 'stand' || a === 'walk' || a === 'sleep_side';
const drawable = a => has(a) || cast && known(a);
const HANDS = new Set(['bowl', 'book', 'sew']), sits = { bowl: 'sitBowl', book: 'sitBook', sew: 'sitSew', lute: 'lute', wash: 'wash', tops: 'tops' };
/** the figure for a person as they are now, and how it moves */
function figure(p) {
  const g = p.group, w = p.woman, base = p.with >= 0 ? (p.way ? p.travel : p.keep) : p.act, act = drawn(base, drawable), going = !!(p.way || p.trail) && !p.trouble, young = g === 'child', rank = g === 'rank', o = p.out; let d = DO[act];
  const seat = p.slot && !p.slot.free && SITS.has(p.slot.act) && !p.way && !p.trail, floorSit = !seat && !going && (DOWN.has(act) || ['eat', 'drink', 'sew', 'spin', 'read_aloud', 'write', 'wash_clothes', 'board_game', 'play_music', 'beg', 'chant', 'count', 'mould_clay', 'nurse_child', 'weave'].includes(act) && !(act === 'eat' && p.where?.kind === 'stall'));
  o.sit = seat ? 1 : floorSit ? 2 : 0; o.bed = act === 'sleep_side' && p.slot?.act === 'sleep' && !p.way; let tool = d ? d[0] : null, kind;
  if (p.carry === 'present' && going) tool = 'goods'; if (p.travel === 'carry_arms' && going && p.carry === 'load') tool = 'goods'; if (p.act === 'load_unload' && (g === 'rank' || p.trouble)) tool = null;
  if (o.bed) { kind = w ? 'goodwife' : young ? (w ? 'girl' : 'boy') : 'bare'; if (young) kind = w ? 'girl' : 'boy'; tool = 'quilt'; }
  else if (o.sit && young) { kind = w ? 'girl' : 'boy'; if (tool !== 'tops') tool = null; }
  else if (o.sit) { const hands = ['sew', 'spin', 'weave', 'wash_clothes', 'eat', 'write', 'read_aloud', 'mould_clay', 'talk', 'drink'].includes(act); kind = rank ? (w ? 'sitLady' : 'sitScholar') : w ? (p.dress < 0.25 && !hands ? 'sitLady' : 'sitMaid') : hands ? 'sitBusy' : g === 'worker' ? 'sitWorker' : 'sitter'; tool = tool && sits[tool] || null; }
  else if (g === 'monk') { kind = 'monk'; if (!['broom', 'incense'].includes(tool)) tool = null; } else if (young) { kind = w ? 'girl' : 'boy'; if (!['kite', 'ball', 'lantern'].includes(tool)) tool = null; }
  else if (g === 'guard') { kind = tool ? 'busy' : 'guard'; }
  else if (act === 'carry_pole' && going) { kind = 'porter'; tool = null; }
  else if ((act === 'dance' || act === 'act_on_stage') && (w || p.dress > 0.5)) kind = 'dancer';
  else if (rank && !tool) kind = w ? 'lady' : 'scholar';
  else if (p.age > 57 && !tool && !(d && d[2] > 0.3)) kind = w ? 'granny' : 'elder';
  else { const both = tool || (d && !going && act !== 'talk'); kind = w ? (both ? 'maid' : p.dress < 0.12 ? 'lady' : 'goodwife') : both ? (g === 'worker' ? (p.dress < 0.35 ? 'straw' : 'busy') : g === 'craft' && !tool ? 'keeper' : 'busy') : g === 'worker' ? (p.dress < 0.4 ? 'bare' : 'worker') : 'townsman'; }
  o.kind = kind; o.tool = tool; o.d = d; o.going = going && p.with < 0 && p.speed > 0.05; o.act = act; if (p.with >= 0 && (!tool || o.sit)) o.d = DO[p.act] || d;
}

// ---- people who move with the recordings: who looks how never changes, and they do whatever there is a recording for
function looks(p) { const w = p.woman, g = p.group, v = p.dress; if (g === 'child') return w ? 'girl' : 'boy'; if (g === 'monk') return 'monk'; if (p.age > 57) return w ? 'granny' : 'elder'; if (g === 'rank') return w ? 'lady' : 'scholar'; if (w) return v < 0.14 ? 'lady' : p.age < 24 ? 'maid' : 'goodwife'; if (g === 'guard') return 'guard'; if (g === 'worker') return v < 0.35 ? 'straw' : v < 0.55 ? 'bare' : v < 0.8 ? 'busy' : 'worker'; return p.build > 0.7 ? 'busy' : v < 0.5 ? 'keeper' : 'townsman'; }
const LOAD = { carry_pole: 'pole', carry_back: 'pack', carry_arms: 'basket', push_cart: 'cart', push_barrow: 'cart', patrol: 'spear', deliver_food: 'dishes', hold_lantern: 'lamp' }, FACTS = { going: false, seat: null, load: null, robe: false, hurry: false, talking: -1, bed: false };
function recorded(p, act) {
  const o = p.out, f = FACTS; if (o.bed || p.trouble) return null; const q = p.with >= 0 ? town.people[p.with] : null; f.going = o.going; f.robe = p.group === 'rank' || p.travel === 'stroll'; f.hurry = town.rain && !p.carry; f.talking = q ? (Math.floor(time / 6 + (p.id < q.id ? p.id : q.id) * 0.37) % 2 === (p.id < q.id ? 1 : 0) ? 1 : 0) : -1;
  f.seat = o.sit === 1 || act === 'sit_stool' && !o.sit ? 0.45 : o.sit === 2 ? 0 : null; f.load = !o.going ? null : p.carry === 'present' || p.travel === 'carry_arms' && p.carry === 'load' ? 'goods' : LOAD[p.travel] || (dark(p) ? 'lamp' : null); return movement(p, q ? p.act : act, f);
}

// ---- figures as they are drawn: a kind of figure or thing, three times, from fine to coarse
const kinds = new Map(), beasts = [], CAP = { sitScholar: 60, sitLady: 80, dancer: 24, monk: 40, guard: 40, elder: 60, granny: 60, scholar: 120, lady: 80, porter: 120, boatman: 20, keeper: 120 };
function kind(name, make, count, o = {}) { const k = { name, ...o, lod: [2, 1, 0].map(f => { const s = collect(f, 3, make, true).solid; if (!s.f.length) return null; const m = o.shine ? mesh(s, false, count) : figures(s, count); m.matrixAutoUpdate = false; m.name = 'folk ' + name + f; if (o.tool) m.castShadow = f < 2; plan.add(m); m.updateMatrixWorld(true); return m; }), n: [0, 0, 0], count }; kinds.set(name, k); return k; }
export let town = null; export const everyone = []; let boats = [], cats = [];
let cast = null; load().then(() => { cast = new Map(); }).catch(e => console.warn('the recorded movements are missing, people move simply', e));
const make = (key, lod, count) => { const k = { name: key, lod, n: [0, 0, 0], count }; kinds.set(key, k); cast.set(key, k); return k; };
const bodies = n => kinds.get('+' + n) || make('+' + n, person(n, max(8, town.people.filter(p => looks(p) === n).length)), max(8, town.people.filter(p => looks(p) === n).length)), things = (n, sex) => kinds.get(n + sex) || make(n + sex, held(n, sex, 90), 90), before = n => kinds.get('=' + n) || make('=' + n, standing(n, 40), 40);
export function gather(staying, drifting, free, ground) {
  const net = makeNet({ free, ground, seeds: [CITY.start], box: CITY.box, wide: 0.24 }); town = new Town({ ...CITY, net }, 'song', { people: PEOPLE, day: 100 });
  for (const pl of town.places) { field(net, pl.hub); town.spots(pl); }
  for (const p of town.people) { const f = p.id, c = p.group === 'rank' ? (p.woman ? 'lady' : 'rank') : ['monk', 'child', 'guard', 'stage'].includes(p.group) ? p.group : p.woman ? (p.dress < 0.2 ? 'lady' : 'wife') : p.group === 'worker' || p.group === 'convict' ? 'worker' : p.group === 'home' ? (p.dress < 0.5 ? 'craft' : 'worker') : 'craft'; const tone = 0.86 + 0.26 * odd(f + 0.13);
    p.out = { own: [...of(CLOTH[c], odd(f + 0.7)).map(v => v * tone), odd(f + 0.5)], trim: [...of(EDGE[c], odd(f + 0.25)), odd(f + 0.75)], step: odd(f) * 6, amp: 0, arm: 0, lean: 0, kind: '', tool: null }; p.grown = p.group === 'child' ? 0.70 + 0.052 * (p.age - 3) : 0.95 + 0.1 * p.build; everyone.push(p); }
  for (const s of staying) if (BEAST[s.kind]) beasts.push(beast(s.kind, { x: s.at[0], y: s.at[1], z: s.at[2], turn: s.turn })); boats = drifting.filter(b => b.b.drift).map(({ b, g }, i) => beast('boatman', { boat: g, dx: -b.l * 0.37, dz: b.o.big ? 0.95 : 0.42, own: [...of(CLOTH.worker, odd(i)), odd(i + 0.5)], trim: [...of(EDGE.worker, odd(i + 0.2)), 0.4] })); beasts.push(...boats);
  for (const f of FLOCKS) for (let i = 0; i < f.many; i++) beasts.push(beast(f.who[i % f.who.length], { flock: f, at: i / f.many * (f.fly ? 2.2 : TAU) + 0.5 * odd(i + f.at[0]), wide: 0.75 + 0.5 * odd(i * 3 + f.at[1]), high: f.fly ? 7 * odd(i + 5) : 0, pace: 1 }));
  for (const [n, make] of Object.entries({ ...FIGURES, ...MORE })) if (n !== 'child' && n !== 'wife') kind(n, make, Math.min(PEOPLE, CAP[n] || 200)); for (const n of new Set(beasts.map(b => b.kind))) if (!kinds.has(n)) kind(n, ANIMALS[n], beasts.filter(b => b.kind === n).length);
  for (const [n, make] of Object.entries(TOOLS)) kind('t ' + n, make, 140, { tool: true }); for (const [n, make] of Object.entries(SHINE)) kind('t ' + n, make, 200, { tool: true, shine: true });
  skip(10); return town.people.length;
}
const beast = (kind, o) => { const i = beasts.length + 500; return { kind, own: [...of(CLOTH.worker, odd(i)), odd(i + 0.5)], trim: [...of(EDGE.worker, odd(i + 0.25)), odd(i + 0.75)], size: (BEAST[kind] || 1) * (0.96 + 0.08 * odd(i + 0.4)), x: 0, y: 0, z: 0, turn: 0, step: odd(i) * 6, amp: 0, ...o }; };
/** lets the town live on, unseen, until this hour */
export function skip(hour, date = null) { if (date) town.date = date; const you = town.you; town.you = null; let end = Math.floor(town.t / 1440) * 1440 + hour * 60; if (end <= town.t) end += 1440; while (town.t < end) town.step(Math.min(3, (end - town.t) * town.minute + 0.01)); town.you = you; for (const p of town.people) if (p.out) p.out.last = null; }
export const hide = v => { for (const k of kinds.values()) for (const o of k.lod) if (o) o.visible = !v && o.count > 0; };
let close = []; export const met = (x, y, z, r = 0.42) => { for (const p of close) if (abs(p.z - z) < 1 && (p.x - x) ** 2 + (p.y - y) ** 2 < r * r) return p; return null; };

const ball = new THREE.Sphere(new THREE.Vector3(), 1.4), view = new THREE.Frustum(), pv = new THREE.Matrix4(); let time = 0;
export const pace = { times: 1 };
function set(k, f, p, own, trim, size, step, amp, lean, arm, bed, dz) {
  let o = k.lod[f] || k.lod[1] || k.lod[0]; if (!k.lod[f]) f = k.lod[1] ? 1 : 0; const i = k.n[f]; if (!o || i >= k.count) return; k.n[f]++; const e = o.instanceMatrix.array, j = i * 16, c = cos(p.turn) * size, s = sin(p.turn) * size, A = o.geometry.attributes;
  if (bed) { const q = p.slot.turn || 0, a = cos(q) * size, b = sin(q) * size; e[j] = -b; e[j + 1] = a; e[j + 2] = 0; e[j + 4] = e[j + 5] = 0; e[j + 6] = -size; e[j + 8] = -a; e[j + 9] = -b; e[j + 10] = 0; e[j + 12] = p.x + 0.84 * a; e[j + 13] = p.y + 0.84 * b; e[j + 14] = p.z + 0.72; }
  else { e[j] = c; e[j + 1] = s; e[j + 2] = 0; e[j + 4] = -s; e[j + 5] = c; e[j + 6] = 0; e[j + 8] = e[j + 9] = 0; e[j + 10] = size; e[j + 12] = p.x; e[j + 13] = p.y; e[j + 14] = p.z + dz; } e[j + 3] = e[j + 7] = e[j + 11] = 0; e[j + 15] = 1;
  const q = i * 4, w = A.own.array; w[q] = own[0]; w[q + 1] = own[1]; w[q + 2] = own[2]; w[q + 3] = own[3]; if (!A.trim) return; const t = A.trim.array, g = (A.gait || A.clip).array; t[q] = trim[0]; t[q + 1] = trim[1]; t[q + 2] = trim[2]; t[q + 3] = trim[3]; g[q] = step; g[q + 1] = amp; g[q + 2] = lean; g[q + 3] = arm;
}
const WHITE = [1, 1, 1, 0.5];
export function walk(dt, me = null) {
  time += dt; if (dt) { town.you = me; for (let i = 0; i < pace.times; i++) town.step(dt); }
  for (const p of beasts) {
    if (p.flock) { const f = p.flock, [a, b] = f.round, v = f.fly || 0.2; p.at += v * dt / (hypot(a * sin(p.at), b * cos(p.at)) * p.wide); const c = cos(p.at), s = sin(p.at); p.x = f.at[0] + a * p.wide * c; p.y = f.at[1] + b * p.wide * s; p.z = f.z + p.high + (f.fly ? 1.5 * sin(p.at * 3 + p.high) : -0.012); p.turn = Math.atan2(-a * s, -b * c); if (f.fly) { p.step = (p.step + dt * 5.2) % TAU; p.amp = 0.25 + 0.75 * THREE.MathUtils.smoothstep(sin(p.at * 5 + p.high), -0.6, 0.2); } }
    else if (p.boat) { const g = p.boat; p.x = g.position.x + p.dx; p.y = g.position.y + 0.12; p.z = g.position.z + p.dz; p.turn = PI / 2; }
  }
  const cx = camera.position.x, cy = -camera.position.z, cz = camera.position.y; view.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)); close = []; for (const k of kinds.values()) k.n = [0, 0, 0];
  const seen = (p, far) => { const l = hypot(p.x - cx, p.y - cy, p.z + 1 - cz); if (l > far) return -1; ball.center.set(p.x, p.z + 0.9, -p.y); ball.radius = l < 25 ? 5 : 1.6; return view.intersectsSphere(ball) ? l : -1; };
  for (const p of beasts) { const l = seen(p, p.flock ? FAR * 2 : FAR); if (l < 0) continue; if (l < 5 && !p.flock) close.push(p); set(kinds.get(p.kind), l < NEAR ? 0 : l < MID ? 1 : 2, p, p.own, p.trim, p.size, p.step, p.amp * 0.95, 0.02 * p.amp, 0, false, 0); }
  for (const p of town.people) {
    if (p.inside || FEEL.people < 1 && odd(p.id + 0.37) > FEEL.people) continue; const o = p.out; if (hypot(p.x - cx, p.y - cy) < 5 && abs(p.z + 1 - cz) < 3) close.push(p); const l = seen(p, FAR); if (l < 0) continue; if (dt || !o.kind) figure(p);
    const rec = cast && recorded(p, o.act);
    if (rec) {
      const n = o.looks ||= looks(p), sex = n === 'girl' || p.woman && n !== 'monk' ? 'F' : 'M', size = p.grown * (p.group === 'child' ? 0.80 : SIZE[n] || 1), S = SCALE[sex] * size, f = l < NEAR ? 0 : l < MID ? 1 : 2, m = o.m ||= { id: null, u: o.own[3], a: -1, odd: o.own[3] }, c = MOVES.clips[rec[0]]; if (c.stride) { const top = c.stride[sex] * S / c.seconds * FEEL.legs; p.top = top; }
      const once = m.id === rec[0] && m.over ? (p.with >= 0 ? 'listen' : 'stand') : rec[0]; if (once !== rec[0]) m.keep = rec[0]; const id = m.keep === rec[0] ? once === rec[0] ? (p.with >= 0 ? 'listen' : 'stand') : once : (m.keep = null, rec[0]); advance(m, id, sex, dt, o.going ? p.speed * pace.times * dt : 0, S);
      const dz = o.sit === 1 ? 0.42 - 0.41 * size : 0; set(bodies(n), f, p, o.own, o.trim, S, m.A, m.B, m.K, 0, false, dz); if (shown(m)) for (const h of rec[1]) if (l < (h === 'pole' || h === 'cart' || h === 'lamp' || h === 'pack' || h === 'shoulderspear' || h === 'spear' ? FAR : SMALL)) set(things(h, sex), f, p, o.own, o.trim, S, m.A, m.B, m.K, 0, false, dz);
      const g = rec[2] || (o.act === 'sit_stool' && !o.sit || o.sit === 1 && p.slot?.free ? 'stool' : null); if (g && l < SMALL * 2 && !(p.slot && !p.slot.free)) set(before(g), f, p, WHITE, WHITE, S, 0, 0, 0, 0, false, 0); continue;
    } p.top = 9; if (o.m) { o.m.id = null; o.m.a = -1; }
    const d = o.d, size = p.grown * (p.group === 'child' ? 0.92 : SIZE[o.kind] || 1), k = kinds.get(o.kind), f = l < NEAR ? 0 : l < MID ? 1 : 2, want = o.going ? 1 : 0, run = p.act === 'child_run' && !p.way && !o.sit ? 0.6 : 0; o.amp += ((want || run) - o.amp) * min(1, dt * 6 || 1);
    if (o.going) o.step = (o.step + p.speed * pace.times * dt / (1.36 * size) * TAU) % TAU; else if (run) o.step = (o.step + dt * 9) % TAU;
    let arm = 0, lean = 0.02 * o.amp; if (d && !o.bed) { const s = sin((time * d[3] + o.own[3]) * TAU); arm = (d[1] + d[2] * s) * (o.sit && p.group !== "child" ? 0.5 : 1); lean += d[4] + d[5] * (0.5 + 0.5 * s); } if (p.trouble) lean = 0.35; if (o.bed) lean = 0; const amp = o.bed ? 0 : o.amp * min(1.15, p.speed * 0.95 || 0.6);
    const m = dt ? min(1, dt * 9) : 1; o.arm += (arm - o.arm) * m; o.lean += (lean - o.lean) * m; const dz = o.sit === 2 ? (p.group === 'child' ? -0.26 : -0.40) : o.sit === 1 && p.group === 'child' ? 0.05 : 0;
    set(k, f, p, o.own, o.trim, size, o.step, amp, o.lean, o.arm, o.bed, dz); if (l < (o.tool === 'lantern' || o.tool === 'kite' || o.tool === 'barrow' ? FAR : SMALL) && (o.tool || (p.lamp = dark(p)))) { const t = kinds.get('t ' + (o.tool || 'lantern')); if (t) set(t, f, p, t.shine ? WHITE : o.own, o.trim, size, o.step, amp * (o.tool === 'barrow' ? 0 : 1), o.lean, o.arm, o.bed, dz); }
  }
  for (const k of kinds.values()) k.lod.forEach((o, f) => { if (!o) return; const n = k.n[f]; o.count = n; o.visible = n > 0; if (!n) return; const A = o.geometry.attributes; for (const [b, w] of [[o.instanceMatrix, 16], [A.own, 4], [A.trim, 4], [A.gait || A.clip, 4]]) { if (!b) continue; b.clearUpdateRanges(); b.addUpdateRange(0, n * w); b.needsUpdate = true; } });
}
/** after dark, people on the way carry a light */
const dark = p => (town.hour > 18.8 || town.hour < 5) && odd(p.id + 0.61) < FEEL.lamps && !p.out.sit && !p.out.bed && (town.party ? !(p.slot && !p.slot.free) || p.way : p.out.going && p.group !== 'child' && !['carry_pole', 'patrol'].includes(p.act));
