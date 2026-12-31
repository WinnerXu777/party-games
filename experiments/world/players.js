// Players as people of the town. A player has a body, a purse, a bag, a bed and maybe a job; the town decides nothing for them.
// Everything that has to be remembered is in `eco.s.players` and `eco.s.wishes`, as plain data. Every command either works or throws No with a sentence for the player.
import { JOBS } from '../daily-life/life.js'; import { Memory } from '../daily-life/memory.js'; import { GOODS, DISHES } from './goods.js'; import { OUTSIDE } from './book.js'; import { RULES } from './economy.js'; import { JOBS_PAY } from './trades.js'; import { Stall, STALL } from './stall.js'; import { say as tells, busy } from './talk.js';
const { min, max, floor, ceil, round, hypot } = Math;
export const LIFE = { purse: 150, bed: 12, lodgers: 2, bag: 1.5, wage: [40, 90], learn: 2400, speed: [0.6, 1.2], shift: 240, daily: 480, soon: 20e3, sellAt: 0.8, pace: 2.4, reach: 9, wish: 10, never: 1e12 };
export class No extends Error {} const no = s => { throw new No(s); };
JOBS.newcomer ||= { group: 'guest', work: 'home', hours: [0, 0], tasks: [] }; JOBS_PAY.newcomer ||= { pay: 'player' };
const say = s => s === 'greens' ? 'greengrocer' : s.replace(/_/g, ' '), whole = n => Number.isInteger(n) && n > 0 && n <= 1000 ? n : no('That is not a number of pieces.');
/** the movement of a trade that a helper does: what makes something, or else minding the shop */
const craftOf = trade => Object.entries(JOBS_PAY[trade]?.makes || {})[0] || null, KEEPING = { kitchen: 'sweep', shop: 'count' };
/** what may follow by itself when a player has got somewhere */ const NEXT = new Set(['hire', 'eat', 'sleep', 'work', 'collect', 'talk', 'buy', 'open']);
export class Players extends Stall(class {}) {
  constructor(T) { super(); this.T = T; this.talk = []; this.said = 0; this.E = T.eco; const s = this.E.s; s.players ||= {}; s.wishes ||= []; this.rev = 0; for (const st of Object.values(s.players)) { st.task = null; this.job(st); this.out(st); } }
  get all() { return this.E.s.players; } st(m) { return this.all[m] || no('You are not in the town yet.'); } p(st) { return this.T.people[st.p]; } h(st) { return this.E.house(this.p(st)); }
  of(p) { return this.all[p.member]; } no(s) { no(s); } whole(n) { return whole(n); }

  // ---- arriving and going away
  /** a newcomer gets a body. The memory grows by one head, so that people can know them */
  add(m, name) {
    const { T, E } = this, s = E.s, id = T.people.length, gate = T.first(['gate', 'edge', 'square'])[0], temple = T.first(['temple', 'altar', 'pagoda', 'square'])[0], p = T.born('newcomer', null); Object.assign(p, { member: m, player: true, name, zh: '', family: 1e6 + id, age: 24, pace: LIFE.pace, home: temple, hunger: 0.2, tired: 0.1, early: 0, opt: 'player' }); if (p.place) p.place.host = p.place.host.filter(q => q !== p); p.place = null;
    const A = T.memory, B = new Memory(id + 1); B.events = A.events; B.now = A.now; for (let i = 0; i < id; i++) { B.base.set(A.base.subarray(i * id, i * id + id), i * (id + 1)); B.M.set(A.M.subarray(i * id * 4, (i + 1) * id * 4), i * (id + 1) * 4); B.heads[i] = A.heads[i]; B.told[i] = A.told[i]; } T.memory = B;
    const h = { id: 'h' + p.family, who: [id], place: temple.id, edge: true, wear: Object.fromEntries(Object.keys(GOODS).map(g => [g, 0])), in: {}, out: {}, shopper: -1, till: 0, kin: 0, player: true }; s.houses[h.id] = h; E.book.open(h.id); E.pay(OUTSIDE, h.id, LIFE.purse, 'start'); s.homeOf[id] = h.id; s.minutes[id] = 0; E.pays[id] = { pay: 'player', orders: true };
    const st = this.all[m] = { p: id, skill: {}, shop: null, lodge: null, task: null, worked: 0, last: gate.id, notes: [] }; this.rev++; T.put(p, gate, true); this.out(st); this.note(st, `You have come to town with ${LIFE.purse} coins. The temple gives newcomers a mat for the night. Look for work, or carry loads.`); return st;
  }
  note(st, text, zh) { st.notes.push(zh ? { t: this.T.t, text, zh } : { t: this.T.t, text }); if (st.notes.length > 12) st.notes.shift(); }
  /** the player's page is closed: the person is nowhere, needs nothing and pays nothing */
  out(st) { const { T } = this, p = this.p(st); if (st.task) this.finish(p, true); if (p.where) st.last = p.where.id; T.leave(p); T.take(p, null); st.keep = [p.hunger, p.tired, p.x, p.y, p.z, p.node]; Object.assign(p, { away: true, inside: true, inn: false, where: null, way: null, then: null, trail: null, with: -1, trouble: 0, drop: 0, act: 'sleep_side', opt: 'player', until: LIFE.never }); this.h(st).away = true; this.free(p); }
  back(st) { const { T } = this, p = this.p(st), pl = T.places[st.last] || p.home; p.away = false; this.h(st).away = false; Object.assign(p, { where: pl, inside: false, inn: true, act: 'stand', until: LIFE.never }); [p.hunger, p.tired] = st.keep; if (st.keep[5] === undefined || !(hypot(pl.x - p.x, pl.y - p.y) < 14)) { p.x = pl.x; p.y = pl.y; p.z = pl.z; p.node = pl.hub; } pl.inn++; }
  /** a load that was only promised goes back on the list */
  free(p) { const s = this.E.s, o = s.orders.find(o => o.id === s.load[p.id]); if (o && !o.carried) { o.by = -1; delete s.load[p.id]; } }

