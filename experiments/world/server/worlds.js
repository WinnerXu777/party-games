// The rules of owned worlds, without any web in them. A world has an owner, up to eight members, one invite code, and runs only while somebody is in it.
import { createHash, randomBytes, randomInt } from 'node:crypto'; import { pack, unpack } from '../save.js'; import { No } from '../players.js';
export const RULES = { members: 8, devices: 6, awake: 4, worlds: 200, grace: 120e3, blink: 15e3, dayAway: 864e5, missed: 3, dawn: 210, save: 180e3, linger: 5000, still: 20e3, together: 4, idle: 30, step: 0.2, slice: 50 };
const COLORS = ['#c4321e', '#0080a0', '#8a5a00', '#6a3fa0', '#2c7a3f', '#b0307a', '#3556b8', '#5b6470'];
export class Refused extends Error { constructor(status, why, say) { super(say); this.status = status; this.why = why; } }
const no = (status, why, say) => { throw new Refused(status, why, say); }, hash = s => createHash('sha256').update(String(s)).digest('hex'), LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', word = n => Array.from({ length: n }, () => LETTERS[randomInt(LETTERS.length)]).join(''), tidy = s => String(s ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
export const text = (s, n, or) => String(s ?? '').normalize('NFC').replace(/[\p{C}\p{Z}]+/gu, ' ').trim().slice(0, n).trim() || or;
const key = () => randomBytes(24).toString('base64url'), four = s => s.match(/.{4}/g).join('-');
export class Worlds {
  /** build(name) -> a new town; city(name) -> the ground for a saved one; grown() -> a town that is ready already, packed, or null */
  constructor({ store, build, city, grown = null, now = Date.now, rules = {} }) { Object.assign(this, { store, build, city, grown, now }); this.R = { ...RULES, ...rules }; this.all = new Map(); this.live = new Map(); this.opening = new Map(); }
  async start() { for (const r of await this.store.list()) this.all.set(r.id, r); return this; }

