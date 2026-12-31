// A stall of one's own. It is a business like all others (economy.js): porters fill the shelves from its till, families and strangers buy when somebody is there to serve.
// The player decides what it sells, how dear it is, and who minds it.
import { JOBS } from '../daily-life/life.js'; import { GOODS, DISHES } from './goods.js'; import { OUTSIDE } from './book.js'; import { JOBS_PAY, payOf } from './trades.js';
export const STALL = { fee: 300, ground: 8, kinds: ['market', 'square', 'quay', 'gate', 'bridge'], shelves: 6, room: 4, ask: { cheap: 0.9, usual: 1, dear: 1.2 }, hand: 45, front: { market: 2, square: 2, gate: 2, bridge: 1.6, quay: 1.4 }, unpaid: 3, till: 1e6 };
JOBS_PAY.stall ||= { pay: 'player' };
/** what a stall may sell: everything that can be had from a maker or a boat, and four things to cook */
export const COOKED = ['tea', 'bun', 'bowl', 'noodles'], wares = E => Object.values(GOODS).filter(g => (g.from || E.makers[g.id].length) && !['iron', 'clay', 'hide', 'lacquer', 'jade', 'silver', 'powder', 'sandal', 'oilseed', 'dye', 'hemp', 'herb', 'wheat', 'soybean', 'bamboo', 'timber'].includes(g.id)).map(g => g.id);
const { min, max, ceil, floor, round } = Math;
export const Stall = Base => class extends Base {
  own(st) { return this.E.all.find(b => b.member === this.p(st).member) || null; }
  mine(st) { return this.own(st) || this.no('You have no stall.'); }
  /** things can only be moved by somebody who stands there; the rest can be decided from anywhere */
  mineHere(st) { const b = this.mine(st); this.at(st, b.place); return b; }
  noStall(st, pl) { const E = this.E; if (!STALL.kinds.includes(pl.kind)) return null; if (this.own(st)) return 'You have a stall already.'; if (E.all.filter(b => b.place === pl.id && b.member).length >= STALL.room) return 'There is no room for another stall.'; return E.book.cash(this.h(st).id) < STALL.fee ? `The market warden wants ${STALL.fee} coins for a stall.` : ''; }
  /** where a stall may stand, nearest first, with how many people are about there now */
  sites(m) { const { T } = this, st = this.all[m]; if (!st) return []; const p = this.p(st); return T.places.filter(pl => { const w = this.noStall(st, pl); return w === '' || w && /coins/.test(w); }).map(pl => ({ place: pl.id, at: pl.name, people: T.near(pl.x, pl.y, 12).filter(q => !q.inside).length, far: round(Math.hypot(pl.x - p.x, pl.y - p.y)) })).sort((a, b) => a.far - b.far); }
  do_open(st, o, p, h, T, E) {
    const pl = this.at(st, o.place), why = this.noStall(st, pl); if (why === null) this.no('No stalls are allowed here.'); if (why) this.no(why); E.pay(h.id, OUTSIDE, STALL.fee, 'stall'); const id = 'b' + ++E.s.n;
    E.s.shops[id] = { id, trade: 'stall', member: p.member, owner: p.id, house: h.id, place: pl.id, staff: [], sells: [], serves: [], turn: {}, sold: {}, unmet: {}, owes: {}, taxed: 0, idle: 0, poor: 0, ask: 1, front: STALL.front[pl.kind] || 1, auto: true, unpaid: 0, was: {}, days: [], took: 0, spent: 0 }; E.book.open(id); E.index(); this.rev++; this.note(st, `You have a stall at ${pl.name}. Choose what it sells, put coins in the till, and stay there to serve or hire somebody.`);
  }
  do_shelf(st, o, p, h, T, E, B) {
    const b = this.mine(st), g = String(o.good), dish = COOKED.includes(g), l = dish ? b.serves : b.sells, i = l.indexOf(g); if (!dish && !wares(E).includes(g)) this.no('You cannot sell that.'); if (i >= 0) l.splice(i, 1); else { if (b.sells.length + b.serves.length >= STALL.shelves) this.no(`The stall has room for ${STALL.shelves} things.`); l.push(g); }
    // a first guess of what will be asked for: a share of what the town wants, and no more than a load
    if (i < 0) for (const [k, n] of dish ? Object.entries(DISHES[g].of).map(([k, n]) => [k, n * 12]) : [[g, min(GOODS[g].lot / 3, max(1, (E.s.demand[g] || 3) / (E.sellers[g].length + 1)))]]) b.turn[k] = max(b.turn[k] || 0, n);
    if (b.staff.length) this.clean(b); E.index(); if (i < 0) E.restock([b]);
  }
  /** nothing is ordered any more for a shelf that is gone */
  clean(b) { const E = this.E, need = E.needs(b); for (const o of [...E.s.orders]) if (o.to === b.id && o.by < 0 && !o.carried && !need.has(o.good)) E.drop(o); }
  do_ask(st, o) { const b = this.mine(st); if (!Object.hasOwn(STALL.ask, o.how)) this.no('Cheap, usual or dear?'); b.ask = STALL.ask[o.how]; }
  do_auto(st, o) { this.mine(st).auto = o.on === true; }
  do_stock(st, o, p, h, T, E, B) { const b = this.mineHere(st), g = o.good, n = this.whole(o.n); if (!Object.hasOwn(GOODS, g) || B.has(h.id, g) < n) this.no('You have not that many.'); B.move(h.id, b.id, g, n); }
  do_unstock(st, o, p, h, T, E, B) { const b = this.mineHere(st), g = o.good, n = this.whole(o.n); if (!Object.hasOwn(GOODS, g) || B.has(b.id, g) - (E.promised[b.id + g] || 0) < n) this.no('There are not that many.'); if (n > this.space(h, g)) this.no('Your bag is too full.'); B.move(b.id, h.id, g, n); }
  do_till(st, o, p, h, T, E, B) { const b = this.mineHere(st), n = o.coins; if (!Number.isInteger(n) || !n || Math.abs(n) > STALL.till) this.no('How many coins?'); if (n > 0) { if (!E.pay(h.id, b.id, n, 'put into the business')) this.no('You have too few coins.'); E.restock([b]); } else if (-n > max(0, E.free(b)) || !E.pay(b.id, h.id, -n, 'profit')) this.no(`Only ${max(0, E.free(b))} coins are free. The rest is promised for loads on their way.`); }
  /** somebody who has little, and rather somebody who likes the player */
  hands(st) { const { T, E } = this, p = this.p(st); return T.people.filter(q => ['beggar', 'porter', 'washer', 'water_carrier'].includes(q.job) && !q.player && !E.s.load[q.id] && T.memory.at(q.id, p.id, 1) <= 0.05).sort((a, b) => this.fit(b, p) - this.fit(a, p)); }
  fit(q, p) { const E = this.E, h = E.house(q); return 3 * this.T.memory.at(q.id, p.id, 0) + (q.job === 'beggar' ? 1 : 0) - min(1, E.book.cash(h.id) / h.who.length / 300); }
  do_helper(st, o, p, h, T, E) {
    const b = this.mine(st); if (o.on === false) { if (!b.staff.length) this.no('Nobody works for you.'); const q = T.people[b.staff[0]]; this.free1(b, q); return this.note(st, `${q.name} no longer minds your stall.`); } if (b.staff.length) this.no('Somebody works for you already.'); const q = this.hands(st)[0]; if (!q) this.no('Nobody is looking for work at the moment.');
    b.was[q.id] = [q.job, q.place?.id ?? -1]; this.move(q, 'shop_hand', T.places[b.place]); b.staff.push(q.id); E.s.minutes[q.id] = 0; E.s.shopOf[q.id] = b.id; E.pays[q.id] = payOf('shop_hand'); E.index(); T.memory.deed('helped', p.id, q.id, b.place, T.t); this.rev++; this.note(st, `${q.name} will mind your stall from seven to seven, for ${STALL.hand} coins a day out of the till.`);
  }
  move(q, job, pl) { if (q.place) q.place.host = q.place.host.filter(x => x !== q); q.job = job; q.group = JOBS[job].group; q.place = pl; q.lastTask = undefined; q.job2 = null; if (pl) pl.host.push(q); }
  free1(b, q) { const { T, E } = this, [job, pl] = b.was[q.id] || ['porter', -1]; this.move(q, job, pl >= 0 ? T.places[pl] : null); delete b.was[q.id]; b.staff = b.staff.filter(i => i !== q.id); delete E.s.shopOf[q.id]; E.pays[q.id] = payOf(job); E.index(); this.rev++; }
  do_close(st, o, p, h, T, E, B) { const b = this.mine(st); this.shut(b); this.note(st, 'You have given up your stall. The coins of the till are in your purse, and a trader has bought what was left.'); }
  shut(b) {
    const { E, T } = this, B = E.book; if (E.s.orders.some(o => o.by >= 0 && (o.to === b.id || o.from === b.id))) this.no('A porter is on the way to your stall. Try again a little later.'); for (const o of [...E.s.orders]) if (o.to === b.id || o.from === b.id) E.drop(o); for (const id in b.owes) E.pay(b.id, E.s.homeOf[id], min(b.owes[id], B.cash(b.id)), 'wages'); for (const i of [...b.staff]) this.free1(b, T.people[i]); let worth = 0; for (const [g, n] of Object.entries(B.acc[b.id].goods)) if (n > 0) { worth += GOODS[g].value * n * 0.6; B.use(b.id, g, n, 'sold off'); }
    E.pay(OUTSIDE, b.house, floor(worth), 'sold off'); E.pay(b.id, b.house, B.cash(b.id), 'profit'); for (const q of Object.values(this.all)) if (q.shop === b.id) { q.shop = null; delete E.s.shopOf[q.p]; this.job(q); } delete E.s.shops[b.id]; delete B.acc[b.id]; this.rev++; E.index();
  }
  /** the end of a day. Called before the economy counts, so that wages come out of the same till */
  evening() { const { E } = this; for (const b of E.all) if (b.member) { const sold = b.took || 0, spent = b.spent || 0; b.days = [...(b.days || []), [sold, spent]].slice(-7); b.took = 0; b.spent = 0; const st = this.all[b.member], ground = min(STALL.ground, E.book.cash(b.id)); if (E.pay(b.id, OUTSIDE, ground, 'rent') && ground === STALL.ground) b.unpaid = 0; else if (++b.unpaid >= STALL.unpaid && st) { try { this.shut(b); this.note(st, 'Your stall could not pay for its ground for three days, so the market warden has cleared it.'); continue; } catch { /* a porter is on the way: tomorrow */ } } if (st && !this.p(st).away) this.note(st, `Your stall took ${sold} coins today.${b.sells.length + b.serves.length ? '' : ' It has nothing to sell.'}`); } }
  /** for the player's page */
  stallView(st) {
    const b = this.own(st), { T, E } = this; if (!b) return null; const B = E.book, k = E.keeper(b), coming = {}; for (const o of E.s.orders) if (o.to === b.id) coming[o.good] = (coming[o.good] || 0) + o.n; const w = b.staff[0], one = g => ({ good: g, name: GOODS[g].name, n: B.has(b.id, g), coming: coming[g] || 0 });
    return { place: b.place, at: T.places[b.place].name, till: B.cash(b.id), free: max(0, E.free(b)), ask: Object.keys(STALL.ask).find(k => STALL.ask[k] === b.ask), auto: b.auto, helper: w === undefined ? null : { id: w, name: T.people[w].name }, hand: STALL.hand, open: !!k, short: b.auto && !Object.keys(coming).length && E.free(b) < 80 && b.sells.concat([...E.needs(b)]).some(g => B.has(b.id, g) < 1), today: b.took || 0, before: (b.days || []).at(-1)?.[0] ?? null, sells: b.sells.map(g => ({ ...one(g), price: E.price(g, 1, b) })), serves: b.serves.map(d => ({ good: d, name: DISHES[d].name, price: E.dish(d, b), n: floor(min(...Object.entries(DISHES[d].of).map(([g, n]) => B.has(b.id, g) / n))) })), store: Object.keys(B.acc[b.id].goods).filter(g => B.has(b.id, g) > 0 && !b.sells.includes(g)).map(one), room: STALL.shelves - b.sells.length - b.serves.length };
  }
  /** what one might sell, with what it costs to buy in and what it brings; what promises most comes first. asks: how many pieces the town wants in a day */
  wares() { const E = this.E, gain = g => (g.price - g.cost) * min(80, (g.asks ?? 15 * (g.sellers + 1)) / (g.sellers + 1)); return [...COOKED.map(d => ({ good: d, name: DISHES[d].name, cost: ceil(Object.entries(DISHES[d].of).reduce((s, [g, n]) => s + this.cost(g) * n, 0)), price: E.dish(d), sellers: E.all.filter(b => b.serves.includes(d)).length })), ...wares(E).map(g => ({ good: g, name: GOODS[g].name, cost: round(this.cost(g) * 10) / 10, price: E.price(g), asks: round(E.s.demand[g] || 0), sellers: E.sellers[g].length }))].sort((a, b) => gain(b) - gain(a)); }
  cost(g) { const G = GOODS[g], E = this.E, made = E.makers[g].length ? G.value * E.f(g) * 0.8 : Infinity; return min(made, G.from ? E.landed(G, 100) / 100 : Infinity); }
};
