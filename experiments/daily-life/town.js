// A town that lives. Every person has a family, a home, a job and a day of their own, and chooses again and again what to do next.
// No drawing here: a city page asks for `people` and draws them; the choices work the same in Node.
//   choice = X.W + (X.U)*(P.V) + b     one row of X for each thing this person could do now, with whom and where
// Four columns of X (warm, grudge, owed, news) come from the memory tensor, so what people remember changes what they do.
import { JOBS, HAPPENINGS, ACTS, words } from './life.js';
import { ERAS } from './eras.js';
import { STEP, field, route } from './nav.js';
import { PAIRS, MOST } from './times.js';
import { Memory, DAY, WARM, GRUDGE, OWED, KNOWN } from './memory.js';
const { min, max, abs, hypot, floor, sin, cos, atan2, PI } = Math, TAU = PI * 2, clamp = v => max(0, min(1, v));

// ---- the table of choices
const FEATURES = ['plan', 'work', 'night', 'late', 'meal', 'hunger', 'tired', 'need', 'dull', 'far', 'full', 'warm', 'grudge', 'owed', 'news', 'pull', 'rain', 'again', 'child', 'old'];
const TRAITS = ['busy', 'social', 'pious', 'curious', 'thrifty', 'kind'];
const TABLE = {
  sleep: { b: -2.4, w: { night: 4.4, late: 1.5, tired: 2.2, work: -0.8, child: 0.5, old: 0.4 } },
  work: { b: 0.2, w: { plan: 1.0, work: 1.5, night: -2.2, again: -0.3, rain: -0.3 }, mod: { work: { busy: 0.8 } } },
  eat_home: { b: -2.4, w: { hunger: 5.4, meal: 1.5, far: -1.2, night: -1 }, mod: { hunger: { thrifty: 0.7 } } },
  eat_out: { b: -3.1, w: { hunger: 5.4, meal: 1.5, far: -1.8, full: -1.6, warm: 1.2, grudge: -6, child: -1.5 }, mod: { hunger: { thrifty: -1.0, social: 0.9 } } },
  shop: { b: -1.9, w: { need: 3.2, far: -1.6, full: -0.6, warm: 1.5, grudge: -6, night: -2, child: -3 }, mod: { need: { thrifty: -0.3 } } },
  tea: { b: -2.0, w: { dull: 2.0, far: -1.4, full: -1.4, warm: 1.0, grudge: -6, work: -0.7, night: -0.6, child: -3, old: 0.5, rain: 0.6 }, mod: { dull: { social: 1.4 } } },
  pray: { b: -2.4, w: { dull: 0.9, far: -1.0, again: -3, night: -1.5, child: -1.5, old: 0.6 }, mod: { dull: { pious: 2.2 } } },
  stroll: { b: -1.9, w: { dull: 2.0, far: -0.8, rain: -1.5, night: -1.6, work: -0.7, again: -0.8 }, mod: { dull: { curious: 0.9, social: -0.3 } } },
  play: { b: -2.0, w: { dull: 2.4, child: 1.7, rain: -1.0, night: -3, work: -0.4, again: -0.6 } },
  visit: { b: -2.7, w: { dull: 1.0, warm: 1.9, owed: 4.6, grudge: -6, far: -1.0, night: -2.0, work: -0.6, again: -2 }, mod: { dull: { social: 1.0, kind: 0.5 } } },
  event: { b: -1.6, w: { pull: 3.0, far: -1.1, full: -0.5, rain: -0.6, tired: -0.7, again: -1.6, work: -0.45 }, mod: { pull: { curious: 1.3, busy: -0.7 } } },
  talk: { b: -1.3, w: { warm: 1.5, grudge: -6, news: 1.5, dull: 0.7, again: -4, work: -0.4, night: -1.5 }, mod: { dull: { social: 1.4 } } },
  help: { b: 0.5, w: { need: 1.6, warm: 1.2, owed: 1.5, grudge: -5, far: -1, child: -3 }, mod: { need: { kind: 1.7, busy: -0.5 } } }
};
const OPT = Object.keys(TABLE), F = FEATURES.length, T = TRAITS.length, K = OPT.length, fi = Object.fromEntries(FEATURES.map((n, i) => [n, i]));
const W = new Float32Array(K * F), V = new Float32Array(K * F * T), B = new Float32Array(K);
OPT.forEach((o, k) => { const r = TABLE[o]; B[k] = r.b; for (const n in r.w) W[k * F + fi[n]] = r.w[n]; for (const n in r.mod || {}) for (const t in r.mod[n]) V[(k * F + fi[n]) * T + TRAITS.indexOf(t)] = r.mod[n][t]; });
const ROWS = 48, X = new Float32Array(ROWS * F);
const HOLD = 0.7;                                                                      // a new wish must beat what one is doing by this much
export const SAY = { sleep: 'going to bed', work: 'at work', eat_home: 'eating at home', eat_out: 'eating out', shop: 'shopping', tea: 'at the tea house', pray: 'at prayer', stroll: 'taking a walk', play: 'playing', visit: 'visiting', event: 'going to see what is on', talk: 'talking', help: 'helping' };

