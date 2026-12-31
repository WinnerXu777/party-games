// A whole town as plain data, and back. Goods, coins and orders are plain already (economy.js); here are the people, their memories and the day.
// What is not kept: the few steps somebody had planned next. On waking, whoever was walking stands where they were and chooses anew; a porter still has the load.
import { LivingTown } from './living.js'; import { JOBS, HAPPENINGS } from '../daily-life/life.js'; import { PAIRS } from '../daily-life/times.js';
const floor5 = v => Math.round(v * 1e5) / 1e5, floor0 = v => Math.round(v * 1000) / 1000, HOW = ['self', 'saw', 'heard'];
/** memories are most of a town. What happened is written once, and each head only says which it knows and from whom. Version 1 wrote everything into every head */
function few(all) {
  const at = new Map(), did = [], what = [], heads = []; for (const h of all) { const l = []; for (const m of h) { let i = at.get(m.id); if (i === undefined) { at.set(m.id, i = what.length / 6); let d = did.indexOf(m.did); if (d < 0) d = did.push(m.did) - 1; what.push(m.id, d, m.who, m.whom, m.place, Math.round(m.t * 100) / 100); } l.push(i, HOW.indexOf(m.how), m.from); } heads.push(l); }
  return { did, what, heads };
}
function full({ did, what, heads }) { return heads.map((h, p) => { const l = []; for (let k = 0; k < h.length; k += 3) { const i = h[k] * 6; l.push({ id: what[i], did: did[what[i + 1]], who: what[i + 2], whom: what[i + 3], place: what[i + 4], t: what[i + 5], how: HOW[h[k + 1]], from: h[k + 2], me: what[i + 3] === p }); } return l; }); }
export const VERSION = 2; const SKIP = new Set(['why', 'watch', 'then', 'way', 'trail', 'seen', 'slot', 'place', 'home', 'where', 'traits', 'last', 'lastTask', 'job2']), KEEP = 60;
export function pack(T) {
  const people = T.people.map(p => {
    const q = {}; for (const k in p) { const v = p[k]; if (SKIP.has(k) || v === undefined || v !== null && typeof v === 'object' || typeof v === 'function') continue; q[k] = typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 1e6) / 1e6 : v; }
    const s = p.slot, fixed = s && p.where ? p.where.slots.indexOf(s) : -1; q.traits = Array.from(p.traits, floor5); q.last = {}; for (const k in p.last) if (T.t - p.last[k] < 1440 || !k.startsWith('talk')) q.last[k] = Math.round(p.last[k] * 100) / 100; q.place = p.place?.id ?? -1; q.home = p.home?.id ?? -1; q.where = p.where?.id ?? -1; q.task = p.lastTask ? JOBS[p.job].tasks.indexOf(p.lastTask) : -1; q.seen = p.seen ? T.today.indexOf(p.seen) : -1; q.moving = !!(p.way || p.trail); if (fixed >= 0) q.seat = fixed; else if (s && !q.moving) q.spot = { x: s.x, y: s.y, z: s.z, n: s.n, gone: !!s.gone, turn: s.turn ?? null }; return q;
  });
  const M = T.memory, bonds = []; for (let i = 0, B = M.base, n = B.length; i < n; i++) if (B[i]) bonds.push(i, floor0(B[i])); const eco = { ...T.eco.s, history: T.eco.s.history.slice(-KEEP) };
  return { v: VERSION, city: T.city.name, era: T.era.id, t: T.t, r: T.r, rain: T.rain, dayNo: T.dayNo, mornings: T.mornings, looked: T.looked, stats: T.stats, log: T.log.slice(-60), people, memory: { events: M.events, ...few(M.heads), bonds, told: M.told.map((m, p) => { const now = new Set(M.heads[p].map(k => k.id)); return [...m].map(([q, l]) => [q, l.filter(i => now.has(i))]).filter(([, l]) => l.length); }), now: M.now }, today: T.today.map(e => ({ ...e, at: e.at.id, to: e.to ? e.to.id : null, cast: [] })), eco };
}
export function unpack(city, d) {
  if (d.v !== VERSION && d.v !== 1) throw new Error(`a town saved as version ${d.v}, this is version ${VERSION}`); d = JSON.parse(JSON.stringify(d)); return new LivingTown(city, d.era, { people: 0, saved: d });
}
/** fills a fresh, empty town with what was saved. Called by LivingTown before anything has happened in it */
export function wake(T, d) {
  T.r = d.r; T.t = d.t; T.rain = d.rain; T.dayNo = d.dayNo; T.stats = d.stats; T.log = d.log; for (const p of T.places) { p.host = []; p.inn = 0; p.spots = null; p.field = null; for (const s of p.slots) s.by = -1; } const at = i => i >= 0 ? T.places[i] : null; T.people = [];
  T.today = d.today.map(e => ({ ...e, at: at(e.at), to: e.to === null ? undefined : at(e.to) })); T.market = HAPPENINGS.market_day;
  for (const q of d.people) {
    const { task, seat, spot, moving, seen, ...rest } = q, p = { ...rest, traits: Float32Array.from(q.traits), place: at(q.place), home: at(q.home), where: at(q.where), slot: null, way: null, then: null, watch: null, why: null, trail: null, job2: null, lastTask: task >= 0 ? JOBS[q.job].tasks[task] : undefined, seen: seen >= 0 ? T.today[seen] : null }; T.people.push(p); if (p.place) p.place.host.push(p);
    if (p.with >= 0) { p.act = p.keep && !moving ? p.keep : 'stand'; p.with = -1; } if (moving) { p.act = 'stand'; p.speed = 0; p.until = T.t; p.inn = false; p.to = undefined; p.carry = null; p.drop = 0; } else { if (seat !== undefined && p.where) { p.slot = p.where.slots[seat]; p.slot.by = p.id; } else if (spot) p.slot = { ...spot, by: p.id, free: true }; if (p.where && p.inn) p.where.inn++; }
    if (p.mate >= 0 || PAIRS[p.act]) { p.mate = -1; p.second = false; p.until = Math.min(p.until, T.t + 2); }
  }
}
export function remember(T, d) { const M = T.memory, m = d.memory; for (let i = 0; i < m.bonds.length; i += 2) M.base[m.bonds[i]] = m.bonds[i + 1]; M.told = m.told.map(l => new Map(l)); M.load(m.what ? { ...m, heads: full(m) } : m, m.now ?? T.t); const n = M.n; for (let i = 0; i < n * n; i++) if (M.base[i] && !M.M[i * 4]) M.sum(Math.floor(i / n), i % n, M.now); }
