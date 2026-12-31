// Townspeople in the clothes and with the faces of experiments/people, living the days of town.js. For any city that has such clothes:
//   await open({ city, era, dynasty, wardrobe, spots: { free, ground }, scene, plan, camera, ... });   walk(dt, me);
// A city adds its own people who are not free to go (guards at a gate, somebody who leads a camel) with post().
import * as THREE from 'three';
import { Crowd } from 'people.js';                                                    // from experiments/people
import { makeNet } from './nav.js';
import { Town } from './town.js';
import { drawn } from './life.js';
import { load, MOVES, movement, known, shown, run } from './moves.js';
import { Things } from './tools.js';
import { FEEL } from './feel.js';
import { live, timely, way, LOW, STOOL, PAIRS } from './times.js';
const { min, max, hypot, abs, floor, sin } = Math, odd = n => { const v = sin(n * 127.1 + 11.7) * 43758.5453; return v - floor(v); };
export let town = null; export const everyone = [], posts = [], pace = { times: 1 };
let crowd, things, H = null, time = 0, close = [];
const LOAD = { carry_pole: 'pole', carry_back: 'pack', carry_arms: 'basket', push_cart: 'cart', push_barrow: 'cart', patrol: 'spear', deliver_food: 'dishes', hold_lantern: 'lamp' }, FACTS = { going: false, seat: null, load: null, robe: false, hurry: false, talking: -1, bed: false };
const SITS = new Set(['sit', 'write', 'music', 'weave', 'mould_clay']), DOWN = new Set(['sit_floor', 'sit_ground', 'kneel_pray']), LOWLY = new Set(['eat', 'drink', 'sew', 'read_aloud', 'write', 'board_game', 'play_music', 'beg', 'chant', 'count', 'nurse_child']), OWN = new Set(['kneel_pray', 'wash_clothes', 'child_squat_play', 'sew', 'spin', 'weave', 'mould_clay', 'read_aloud', 'nurse_child']);
// things that rest in a lap or on a stool of their own bring their seat with them; `chairs` is false for the dynasties that sat on mats
const PIPA = ['play_pipa', ['pipa'], 'stool'], known_ = a => known(a) || a === 'stand' || a === 'walk' || a === 'sleep_side';