  // ---- doing one thing after another
  /** starts something at a place; what comes of it happens in finish() */
  start(st, kind, pl, act, mins, data = {}, o = {}) { const { T } = this, p = this.p(st); this.stop(st); p.opt = 'player'; p.then = null; st.task = { kind, ...data }; if (!T.go(p, pl, act, mins, o)) { st.task = null; this.idle(p); no('There is no way there, or no room.'); } }
  stop(st) { const p = this.p(st), T = this.T; if (p.with >= 0) { const q = T.people[p.with]; if (q.with === p.id) q.talkTill = T.t; p.with = -1; p.act = 'stand'; } if (p.trouble) no('You have dropped the load. Pick it up first.'); if (st.task) this.finish(p, true); if (p.then || p.opt === 'work') { this.free(p); p.then = null; p.opt = 'player'; p.to = undefined; } }
  idle(p) { p.opt = 'player'; p.then = null; p.act = 'stand'; p.carry = null; p.until = LIFE.never; p.since = this.T.t; }
  /** the time is up, or the player does something else (`early`). Work is paid for the time it took */
  finish(p, early = false) {
    const { T, E } = this, st = this.of(p), k = st.task; st.task = null; if (k && !p.way) { const mins = min(max(0, T.t - p.since), p.mins || 0); if (k.kind === 'work') this.paid(st, k, mins); else if (k.kind === 'eat' && !early) p.hunger = 0; else if (k.kind === 'walk' && k.who !== undefined && !early) this.speak(st, k.who, k.tries); }
    if (st.task) return; if (!(p.with >= 0)) this.idle(p); if (k?.next && !early) try { this['do_' + k.next.do](st, k.next, p, this.h(st), T, E, E.book); } catch (e) { if (!(e instanceof No)) throw e; this.note(st, e.message); }
  }
  paid(st, k, mins) {
    const { E } = this, p = this.p(st), b = E.s.shops[k.shop]; if (!b || mins < 5) return; const sk = this.skill(st, b.trade), craft = craftOf(b.trade); if (craft && k.act === craft[0]) { E.craft(p, b, craft[1], mins * (LIFE.speed[0] + (LIFE.speed[1] - LIFE.speed[0]) * sk)); this.fill(); }
    const c = min(E.book.cash(b.id), round(this.wage(st, b.trade) * mins / LIFE.shift)); E.pay(b.id, this.h(st).id, c, 'wages'); st.skill[b.trade] = (st.skill[b.trade] || 0) + mins; st.worked += mins; this.T.memory.deed('talked', b.owner, p.id, b.place, this.T.t); this.note(st, `${c} coins for ${round(mins / 6) / 10} hours of work.`); this.job(st);
  }
  skill(st, trade) { return min(1, (st.skill[trade] || 0) / LIFE.learn); } wage(st, trade) { return round(LIFE.wage[0] + (LIFE.wage[1] - LIFE.wage[0]) * this.skill(st, trade)); }
  /** the craft of a helper counts for the business too */
  job(st) { const b = st.shop && this.E.s.shops[st.shop], c = b && craftOf(b.trade); this.E.pays[st.p] = { pay: 'player', orders: true, makes: c ? { [c[0]]: c[1] } : undefined }; }
  /** what everybody does who only waits: then the clock may run faster. 0: nobody may hurry */
  hurry(st) { const p = this.p(st), k = st.task?.kind; if (p.away) return 40; if (p.with >= 0 || p.trouble) return 2; return p.way ? 3 : p.opt === 'work' && !k ? 6 : { sleep: 60, work: 24, wait: 24, eat: 8 }[k] || 0; }
  /** this player only waits for time to pass */
  waits(st) { return !!{ sleep: 1, work: 1, wait: 1, eat: 1 }[st.task?.kind] && !this.p(st).way; }

