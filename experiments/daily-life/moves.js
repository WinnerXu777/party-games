// The recorded movements in the page: moves/clips.json and clips_M/F.json (made smaller by moves-pack.mjs) become one picture of numbers
// for each set of body lengths, a row for each moment. Who moves how is decided here too, the same for every dynasty.
// Until the files have arrived `ready` is false and a city keeps its simple movements.
import * as THREE from 'three';
import { timely, way } from './times.js';
const WIDE = 58 * 3 * 11;
/** raw: the recordings as turns and places. The last rows, from `from` on, are filled in for every picture by pose.js and are a small picture of their own (`live`); `all` holds the numbers of both */
export const MOVES = { ready: false, clips: {}, skeleton: null, tex: { M: { value: null }, F: { value: null } }, live: { M: { value: null }, F: { value: null } }, from: { M: { value: 1e6 }, F: { value: 1e6 } }, raw: {}, all: {} };
async function open(url) { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); const b = Uint8Array.from(atob(await r.json()), c => c.charCodeAt(0)); return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
const SPARE = 6;
function unpack(buf, S, rows, sex) {
  const B = 58, d = new Int16Array(buf), w = B * 7; for (let i = w; i < d.length; i++) d[i] += d[i - w];
  const H = Math.ceil(rows / 11), end = WIDE * H * 4, out = new Float32Array(end + WIDE * SPARE * 4), g = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), a = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), inv = S.rest.map(r => new THREE.Quaternion(...r).normalize().invert());
  for (let r = 0; r < rows; r++) for (let b = 0; b < B; b++) { const i = (r * B + b) * 7; q.set(d[i], d[i + 1], d[i + 2], d[i + 3]).normalize().multiply(inv[b]); p.set(d[i + 4], d[i + 5], d[i + 6]).multiplyScalar(1 / 8000).sub(a.fromArray(S.at[b]).applyQuaternion(q)); const e = g.compose(p, q, one).elements, o = (r * 174 + b * 3) * 4; for (let k = 0; k < 3; k++) { out[o + k * 4] = e[k]; out[o + k * 4 + 1] = e[4 + k]; out[o + k * 4 + 2] = e[8 + k]; out[o + k * 4 + 3] = e[12 + k]; } }
  const picture = (data, h) => { const t = new THREE.DataTexture(data, WIDE, h, THREE.RGBAFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; return t; };
  MOVES.raw[sex] = d; MOVES.all[sex] = out; MOVES.from[sex].value = H * 11; const live = MOVES.live[sex].value = picture(out.subarray(end), SPARE); live.onUpdate = () => { live.userData.sent = true; }; return picture(out.subarray(0, end), H);
}
export async function load(base = 'moves/') {
  const [t, sk, m, f] = await Promise.all([fetch(base + 'clips.json').then(r => r.json()), fetch(base + 'skeleton.json').then(r => r.json()), open(base + 'clips_M.json'), open(base + 'clips_F.json')]);
  MOVES.skeleton = sk; for (const c of t.clips) MOVES.clips[c.id] = c; MOVES.tex.M.value = unpack(m, sk.M, t.rows, 'M'); MOVES.tex.F.value = unpack(f, sk.F, t.rows, 'F'); MOVES.ready = true; return MOVES;
}