import { FEEL } from './feel.js';
const OUT = new Set(['eat_out', 'shop', 'tea', 'stroll', 'visit', 'play']);
const list = v => Array.isArray(v) ? v : [v];
export class Town {
  /** city: { net, places: [{ kind, name, x, y, z, slots, home }] }; places of kind 'edge' lead out of the town */
  constructor(city, eraId, { people = 200, seed = 1, minute = 0, day = 100 } = {}) {
    this.city = city; this.net = city.net; this.era = ERAS[eraId]; this.r = seed >>> 0 || 1; this.pinned = minute; this.t = day * DAY + 4 * 60; this.memory = null; this.log = []; this.live = []; this.stats = {}; this.rain = 0; this.byKind = new Map(); this.places = [];
    const start = city.net.at(...city.start), F0 = field(city.net, start);
    for (const p of city.places) { const hub = this.net.at(p.x, p.y, p.z, 2.4); if (hub < 0 || F0[hub] === 65535) continue; const q = { ...p, id: this.places.length, hub, slots: (p.slots || []).map(s => ({ ...s, n: this.net.at(s.x, s.y, s.z, 1.7), by: -1 })).filter(s => s.n >= 0 && F0[s.n] !== 65535), inn: 0, spots: null, host: [] }; this.places.push(q); for (const k of [p.kind, ...(p.also || [])]) { if (!this.byKind.has(k)) this.byKind.set(k, []); this.byKind.get(k).push(q); } }
    this.edges = this.byKind.get('edge') || []; this.people = []; this.settle(people); this.newDay();
  }
  rnd() { let t = (this.r = (this.r + 0x6D2B79F5) >>> 0); t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  U(a, b) { return a + (b - a) * this.rnd(); } one(l) { return l[floor(this.rnd() * l.length)]; }
  /** seconds of the visitor's time for one minute of the town */
  get minute() { return this.pinned || max(0.05, FEEL.hour); }
  get day() { return floor(this.t / DAY); } get hour() { return this.t % DAY / 60; } get date() { const d = this.day % 360; return [floor(d / 30) + 1, d % 30 + 1]; }
  /** to another day of the year. Everything people were doing and everything they remember comes along */
  set date([m, d]) {
    const to = floor(this.day / 360) * 360 * DAY + ((m - 1) * 30 + d - 1) * DAY + 4 * 60, by = to - this.t; this.t = to; for (const p of this.people) { p.until += by; p.since += by; if (p.talkTill) p.talkTill += by; if (p.drop) p.drop += by; if (p.trouble) p.trouble += by; for (const k in p.last) p.last[k] += by; p.trail = null; }
    const moved = new Set(); for (const h of this.memory.heads) for (const k of h) if (!moved.has(k)) { moved.add(k); k.t += by; } this.newDay(); for (const p of this.people) if (p.act === 'sleep_side') p.until = this.t + this.wake(p);
  }
  of(kinds) { const out = []; for (const k of list(kinds)) for (const p of this.byKind.get(k) || []) if (!out.includes(p)) out.push(p); return out; }
  first(kinds) { for (const k of list(kinds)) { const l = this.byKind.get(k); if (l?.length) return l; } return []; }

  // ---- who lives here: households first, then their jobs
  settle(n) {
    const era = this.era, homes = this.of('home'), jobs = []; let shops = 0;
    for (const p of this.places) { const job = era.shops[p.kind]; if (!job || !JOBS[job]) continue; jobs.push([job, p]); shops++; }
    const kinds = Object.entries(era.jobs).filter(([j, v]) => v > 0 && j !== 'child' && j !== 'small_child' && j !== 'housewife' && j !== 'elder' && j !== 'pupil' && list(JOBS[j].work).some(k => k === 'home' || this.byKind.has(k))), sum = kinds.reduce((s, [, v]) => s + v, 0), rest = max(0, round(n * 0.62) - jobs.length);
    let left = kinds.map(([j, v]) => ({ j, x: v / sum * rest })); for (const q of left) { while (q.x >= 1) { jobs.push([q.j, null]); q.x--; } } left.sort((a, b) => b.x - a.x); for (const q of left) if (jobs.length < n * 0.62 && q.x > 0.25) jobs.push([q.j, null]);
    const share = (era.jobs.housewife + era.jobs.elder + era.jobs.child + era.jobs.small_child + (era.jobs.pupil || 0)) || 1, others = []; const want = ['housewife', 'elder', 'child', 'small_child', 'pupil'].filter(j => era.jobs[j] && (j !== 'pupil' || this.byKind.has('school')));
    for (const j of want) for (let i = 0; i < round((n - jobs.length) * era.jobs[j] / share); i++) others.push(j);
    for (let i = others.length - 1; i > 0; i--) { const k = floor(this.rnd() * (i + 1)); [others[i], others[k]] = [others[k], others[i]]; }
    let family = 0; const grown = jobs.map(([job, place]) => { const p = this.born(job, place); return p; });
    // families of two to six gather round the grown-ups
    const loose = grown.filter(p => !['monk', 'convict', 'warrior'].includes(p.job)); for (let i = loose.length - 1; i > 0; i--) { const k = floor(this.rnd() * (i + 1)); [loose[i], loose[k]] = [loose[k], loose[i]]; }
    let house = 0; while (loose.length) { const fam = [loose.pop()]; if (loose.length && this.rnd() < 0.55) { const k = loose.findIndex(q => q.woman !== fam[0].woman); if (k >= 0) fam.push(loose.splice(k, 1)[0]); } for (let k = 0; k < 4 && others.length && this.rnd() < 0.6; k++) fam.push(this.born(others.pop(), null)); this.house(fam, ++family, homes, house++); }
    while (others.length) { const fam = []; for (let k = 0; k < 4 && others.length; k++) fam.push(this.born(others.pop(), null)); this.house(fam, ++family, homes, house++); }
    for (const p of this.people) if (!p.home) this.house([p], ++family, p.job === 'monk' ? this.first(['temple', 'pagoda']) : p.job === 'convict' || p.job === 'warrior' ? this.first(['camp', 'gate']) : homes, house++);
    this.memory = new Memory(this.people.length); const N = this.people.length;
    for (const p of this.people) for (const q of this.people) if (p.id < q.id) { if (p.family === q.family) this.memory.bond(p.id, q.id, 0.8); else if (p.place && p.place === q.place) this.memory.bond(p.id, q.id, 0.3); }
    for (const p of this.people) for (let k = 0; k < 4; k++) this.memory.bond(p.id, floor(this.rnd() * N), this.U(0.1, 0.45)); for (let i = 0; i < N; i++) this.memory.base[i * N + i] = 0;
    for (const p of this.people) { p.plan = null; this.put(p, p.home, true); }
  }
  born(job, place) {
    const J = JOBS[job], id = this.people.length, girl = ['housewife', 'washer', 'weaver', 'lady', 'whirler'].includes(job) ? 0.92 : ['guard', 'watchman', 'warrior', 'official', 'monk', 'policeman', 'barber', 'rickshaw', 'scholar', 'student', 'clerk', 'boatman', 'carter', 'smith', 'butcher', 'convict'].includes(job) ? 0 : ['porter', 'builder', 'pupil'].includes(job) ? 0.08 : 0.42, woman = this.rnd() < girl;
    const age = J.small ? round(this.U(3, 6)) : J.group === 'child' ? round(this.U(7, 13)) : job === 'elder' ? round(this.U(58, 78)) : round(this.U(17, 55));
    const p = { id, job, group: J.group, woman, age, face: this.rnd(), dress: this.rnd(), build: this.rnd(), traits: Float32Array.from({ length: T }, () => this.rnd()), pace: J.group === 'child' ? this.U(1.2, 1.5) : age > 57 ? this.U(0.65, 0.85) : this.U(1.0, 1.4), early: this.U(-0.75, 0.75), place: null, home: null, family: 0, name: '', zh: '',
      x: 0, y: 0, z: 0, turn: 0, speed: 0, top: 9, act: 'stand', since: 0, carry: null, inside: true, opt: 'sleep', where: null, slot: null, way: null, at: 0, until: 0, then: null, with: -1, hunger: this.U(0, 0.3), tired: 0, need: this.U(0, 0.8), dull: this.U(0, 0.5), last: {}, side: this.U(0.2, 0.75), shift: 0, trouble: 0, why: null };
    if (J.shifts) p.shift = this.people.filter(q => q.job === job).length % J.shifts.length;
    if (place) { p.place = place; place.host.push(p); } else for (const k of list(J.work)) { const l = this.byKind.get(k); if (!l?.length || k === 'home') continue; p.place = l.reduce((a, b) => b.host.length / max(2, b.slots.length) < a.host.length / max(2, a.slots.length) ? b : a, l[floor(this.rnd() * l.length)]); p.place.host.push(p); break; }
    this.people.push(p); return p;
  }
  house(fam, family, homes, i) {
    const E = this.era, name = this.one(E.names); fam.forEach((p, k) => { p.family = family; const g = this.one(E.given); p.name = p.job === 'monk' ? 'Brother ' + g[0] : `${name[0]} ${g[0]}`; p.zh = p.job === 'monk' ? '釋' + g[1] : name[1] + g[1]; });
    // whoever keeps a shop lives over it; the others share the homes, and many live outside the part of the town one can walk in
    const shop = fam.find(p => p.place && JOBS[p.job].host && p.place.kind !== 'stall' && (p.place.rooms || this.rnd() < 0.5)), beds = homes.reduce((s, h) => s + (h.slots.filter(s => s.act === 'sleep').length || 2), 0), h = shop ? shop.place : homes.length && (!this.edges.length || i * 2.4 < beds * 2.2) ? homes[i % homes.length] : this.edges.length ? this.edges[i % this.edges.length] : homes[0]; for (const p of fam) p.home = p.job === 'monk' ? this.first(['temple', 'home'])[0] : h || this.places[0];
  }

  // ---- the day
  newDay() {
    const E = this.era, [m, d] = this.date, D = this.day; if (this.memory) this.memory.night(this.t); this.dayNo = D; this.today = [];
    for (const f of E.festivals) if (f.day[0] === m && f.day[1] === d) this.today.push(this.plan({ ...f, feast: true, length: 99 }));
    for (const q of E.daily) if (q.every === 1 || (D + q.id.length) % q.every === 0) this.today.push(this.plan(q)); for (const [id, q] of Object.entries(HAPPENINGS)) if (this.rnd() < 1 / q.every) this.today.push(this.plan({ id, ...q, sure: 'usual' }));
    this.today = this.today.filter(Boolean).sort((a, b) => a.from - b.from); this.market = HAPPENINGS.market_day; for (const p of this.people) { p.early += (this.rnd() - 0.5) * 0.2; p.early = max(-1, min(1, p.early)); p.off = E.rest && ['official', 'clerk'].includes(p.job) && D % E.rest === 0; p.seen = null; }
  }
  plan(q) {
    const base = this.day * DAY, [a, b] = q.hours, go = !q.walk, at = go ? this.first(q.at)[0] && this.one(this.first(q.at)) : this.one(this.first(q.walk[0]).concat()) || null; if (!at) return null; const from = base + 60 * (q.feast ? a : this.U(a, max(a, b - (q.length || 0.5)))), e = { ...q, from, till: q.feast ? base + b * 60 : from + 60 * (q.length || 1), at: q.at && !go ? this.one(this.first(q.at)) : at, cast: [], on: false, crowd: 0 };
    if (q.walk) { const to = this.first(q.walk[1]).filter(p => p !== at); if (!to.length) return null; e.to = this.one(to); e.till = from + 240; } return e;
  }
  /** is this person's work on now? */
  onDuty(p) { const J = JOBS[p.job], h = (this.hour - p.early * (J.shifts ? 0.1 : 0.6) + 24) % 24, [a, b] = J.shifts ? J.shifts[p.shift] : J.hours; if (p.off) return false; if (this.shut && J.group !== 'guard' && J.group !== 'monk' && J.group !== 'stage') return false; return h >= a && h < b || h + 24 >= a && h + 24 < b; }
  open(place) { if (['wine', 'tea', 'food', 'lodge'].includes(place.kind) || !this.era.shops[place.kind]) return true; const h = this.hour, [a, b] = this.era.market; return h >= a - 0.5 && h < b || h + 24 < b; }
  curfew() { const c = this.era.curfew, h = this.hour; return !!c && !this.today.some(e => e.night && e.on) && (c[0] > c[1] ? h >= c[0] || h < c[1] : h >= c[0] && h < c[1]); }

  // ---- places to stand, found once round the middle of a place
  spots(pl, crowd = false) {
    const key = crowd ? 'field' : 'spots'; if (pl[key]) return pl[key]; const N = this.net, f = field(N, pl.hub), out = [], room = crowd ? 11 : pl.wide || 4.5, r = Math.ceil(room / STEP), i0 = Math.round((pl.x - N.x0) / STEP), j0 = Math.round((pl.y - N.y0) / STEP), cand = [];
    for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) for (const n of N.cells.get((j0 + b) * N.W + i0 + a) || []) if (f[n] < room * 16 && abs(N.Z[n] - N.Z[pl.hub]) < 0.7 && hypot(a, b) * STEP <= room) cand.push(n);
    for (let i = cand.length - 1; i > 0; i--) { const k = floor(this.rnd() * (i + 1)); [cand[i], cand[k]] = [cand[k], cand[i]]; } for (const n of cand) { if (out.length > (crowd ? 150 : 40)) break; if (this.city.lane?.(N.X[n], N.Y[n])) continue; if (out.every(s => hypot(s.x - N.X[n], s.y - N.Y[n]) > 0.95) && pl.slots.every(s => hypot(s.x - N.X[n], s.y - N.Y[n]) > 0.7)) out.push({ x: N.X[n], y: N.Y[n], z: N.Z[n], n, by: -1, turn: null, free: true }); } return pl[key] = out;
  }
  /** a free seat or standing place for this activity */
  seat(p, pl, act, o = {}) {
    if (pl.kind === 'edge') return { x: pl.x, y: pl.y, z: pl.z, n: pl.hub, by: -1, free: true, gone: true }; const free = s => s.by < 0 || s.by === p.id; if (!o.roam) { const kind = SEATS[act] || act, fit = pl.slots.filter(s => free(s) && (s.act === act || s.act === kind) && (!s.host || o.host || p.place === pl)); if (o.host) { const h = pl.slots.find(s => free(s) && s.host && (s.act === act)) || pl.slots.find(s => free(s) && s.host); if (h) return h; } if (fit.length) return this.one(fit); }
    const sp = this.spots(pl, !!o.crowd).filter(free); if (!sp.length) return null; if (o.near) return sp.reduce((a, b) => hypot(b.x - o.near.x, b.y - o.near.y) + (hypot(b.x - o.near.x, b.y - o.near.y) < 1 ? 9 : 0) < hypot(a.x - o.near.x, a.y - o.near.y) + (hypot(a.x - o.near.x, a.y - o.near.y) < 1 ? 9 : 0) ? b : a); return this.one(sp);
  }
  /** the place opposite somebody who does this alone, for games and fights of two */
  opposite(p, pl, act) {
    const N = this.net; for (const q of this.people) if (q.where === pl && !q.way && q.with < 0 && q.act === act && !(q.mate >= 0) && q !== p && q.slot?.free) { const d = PAIRS[act][0], x = q.x + sin(q.turn) * d, y = q.y - cos(q.turn) * d, n = N.at(x, y, q.z, 0.8); if (n < 0 || abs(N.Z[n] - q.z) > 0.12) continue; return { x, y, z: q.z, n, by: -1, turn: q.turn + PI, free: true, across: q }; } return null;
  }
  put(p, pl, start) { p.x = pl.x; p.y = pl.y; p.z = pl.z; p.node = pl.hub; p.where = pl; p.inside = start; const s = this.seat(p, pl, 'sleep_side'); this.take(p, s && s.act === 'sleep' ? s : null); if (p.slot) { p.x = s.x; p.y = s.y; p.z = s.z; p.node = s.n; p.inside = false; } p.act = 'sleep_side'; p.opt = 'sleep'; p.until = this.t + this.wake(p); }
  take(p, s) { if (p.mate >= 0) { const q = this.people[p.mate]; q.mate = -1; q.second = false; if (PAIRS[q.act]) q.until = min(q.until, this.t + 4); } p.mate = -1; p.second = false; if (s?.across) { p.mate = s.across.id; p.second = true; s.across.mate = p.id; s.across.until = max(s.across.until, this.t + 25); } if (p.slot && p.slot.by === p.id) p.slot.by = -1; p.slot = s; if (s && !s.gone) s.by = p.id; }