  // ---- what stands in the way
  here(st, pl) { const p = this.p(st); return p.where === pl && !p.way && hypot(pl.x - p.x, pl.y - p.y) < LIFE.reach + (pl.wide || 0); }
  at(st, i) { const pl = this.T.places[i]; if (!pl) no('There is no such place.'); if (!this.here(st, pl)) no('You are not there yet.'); return pl; }
  shop(st, id) { const b = this.E.s.shops[id]; if (!b) no('There is no such business.'); this.at(st, b.place); if (!this.E.keeper(b, st.p)) no('Nobody is there to serve you now.'); return b; }
  load(h) { return Object.entries(this.E.book.acc[h.id].goods).reduce((s, [g, n]) => s + n / GOODS[g].lot, 0); } space(h, g) { return max(0, floor((LIFE.bag - this.load(h)) * GOODS[g].lot + 1e-6)); }
  /** why there is no work in this business for this player now, or null */
  noWork(st, b) { const { E, T } = this, p = this.p(st), c = craftOf(b.trade); if (!T.open(T.places[b.place]) || T.hour < 5.5 || T.hour > 20.5) return 'It is closed at this hour.'; if (p.hunger > 0.95) return 'You are too hungry to work.'; if (p.tired > 0.97) return 'You are too tired to work.'; if (st.worked >= LIFE.daily) return 'You have worked enough for one day.'; if (E.book.cash(b.id) < this.wage(st, b.trade) / 2) return 'They cannot pay you at the moment.'; if (c) { const lack = Object.keys(c[1].uses).find(g => E.book.has(b.id, g) < c[1].uses[g]); if (lack) return `There is no ${GOODS[lack].name} to work with.`; if (Object.keys(c[1].gives).every(g => E.book.has(b.id, g) >= E.room(b, g)) && !this.asked(b)) return 'The shelves are full, so there is nothing to make.'; } return null; }
  asked(b) { return this.E.s.wishes.some(w => w.shop === b.id && w.got < w.n); }
  noHire(st, b) { const { T } = this, p = this.p(st); if (T.memory.at(b.owner, p.id, 1) > 0.05) return `${T.people[b.owner].name} does not trust you.`; if (Object.values(this.all).some(q => q !== st && q.shop === b.id)) return 'They have a helper already.'; if (b.owner === p.id) return 'This is your own.'; if (JOBS_PAY[b.trade].ship || JOBS_PAY[b.trade].guests) return 'They do not need a helper.'; return null; }
  noBed(st, h) { const { T } = this, p = this.p(st); if (!h || h.player || h.edge || !h.who.some(i => T.people[i].group !== 'child')) return 'Nobody here takes lodgers.'; if (h.who.some(i => T.memory.at(i, p.id, 1) > 0.05)) return 'They do not want you in the house.'; if (Object.values(this.all).filter(q => q !== st && q.lodge === h.id).length >= LIFE.lodgers) return 'They have no bed left.'; return null; }