/** where one can stand, and how high the ground is, as the city said it */
export const grounds = () => H.spots;
export async function open(o) {
  H = { people: 480, small: 45, seen: 120, chairs: false, name: 'people', seatTop: 0.12, light: 'lamp', group: () => null, under: null, shade: null, ...o }; live(H.era); const net = H.net || makeNet({ ...H.spots, seeds: [H.city.start], box: H.city.box, wide: 0.24 }); town = new Town({ ...H.city, net, lane: H.lane }, H.era, { people: H.people, day: H.day ?? 100 });
  await load(H.moves || 'moves/'); crowd = await new Crowd({ base: H.kit || 'kit/', dynasty: H.dynasty, wardrobe: H.wardrobe, moves: { M: MOVES.tex.M.value, F: MOVES.tex.F.value }, most: H.people + 60, far: H.far || [9, 28], weave: H.weave || 'kit/rough_linen' }).load();
  things = new Things(H.plan, { name: H.toolName || H.name }); for (const p of town.people) { join(p); everyone.push(p); } for (const p of posts) join(p); H.scene.add(crowd);
  crowd.traverse(m => { if (!m.isMesh) return; m.name = H.name; m.castShadow = false; m.visible = false; });
  // light: a city with a light of its own changes the stuffs itself with paint(material, person). Otherwise there is less sky in a room, and the share that is left comes along with the number of the person
  const stuffs = new Set([crowd.headM.material, crowd.headF.material, ...Object.values(crowd.kinds).flatMap(k => k.near.map(q => q.material))]); if (H.paint) { for (const m of stuffs) H.paint(m, true); H.paint(things.matt, false); }
  if (H.shade) for (const m of stuffs) { const was = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = s => { was(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vOpen;').replace('vOwn = vec4(iA.w, iB.w, iC.w, iD.w);', 'vOwn = vec4(iA.w, iB.w, iC.w, mod(iD.w, 100.)); vOpen = floor(iD.w / 100.) / 50.;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vOpen;').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.indirectDiffuse *= vOpen; reflectedLight.indirectSpecular *= vOpen;'); }; m.customProgramCacheKey = () => key() + 'open'; }
  skip(10); return crowd;
}
export const meshes = () => crowd.children.filter(m => m.isMesh);
/** the shape of the people as normals, for the shade in corners */
const shapes = new Map(); export const inShape = depth => { let n = shapes.get(depth); if (n) return n; n = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide, blending: THREE.NoBlending }); n.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', '').replace('#include <defaultnormal_vertex>', '').replace('#include <normal_vertex>', ''); depth.onBeforeCompile(s); s.vertexShader = s.vertexShader.replace('#include <morphtarget_vertex>', '#include <defaultnormal_vertex>\n#include <normal_vertex>\n#include <morphtarget_vertex>'); }; n.customProgramCacheKey = () => depth.customProgramCacheKey() + 'n'; shapes.set(depth, n); return n; };
function join(p) {
  const group = H.group(p) || { rank: 'rank', craft: 'craft', home: 'home', child: 'child', guard: 'guard', monk: 'monk', priest: 'monk', stage: 'craft' }[p.group] || 'worker', sex = p.woman ? 'F' : 'M', id = crowd.add({ group, sex, age: p.age, build: p.build ** 2 * 0.7 - 0.15, seed: 1000 + p.id * 7, family: p.family || undefined });
  p.out = { id, last: null, open: 1, ox: 1e9, oy: 0, oz: 0, m: { id: null, u: odd(p.id), a: -1, odd: odd(p.id) }, sit: 0, bed: false }; const b = crowd.people[id]; b.hidden = true; p.sex = b.sex; p.size = b.size; b.own = b.data[5][3]; if (H.shade) b.data[5][3] = b.own + 5000;
}
/** somebody who belongs to the city and not to the town: { x, y, z, turn, act, go, group, woman, age }, changed by the city as it likes. clip: [movement, held things, ground] of moves.js, if act says too little; away: not there now */
export function post(p) { const i = posts.length; posts.push(Object.assign(p, { id: 5000 + i, post: true, build: odd(i), dress: odd(i + .3), age: p.age || 22 + floor(odd(i + .6) * 25), group: p.group || 'guard', woman: !!p.woman, act: p.act || 'stand', with: -1, travel: 'walk', speed: 0 })); if (crowd) join(p); return p; }
/** lets the town live on, unseen, until this hour */
export function skip(hour, date = null) { if (date) town.date = date; const you = town.you; town.you = null; let end = floor(town.t / 1440) * 1440 + hour * 60; if (end <= town.t) end += 1440; while (town.t < end) town.step(min(3, (end - town.t) * town.minute + 0.01)); town.you = you; }
export const met = (x, y, z, r = 0.42) => { for (const p of close) if (abs(p.z - z) < 1 && (p.x - x) ** 2 + (p.y - y) ** 2 < r * r) return p; return town?.herd?.hit(x, y, z, 0.3) || null; };
const dark = p => (town.hour > 18.8 || town.hour < 5) && odd(p.id + 0.61) < FEEL.lamps && p.group !== 'child' && !['carry_pole', 'patrol'].includes(p.act);

