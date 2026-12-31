// Winner's town with goods and money. Nothing of the daily life is changed: this class steps in where a person eats, shops, works or carries.
import { Town } from '../daily-life/town.js'; import { Memory } from '../daily-life/memory.js'; import './newjobs.js'; import { Economy } from './economy.js'; import { wake, remember } from './save.js'; import { Players } from './players.js'; import { names } from './talk.js'; import { GOODS } from './goods.js';
const { floor, hypot } = Math;
export class LivingTown extends Town {
  constructor(city, era, o = {}) {
    super(city, era, o); names(this.places); const d = o.saved; if (d) { wake(this, d); this.memory = new Memory(this.people.length); remember(this, d); } this.eco = new Economy(this, d?.eco); this.looked = d ? d.looked : floor(this.t / 30); this.mornings = d ? d.mornings : this.day; this.players = new Players(this);
  }
  options(p) {
    const E = this.eco, out = super.options(p); if (!E) return out; const h = E.house(p), child = p.group === 'child', mine = out.filter(o => o.o === 'eat_home' ? E.food(h) > 0 : o.o === 'tea' ? this.kitchen(o.place, h, o.place.kind === 'wine' ? 'wine' : 'tea') : o.o !== 'shop' && o.o !== 'eat_out');
    if (this.curfew() && !this.onDuty(p)) return mine;
    if (p.hunger > 0.35 && E.treats(h)) { const l = []; for (const b of E.kitchens) { const pl = this.places[b.place]; if (pl === p.place) continue; const k = E.canServe(b, h) && E.keeper(b, p.id); if (k) l.push([hypot(pl.x - p.x, pl.y - p.y), pl, k]); } l.sort((a, b) => a[0] - b[0]); for (const [, place, k] of l.slice(0, 3)) mine.push({ o: 'eat_out', place, who: k.id, x: {} }); }
    if (!child) for (const [b, need] of E.errands(p, h)) mine.push({ o: 'shop', place: this.places[b.place], who: E.keeper(b, p.id).id, x: { need } }); return mine.slice(0, 48);
  }
  kitchen(pl, h, want) { return this.eco.kitchens.find(b => b.place === pl.id && this.eco.canServe(b, h, want)) || null; }
  // ---- players: the town decides nothing for them, and does not draw them into its plans
  choose(p, stay) { return p.player ? null : super.choose(p, stay); }
  meet(p) { if (!p.player) super.meet(p); }
  /** people talk to a player who stands about, not to one who has something to do */
  chat(p, q) { if (q.player && (q.way || this.players.of(q)?.task || q.opt === 'work')) return; super.chat(p, q); this.players?.overhear(p, q); }
  pair(p, q) { super.chat(p, q); }
  events() { const l = this.people.filter(p => p.player).map(p => [p, p.inside, p.act]); for (const [p] of l) { p.inside = true; p.act = 'sleep_side'; } super.events(); for (const [p, i, a] of l) { p.inside = i; p.act = a; } }
  act(p, c) { if (this.eco && c.o === 'shop') { const h = this.eco.house(p); h.shopper = p.id; h.till = this.t + 120; p.stops = 0; } return super.act(p, c); }
  /** what really happens when somebody has got where they were going */
  done(p, o) {
    const E = this.eco; if (!E) return super.done(p, o); if (p.player) return; const h = E.house(p), pl = p.where, turn = () => { p.last[o] = this.t; p.act = 'stand'; p.until = this.t + 3; p.then = null; };
    if (o === 'eat_home') { if (p.act === 'eat' && !E.eatHome(h, p)) return turn(); } else if (o === 'eat_out') { const b = E.kitchens.find(b => b.place === pl.id && E.canServe(b, h) && E.keeper(b, p.id)); if (!b || !E.serve(b, h, E.canServe(b, h))) return turn(); } else if (o === 'tea' || o === 'work' && p.act === 'drink') { const want = pl.kind === 'wine' ? 'wine' : 'tea', b = this.kitchen(pl, h, want); if (!b || !E.serve(b, h, want)) { if (o === 'tea') return turn(); } }
    else if (o === 'shop' && p.act === 'haggle') { const b = E.all.filter(b => b.place === pl.id && E.keeper(b, p.id)); let got = 0; for (const q of b) got += E.buy(h, q); if (!got) { h.till = 0; return turn(); } const on = p.stops < 4 && E.errands(p, h, pl.id)[0]; if (on) { const pl2 = this.places[on[0].place]; p.then = () => { const k = E.keeper(on[0], p.id), n = p.stops + 1; if (!k) return false; const ok = this.act(p, { o: 'shop', place: pl2, who: k.id }); p.stops = n; return ok; }; } else h.till = 0; }
    super.done(p, o);
  }
  arrive(p) { super.arrive(p); const E = this.eco; if (!E) return; const o = p.opt === 'work' && E.s.load[p.id] && E.job(p); if (o && o.carried && p.where === this.places[p.to] && p.to !== undefined) { const h = E.house(p), had = E.book.cash(h.id), to = this.places[p.to].name; E.deliver(p, o); p.to = undefined; if (p.player) { this.players.note(this.players.of(p), `${E.book.cash(h.id) - had} coins for carrying ${o.n} ${GOODS[o.good].name} to ${to}.`); p.until = this.t + 0.5; } } }
  /** a piece of work is over: count it once */
  credit(p) { const E = this.eco; if (!E || p.opt !== 'work' || p.way || p.trail || p.counted === p.since || p.act === 'talk' || p.act === 'listen') return; p.counted = p.since; E.worked(p, p.act, Math.min(this.t - p.since, 240)); this.doors(p); }
  next(p) { if (p.player) { const then = p.then; p.then = null; p.with = -1; p.trouble = 0; if (!p.away && then && then()) return; return p.away ? void (p.until = 1e12) : this.players.finish(p); } this.credit(p); super.next(p); }
  begin(p, c) { this.credit(p); super.begin(p, c); }
  /** pedlars sell at the door */
  doors(p) { const E = this.eco, b = E.shop(p); if (!b || !E.pays[p.id].rounds || p.act !== 'call_wares' || p.where === this.places[b.place]) return; const near = new Set(this.around(p, 8).map(q => E.house(q))); for (const h of Object.values(E.s.houses)) if (h.place === p.where?.id && h.who.some(i => this.people[i].where === p.where && !this.people[i].way)) near.add(h); for (const h of near) if (h !== E.house(p) && !h.player) E.buy(h, b); }
  task(p) {
    const E = this.eco; if (!E) return super.task(p); const J = E.pays[p.id], o = E.job(p); if (o && this.fetch(p, o)) return true; if (!J.orders) return super.task(p);
    return this.go(p, this.rnd() < 0.7 ? this.near1('quay', p) : p.place || p.home, this.rnd() < 0.5 ? 'sit_ground' : 'stand_wait', this.U(5, 12), { roam: true });
  }
  near1(kind, p) { const l = this.first([kind, 'gate', 'square']); return l.length ? this.one(l) : p.home; }
  /** to the seller, then with the load to the buyer */
  fetch(p, o) {
    const E = this.eco, J = E.pays[p.id], take = () => { p.opt = 'work'; if (!E.pick(p, o)) return false; return bring(); }, way = p.job === 'carter' ? 'push_cart' : 'carry_pole', bring = () => { const b = E.target(o); p.to = b.id; if (!this.go(p, b, 'load_unload', this.U(3, 6), { travel: way, carry: way === 'push_cart' ? 'cart' : 'pole' })) { p.to = undefined; return false; } if (p.way && this.rnd() < 0.05) p.drop = this.t + this.U(6, 25); this.count('loads'); return true; };
    E.claim(p, o); if (o.carried) return bring(); const a = E.source(o); if (!this.go(p, a, 'load_unload', this.U(3, 7), {})) { o.by = -1; delete E.s.load[p.id]; return false; } p.then = take; return true;
  }
  step(sec) { super.step(sec); const E = this.eco; if (!E) return; const k = floor(this.t / 30); if (k !== this.looked) { E.watch((k - this.looked) * 30); if (k % 2 === 0) { E.visitors(); E.restock(); } this.players.fill(); this.looked = k; } for (const st of Object.values(this.players.all)) { const p = this.people[st.p]; if (p.away) [p.hunger, p.tired] = st.keep; } }
  newDay() { super.newDay(); if (this.eco && this.day > this.mornings) { this.players.evening(); this.eco.night(this.mornings); this.players.night(); this.mornings = this.day; } }
}