  // ---- commands of a player. m: which member; o: what they want
  do(m, o) {
    const st = this.st(m), p = this.p(st), { T, E } = this, B = E.book, h = this.h(st); if (p.away) no('You are not in the town.'); const f = this['do_' + o.do]; if (o.then !== undefined && !(o.do === 'go' && o.then && typeof o.then === 'object' && NEXT.has(o.then.do))) no('That cannot be done.'); if (typeof o.do !== 'string' || !/^[a-z]+$/.test(o.do) || !f) no('That cannot be done.'); return f.call(this, st, o, p, h, T, E, B) || {};
  }
  do_go(st, o, p, h, T) {
    if (o.who !== undefined) { const q = T.people[o.who]; if (!q || q.away || q.inside || q === p) no('You cannot find them.'); const pl = q.where || T.places[0], n = T.net.at(q.x, q.y, q.z, 2.5); if (n < 0) no('You cannot get to them.'); return this.start(st, 'walk', pl, 'stand', 0.2, { who: q.id, tries: o.tries || 0 }, { slot: this.spot(n) }); }
    if (o.place !== undefined) { const pl = T.places[o.place]; if (!pl) no('There is no such place.'); const l = T.spots(pl).filter(s => s.by < 0 && hypot(s.x - pl.x, s.y - pl.y) < LIFE.reach - 1); return this.start(st, 'walk', pl, 'stand', 0.1, o.then ? { next: o.then } : {}, l.length ? { slot: { ...l[floor(E_(T) * l.length)], by: -1 } } : { slot: this.spot(pl.hub) }); }
    if (!Number.isFinite(o.x) || !Number.isFinite(o.y)) no('Where to?'); const n = T.net.at(o.x, o.y, p.z, 3); if (n < 0) no('You cannot walk there.'); const x = T.net.X[n], y = T.net.Y[n], pl = T.places.reduce((a, b) => b.kind !== 'edge' && b.kind !== 'yard' && hypot(b.x - x, b.y - y) < hypot(a.x - x, a.y - y) ? b : a); this.start(st, 'walk', pl, 'stand', 0.1, {}, { slot: this.spot(n) });
  }
  spot(n) { const N = this.T.net; return { x: N.X[n], y: N.Y[n], z: N.Z[n], n, by: -1, free: true, turn: null }; }
  /** an hour passes, or two */
  do_wait(st, o, p) { const mins = [60, 120, 240].includes(o.mins) ? o.mins : 60; this.start(st, 'wait', p.where, 'stand', mins, {}, { slot: this.spot(p.node ?? p.where.hub) }); }
  do_stop(st) { this.stop(st); this.idle(this.p(st)); }
  do_talk(st, o, p, h, T) { const q = T.people[o.who]; if (!q || q === p || q.away) no('You cannot find them.'); if (q.inside || q.act === 'sleep_side') no(`${q.name} is asleep or indoors.`); if (hypot(q.x - p.x, q.y - p.y) < 3.5 && !p.way) { this.stop(st); return this.speak(st, q.id); } return this.do_go(st, o, p, h, T); }
  speak(st, i, tries = 0) {
    const { T } = this, p = this.p(st), q = T.people[i], far = hypot(q.x - p.x, q.y - p.y); if (q.player) { this.note(st, `You greet ${q.name}.`); return; }
    // they walked on in the meantime: after them, a few times
    if (far > 5) { if (tries < 4 && !q.inside && q.act !== 'sleep_side') try { return void this.do_go(st, { who: i, tries: tries + 1 }, p, this.h(st), T); } catch (e) { if (!(e instanceof No)) throw e; } this.note(st, `${q.name} has gone somewhere else.`); return; } if (q.act === 'sleep_side') { this.note(st, `${q.name} is asleep.`); return; }
    const hurried = q.trail || q.trouble || q.way && q.travel?.startsWith('carry'), [en, zh] = hurried ? busy(T, q) : tells(T, q, p); this.note(st, `${q.name}: “${en}”`, zh); this.heard(q, en, zh); if (hurried) return;
    if (T.memory.at(q.id, p.id, 1) > 0.05) return; if (q.with < 0) T.pair(p, q); else T.memory.deed('talked', p.id, q.id, p.where?.id ?? -1, T.t);
  }
  /** what is said aloud, for the pages of those who stand near */
  heard(q, en, zh) { this.talk.push([++this.said, q.id, en, zh]); if (this.talk.length > 40) this.talk.shift(); }
  /** two people of the town talk: whoever stands near hears one sentence of it */
  overhear(q, p) { const { T } = this; if (this.quiet > T.t || q.player || p.player && p.opt !== 'player') return; for (const st of Object.values(this.all)) { const m = this.p(st); if (m.away || hypot(m.x - q.x, m.y - q.y) > 14) continue; this.quiet = T.t + 1.5; const [en, zh] = tells(T, q, p); this.heard(q, en, zh); if (p === m) this.note(st, `${q.name}: “${en}”`, zh); return; } }
  do_help(st, o, p, h, T) { const q = T.people[o.who]; if (!q || q.trouble < T.t || hypot(q.x - p.x, q.y - p.y) > 4) no('There is nothing to help with.'); this.stop(st); T.act(p, { o: 'help', who: q.id }); p.opt = 'player'; this.note(st, `You helped ${q.name} with the load. They will remember it.`); }
  // bed and board
  do_lodge(st, o, p, h, T, E) { const pl = this.at(st, o.place); if (['temple', 'altar', 'pagoda'].includes(pl.kind)) { st.lodge = null; h.place = pl.id; p.home = pl; return this.note(st, 'The monks give you a mat.'); } const g = E.s.houses[o.house], why = g && g.place === pl.id ? this.noBed(st, g) : 'Nobody here takes lodgers.'; if (why) no(why); if (!g.who.some(i => T.people[i].where === pl && !T.people[i].way)) no('Nobody is at home.'); st.lodge = g.id; h.place = pl.id; p.home = pl; for (const i of g.who) T.memory.bond(i, p.id, 0.1); this.note(st, `You lodge with the family of ${T.people[g.who[0]].name}, ${LIFE.bed} coins a night.`); }
  do_sleep(st, o, p, h, T) { if (p.tired < 0.15) no('You are not tired.'); this.at(st, p.home.id); const left = ((6 - T.hour) % 24 + 24) % 24 * 60, need = p.tired / 0.0026; this.start(st, 'sleep', p.home, 'sleep_side', T.hour > 18 || T.hour < 5 ? max(30, left) : min(need, 240)); }
  do_eat(st, o, p, h, T, E, B) {
    if (p.hunger < 0.2) no('You are not hungry.'); if (o.shop) { const b = this.shop(st, o.shop); if (!b.serves.includes(o.dish) || !DISHES[o.dish].meal) no('They do not cook that.'); if (E.canServe(b, h, o.dish) !== o.dish) no(E.book.cash(h.id) < E.dish(o.dish, b) ? 'You have too few coins.' : 'They have run out of something for it.'); this.start(st, 'eat', T.places[b.place], 'eat', 20); E.serve(b, h, o.dish); return; }
    if (o.family) { const g = E.s.houses[st.lodge]; if (!g) no('You lodge with nobody.'); this.at(st, g.place); const c = this.board(); if (!E.food(g)) no('They have nothing to eat either.'); if (E.book.cash(h.id) < c) no('You have too few coins.'); this.start(st, 'eat', p.home, 'eat', 20); E.eatHome(g); E.pay(h.id, g.id, c, 'board'); return; }
    if (o.alms) { const pl = this.alms(st); if (!pl) no('The monks feed those who have nothing, once a day.'); this.at(st, pl.id); st.fed = T.day; B.make(h.id, 'rice', 1, 'temple kitchen'); this.start(st, 'eat', pl, 'eat', 20, {}, { roam: true }); E.eatHome(h); return this.note(st, 'The monks give you a bowl of rice.'); }
    if (!E.food(h)) no('You have nothing to eat.'); this.start(st, 'eat', p.where, 'eat', 20, {}, { roam: true }); E.eatHome(h);
  }
  /** where the monks would feed this player today, or null */
  alms(st) { const h = this.h(st), pl = this.T.first(['temple', 'altar', 'pagoda'])[0]; return pl && st.fed !== this.T.day && this.E.book.cash(h.id) < 12 && !this.E.food(h) ? pl : null; }
  board() { return ceil(this.E.price('rice', 1) + this.E.price('vegetable', 1) + 1); }
  // work
  do_hire(st, o) { const b = this.shop(st, o.shop), why = this.noHire(st, b); if (why) no(why); if (st.shop) this.do_leave(st); st.shop = b.id; this.E.s.shopOf[st.p] = b.id; this.job(st); this.E.index(); this.note(st, `${this.T.people[b.owner].name} takes you on as a helper, ${this.wage(st, b.trade)} coins for four hours. You earn more as you learn.`); }
  do_leave(st) { if (!st.shop) no('You have no job.'); this.stop(st); st.shop = null; delete this.E.s.shopOf[st.p]; this.job(st); this.E.index(); this.note(st, 'You have given up your job.'); }
  do_work(st, o, p, h, T, E) { if (!st.shop) no('You have no job.'); const b = this.E.s.shops[st.shop], why = this.noWork(st, b); this.at(st, b.place); if (why) no(why); const mins = [60, 120, 240].includes(o.mins) ? o.mins : 60, c = craftOf(b.trade), act = c ? c[0] : b.serves.length ? KEEPING.kitchen : KEEPING.shop; this.start(st, 'work', T.places[b.place], act, min(mins, LIFE.daily - st.worked), { shop: b.id, act }); }
  do_carry(st, o, p, h, T, E) { const s = E.s, mine = s.load[p.id], q = s.orders.find(q => q.id === (mine || o.order)); if (!q || !mine && q.by >= 0) no('Somebody else has taken that load.'); if (p.hunger > 0.97) no('You are too hungry to carry anything.'); this.stop(st); p.opt = 'work'; if (!T.fetch(p, q)) { this.free(p); this.idle(p); no('There is no way there.'); } }
  // trade
  do_buy(st, o, p, h, T, E, B) {
    const g = o.good, n = whole(o.n); if (!Object.hasOwn(GOODS, g)) no('There is no such thing.'); if (n > this.space(h, g)) no(`You can carry only ${this.space(h, g)} more.`);
    if (o.from === 'outside') { const pl = this.at(st, o.place); if (!this.arrivals(pl).includes(g)) no('Nobody brings that here.'); const c = E.landed(GOODS[g], n); if (!E.pay(h.id, OUTSIDE, c, 'bought in')) no('You have too few coins.'); B.make(h.id, g, n, 'came in'); return; }
    const b = this.shop(st, o.shop); if (!b.sells.includes(g)) no('They do not sell that.'); if (B.has(b.id, g) < n) no('They have not that many left.'); const c = E.price(g, n, b); if (!E.pay(h.id, b.id, c, 'shopping')) no('You have too few coins.'); if (b.member) b.took += c; B.move(b.id, h.id, g, n); b.sold[g] = (b.sold[g] || 0) + n; b.taxed += c; T.memory.deed('served', E.keeper(b, p.id).id, p.id, b.place, T.t);
  }
  /** what boats and carts have for sale here in the daytime: food, and what nobody in town makes */
  arrivals(pl) { const k = pl.kind === 'quay' ? 'quay' : pl.kind === 'gate' ? 'edge' : null, h = this.T.hour; return k && h >= 5 && h < 19 ? Object.values(GOODS).filter(g => (g.food || !this.E.makers[g.id].length) && g.from === k).map(g => g.id) : []; }
  /** how many pieces a business would take, and what it pays for them */
  takes(b, g) { const E = this.E; if (!E.needs(b).has(g)) return 0; const G = GOODS[g], target = ceil((b.turn[g] || 0) * (G.spoils ? 1.4 : 3)) + (G.value < 20 ? 4 : 1); return max(0, target - E.book.has(b.id, g)); }
  offer(g, n) { return floor(GOODS[g].value * this.E.f(g) * LIFE.sellAt * n + 1e-9); }
  do_sell(st, o, p, h, T, E, B) { const g = o.good, n = whole(o.n), b = this.shop(st, o.shop); if (!Object.hasOwn(GOODS, g) || B.has(h.id, g) < n) no('You have not that many.'); const k = this.takes(b, g); if (n > k) no(k ? `They want only ${k}.` : 'They do not need that now.'); const c = this.offer(g, n); if (c < 1) no('That is worth less than a coin.'); if (!E.pay(b.id, h.id, c, 'between trades')) no('They cannot pay that much.'); B.move(h.id, b.id, g, n); }
  /** something made to order: paid at once, kept back until it is finished */
  do_order(st, o, p, h, T, E, B) { const g = o.good, n = whole(o.n), b = this.shop(st, o.shop); if (!Object.hasOwn(GOODS, g) || !E.makers[g].includes(b)) no('They do not make that.'); if (E.s.wishes.filter(w => w.member === p.member).length >= 5) no('You have five orders open already.'); if (n > LIFE.wish) no(`At most ${LIFE.wish} at a time.`); const id = 'w' + ++E.s.n, c = E.price(g, n); B.open(id); if (!E.pay(h.id, id, c, 'orders')) { delete B.acc[id]; no('You have too few coins.'); } E.s.wishes.push({ id, member: p.member, shop: b.id, good: g, n, got: 0, coins: c, t: T.t }); this.note(st, `${n} ${GOODS[g].name} ordered for ${c} coins. You can collect it when it is finished.`); this.fill(); }
  /** finished work goes to those who ordered it first */
  fill() { const { E } = this, B = E.book; for (const w of E.s.wishes) { if (w.got >= w.n) continue; const n = min(w.n - w.got, max(0, B.has(w.shop, w.good) - (E.promised[w.shop + w.good] || 0))); if (!n) continue; B.move(w.shop, w.id, w.good, n); w.got += n; if (w.got === w.n) { const b = E.s.shops[w.shop]; E.pay(w.id, w.shop, w.coins, 'orders'); b.taxed += w.coins; b.sold[w.good] = (b.sold[w.good] || 0) + w.n; const st = this.all[w.member]; if (st) this.note(st, `Your ${GOODS[w.good].name} can be collected at ${this.T.places[b.place].name}.`); } } }
  wish(st, id) { return this.E.s.wishes.find(w => w.id === id && w.member === this.p(st).member) || no('There is no such order.'); }
  end(w) { const E = this.E; E.s.wishes.splice(E.s.wishes.indexOf(w), 1); delete E.book.acc[w.id]; }
  do_collect(st, o, p, h, T, E, B) { const w = this.wish(st, o.order); if (w.got < w.n) no('It is not finished yet.'); this.at(st, E.s.shops[w.shop].place); if (w.n > this.space(h, w.good)) no('Your bag is too full.'); B.move(w.id, h.id, w.good, w.n); this.end(w); }
  do_cancel(st, o, p, h, T, E, B) { const w = this.wish(st, o.order); if (w.got) no('They have begun already.'); E.pay(w.id, h.id, w.coins, 'orders'); this.end(w); this.note(st, 'The order is cancelled and you have your coins back.'); }
  do_give(st, o, p, h, T, E, B) { const q = T.people[o.who]; if (!q || q === p || q.away || q.inside || hypot(q.x - p.x, q.y - p.y) > 5) no('They are not close enough.'); const g = E.house(q); let what; if (o.good) { const n = whole(o.n); if (!Object.hasOwn(GOODS, o.good) || B.has(h.id, o.good) < n) no('You have not that many.'); if (q.player && n > this.space(g, o.good)) no('Their bag is too full.'); B.move(h.id, g.id, o.good, n); what = `${n} ${GOODS[o.good].name}`; } else { const n = Number.isInteger(o.coins) && o.coins > 0 ? o.coins : no('How many coins?'); if (!E.pay(h.id, g.id, n, 'presents')) no('You have too few coins.'); what = `${n} coins`; } if (q.player) this.note(this.of(q), `${p.name} gives you ${what}.`); else T.memory.deed('gave', p.id, q.id, p.where?.id ?? -1, T.t); this.note(st, `You give ${q.name} ${what}.`); }