/** the one opposite, once both are there */
const mateOf = p => { const q = p.mate >= 0 ? town.people[p.mate] : null; return q && !q.way && q.with < 0 && q.act === p.act ? q : null; };
/** whoever finds no free anvil or loom in a room that has them looks on */
const FIXED = new Set(['hammer_forge', 'bellows', 'weave']), tools = (p, act) => FIXED.has(act) && !p.way && p.slot?.free && p.where?.slots.some(s => s.bare && s.act === act) ? 'stand' : act;
function movementOf(p) {
  const f = FACTS, o = p.out; f.bed = false; f.hurry = false; f.load = null; f.seat = null; f.talking = -1; o.sit = 0; o.bed = false;
  if (p.post) { f.going = p.go > 0.1; f.robe = false; if (p.clip) { o.sit = p.low ? 1 : 0; return p.clip; } if (f.going) return p.act === 'lead_animal' ? ['lead_animal', ['lead']] : movement(p, 'walk', f); return movement(p, p.act === 'lead_animal' ? 'stand' : p.act, f) || ['stand', []]; }
  const base = p.with >= 0 ? (p.way ? p.travel : p.keep) : p.act, act = tools(p, drawn(base, known_)), moving = !!(p.way || p.trail) && !p.trouble, seat = p.slot && !p.slot.free && SITS.has(p.slot.act) && !moving, q = p.with >= 0 ? town.people[p.with] : null;
  o.act = act; f.going = moving && p.with < 0 && p.speed > 0.05; f.robe = p.group === 'rank' || p.travel === 'stroll'; f.hurry = town.rain && !p.carry; f.bed = o.bed = act === 'sleep_side' && p.slot?.act === 'sleep' && !moving; o.bed && (o.sit = 0);
  const trip = p.trail ? p.act : p.travel === 'carry_pole' && p.job === 'peddler' && way('hawk') ? 'hawk' : p.travel, pair = PAIRS[p.act], chair = H.chairs && seat, had = !moving && !q && timely(p, act), own = chair && had && LOW.has(had[0]) ? act === 'play_music' ? PIPA : null : had;
  if (H.chairs && act === 'count' && !moving && !q && p.slot?.act === 'sell') return ['weigh', ['steelyard']]; // behind a counter there is no room for a desk
  if (!H.chairs && seat && act === 'read_aloud') { f.seat = 0; o.sit = 1; return movement(p, 'write', f); } // the slips lie on the low desk before the mat
  if (own) { if (act === 'wrestle' && !mateOf(p)) return ['stand_wait', []]; o.sit = LOW.has(own[0]) || STOOL.has(own[0]) ? 1 : 0; if (LOW.has(own[0])) f.seat = 0; return pair && p.second ? [own[0], own[1], own[0] === 'play_liubo' ? 'mat' : pair[1]] : own; }
  if (!moving) { if (seat && p.slot.act === 'weave' && act !== 'weave') f.seat = 0.45; else if (H.chairs && (act === 'write' || (act === 'eat' || act === 'drink') && p.where?.kind !== 'stall') || chair && !OWN.has(act)) f.seat = 0.45; else if (seat && !OWN.has(act) || DOWN.has(act) || LOWLY.has(act) && !(act === 'eat' && p.where?.kind === 'stall') && act !== 'read_aloud' && act !== 'sew' && act !== 'nurse_child') f.seat = 0; else if (act === 'sit_stool') f.seat = H.chairs ? 0.45 : 0; } o.sit = f.seat === null ? (OWN.has(act) && act !== 'kneel_pray' ? 1 : 0) : 1;
  if (!known(act) && act !== 'stand' && act !== 'walk' && act !== 'sleep_side') return ['stand', []]; f.talking = q ? (floor(time / 6 + min(p.id, q.id) * 0.37) % 2 === (p.id < q.id ? 1 : 0) ? 1 : 0) : -1;
  f.load = !f.going ? null : p.carry === 'present' || p.travel === 'carry_arms' && p.carry === 'load' ? 'goods' : way(trip) ? trip : LOAD[trip] || (dark(p) ? 'lamp' : null); const rec = movement(p, q ? p.act : act, f) || (f.seat === null ? ['stand', []] : ['sit_floor', []]); return H.chairs && f.seat === 0.45 && !chair && !rec[2] ? [rec[0], rec[1], 'stool'] : rec;
}
/** everybody one moment on. me: where the visitor stands, as town.js wants it */
export function walk(dt, me = null) {
  if (!crowd) return; time += dt; if (dt) { town.you = me; for (let i = 0; i < pace.times; i++) town.step(dt); }
  const c = H.camera.position, cx = c.x, cy = -c.z, cz = c.y; close = []; things.begin(); for (const p of town.people) draw(p, dt, cx, cy, cz); for (const p of posts) draw(p, dt, cx, cy, cz); things.end(); crowd.update(H.camera);
}
function draw(p, dt, cx, cy, cz) {
  const o = p.out, b = crowd.people[o.id]; if (p.x === undefined || p.inside || p.away || !p.post && FEEL.people < 1 && odd(p.id + 0.37) > FEEL.people) { b.hidden = true; return; } const l = hypot(p.x - cx, p.y - cy, p.z + 1 - cz); if (l < 5) close.push(p); b.hidden = l > H.seen || hypot(p.x - cx, p.y - cy) < 0.5 && l < 1.6; if (b.hidden && l > 1.6) return;
  const rec = movementOf(p), m = o.m, c = MOVES.clips[rec[0]], S = p.size, sex = p.sex; if (c.stride) p.top = c.stride[sex] * S / c.seconds * FEEL.legs; else p.top = 9;
  // a movement that is over goes on as standing still, until something else is done
  const still = p.with >= 0 ? 'listen' : 'stand'; let id = rec[0]; if (o.keep === id) { if (m.over || o.over) { o.over = true; id = still; } } else { o.keep = id; o.over = false; }
  if (id === 'wrestle' && p.second) { const w = mateOf(p); if (w?.out.m.id === id) m.u = w.out.m.u - dt / c.seconds; }
  if (p.clock !== undefined && p.clip) { m.id === id && (m.u = p.clock); run(m, id, sex, 0, 0, S); if (dt && m.mix < 1) m.mix = min(1, m.mix + dt / 0.35); } else run(m, id, sex, dt, FACTS.going ? (p.post ? p.pace || 1 : p.speed * pace.times) * dt : 0, S); crowd.gait(o.id, m.A, m.B, m.K);
  let z = p.z; const s = p.slot; if (s && !s.free && !p.way && !p.trail) { if (o.bed) z += s.top || 0; else if (FACTS.seat === 0) z += H.seatTop; else if (H.chairs && o.sit) z += 0.44 - 0.44 * S; } crowd.place(o.id, p.x, z, -p.y, p.turn);
  if (H.shade && hypot(p.x - o.ox, p.y - o.oy) + abs(p.z - o.oz) > 0.45) { o.ox = p.x; o.oy = p.y; o.oz = p.z; o.want = min(0.96, max(0.08, H.shade(p.x, p.y, p.z + 1))); if (o.open === 1) o.open = o.want; } if (H.shade) { o.open += (o.want - o.open) * (dt ? min(1, dt * 3) : 1); b.data[5][3] = b.own + 100 * floor(o.open * 50 + .5); }
  crowd.eyes(o.id, o.bed ? 1 : 0);
  if (H.under && l < 50 && !o.bed) H.under(p.x, p.y, z, S * (o.sit ? 0.5 : 0.36));
  if (l < H.small || rec[1].includes('lamp')) { for (const t of rec[1]) if (shown(m, t)) things.hold(t === 'lamp' ? H.light : t, sex, p.x, p.y, z, p.turn, S, m); const g = rec[2]; if (g && !(H.chairs && s && !s.free && !p.way && g === 'stool') && !(s && !s.free && !p.way && ['weave', 'mould_clay', 'cook', 'write'].includes(s.act)) && !(s && s.bare && !p.way && g !== 'stool')) things.stand(g, p.x, p.y, p.z, p.turn, S); }
}