  // ---- choosing
  options(p) {
    const out = [], M = this.memory, h = this.hour, duty = this.onDuty(p), child = p.group === 'child', near = (l, n = 3) => { if (l.length <= n) return l; const pick = [...l].sort((a, b) => hypot(a.x - p.x, a.y - p.y) - hypot(b.x - p.x, b.y - p.y)).slice(0, n - 1); pick.push(this.one(l)); return [...new Set(pick)]; };
    const add = (o, place = null, who = -1, x = {}) => { if (out.length < ROWS) out.push({ o, place, who, x }); }, keeper = pl => { const k = pl.host.find(q => q.where === pl && !q.way && JOBS[q.job].host); return k ? k.id : -1; };
    add('sleep', p.home); if (duty) add('work', p.place, -1, { plan: 1 }); add('eat_home', p.home); if (duty && p.place && p.place !== p.home && !child) add('eat_home', p.place);
    if (this.curfew() && !duty) return out;
    if (p.hunger > 0.35) for (const pl of near(this.of(['food', 'wine', 'tea']))) if (pl !== p.place) { const k = keeper(pl); if (k >= 0) add('eat_out', pl, k); }
    if (p.need > 0.4 && !child) for (const pl of near(this.of(['grain', 'stall', 'cloth', 'herbs', 'pots', 'market']).filter(q => this.open(q) && q !== p.place), 5)) { const k = keeper(pl); if (k >= 0) add('shop', pl, k); }
    if (p.dull > 0.25) {
      for (const pl of near(this.of('tea').concat(h > 16 ? this.of('wine') : []))) if (pl !== p.place && !child) { const k = keeper(pl); if (k >= 0) add('tea', pl, k); }
      if (p.job !== 'monk') for (const pl of near(this.of(['temple', 'altar']), 2)) add('pray', pl); for (const pl of near(this.of(['garden', 'bridge', 'square', 'water', 'pagoda']), 4)) add('stroll', pl); if (child) for (const pl of near(this.of(['yard', 'square', 'garden']))) add('play', pl);
      if (!child) { let best = -1, bv = 0.12; for (let k = 0; k < 6; k++) { const q = floor(this.rnd() * this.people.length), v = M.at(p.id, q, WARM) + 2 * M.at(p.id, q, OWED); if (q !== p.id && v > bv && this.people[q].home !== p.home) { bv = v; best = q; } } for (const m of M.heads[p.id]) if (m.did === 'helped' && m.me && M.at(p.id, m.who, OWED) > 0.1) best = m.who; if (best >= 0) add('visit', this.people[best].where && !this.people[best].way && this.people[best].where.kind !== 'edge' ? this.people[best].where : this.people[best].home, best); }
    }
    for (const e of this.today) if (e.on && !e.walk && e.pull > 0 && !(e.women && !p.woman) && !(p.seen === e && this.rnd() < (e.feast ? 0.35 : 0.8))) add('event', e.at, -1, { pull: FEEL.feast * e.pull * (e.feast ? 1 : 0.75), full: e.crowd / (e.feast ? 160 : 60), e });
    if (!p.inside) for (const q of this.around(p, 7)) { if (q.trouble > this.t && p.group !== 'child') add('help', null, q.id, { need: 1 }); else if (q.with < 0 && !(q.mate >= 0) && q.act !== 'sleep_side' && !q.way && abs(p.age - q.age) < 40) add('talk', null, q.id); }
    return out;
  }
  around(p, r) { const out = []; for (const q of this.near(p.x, p.y, r)) if (q !== p && !q.inside && abs(q.z - p.z) < 1.2 && hypot(q.x - p.x, q.y - p.y) < r) out.push(q); return out.length > 8 ? out.slice(0, 8) : out; }
  choose(p, stay = false) {
    const opts = this.options(p), h = this.hour, M = this.memory, meal = this.era.meals.some(([a, b]) => h >= a && h < b) ? 1 : 0, dark = h < 4.2 || h > 21.2 ? 1 : h > 19.5 ? (h - 19.5) / 1.7 : h < 5.2 ? 5.2 - h : 0, duty = this.onDuty(p) ? this.feast && !JOBS[p.job].host && p.group !== 'guard' ? min(1, 1 - 0.65 * FEEL.feast) : FEEL.work : 0, nightJob = JOBS[p.job].night || (JOBS[p.job].hours[1] > 21 && duty), out = [];
    X.fill(0, 0, opts.length * F); let best = null;
    opts.forEach((o, r) => {
      const x = (n, v) => { X[r * F + fi[n]] = v; }, d = o.place ? min(1.5, hypot(o.place.x - p.x, o.place.y - p.y) / 110) : 0; x('plan', (o.x.plan || 0) * duty); x('work', duty); x('night', nightJob && duty ? 0 : dark * (this.party ? 0.35 : this.era.night && h < 24 && h > 12 ? 0.55 : 1)); x('late', h > 22 || h < 3.5 ? 1 : 0); x('meal', meal); x('hunger', p.hunger); x('tired', p.tired); x('need', o.x.need ?? p.need); x('dull', p.dull); x('far', d);
      x('full', o.x.full ?? (o.place && o.place.kind !== 'edge' ? min(1, o.place.inn / max(4, o.place.slots.length * 0.8)) : 0)); x('pull', o.x.pull || 0); x('rain', this.rain); x('again', this.t - (p.last[o.o + (o.who >= 0 && o.o === 'talk' ? o.who : '')] ?? -1e9) < (o.x.e?.feast ? 0 : o.o === 'pray' ? 900 : o.o === 'talk' ? 150 : 80) ? 1 : 0); x('child', p.group === 'child' ? 1 : 0); x('old', p.age > 57 ? 1 : 0);
      if (o.who >= 0) { x('warm', M.at(p.id, o.who, WARM)); { let g = M.at(p.id, o.who, GRUDGE); if (o.place && o.o !== 'visit') for (const k of o.place.host) g = max(g, M.at(p.id, k.id, GRUDGE)); x('grudge', g); } x('owed', M.at(p.id, o.who, OWED)); if (o.o === 'talk') x('news', M.on && M.news(p.id, o.who, this.t) ? 1 : 0); }
      const k = OPT.indexOf(o.o); let s = B[k] + (this.era.taste?.[o.o] || 0); for (let f = 0; f < F; f++) { const v = X[r * F + f]; if (!v) continue; let w = W[k * F + f]; for (let t = 0; t < T; t++) w += (p.traits[t] - 0.5) * 2 * V[(k * F + f) * T + t] * 0.5 + 0.5 * V[(k * F + f) * T + t]; s += v * w; }
      if (stay && o.o === p.opt) s += HOLD; if (FEEL.out !== 1 && OUT.has(o.o)) s += 1.5 * (FEEL.out - 1); if (FEEL.talk !== 1 && o.o === 'talk') s += FEEL.talk < 0.05 ? -9 : Math.log(FEEL.talk); s += (this.rnd() - 0.5) * 0.5; o.s = s; if (!best || s > best.s) best = o;
    });
    p.why = opts.map(o => ({ o: o.o, s: o.s, place: o.place?.name, who: o.who })).sort((a, b) => b.s - a.s).slice(0, 5); return best;
  }