  // ---- once a night
  night() { const { E, T } = this; for (const st of Object.values(this.all)) { const p = this.p(st), h = this.h(st); st.worked = 0; const tax = h.week?.at(-1)?.out.rent; if (tax && !p.away) this.note(st, `The tax collector took ${tax} coins, ${round(100 * RULES.land)}% of your savings above ${RULES.comfort}.`); if (p.away || !st.lodge) continue; const g = E.s.houses[st.lodge]; if (!g || !E.pay(h.id, g.id, LIFE.bed, 'lodging')) { st.lodge = null; const t = T.first(['temple', 'altar', 'pagoda', 'square'])[0]; p.home = t; h.place = t.id; this.note(st, 'You could not pay for your bed. The temple gives you a mat.'); } else T.memory.deed('talked', g.who[0], p.id, g.place, T.t); } }

  // ---- what the player's page shows
  me(m) {
    const st = this.all[m]; if (!st) return null; const { T, E } = this, p = this.p(st), h = this.h(st), b = st.shop && E.s.shops[st.shop], B = E.book, s = E.s, o = s.orders.find(o => o.id === s.load[p.id]), r = v => round(v * 100) / 100;
    return { id: p.id, away: !!p.away, coins: B.cash(h.id), bag: Object.entries(B.acc[h.id].goods).filter(([, n]) => n > 0).map(([g, n]) => [g, GOODS[g].name, n]), full: r(this.load(h) / LIFE.bag), hunger: r(p.hunger), tired: r(p.tired), at: p.way ? null : p.where && this.here(st, p.where) ? p.where.id : null, to: p.way ? p.where.name : null, waits: this.waits(st), task: st.task?.kind || (p.opt === 'work' ? 'carry' : p.with >= 0 ? 'talk' : null), left: p.way || !st.task || st.task.kind === 'walk' || p.until > 1e11 ? null : max(0, ceil(p.until - T.t)),
      bed: { place: p.home.id, name: p.home.name, pay: st.lodge ? LIFE.bed : 0, board: st.lodge ? this.board() : null }, job: b ? { shop: b.id, place: b.place, trade: say(b.trade), at: T.places[b.place].name, wage: this.wage(st, b.trade), skill: r(this.skill(st, b.trade)), why: this.noWork(st, b), today: round(st.worked) } : null, food: E.food(h) > 0, alms: this.alms(st)?.id ?? null, load: o ? { good: GOODS[o.good].name, n: o.n, carried: o.carried, going: p.opt === 'work' } : null, stall: this.stallView(st), wishes: s.wishes.filter(w => w.member === m).map(w => ({ id: w.id, good: GOODS[w.good].name, n: w.n, got: w.got, place: s.shops[w.shop].place, at: T.places[s.shops[w.shop].place].name })), notes: st.notes.slice(-6) };
  }
  /** loads waiting for somebody to carry them */
  loads(m) { const E = this.E, s = E.s, me = this.all[m] && this.p(this.all[m]), dist = o => { const a = E.source(o), b = E.target(o); return me ? round(hypot(a.x - me.x, a.y - me.y) + hypot(a.x - b.x, a.y - b.y)) : 0; }, name = (id, g, to) => id === OUTSIDE ? to || GOODS[g].from === 'quay' ? 'the quay' : 'the gate' : this.T.places[s.shops[id].place].name; return s.orders.filter(o => o.by < 0).map(o => ({ o, far: dist(o) })).sort((a, b) => a.far - b.far).slice(0, 8).map(({ o, far }) => ({ far, id: o.id, good: GOODS[o.good].name, n: o.n, from: name(o.from, o.good), to: name(o.to, o.good, true), pay: o.fee ?? 14 })); }
  /** businesses that would take this player on now, nearest first. The town talks about the first of them */
  work(m) { const { T, E } = this, st = this.all[m]; if (!st) return []; const p = this.p(st), seen = new Set(); return E.all.map(b => ({ b, far: round(hypot(T.places[b.place].x - p.x, T.places[b.place].y - p.y)) })).sort((x, y) => x.far - y.far).filter(({ b }) => st.shop !== b.id && !seen.has(b.trade) && !this.noHire(st, b) && !this.noWork(st, b) && E.keeper(b, p.id) && seen.add(b.trade)).slice(0, 8).map(({ b, far }) => ({ shop: b.id, place: b.place, owner: b.owner, trade: say(b.trade), at: T.places[b.place].name, wage: this.wage(st, b.trade), far })); }
  /** where there is something to eat now */
  meals(m) { const { T, E } = this, st = this.all[m]; if (!st) return []; const p = this.p(st), h = this.h(st), out = []; for (const b of E.kitchens) { if (!E.keeper(b, p.id)) continue; const pl = T.places[b.place], d = b.serves.filter(d => DISHES[d].meal && E.canServe(b, { ...h, id: h.id, who: h.who }, d) === d).sort((x, y) => E.dish(x, b) - E.dish(y, b))[0]; if (d) out.push({ shop: b.id, place: b.place, at: pl.name, dish: d, name: DISHES[d].name, price: E.dish(d, b), far: round(hypot(pl.x - p.x, pl.y - p.y)) }); } return out.sort((a, b) => a.far + a.price * 6 - b.far - b.price * 6).filter((x, i, l) => l.findIndex(y => y.place === x.place) === i).slice(0, 5); }
  /** what this player could do at a place */
  offers(m, i) {
    const st = this.all[m], pl = this.T.places[i]; if (!st || !pl) return null; const { T, E } = this, B = E.book, h = this.h(st), p = this.p(st), bag = Object.entries(B.acc[h.id].goods).filter(([, n]) => n > 0);
    return { here: this.here(st, pl), stall: this.noStall(st, pl), fee: STALL.fee, bed: ['temple', 'altar', 'pagoda'].includes(pl.kind) ? { free: true, mine: p.home === pl } : null, families: Object.values(E.s.houses).filter(g => g.place === i && !g.edge && !g.player).slice(0, 6).map(g => ({ id: g.id, name: T.people[g.who[0]].name, n: g.who.length, pay: LIFE.bed, mine: st.lodge === g.id, why: this.noBed(st, g) })), boats: this.arrivals(pl).map(g => ({ good: g, name: GOODS[g].name, price: E.landed(GOODS[g], 100) / 100, room: this.space(h, g) })),
      shops: E.all.filter(b => b.place === i).map(b => ({ id: b.id, trade: say(b.trade), open: !!E.keeper(b, p.id), sells: b.sells.map(g => ({ good: g, name: GOODS[g].name, n: B.has(b.id, g), price: E.price(g, 1, b) })), serves: b.serves.filter(d => DISHES[d].meal).map(d => ({ dish: d, name: DISHES[d].name, price: E.dish(d, b) })), takes: bag.map(([g, n]) => ({ good: g, name: GOODS[g].name, n: min(n, this.takes(b, g)), each: round(this.offer(g, 100)) / 100 })).filter(x => x.n > 0), makes: Object.keys(GOODS).filter(g => E.makers[g].includes(b) && !['rice', 'vegetable', 'fish', 'wine'].includes(g)).map(g => ({ good: g, name: GOODS[g].name, price: E.price(g) })), job: { mine: st.shop === b.id, wage: this.wage(st, b.trade), why: this.noHire(st, b) } })) };
  }
}
const E_ = T => T.rnd();