  // ---- who
  get(id) { return this.all.get(id) || no(404, 'gone', 'This world does not exist any more.'); }
  who(id, k) { const w = this.get(id), h = k && hash(k), m = h && w.members.find(m => m.keys.includes(h)); return m || no(403, 'stranger', 'This device has no key to this world.'); }
  owner(id, k) { const m = this.who(id, k); return m.owner ? m : no(403, 'owner', 'Only the owner of the world can do that.'); }
  member(p, owner) { const k = key(), rec = word(20); return { m: { id: word(8), name: text(p?.name, 16, 'Player'), animal: text(p?.animal, 12, ''), color: /^#[0-9a-f]{6}$/i.test(p?.color) ? p.color : '#888888', owner, keys: [hash(k)], recovery: hash(rec), since: this.now() }, key: k, recovery: four(rec) }; }
  newCode() { let c; do c = word(8); while ([...this.all.values()].some(w => w.code === c)); return c; }
  /** what a member may know. Hashes never leave the server */
  view(id, m) { const w = this.get(id), l = this.live.get(id), here = l ? l.here : new Map(); return { id: w.id, name: w.name, era: w.era, you: m.id, owner: m.owner, away: w.away, code: m.owner || w.share ? four(w.code) : null, members: w.members.map(q => ({ id: q.id, name: q.name, animal: q.animal, color: q.color, owner: q.owner, here: !!here.get(q.id) })), may: this.may(w, m), awake: !!l, day: w.day ?? null, first: w.first, seen: w.seen }; }
  present(w) { const l = this.live.get(w.id), o = w.members.find(m => m.owner); return !!l && (!!l.here.get(o.id) || this.now() - l.ownerSeen < this.R.grace); }
  may(w, m) { return m.owner || w.away || this.present(w); }

  // ---- making, joining, coming back
  async create(p, name) {
    if (this.all.size >= this.R.worlds) no(503, 'full', 'There is no room for another world on this server.'); const { m, key: k, recovery } = this.member(p, true), ready = await this.grown?.(), T = ready ? null : this.build('song'), town = ready || T, first = Math.floor(town.t / 1440), w = { id: word(12).toLowerCase(), name: text(name, 28, `${m.name}'s town`), era: 'song', code: this.newCode(), away: false, created: this.now(), seen: this.now(), day: 1, first, members: [m] };
    this.all.set(w.id, w); try { if (T) await this.early(T, T.t + this.R.dawn); await this.store.put(w.id, w, ready || pack(T)); } catch (e) { this.all.delete(w.id); throw e; } return { id: w.id, key: k, recovery, world: this.view(w.id, m) };
  }
  /** a new town begins when its people are up, not at four in the morning */
  async early(T, end) { while (T.t < end) { const stop = performance.now() + 40; while (T.t < end && performance.now() < stop) T.step(1.5); await new Promise(r => setTimeout(r, 5)); } }
  /** `keys`: what this device already has, so that nobody joins the same world twice */
  async join(code, p, keys = []) {
    const c = tidy(code), w = c.length === 8 && [...this.all.values()].find(w => w.code === c); if (!w) no(404, 'code', 'No world has this code. Ask for the newest one.'); for (const k of keys) { const old = w.members.find(m => m.keys.includes(hash(k))); if (old) return { id: w.id, key: k, world: this.view(w.id, old) }; }
    if (w.members.length >= this.R.members) no(409, 'full', `This world already has ${this.R.members} people.`); const { m, key: nk, recovery } = this.member(p, false); if (w.members.some(q => q.color === m.color)) m.color = COLORS.find(c => !w.members.some(q => q.color === c)) || m.color; w.members.push(m); await this.keep(w); this.tell(w); return { id: w.id, key: nk, recovery, world: this.view(w.id, m) };
  }
  /** the same person on another device */
  async recover(code) { const h = hash(tidy(code)); for (const w of this.all.values()) { const m = w.members.find(m => m.recovery === h); if (!m) continue; const k = key(); m.keys.push(hash(k)); if (m.keys.length > this.R.devices) m.keys.shift(); await this.keep(w); return { id: w.id, key: k, world: this.view(w.id, m) }; } return no(404, 'recovery', 'This recovery code does not open any world.'); }
  async settings(id, k, o) {
    const m = o.recovery && !('away' in o) ? this.who(id, k) : this.owner(id, k), w = this.get(id), out = {}; if ('away' in o) w.away = o.away === true; if (o.name !== undefined) w.name = text(o.name, 28, w.name); if (o.code) w.code = this.newCode(); const l = this.live.get(id); if (o.skip && l?.goal) { l.goal = 0; for (const p of l.pages) p.send('ready', {}); } if (o.recovery) { const r = word(20); m.recovery = hash(r); m.keys = [hash(k)]; out.recovery = four(r); }
    if (o.remove) { const q = w.members.find(q => q.id === o.remove); if (!q) no(404, 'member', 'This person is not in the world.'); if (q.owner) no(409, 'owner', 'The owner cannot be removed.'); w.members = w.members.filter(x => x !== q); w.code = this.newCode(); this.out(w, x => x.m.id === q.id, 'removed', 'The owner has removed you from this world.'); }
    await this.keep(w); this.tell(w); return { ...out, world: this.view(id, m) };
  }
  async quit(id, k) { const m = this.who(id, k), w = this.get(id); if (m.owner) no(409, 'owner', 'The owner can only delete the world.'); w.members = w.members.filter(x => x !== m); this.out(w, x => x.m.id === m.id, 'left', 'You have left this world.'); await this.keep(w); this.tell(w); return {}; }
  async remove(id, k) { this.owner(id, k); const w = this.get(id); this.out(w, () => true, 'deleted', 'The owner has deleted this world.'); this.live.delete(id); this.all.delete(id); await this.store.remove(id); return {}; }
  keep(w, T = null) { return this.store.put(w.id, w, T && pack(T)); }

  // ---- being there. send(event, data) reaches one open page
  async enter(id, k, send) {
    const m = this.who(id, k), w = this.get(id); if (!this.may(w, m)) no(423, 'away', 'The owner is not here, and has not allowed friends in alone.'); const l = this.live.get(id) || await (this.opening.get(id) || this.open(w)); if (!w.members.includes(m)) no(403, 'removed', 'You are not in this world any more.');
    const old = [...l.pages].filter(p => p.m === m); if (old.length >= this.R.devices) old[0].send('out', { why: 'elsewhere', say: 'You have this world open in too many places.' });
    const page = { m, send, closed: false }; l.pages.add(page); l.here.set(m.id, (l.here.get(m.id) || 0) + 1); l.did.set(m.id, this.now()); if (m.owner) l.ownerSeen = this.now(); this.tell(w);
    return { page, live: l, leave: () => { if (page.closed) return; page.closed = true; l.pages.delete(page); const n = l.here.get(m.id) - 1; if (n > 0) l.here.set(m.id, n); else l.here.delete(m.id); if (m.owner) l.ownerSeen = this.now(); this.tell(w); } };
  }
  open(w) {
    if (this.live.size + this.opening.size >= this.R.awake) no(503, 'busy', 'Too many worlds are awake on this server at the moment. Try again in a few minutes.');
    const p = (async () => { const T = await this.store.town(w.id, d => unpack(this.city(w.era), d)); if (!T) no(500, 'broken', 'The saves of this world cannot be read.'); const days = Math.min(this.R.missed, Math.floor((this.now() - w.seen) / this.R.dayAway)), l = { w, T, pages: new Set(), here: new Map(), gone: new Map(), did: new Map(), held: [], speed: 1, ownerSeen: 0, saved: this.now(), empty: 0, goal: days > 0 ? T.t + days * 1440 : 0, from: T.t, days }; this.live.set(w.id, l); return l; })().finally(() => this.opening.delete(w.id)); this.opening.set(w.id, p); return p;
  }
  out(w, which, why, say) { const l = this.live.get(w.id); if (l) for (const p of [...l.pages]) if (which(p)) p.send('out', { why, say }); }
  /** the rules or the people here have changed */
  tell(w) { const l = this.live.get(w.id); if (l) for (const p of l.pages) p.send('world', this.view(w.id, p.m)); }

  /** a player wants to do something. What does not work comes back as a sentence */
  do(id, k, o) { const m = this.who(id, k), l = this.live.get(id); if (!l || l.goal || !l.here.has(m.id)) no(409, 'asleep', 'You are not in this world now.'); l.did.set(m.id, this.now()); try { l.T.players.do(m.id, o); } catch (e) { if (e instanceof No) no(409, 'no', e.message); throw e; } return l.T.players.me(m.id); }
  /** members who are here have a body in the town; who has been gone for a while has not */
  bodies(l) { const P = l.T.players; for (const id of l.here.keys()) { const st = P.all[id] || P.add(id, l.w.members.find(m => m.id === id)?.name || 'Player'); if (P.p(st).away) P.back(st); l.gone.delete(id); } for (const id in P.all) if (!l.here.has(id) && !P.p(P.all[id]).away) { if (!l.gone.has(id)) l.gone.set(id, this.now()); else if (this.now() - l.gone.get(id) > this.R.blink) { P.out(P.all[id]); l.gone.delete(id); } } }
  /** the clock runs faster while people here only wait: asleep, at work or at table. The slowest of them decides. Whoever is up and about holds it back, but not to a crawl; whoever has done nothing for a while only keeps the night from flying by */
  pace(l) {
    const P = l.T.players, now = this.now(), wait = [], busy = []; let idle = false, near = false; l.held = []; for (const id of l.here.keys()) { const st = P.all[id]; if (!st) continue; if (P.waits(st)) wait.push(P.hurry(st)); else { const v = P.hurry(st), fresh = now - (l.did.get(id) ?? 0) < this.R.still; if (v) busy.push(v); if (fresh || v && P.p(st).with < 0) { l.held.push(id); near = true; } else idle = true; } }
    if (!wait.length) { l.held = []; return busy.length ? Math.min(...busy) : 1; } return near ? Math.min(...wait, this.R.together) : Math.min(...wait, idle ? this.R.idle : 99);
  }

  // ---- time. Called many times a second with the seconds since the last call
  tick(sec) {
    const behind = [...this.live.values()].filter(l => l.goal).length;
    for (const [id, l] of this.live) {
      const { w, T } = l, sleep = () => this.sleep(id).catch(e => console.error('save', id, e.message)); if (!l.here.size) { l.empty += sec * 1000; if (l.empty >= this.R.linger) sleep(); continue; } l.empty = 0;
      if (!w.away && !this.present(w)) { this.out(w, p => !p.m.owner, 'away', 'The owner has gone, so the world has paused. It is saved.'); sleep(); continue; }
      if (l.here.get(w.members.find(m => m.owner).id)) l.ownerSeen = this.now();
      if (l.goal) { const end = performance.now() + this.R.slice / behind; while (T.t < l.goal && performance.now() < end) T.step(1.5); if (T.t >= l.goal) { l.goal = 0; for (const p of l.pages) p.send('ready', {}); } continue; }
      this.bodies(l); l.speed = this.pace(l); let left = Math.min(1, sec) * l.speed; const big = l.speed > 3 ? 1.5 : this.R.step, end = performance.now() + this.R.slice; while (left > 1e-6 && performance.now() < end) { const s = Math.min(big, left); T.step(s); left -= s; if (l.speed > 1 && this.pace(l) < l.speed) break; } w.day = T.day - w.first + 1; w.seen = this.now(); if (this.now() - l.saved > this.R.save) { l.saved = this.now(); this.keep(w, T).catch(e => console.error('save', id, e.message)); }
    }
  }
  /** everybody has left: save and stop. Whoever comes back during the save waits for it in the store */
  async sleep(id) { const l = this.live.get(id); if (!l) return; if (!l.goal) l.w.seen = this.now(); else l.w.seen = this.now() - Math.max(0, l.goal - l.T.t) / 1440 * this.R.dayAway; l.w.day = l.T.day - l.w.first + 1; for (const p of l.pages) p.closed = true; for (const st of Object.values(l.T.players.all)) if (!l.T.players.p(st).away) l.T.players.out(st); this.live.delete(id); await this.keep(l.w, l.T); }
  async stop() { await Promise.all([...this.live.keys()].map(id => this.sleep(id))); }
}