  // ---- doing
  go(p, place, act, mins, o = {}) {
    if (MOST[act] && this.people.reduce((n, q) => n + (q !== p && q.where === place && q.goalAct === act && !q.inside), 0) >= MOST[act]) act = 'watch';
    const s = o.slot || PAIRS[act] && this.opposite(p, place, act) || this.seat(p, place, act, o); if (!s) return false; const from = p.node ?? place.hub; const way = from === s.n ? [s.n] : route(this.net, from, s.n, place.hub); if (!way) return false; this.leave(p); this.take(p, s); p.where = place; place.inn++; p.way = way.length > 1 ? way : null; p.at = 0; p.stuck = 0; p.goalAct = act; p.mins = mins; p.carry = o.carry || null; p.travel = o.travel || 'walk'; p.inside = false; p.with = -1; p.show = !!o.show; if (!p.way) this.arrive(p); else { p.act = p.travel; p.since = this.t; } return true;
  }
  leave(p) { if (p.where && p.inn) p.where.inn = max(0, p.where.inn - 1); p.inn = true; }
  arrive(p) {
    p.way = null; p.speed = 0; const s = p.slot; if (s) { p.node = s.n; if (s.gone) { p.inside = true; } else if (!s.free || s.across) { p.x = s.x; p.y = s.y; p.z = s.z; p.turn = s.turn; } } p.act = p.goalAct; p.since = this.t; p.until = this.t + p.mins; p.carry = p.act.startsWith('carry') ? p.carry : null;
    if (p.act === 'sleep_side' && !(s && s.act === 'sleep')) p.inside = true; if (s && s.free && !s.across && p.where) { if (p.trail) p.turn = p.trail.turn; else { const q = p.watch || p.where, dx = q.x - p.x, dy = q.y - p.y; if (hypot(dx, dy) > 0.8 && p.where.kind !== 'water') p.turn = atan2(dx, -dy); else if (p.where.face !== undefined) p.turn = p.where.face; else p.turn += this.U(-1, 1); } }
    if (PAIRS[p.act] && !(p.mate >= 0)) this.invite(p); this.done(p, p.opt);
  }
  /** a game for two needs a second one: whoever sits about nearby is asked over */
  invite(p) { const q = this.around(p, 14).filter(q => ['tea', 'stroll', 'event', 'visit', 'play', 'work'].includes(q.opt) && !q.way && !q.trail && q.with < 0 && !q.then && !PAIRS[q.act] && !JOBS[q.job].host && (q.group === 'child') === (p.group === 'child') && (p.act !== 'wrestle' || !q.woman && q.age < 50) && (q.opt !== 'work' || q.job === p.job)).sort((a, b) => hypot(a.x - p.x, a.y - p.y) - hypot(b.x - p.x, b.y - p.y))[0]; if (q) { const s = this.opposite(q, p.where, p.act); if (s) this.go(q, p.where, p.act, max(10, p.until - this.t), { slot: s }); else p.until = min(p.until, this.t + 5); } else p.until = min(p.until, this.t + 12); }
  /** what an activity does to the person, and to what others will remember */
  done(p, o) {
    p.last[o] = this.t; const pl = p.where, k = pl && pl.host.find(q => q.where === pl && !q.way && q !== p && JOBS[q.job].host);
    if ((o === 'shop' || o === 'eat_out' || o === 'tea') && k) { const greedy = k.traits[4] > 0.8 && k.traits[5] < 0.35, bad = greedy && o === 'shop' && this.rnd() < 0.12; const seen = bad ? this.around(p, 4).map(q => q.id) : []; this.memory.deed(bad ? 'cheated' : 'served', k.id, p.id, pl.id, this.t, seen); this.count(bad ? 'cheated' : o === 'shop' ? 'sales' : 'meals'); if (bad) this.tell(`${k.name} gave short weight to ${p.name}`, pl); }
    if (o === 'visit') { const q = this.people[p.guest]; if (q && q.where === pl && !q.way) { if (this.memory.at(p.id, q.id, OWED) > 0.1) { this.memory.deed('gave', p.id, q.id, pl.id, this.t); this.count('presents'); this.tell(`${p.name} brought ${q.name} a present in thanks`, pl); } this.chat(p, q); } }
  }
  count(k) { this.stats[k] = (this.stats[k] || 0) + 1; } tell(text, place) { this.log.push({ t: this.t, text, place: place?.name }); if (this.log.length > 300) this.log.splice(0, 100); }
  chat(p, q) {
    const till = this.t + (p.way || q.way ? this.U(1, 4) : this.U(3, 9)); for (const [a, b] of [[p, q], [q, p]]) { a.keep = a.act; a.with = b.id; a.act = a === p ? 'talk' : 'listen'; a.talkTill = till; a.last['talk' + b.id] = this.t; a.dull = clamp(a.dull - 0.12); a.speed = 0; if (!(a.slot && !a.slot.free && !a.way)) a.turn = atan2(b.x - a.x, -(b.y - a.y)); }
    this.memory.deed('talked', p.id, q.id, p.where?.id ?? -1, this.t); this.count('talks'); for (const [a, b] of [[p, q], [q, p]]) { const m = this.memory.news(a.id, b.id, this.t); if (m && this.memory.tell(a.id, b.id, m, this.t)) this.count('gossip'); }
  }
  act(p, c) {
    const o = c.o, U = (a, b) => this.U(a, b), E = this.era; p.opt = o; p.then = null; p.watch = null; p.show = false; p.job2 = null;
    if (o === 'sleep') return this.go(p, p.home, 'sleep_side', this.wake(p)) || this.idle(p, 60);
    if (o === 'eat_home') return this.go(p, c.place, 'eat', U(16, 30), { roam: c.place !== p.home && c.place.kind === 'stall' }) || this.idle(p, 15); if (o === 'eat_out') return this.go(p, c.place, 'eat', U(18, 40));
    if (o === 'shop') { const k = this.people[c.who]; return this.go(p, c.place, 'haggle', U(6, 14), { near: k }) && (p.watch = k, p.then = () => { p.need = 0.05; p.opt = 'shop'; return this.go(p, p.home, 'stand', 3, { travel: 'carry_arms', carry: 'basket' }); }, true); }
    if (o === 'tea') return this.go(p, c.place, this.hour > 17 || !E.tea ? 'drink' : this.rnd() < 0.2 ? 'board_game' : 'drink', U(25, 60)); if (o === 'pray') return this.go(p, c.place, this.rnd() < 0.5 ? 'kneel_pray' : 'offer_incense', U(8, 16)); if (o === 'stroll') return this.go(p, c.place, c.place.kind === 'water' || c.place.kind === 'bridge' ? 'watch' : 'stand', U(4, 14), { travel: 'stroll' }); if (o === 'play') return this.go(p, c.place, this.one(['child_run', 'child_squat_play', 'kick_ball', 'child_squat_play']), U(8, 20));
    if (o === 'visit') { p.guest = c.who; return this.go(p, c.place, 'talk', U(12, 25), { near: this.people[c.who], carry: this.memory.at(p.id, c.who, OWED) > 0.1 ? 'present' : null }); }
    if (o === 'event') { const e = c.x.e; p.seen = e; const perform = (e.workers || []).includes(p.job) || (!e.workers && this.rnd() < 0.3), ok = this.go(p, perform && p.place && e.at.kind === 'theatre' ? p.place : e.at, perform ? this.one(e.acts) : this.one(e.acts.filter(a => AUDIENCE.has(a)).concat('watch')), e.feast ? U(35, 100) : U(18, 50), { show: perform, crowd: e.feast }); return ok; }
    if (o === 'talk') { const q = this.people[c.who]; if (q.with >= 0) return false; this.chat(p, q); p.until = p.talkTill; return true; } if (o === 'help') { const q = this.people[c.who]; if (q.trouble < this.t) return false; q.trouble = this.t + 3; p.act = 'load_unload'; p.until = this.t + 4; p.since = this.t; p.way = null; p.then = null; p.turn = atan2(q.x - p.x, -(q.y - p.y)); this.memory.deed('helped', p.id, q.id, -1, this.t, this.around(p, 9).map(w => w.id)); this.count('helped'); this.tell(`${p.name} helped ${q.name}, who had dropped a load`); return true; }
    return this.task(p);
  }
  /** how long to sleep: until shortly before one's work, or a nap */
  wake(p) { const J = JOBS[p.job], start = (J.shifts ? J.shifts[p.shift][0] : J.hours[0]) - 0.6 + p.early * 0.6, left = ((start - this.hour) % 24 + 24) % 24; return left > 12 ? this.U(40, 90) : left * 60 + this.U(0, 25); }
  idle(p, mins) { p.act = 'stand'; p.until = this.t + mins; p.since = this.t; p.way = null; return true; }
  /** the next piece of work: a step of the job, a load to carry, or a round from door to door */
  task(p) {
    const J = JOBS[p.job], [m] = this.date; const post = J.host && J.tasks.find(t => t.at === 'work'); if (post && p.place && p.lastTask && this.rnd() < 0.55) return this.go(p, p.place, post.act, this.U(...post.min), { host: true });
    const list0 = J.tasks.filter(t => (!t.months || t.months.includes(m)) && (!t.south || this.era.south) && (!t.eras || t.eras.includes(this.era.id)) && !this.era.never?.includes(t.act)); let w = list0.reduce((s, t) => s + t.w * (t === p.lastTask ? 0.45 : 1), 0) * this.rnd(), t = list0[0]; for (const q of list0) { w -= q.w * (q === p.lastTask ? 0.45 : 1); if (w <= 0) { t = q; break; } } p.lastTask = t;
    const where = k => k === 'work' || (k === 'home' && !t.haul && !t.rounds) ? (k === 'work' ? p.place || p.home : p.home) : (l => l.length ? l.reduce((a, b) => { const v = q => hypot(q.x - p.x, q.y - p.y) + (q === p.place ? -40 : 0) + q.inn * 3 + this.rnd() * 70; return v(b) < v(a) ? b : a; }) : null)(this.of(k === 'work' ? [] : k));
    if (t.haul) { const a = where(t.haul[0]), b = where(t.haul[1]); if (!a || !b || a === b) return this.go(p, p.place || p.home, 'stand_wait', 8); p.haul = b.name; if (!this.go(p, a, t.first || 'load_unload', this.U(3, 7), { travel: t.act === 'pull_rickshaw' ? t.act : 'walk' })) return false; p.then = () => { p.opt = 'work'; if (!this.go(p, b, t.last || 'load_unload', this.U(3, 6), { travel: t.act, carry: ACTS[t.act][2] || 'load' })) return false; if (this.rnd() < 0.06 && p.way) p.drop = this.t + this.U(6, 25); this.count('loads'); return true; }; return true; }
    if (t.rounds) { const l = this.of(t.rounds); if (!l.length) return this.idle(p, 10); let left = 3 + floor(this.rnd() * 4); const next = () => { if (left-- <= 0) return false; p.opt = 'work'; const at = l.reduce((a, b) => { const v = q => (q === p.where ? 1e3 : 0) + hypot(q.x - p.x, q.y - p.y) + this.rnd() * 60; return v(b) < v(a) ? b : a; }), ok = this.go(p, at, t.act, this.U(...t.min), { travel: t.carry === 'patrol' ? 'patrol' : t.carry || 'walk', roam: true, carry: t.carry && ACTS[t.carry]?.[2] }); if (ok) p.then = next; return ok; }; return next(); }
    const at = where(t.at); if (!at) return this.go(p, p.place || p.home, 'stand_wait', 10); return this.go(p, at, t.act, this.U(...t.min), { host: J.host && at === p.place, roam: t.roam, show: t.show });
  }