// ---- which movement somebody makes. Things in brackets are held: [what, where on the skeleton]; ground: what stands in front of the person
const L = 'L Hold', R = 'R Hold';
export const HELD = {
  broom: R, axe: R, hoe: R, hammer: R, tongs: L, ladle: R, beater: R, bowl: L, sticks: R, cup: R, purse: L, cloth: R, lamp: R, bucket: R, pack: 'Back', basket: L, goods: L, dishes: L, cart: L, pole: 'R Shoulder',
  brush: R, slips: L, roll: L, steelyard: R, sewing: L, needle: R, baby: L, seeds: L, tray: L, seedlings: L, sprig: R, sickle: R, sheaf: R, pestle: R, rammer: R, millstick: R, reins: L, fishrod: R, castnet: R, rope: R, oar: R, bargepole: R, sackload: L, bellowbar: R, handsaw: R, plane: R, adze: R, trowel: R, onebrick: L, stirrer: R, spear: R, shoulderspear: R, drumstick: R, drumstick_l: L, gong: L, gongstick: R, incense: R, lead: R
};
// what people do -> [movement, held, ground]
const same = (id, held = [], ground = null) => [id, held, ground], WORK = {
  sweep: same('sweep', ['broom']), hoe: same('hoe', ['hoe']), chop_wood: same('chop_wood', ['axe'], 'block'), hammer_forge: same('hammer_forge', ['hammer', 'tongs'], 'anvil'), cook: same('cook', ['ladle']), wash_clothes: same('wash_clothes', ['beater'], 'stone'), draw_water: same('draw_water'),
  haggle: same('haggle'), sell: same('sell', ['goods']), call_wares: same('call_wares'), tell_story: same('call_wares'), greet: same('greet'), stand: same('stand'), pay: same('pay', ['purse']),
  weigh: same('weigh', ['steelyard']), teach: same('teach', ['roll']), feed_hens: same('feed_hens', ['seeds']), winnow: same('winnow', ['tray']), sow: same('sow', ['seeds']), plant_rice: same('plant_rice', ['seedlings', 'sprig']), reap: same('reap', ['sickle']), thresh: same('thresh', ['sheaf'], 'board'), pound_grain: same('pound_grain', ['pestle'], 'mortar'), ram_earth: same('ram_earth', ['rammer'], 'ramming'), turn_mill: same('turn_mill', ['millstick'], 'mill'),
  fish_rod: same('fish_rod', ['fishrod']), cast_net: same('cast_net', ['castnet']), haul_net: same('haul_net', ['rope']), scull_boat: same('scull_boat', ['oar']), pole_boat: same('pole_boat', ['bargepole']), load_unload: same('load_unload', ['sackload'], 'unload'), bellows: same('bellows', ['bellowbar'], 'blower'), saw: same('saw', ['handsaw'], 'trestle'), plane: same('plane', ['plane'], 'bench'), adze: same('adze', ['adze'], 'beam'), plane_or_adze: same('adze', ['adze'], 'beam'), lay_brick: same('lay_brick', ['trowel', 'onebrick'], 'brickwork'), dye_stir: same('dye_stir', ['stirrer'], 'vat'), mould_clay: same('mould_clay', [], 'potter'),
  guard_stand: same('guard_stand', ['spear']), beat_drum: same('beat_drum', ['drumstick', 'drumstick_l'], 'drum'), strike_gong: same('strike_gong', ['gong', 'gongstick']), strike_plate: same('strike_gong', ['gong', 'gongstick']), kneel_pray: same('kneel_pray'), offer_incense: same('offer_incense', ['incense']), bow_deep: same('bow_deep'),
  read_aloud: same('read_aloud', ['slips'], 'stool'), spin: same('spin', [], 'wheel'), weave: same('weave', [], 'loom'), sew: same('sew', ['sewing', 'needle'], 'stool'), nurse_child: same('nurse_child', ['baby'], 'stool')
}, LOW = { write: same('write', ['brush'], 'lowdesk'), count: same('count_rods', [], 'counting') }, HIGH = { write: same('write_stool', ['brush'], 'desk') };
/** is there a recording for this? */
const ANY = { id: 0 }; export const known = a => a in WORK || !!timely(ANY, a) || a in LOW || ['eat', 'drink', 'talk', 'sit_floor', 'sit_stool', 'sit_ground', 'child_run', 'child_squat_play', 'patrol'].includes(a);
/**
 * p: { woman, age, group, build, dress, id, speed }; act: what they do; o: { going, seat: height of the seat in metres, 0 for the floor, null standing; load: what they carry on the way; robe; hurry; talking: 1 speaks, 0 listens, -1 alone; bed }
 * gives [movement, held things, ground] or null when there is no recording for it yet
 */