  // ---- time
  /** sec: seconds of the visitor's time. People walk at their real pace; the clock of the town runs faster (`minute` seconds for one minute) */
  step(sec) {
    const dm = sec / this.minute; this.t += dm; if (this.day !== this.dayNo) this.newDay(); this.shut = this.today.some(e => e.feast && e.shut === 'work'); this.feast = this.today.some(e => e.feast && e.on && e.pull >= 1); this.party = this.today.some(e => e.night && e.on); this.events(); this.grid();
    // while a visitor looks on, those far away move every third time, three times as far, and only two people a picture think about what to do next: nobody sees it, and no picture comes late
    const Y = sec <= 0.1 ? this.you : null, turn = this.turn3 = ((this.turn3 || 0) + 1) % 3, one = sec, odm = dm; let minds = 0;
    for (const p of this.people) {
      let sec = one, dm = odm; if (Y && hypot(p.x - Y.x, p.y - Y.y) > 70) { if (p.id % 3 !== turn) continue; sec *= 3; dm *= 3; }
      const asleep = p.act === 'sleep_side', eat = p.act === 'eat'; p.hunger = clamp(p.hunger + dm * (asleep ? 0.0004 : eat ? -0.05 : 0.0027)); p.tired = clamp(p.tired + dm * (asleep ? -0.0026 : 0.0010)); p.dull = clamp(p.dull + dm * (p.opt === 'work' ? 0.0022 : ['tea', 'stroll', 'play', 'event', 'visit', 'pray'].includes(p.opt) && !p.way ? -0.02 : asleep ? -0.001 : 0.0008)); p.need = clamp(p.need + dm * 0.0004);
      if (p.trail) { this.follow(p, sec); continue; }
      if (p.trouble && p.trouble < this.t) { p.trouble = 0; } if (p.drop && this.t > p.drop && p.way) { p.drop = 0; p.trouble = this.t + 7; p.act = 'load_unload'; p.speed = 0; this.count('dropped'); for (const q of this.around(p, 11)) if (q.with < 0 && !q.trouble && q.act !== 'sleep_side') { const c = this.choose(q, true); if (c && c.o === 'help' && this.act(q, c)) break; } } if (p.trouble) continue;
      if (p.with >= 0) { if (this.t < p.talkTill) { if (((this.t * 0.7 + min(p.id, p.with)) | 0) % 2 === (p.id < p.with ? 0 : 1)) p.act = 'talk'; else p.act = 'listen'; continue; } p.with = -1; p.act = p.way ? p.travel : p.keep; }
      if (!asleep && !(p.mate >= 0) && p.group !== 'guard' && (this.t + p.id * 0.37) % 5 < dm) this.meet(p); if (p.with >= 0) continue;
      if (p.way) this.walk(p, sec); else if (this.t >= p.until) { if (!Y || ++minds < 3) this.next(p); } else if (!asleep && (this.t + p.id) % 14 < dm) { const c = this.choose(p, true); if (c && c.o !== p.opt && !(p.mate >= 0) && (c.o === 'event' || c.o === 'talk' || c.o === 'help' || c.o === 'eat_home' || c.o === 'eat_out' || c.o === 'sleep') && !(p.then && c.o !== 'help')) this.begin(p, c); }
    }
  }
  /** passing somebody one knows: a word or two, more often if one likes them or has news */
  meet(p) {
    if (p.group === 'child' && p.age < 7) return; if (this.you && hypot(this.you.x - p.x, this.you.y - p.y) < 2.6 && abs(this.you.z - p.z) < 1.5) return; if (this.city.lane?.(p.x, p.y)) return; for (const q of this.around(p, p.way ? 2.2 : 3)) { if (q.with >= 0 || q.trouble || q.trail || q.act === 'sleep_side' || q.act === 'chant' || q.act === 'act_on_stage') continue; const M = this.memory, w = M.at(p.id, q.id, WARM), known = M.at(p.id, q.id, KNOWN); if (M.at(p.id, q.id, GRUDGE) > 0.1 || this.t - (p.last['talk' + q.id] ?? -1e9) < 140) continue;
      const news = M.on && M.news(p.id, q.id, this.t), odds = (p.way || q.way ? 0.05 : 0.09) + 0.35 * w + 0.15 * known + (news ? 0.3 : 0) + 0.12 * (p.traits[1] - 0.5) + (p.opt === 'tea' && q.opt === 'tea' ? 0.25 : 0); if (this.rnd() < odds * FEEL.talk * (p.travel?.startsWith('carry') && p.way ? 0.3 : 1)) { this.chat(p, q); return; } }
  }
  next(p) { p.with = -1; p.trouble = 0; const then = p.then; p.then = null; if (then && then()) return; if (p.act === 'eat') { p.hunger = 0; } this.begin(p, this.choose(p)); }
  begin(p, c) { if (!c || !this.act(p, c)) { this.idle(p, 3 + this.rnd() * 5); p.opt = 'stroll'; } }
  walk(p, sec) {
    const N = this.net, w = p.way, k = min(w.length - 1, p.at + 4), a = w[min(w.length - 1, p.at + 1)], b = w[k], near = k === w.length - 1; if (near && p.slot && hypot(p.slot.x - p.x, p.slot.y - p.y) < 0.9) { const d = hypot(p.slot.x - p.x, p.slot.y - p.y) || 1, m = min(1, max(0.5, p.pace * 0.8) * sec / d); p.x += (p.slot.x - p.x) * m; p.y += (p.slot.y - p.y) * m; if (hypot(p.slot.x - p.x, p.slot.y - p.y) < 0.12 || sec > 0.3) { if (p.slot.free) { p.x = p.slot.x; p.y = p.slot.y; } p.z = p.slot.z; this.arrive(p); } return; }
    let tx = (N.X[a] + N.X[b]) / 2, ty = (N.Y[a] + N.Y[b]) / 2; const ux = N.X[b] - N.X[w[p.at]], uy = N.Y[b] - N.Y[w[p.at]], ul = hypot(ux, uy) || 1;   // keep to the right, each in their own track
    if (!near && N.cost[a] < 1.1 && N.cost[b] < 1.1) { tx += uy / ul * p.side; ty -= ux / ul * p.side; } let gx = tx - p.x, gy = ty - p.y; const l = hypot(gx, gy) || 1; gx /= l; gy /= l;
    let go = p.pace * (p.travel === 'stroll' ? 0.7 : p.travel.startsWith('carry_pole') ? 1.1 : p.travel === 'push_cart' ? 0.8 : 1) * (this.rain && p.travel === 'walk' ? 1.25 : 1); if (go > p.top) go = p.top;
    if (sec < 0.3) for (const q of this.near(p.x, p.y, 1.3)) { if (q === p || q.inside || abs(q.z - p.z) > 1) continue; const ox = q.x - p.x, oy = q.y - p.y, r = hypot(ox, oy); if (r > 1.1 || r < 0.01) continue; const ahead = (ox * gx + oy * gy) / r; if (ahead > 0.3) { const s = (1.1 - r) * 0.9, side = ox * gy - oy * gx > 0 ? -1 : 1; gx += gy * s * side; gy -= gx * s * side; if (r < 0.55 && q.way) go *= 0.55; } }
    if (this.you && sec < 0.3) { const ox = this.you.x - p.x, oy = this.you.y - p.y, r = hypot(ox, oy); const room = N.cost[a] < 1.1 && N.cost[b] < 1.1 ? 2.8 : 1.4, ahead = (ox * gx + oy * gy) / (r || 1); if (r < room && r > 0.01 && abs(this.you.z - p.z) < 1.2 && ahead > 0.2) { const s = (room - r) * 0.7, side = ox * gy - oy * gx > 0 ? -1 : 1, x = gx; gx += gy * s * side; gy -= x * s * side; if (r < 0.7) go *= 0.5; } }   // round the visitor, in good time
    if (this.herd && sec < 0.3) for (const b of this.herd.around(p.x, p.y)) { if (abs(b.z - p.z) > 1.2) continue; const ox = b.x - p.x, oy = b.y - p.y, r = hypot(ox, oy) || 0.01, gap = r - b.r, on = (ox * gx + oy * gy) / r; if (gap < 1.5 && on > 0.1) { const s = (1.6 - gap) * 0.9, side = ox * gy - oy * gx > 0 ? -1 : 1, x = gx; gx += gy * s * side; gy -= x * s * side; } if (gap < 0.3) { gx -= ox / r * (0.3 - gap) * 5; gy -= oy / r * (0.3 - gap) * 5; } }   // round oxen, carts and donkeys
    const m = min(l, go * sec), g = hypot(gx, gy) || 1; p.x += gx / g * m; p.y += gy / g * m; p.speed = go; const want = atan2(gx, -gy); let q = (want - p.turn + PI * 5) % TAU - PI; p.turn += q * min(1, sec * 7);
    let at = p.at, bd = 1e9; for (let i = p.at; i <= min(w.length - 1, p.at + max(5, Math.ceil(m / STEP) + 4)); i++) { const d = hypot(N.X[w[i]] - p.x, N.Y[w[i]] - p.y) + abs(N.Z[w[i]] - p.z) * 0.3 - (i - p.at) * 0.02; if (d < bd) { bd = d; at = i; } } if (at === p.at) { p.stuck += sec; if (p.stuck > 3) { p.stuck = 0; at = min(w.length - 1, at + 1); p.x = N.X[w[at]]; p.y = N.Y[w[at]]; } } else p.stuck = 0; p.at = at; p.node = w[at]; p.z += (N.Z[w[at]] - p.z) * min(1, sec * 9); if (at === w.length - 1 && !(p.slot && hypot(p.slot.x - p.x, p.slot.y - p.y) > 2)) { if (p.slot) { p.x = p.slot.free ? N.X[w[at]] : p.slot.x; p.y = p.slot.free ? N.Y[w[at]] : p.slot.y; p.z = p.slot.z; } this.arrive(p); }
  }
  // ---- what goes on: feasts, shows, processions
  events() {
    for (const e of this.today) {
      if (!e.on && !e.over && this.t >= e.from && this.t < e.till) { e.on = true; if (e.pull >= 0.5 || e.feast) this.tell(e.name, e.at); if (e.walk) this.march(e); }
      if (!e.on) continue; if (!e.walk) { e.crowd = e.at.inn; if (e.two && !e.did) { e.did = true; const c = this.near(e.at.x, e.at.y, 9).filter(p => !p.inside && !p.way && p.group !== 'child').slice(0, 2); if (c.length === 2) { this.memory.deed('quarrel', c[0].id, c[1].id, e.at.id, this.t, this.around(c[0], 9).map(q => q.id)); this.chat(c[0], c[1]); } else e.till = this.t; } }
      if (this.t >= e.till || (e.walk && e.cast.every(p => !p.trail))) { e.on = false; e.over = true; for (const p of e.cast) p.trail = null; }
    }
  }
  /** a train of people behind a leader */
  march(e) {
    const way = route(this.net, e.at.hub, e.to.hub), busy = ['sleep_side']; if (!way) { e.till = this.t; return; } const pool = this.people.filter(p => !p.trail && !p.slot?.gone && !busy.includes(p.act) && p.group !== 'child' && (!e.workers || e.workers.includes(p.job)) && !JOBS[p.job].host && p.job !== 'guard').sort((a, b) => hypot(a.x - e.at.x, a.y - e.at.y) - hypot(b.x - e.at.x, b.y - e.at.y)).slice(0, e.train);
    e.cast = pool; pool.forEach((p, i) => { this.leave(p); this.take(p, null); p.inn = false; p.inside = false; p.then = null; p.way = null; p.with = -1; p.trail = { e, way, s: -i * 1.25, side: e.train > 4 ? (i % 2 ? 0.45 : -0.45) : 0, turn: p.turn }; p.act = e.acts[i === 0 ? 0 : i < 3 ? min(1, e.acts.length - 1) : e.acts.length - 1]; p.carry = ACTS[p.act]?.[2] || null; p.opt = 'event'; p.since = this.t; });
  }
  follow(p, sec) {
    const T0 = p.trail, N = this.net, w = T0.way; T0.s += sec * 0.95; const i = max(0, T0.s) / STEP, k = min(w.length - 1, floor(i)); if (k >= w.length - 1) { p.trail = null; p.node = w[w.length - 1]; p.carry = null; p.speed = 0; this.next(p); return; }
    const a = w[k], b = w[min(w.length - 1, k + 3)], f = i - k, c = w[min(w.length - 1, k + 1)], ux = N.X[b] - N.X[a], uy = N.Y[b] - N.Y[a], l = hypot(ux, uy) || 1, side = N.cost[a] < 1.1 ? T0.side : T0.side * 0.3, x = N.X[a] + (N.X[c] - N.X[a]) * f + uy / l * side, y = N.Y[a] + (N.Y[c] - N.Y[a]) * f - ux / l * side, d = hypot(x - p.x, y - p.y), m = min(1, d > 6 ? sec * 1.5 / d * 1.6 : sec * 4); p.x += (x - p.x) * m; p.y += (y - p.y) * m; p.z += (N.Z[a] - p.z) * min(1, sec * 8); p.speed = 0.95; p.node = a; let q = (atan2(ux, -uy) - p.turn + PI * 5) % TAU - PI; p.turn += q * min(1, sec * 5);
  }
  grid() { const g = this.cells ||= new Map(); g.clear(); for (const p of this.people) { if (p.inside) continue; const k = floor(p.x / 4) * 4096 + floor(p.y / 4); let l = g.get(k); if (!l) g.set(k, l = []); l.push(p); } }
  near(x, y, r) { const out = []; for (let i = floor((x - r) / 4); i <= floor((x + r) / 4); i++) for (let j = floor((y - r) / 4); j <= floor((y + r) / 4); j++) { const l = this.cells?.get(i * 4096 + j); if (l) out.push(...l); } return out; }

  // ---- for the visitor
  title(p) { return p.job.replace(/_/g, ' ').replace('small child', 'child'); }
  /** one line about what somebody is doing */
  doing(p) { const at = p.where?.name; if (p.trail) return p.trail.e.name.toLowerCase(); if (p.trouble) return 'picking up a dropped load'; if (p.with >= 0) return `talking with ${this.people[p.with].name}`; if (p.way) { if (p.travel.startsWith('carry') || ['push_cart', 'deliver_food', 'pull_rickshaw', 'haul_stone'].includes(p.travel)) return `${words(p.travel)}${at ? ' to ' + at : ''}`; return `${p.opt === 'sleep' ? 'going home' : p.opt === 'work' ? 'going to work' : p.opt === 'event' ? 'going to see what is on' : 'on the way'}${at && p.opt !== 'sleep' ? ', to ' + at : ''}`; } return `${words(p.act)}${at && p.act !== 'sleep_side' ? ', ' + at : ''}`; }
  remembers(p) { const M = this.memory; return [...M.heads[p.id]].map(m => ({ ...m, k: M.strength(m, this.t) })).sort((a, b) => b.k * (DEEDS[b.did] || 1) - a.k * (DEEDS[a.did] || 1)).slice(0, 5).map(m => { const who = m.who === p.id ? 'I' : this.people[m.who].name, whom = m.whom === p.id ? 'me' : m.whom >= 0 ? this.people[m.whom].name : ''; const ago = floor(this.day - m.t / DAY + 1e-6) + (floor(m.t / DAY) < this.day ? 1 : 0), when = floor(m.t / DAY) === this.day ? 'today' : ago <= 1 ? 'yesterday' : ago + ' days ago', did = { served: ['sold good things to'], cheated: ['cheated'], helped: ['helped'], gave: ['brought a present to'], quarrel: ['quarrelled with'], talked: ['talked with'], stole: ['stole from'], feast: ['celebrated with'] }[m.did][0]; return `${who} ${did} ${whom}, ${when}${m.how === 'heard' ? ' (told by ' + this.people[m.from]?.name + ')' : m.how === 'saw' ? ' (saw it)' : ''}`; }); }
}
const round = Math.round, DEEDS = { talked: 0.2, served: 0.4, cheated: 3, stole: 3, helped: 2.5, gave: 2, quarrel: 1.5 };
/** which sort of seat an activity can use */
const SEATS = { sleep_side: 'sleep', eat: 'sit', drink: 'sit', sit_stool: 'sit', sit_floor: 'sit', sew: 'sit', spin: 'sit', read_aloud: 'write', count: 'sell', play_music: 'music', bellows: 'hammer_forge', kneel_pray: 'pray', offer_incense: 'pray', chant: 'pray', nurse_child: 'sit', watch: 'sit', clap: 'sit', listen: 'sit', smoke: 'sit', read_news: 'sit', tell_story: 'show', act_on_stage: 'show', dance: 'show', puppet: 'show', whirl: 'show' };
const AUDIENCE = new Set(['watch', 'clap', 'listen', 'stroll', 'talk', 'drink', 'eat', 'toast', 'look_moon', 'haggle', 'greet', 'bow_deep', 'offer_incense', 'kneel_pray', 'hold_lantern', 'fly_kite', 'sweep_tomb', 'kick_ball', 'stand_wait', 'read_aloud', 'sing', 'sew']);
export { TABLE, OPT };