export function movement(p, act, o) {
  const F = p.woman, child = p.group === 'child', old = p.age > 57;
  if (o.bed) return ['sleep_side', []];
  if (o.going) {
    if (child) return p.speed > 1.7 ? ['child_run', []] : ['walk', []];
    if (o.load === 'spear') return ['patrol', ['shoulderspear']]; if (o.load === 'pole') return ['carry_pole', ['pole']]; if (o.load === 'cart') return ['push_cart', ['cart']]; if (o.load === 'pack') return ['carry_back', ['pack']]; if (o.load === 'lamp') return way('hold_lantern'); if (way(o.load)) return way(o.load); if (o.load) return ['carry_arms', [o.load]];
    if (o.hurry) return ['walk_hurry', []]; if (old) return [F ? 'walk_old_f' : 'walk_old', []]; if (o.robe) return [F ? 'walk_f' : p.dress > 0.5 ? 'stroll' : p.speed > 0.8 ? 'walk' : 'walk_robe', []]; if (F) return ['walk_f', []]; return [p.build > 0.72 ? 'walk_stout' : 'walk', []];
  }
  if (child && act === 'child_squat_play') return ['child_squat_play', []]; if (child && act === 'child_run') return ['child_run', []];
  const own = o.talking < 0 && timely(p, act); if (own) return own;
  if (o.seat !== null && o.seat < 0.2 && LOW[act]) return LOW[act]; if (o.seat > 0.3 && HIGH[act]) return HIGH[act];
  if (o.seat !== null && !WORK[act] || o.seat > 0.3 && act === 'greet') {
    const low = o.seat < 0.2; if (act === 'eat' || act === 'drink' || act === 'toast') { const id = act === 'eat' ? 'eat' : 'drink'; return [low ? id + '_floor' : id, id === 'eat' ? ['bowl', 'sticks'] : ['cup']]; }
    if (['sit', 'talk', 'stand', 'sit_stool', 'sit_floor', 'sit_ground', 'beg', 'greet', 'listen', 'wait', 'watch'].includes(act)) return [low ? (act === 'sit_ground' || act === 'beg' ? 'sit_ground' : 'sit_floor') : 'sit_stool', []]; return null;
  }
  if (o.talking >= 0 && !WORK[act]) return [o.talking ? (F ? 'talk_f' : 'talk') : 'listen', []];
  if (WORK[act]) return WORK[act]; if (act === 'talk') return [F ? 'talk_f' : 'talk', []]; if (act === 'walk' || act === 'wait' || act === 'watch' || act === 'listen') return [p.id % 2 ? 'stand_wait' : 'stand', []]; return null;
}
/** is the thing in the hand at this moment? A net that was thrown is not */
export const shown = (m, what) => { const s = MOVES.clips[m.id].shown, l = Array.isArray(s) ? s : s?.[what]; return !l || l.some(([p, q]) => m.u >= p && m.u <= q); };
/** the moments of a walk in which one foot passes the other: from there a step begins without a jump */
const passing = c => c.pass ??= (() => { const S = MOVES.raw.M, y = i => S[((c.first + i) * 58 + 16) * 7 + 5] - S[((c.first + i) * 58 + 20) * 7 + 5], l = []; for (let i = 0; i < c.count; i++) if (y(i) * y((i + 1) % c.count) <= 0) l.push(i / c.count); return l.length ? l : [0]; })();
/** the clock of one body: m keeps the state { id, u, a, b, k, was, mix }; far: metres walked since the last picture */
export function run(m, id, sex, dt, far, size, rate = 1, spot = false) {
  let c = MOVES.clips[id]; if (m.id !== id) { if (m.id && m.a >= 0) { m.was = m.k > 0.5 ? m.b : m.a; m.mix = 0; } else m.mix = 1; const into = c.stride && MOVES.clips[m.id]?.stride; if (!into) { m.odd = ((m.odd || 0.3) * 7.3 + 0.17) % 1; m.u = c.stride ? passing(c)[Math.floor(m.odd * passing(c).length)] : c.loop ? m.odd : 0; } m.id = id; m.over = false; }
  m.u += c.stride ? (far ? far / (c.stride[sex] * size) : dt / c.seconds * (spot ? 1 : 0)) : dt * rate / c.seconds; if (c.loop) m.u -= Math.floor(m.u); else if (m.u >= 1) { m.u = 1; m.over = true; }
  const last = c.loop ? c.count : c.count - 1, f = Math.min(m.u * last, last - 1e-4), i = Math.floor(f); m.a = c.first + i; m.b = c.first + (i + 1) % c.count; m.k = f - i;
  if (m.mix < 1) { m.mix = Math.min(1, m.mix + dt / 0.35); const k = m.mix * m.mix * (3 - 2 * m.mix); m.A = m.was; m.B = m.k > 0.5 ? m.b : m.a; m.K = k; } else { m.A = m.a; m.B = m.b; m.K = m.k; } return m;
}
