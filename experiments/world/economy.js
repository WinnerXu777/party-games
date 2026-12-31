// Work and money of one town. Everything that has to be remembered is in `this.s`, as plain data, so that a town can be saved.
//   houses: a family with one purse and one store.   shops: a business of one family, with a till, stock and helpers.
//   orders: goods that somebody needs from somebody; porters carry them.   Coins and goods themselves are in the book (book.js).
import { Book, OUTSIDE } from './book.js'; import { ask, wholesale, landed, shipped, affordable, scarcity, smooth } from './prices.js';
import { GOODS, DISHES, WEAR, SERVICES, LUXURY } from './goods.js'; import { payOf } from './trades.js';
const { min, max, ceil, floor, round, hypot } = Math, clamp = (v, a, b) => max(a, min(b, v)), sum = l => l.reduce((a, b) => a + b, 0);
export const RULES = {
  meals: 3, larder: 3, stock: 3, usual: 2.2, porterage: 14, least: 6, tax: 0.03, rent: 4, comfort: 400, land: 0.06, relief: 0.6, need: 60, dole: 14, visitors: 6, remittance: 28, opening: 6, full: 240, giveUp: 2880, alms: true
};
export class Economy {
  constructor(town, saved) { this.T = town; this.s = saved ? { ...saved, book: new Book(saved.book) } : { book: new Book(), houses: {}, shops: {}, orders: [], n: 0, r: (town.r ^ 0x5bd1e995) >>> 0, factor: {}, demand: {}, homeOf: [], shopOf: [], minutes: [], part: [], load: {}, hungry: [], today: null, history: [], news: [] }; this.book = this.s.book; this.pays = town.people.map(p => payOf(p.job)); if (!saved) this.settle(); this.index();  }
  rnd() { let t = (this.s.r = (this.s.r + 0x6D2B79F5) >>> 0); t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  f(g) { return this.s.factor[g] ?? 1; }
  /** b: the business that asks it. Only a player's stall is cheaper or dearer than the others (b.ask) */
  price(g, n = 1, b = null) { return ask(GOODS[g], this.f(g) * (b?.ask || 1), n); } dish(d, b = null) { return ceil((sum(Object.entries(DISHES[d].of).map(([g, n]) => GOODS[g].value * GOODS[g].markup * this.f(g) * n)) + DISHES[d].work) * (b?.ask || 1)); }
  /** a payment, also noted for the family it belongs to */
  pay(from, to, coins, why) { if (!coins) return true; if (!this.book.pay(from, to, coins, why)) return false; const h = this.s.houses; if (h[from]) h[from].out[why] = (h[from].out[why] || 0) + coins; if (h[to]) h[to].in[why] = (h[to].in[why] || 0) + coins; return true; }
  house(p) { return this.s.houses[this.s.homeOf[p.id]]; } shop(p) { return this.s.shops[this.s.shopOf[p.id]]; }

  // ---- the first day
  settle() {
    const { T, s } = this, fam = new Map(); this.blank(); for (const p of T.people) { if (!fam.has(p.family)) fam.set(p.family, []); fam.get(p.family).push(p); }
    for (const [f, l] of fam) { const id = 'h' + f; s.houses[id] = { id, who: l.map(p => p.id), place: l[0].home.id, edge: l[0].home.kind === 'edge', wear: {}, in: {}, out: {}, shopper: -1, till: 0, kin: 0 }; this.book.open(id); for (const p of l) s.homeOf[p.id] = id; }
    // one business for each shop and workshop; people with a stand or a loom of their own have one each
    const at = new Map(); for (const p of T.people) {
      const J = this.pays[p.id]; if (J.pay !== 'own' && !(J.sells && p.place?.kind === 'books')) continue; const alone = J.fetch || J.apart || J.ship || !p.place || p.job === 'butcher' || p.job === 'peddler', key = p.place?.id + (J.guests ? '' : ''), other = !alone && at.get(key); if (other) { other.staff.push(p.id); s.shopOf[p.id] = other.id; continue; }
      const id = 'b' + ++s.n, b = { id, trade: p.job, owner: p.id, house: s.homeOf[p.id], place: (p.place || p.home).id, staff: [], ...this.wares(J, p.job), turn: {}, sold: {}, unmet: {}, owes: {}, taxed: 0, idle: 0, poor: 0 }; s.shops[id] = b; s.shopOf[p.id] = id; if (!alone) at.set(key, b); this.book.open(id);
    }
    for (const p of T.people) if (this.pays[p.id].pay === 'wage' && !s.shopOf[p.id]) { const b = p.place && at.get(p.place.id); if (b) { b.staff.push(p.id); s.shopOf[p.id] = b.id; } }
    // a helper who knows a craft or a dish brings it into the business
    for (const b of Object.values(s.shops)) for (const id of b.staff) { const J = this.pays[id]; for (const k of ['sells', 'serves']) for (const g of J[k] || []) if (!b[k].includes(g)) b[k].push(g); }
    this.index(); const heads = T.people.length;
    for (const h of Object.values(s.houses)) { const n = h.who.length, earns = h.who.some(i => !['none', 'alms'].includes(this.pays[i].pay)); h.kin = earns ? 0 : n; this.pay(OUTSIDE, h.id, n * 18 * RULES.opening + floor(this.rnd() * 120) + (h.who.some(i => ['official', 'lady', 'merchant'].includes(T.people[i].job)) ? 1500 : 0), 'start'); this.book.make(h.id, 'rice', ceil(n * RULES.meals * 2), 'start'); this.book.make(h.id, 'charcoal', n * 6, 'start'); for (const k in SERVICES) h.wear[k] = this.rnd(); for (const g in WEAR) { h.wear[g] = this.rnd(); if (this.rnd() < (LUXURY[g] && this.book.cash(h.id) < n * LUXURY[g] ? 0.05 : 0.8)) this.book.make(h.id, g, 1, 'start'); } }
    // what each business may expect to sell, from what the whole town uses in a day
    const uses = { rice: heads * RULES.meals * 0.8, vegetable: heads * 2, charcoal: heads * 2, fish: heads * 0.3, meat: heads * 0.3, tofu: heads * 0.5, flour: heads * 0.3 }; for (const g in WEAR) uses[g] = heads * WEAR[g];
    for (const b of Object.values(s.shops)) { for (const g of b.sells) b.turn[g] = (uses[g] || 1) / this.sellers[g].length; for (const d of b.serves) for (const [g, n] of Object.entries(DISHES[d].of)) b.turn[g] = (b.turn[g] || 0) + n * 5; for (const [, m] of this.crafts(b)) for (const g in m.uses) b.turn[g] = max(b.turn[g] || 0, m.uses[g] * floor(300 / m.per) * (1 + b.staff.length)); let worth = 200; for (const g in b.turn) { const n = ceil(b.turn[g] * RULES.stock); this.book.make(b.id, g, n, 'start'); worth += n * GOODS[g].value; } this.pay(OUTSIDE, b.id, ceil(worth * 0.6) + (this.pays[b.owner].ship ? 1500 : 0), 'start'); }
  }
  /** what a new business sells or cooks. Of those with a `mix`, each sells something else than the one before */
  wares(J, job) { const l = J.mix ? J.mix[Object.values(this.s.shops).filter(b => b.trade === job).length % J.mix.length] : null; return { sells: J.sells || (l && !DISHES[l[0]] ? l : []), serves: J.serves || (l && DISHES[l[0]] ? l : []) }; }
  /** who sells and makes what; worked out again after loading */
  index() {
    this.sellers = {}; this.makers = {}; this.all = Object.values(this.s.shops); this.kitchens = this.all.filter(b => b.serves.length); for (const g in GOODS) { this.sellers[g] = []; this.makers[g] = []; } this.promised = {}; for (const o of this.s.orders) if (!o.carried && o.from !== OUTSIDE) this.promised[o.from + o.good] = (this.promised[o.from + o.good] || 0) + o.n;
    for (const b of this.all) { b.sells.forEach(g => this.sellers[g].push(b)); for (const [, m] of this.crafts(b)) for (const g in m.gives) if (!this.makers[g].includes(b)) this.makers[g].push(b); }
  }
  crafts(b) { const out = []; for (const i of [b.owner, ...b.staff]) for (const e of Object.entries(this.pays[i].makes || {})) if (!out.some(([, m]) => m === e[1])) out.push(e); return out; }
  blank() { this.s.today = { hungry: [], alms: 0, empty: {}, poor: {}, loads: 0, idle: 0, late: 0, lost: 0 }; }
  /** somebody of the business is there to serve; a player who helps there counts too */
  keeper(b, not) { const pl = this.T.places[b.place], l = [b.owner, ...b.staff]; for (const m in this.s.players) if (this.s.players[m].shop === b.id) l.push(this.s.players[m].p); for (const i of l) { const q = this.T.people[i]; if (i !== not && q.where === pl && !q.way && !q.trail && q.act !== 'sleep_side') return q; } return null; }

  // ---- eating
  food(h) { let n = 0; for (const g of ['rice', 'vegetable', 'fish', 'meat', 'tofu']) n += this.book.has(h.id, g); return n; }
  /** a meal from the family's own store. Children eat less: every second time only what is left in the pot */
  eatHome(h, p = null) {
    const B = this.book; if (p?.group === 'child' && p.age < 13 && this.rnd() < 0.5) return !!this.food(h); if (B.has(h.id, 'rice')) { B.use(h.id, 'rice', 1, 'eaten'); for (const g of ['vegetable', ['fish', 'meat', 'tofu'].find(g => B.has(h.id, g)) || 'tofu']) if (B.has(h.id, g)) B.use(h.id, g, 1, 'eaten'); if (B.has(h.id, 'charcoal')) B.use(h.id, 'charcoal', 1, 'burnt'); return true; }
    for (const g of ['fish', 'meat', 'tofu', 'vegetable']) { const n = min(2, B.has(h.id, g)); if (n) return B.use(h.id, g, n, 'eaten'); } return false;
  }
  /** the best dish this kitchen can cook now and this family can pay */
  canServe(b, h, want = null) { let best = null; const purse = this.book.cash(h.id); for (const d of b.serves) { if (want ? d !== want : !DISHES[d].meal) continue; const c = this.dish(d, b); if (c > purse || !Object.entries(DISHES[d].of).every(([g, n]) => this.book.has(b.id, g) >= n)) continue; if (!best || (purse > c * 12 * h.who.length ? c > this.dish(best, b) : c < this.dish(best, b))) best = d; } return best; }
  serve(b, h, d) { const c = d && this.dish(d, b); if (!d || !this.pay(h.id, b.id, c, 'eating out')) return false; b.taxed += c; if (b.member) b.took += c; for (const [g, n] of Object.entries(DISHES[d].of)) { this.book.use(b.id, g, n, 'cooked'); b.sold[g] = (b.sold[g] || 0) + n; } return true; }

  /** with food at home, only those with something to spare eat out */
  treats(h) { return !this.food(h) || this.book.cash(h.id) > h.who.length * 90; }

  // ---- what a family wants to buy: [good, pieces, how much it matters]
  plenty(h) { return clamp(this.book.cash(h.id) / h.who.length / RULES.comfort, 0.25, 3); }
  wants(h) {
    const n = h.who.length, B = this.book, out = [], per = n * RULES.meals, days = (B.has(h.id, 'rice')) / per, L = this.plenty(h), purse = B.cash(h.id); if (days < 2) out.push(['rice', ceil(per * RULES.larder - days * per), !this.food(h) ? 2.4 : days < 0.4 ? 1.7 : days < 1 ? 1.3 : 0.9]);
    if (B.has(h.id, 'vegetable') < per * 0.7) out.push(['vegetable', ceil(per * 2), 0.9]); if (B.has(h.id, 'charcoal') < per) out.push(['charcoal', ceil(per * 4), 0.85]); if (L > 0.35) for (const g of ['fish', 'meat']) if (B.has(h.id, g) < n * 0.5) out.push([g, ceil(n * min(2, L)), 0.8]); if (B.has(h.id, 'tofu') + B.has(h.id, 'fish') + B.has(h.id, 'meat') < n * 0.7) out.push(['tofu', ceil(n * 1.5), 0.8]);
    const spare = purse - n * 18 * 2; for (const g in WEAR) if (!B.has(h.id, g) && spare > this.price(g) * 1.2 && purse >= n * (LUXURY[g] || 0)) out.push([g, 1, 0.85]); return out.sort((a, b) => b[2] - a[2]);
  }
  /** places worth going to now: [business, how much it matters] */
  errands(p, h, not = null) {
    if (h.shopper !== p.id && h.till > this.T.t) return []; const out = [], purse = this.book.cash(h.id); if (purse < 1) return out;
    for (const [g, , need] of this.wants(h).slice(0, 6)) { let best = null, bd = 1e9, some = false; for (const b of this.sellers[g]) { if (b.owner === p.id || b.place === not || !this.book.has(b.id, g)) continue; some = true; const pl = this.T.places[b.place], d = hypot(pl.x - p.x, pl.y - p.y) + ((b.ask || 1) - 1) * 200; if (d < bd && this.T.open(pl) && this.keeper(b, p.id)) { bd = d; best = b; } } if (!some) this.missed(g, h); if (best && affordable(GOODS[g], this.f(g), purse) > 0 && !out.some(o => o[0] === best)) out.push([best, need]); if (out.length > 2) break; } return out;
  }
  /** wanted and nowhere to be had: noted once a day for a family */
  missed(g, h) { const k = h.id + g; if (this.s.today.empty[k]) return; this.s.today.empty[k] = 1; const l = this.sellers[g]; if (l.length) { const b = l[floor(this.rnd() * l.length)]; b.unmet[g] = (b.unmet[g] || 0) + (g === 'rice' || g === 'vegetable' || g === 'charcoal' ? h.who.length * 3 : 1); } }
  /** everything on the list that this business has */
  buy(h, b, only = null) {
    let got = 0; for (let [g, n, need] of this.wants(h)) { if (!b.sells.includes(g) || only && !only.includes(g)) continue; const purse = this.book.cash(h.id), spend = need > 1 || g === 'rice' ? purse : max(0, purse - h.who.length * 12); const have = this.book.has(b.id, g); if (!have) b.unmet[g] = (b.unmet[g] || 0) + n; n = min(n, have, affordable(GOODS[g], this.f(g) * (b.ask || 1), spend)); if (n < 1) continue; const c = this.price(g, n, b); if (b.member) b.took += c; this.pay(h.id, b.id, c, 'shopping'); this.book.move(b.id, h.id, g, n); b.sold[g] = (b.sold[g] || 0) + n; b.taxed += c; got += n; } return got;
  }

  // ---- work. mins: how long this piece of work took
  worked(p, act, mins) {
    const J = this.pays[p.id], b = this.shop(p), s = this.s, h = this.house(p); s.minutes[p.id] = (s.minutes[p.id] || 0) + mins; const m = J.makes?.[act]; if (m && b) this.craft(p, b, m, mins);
    if (J.acts?.includes(act)) { let n = 0; const gave = new Set(), crowd = this.T.near(p.x, p.y, 11).filter(q => q !== p && !q.inside && !q.way && !q.player && this.house(q) !== h && q.group !== 'child' && hypot(q.x - p.x, q.y - p.y) < 11); for (const q of crowd) { if (n >= 14 || gave.has(this.s.homeOf[q.id]) || this.rnd() > (J.pay === 'alms' ? 0.25 + 0.5 * q.traits[5] : 0.75)) continue; const g = this.house(q); if (this.book.cash(g.id) < g.who.length * 24) continue; if (this.pay(g.id, h.id, J.coin, J.pay === 'alms' ? 'alms' : 'shows')) { n++; gave.add(g.id); } } if (J.pay === 'show') this.pay(OUTSIDE, h.id, J.coin * floor(this.rnd() * 6), 'visitors'); }
    if (J.fee && p.travel?.startsWith('carry') && p.where) { const to = this.payer(p.where, p); if (to && this.book.cash(to) >= 60) this.pay(to, h.id, J.fee, 'carrying'); }
    if (J.pay === 'service') this.serveFamilies(p, h, J.does, mins); if (J.ship && b) this.buyUp(b);
  }
  /** letters, mending, sedan chairs: first for families of the town who have been waiting for it, then for somebody from the rest of the city */
  serveFamilies(p, h, k, mins) {
    const s = this.s, V = SERVICES[k]; s.part[p.id] = (s.part[p.id] || 0) + mins / V.mins; for (; s.part[p.id] >= 1; s.part[p.id]--) { let best = null; for (const q of Object.values(s.houses)) if (q !== h && !q.player && !q.away && q.wear[k] >= 1 && (!best || q.wear[k] > best.wear[k]) && this.book.cash(q.id) >= V.fee * 1.5 + q.who.length * 30) best = q; if (best) { best.wear[k]--; this.pay(best.id, h.id, V.fee, 'services'); } else if (this.rnd() < V.far) this.pay(OUTSIDE, h.id, V.fee, 'visitors'); }
  }
  /** who pays for water or washing brought to this place */
  payer(pl, p) { const b = this.all.find(b => b.place === pl.id); if (b) return b.id; const l = Object.values(this.s.houses).filter(h => h.place === pl.id && !h.player && h !== this.house(p)); return l.length ? l[floor(this.rnd() * l.length)].id : null; }
  craft(p, b, m, mins) {
    const s = this.s, B = this.book; s.part[p.id] = (s.part[p.id] || 0) + mins / m.per; let n = floor(s.part[p.id]); s.part[p.id] -= n; const out = Object.keys(m.gives); if (out.every(g => B.has(b.id, g) >= this.room(b, g))) { if (n) { b.idle++; s.today.idle++; } return; }
    while (n-- > 0) { const lack = Object.keys(m.uses).filter(g => B.has(b.id, g) < m.uses[g]); if (lack.length) { for (const g of lack) b.unmet[g] = (b.unmet[g] || 0) + m.uses[g] * (n + 1); b.idle++; s.today.idle++; return; } for (const g in m.uses) { B.use(b.id, g, m.uses[g], 'worked up'); b.sold[g] = (b.sold[g] || 0) + m.uses[g]; } for (const g of out) B.make(b.id, g, m.gives[g], Object.keys(m.uses).length ? 'made' : 'harvest'); }
  }
  /** how much of its own work a business piles up before it stops */
  room(b, g) { return max(GOODS[g].lot * 2.5, (b.turn[g] || 0) * RULES.stock * 1.5); }
  /** a merchant buys what the workshops have left over */
  buyUp(b) { if (this.s.orders.filter(o => o.payer === b.id).length > 2) return; let best = null, bv = 0; for (const g in GOODS) if (GOODS[g].ship) for (const m of this.makers[g]) { const left = this.book.has(m.id, g) - (this.promised[m.id + g] || 0) - (m.sells.includes(g) ? max(3, ceil((m.turn[g] || 0) * RULES.stock)) : 0), n = min(GOODS[g].lot, left), v = n * GOODS[g].value; if (n >= GOODS[g].lot / 2 && v > bv) { bv = v; best = [g, m, n]; } } if (best) { const [g, m, n] = best; if (this.free(b) > round(GOODS[g].value * 0.75 * n) + RULES.porterage) this.order(g, n, m.id, OUTSIDE, b.id, round(GOODS[g].value * 0.75 * n)); } }

  /** what a porter gets: a full load pays most */
  fee(g, n) { return round(RULES.least + (RULES.porterage - RULES.least) * min(1, n / GOODS[g].lot)); }
  /** what boats and carts ask here. When the town is short of something they know it, so nobody gets rich by reselling rice */
  landed(G, n) { return landed(G, n * max(1, this.f(G.id)) ** 0.9); }

  // ---- orders
  free(b) { let c = this.book.cash(b.id); for (const o of this.s.orders) if (o.payer === b.id && !o.carried) c -= o.cost + (o.fee ?? RULES.porterage); return c; }
  order(good, n, from, to, payer, cost) { this.s.orders.push({ id: ++this.s.n, good, n, from, to, payer, cost, fee: this.fee(good, n), by: -1, carried: false, t: this.T.t }); if (from !== OUTSIDE) this.promised[from + good] = (this.promised[from + good] || 0) + n; }
  drop(o) { const i = this.s.orders.indexOf(o); if (i >= 0) this.s.orders.splice(i, 1); if (!o.carried && o.from !== OUTSIDE) this.promised[o.from + o.good] -= o.n; }
  needs(b) { const own = new Set(this.crafts(b).flatMap(([, m]) => Object.keys(m.gives))); const l = new Set(b.sells.filter(g => !own.has(g))); for (const d of b.serves) for (const g in DISHES[d].of) if (!own.has(g)) l.add(g); for (const [, m] of this.crafts(b)) for (const g in m.uses) l.add(g); return l; }
  /** what a workshop or farmer gets: never much more than the same from outside */
  local(G, n) { const c = wholesale(G, this.f(G.id), n); return G.from ? min(c, this.landed(G, n)) : c; }
  /** every hour: people from the rest of the city come by. The streets one can walk in are a small part of it */
  visitors() {
    for (const b of this.all) { const l = b.sells.filter(g => !['rice', 'vegetable', 'charcoal', 'fish', 'tofu', 'flour', 'salt'].includes(g)), p = this.T.people[b.owner]; if (!l.length || !(this.pays[b.owner].rounds ? this.T.onDuty(p) : this.keeper(b))) continue; const g = l[floor(this.rnd() * l.length)], v = GOODS[g].value, n = max(1, round(24 / v)); if (this.rnd() > RULES.visitors * (b.front || this.pays[b.owner].front || 1) / (b.ask || 1) ** 3 / (v * n)) continue; if (!this.book.has(b.id, g)) { b.unmet[g] = (b.unmet[g] || 0) + n; continue; } const k = min(n, this.book.has(b.id, g)), c = this.price(g, k, b); if (b.member) b.took += c; this.pay(OUTSIDE, b.id, c, 'visitors'); this.book.use(b.id, g, k, 'taken home by visitors'); b.sold[g] = (b.sold[g] || 0) + k; b.taxed += c; }
  }
  /** every hour: each business looks at its shelves */
  restock(only = this.all) {
    const { T, s } = this; for (const o of [...s.orders]) if (!o.carried && T.t - o.t > RULES.giveUp && o.by < 0) { this.drop(o); s.today.late++; }
    const coming = {}; for (const o of s.orders) coming[o.to + o.good] = (coming[o.to + o.good] || 0) + o.n;
    for (const b of only) { if (b.auto === false) continue; let left = this.free(b); if (!b.member && this.book.cash(b.house) < s.houses[b.house].who.length * 40) left -= 60; for (const g of this.needs(b)) {
      const G = GOODS[g], turn = b.turn[g] || 0, target = ceil(turn * (G.spoils ? 1.4 : RULES.stock)) + (G.value < 20 ? 4 : 1); let pos = this.book.has(b.id, g) + (coming[b.id + g] || 0); if (pos > target * 0.7) continue;
      for (let k = 0; k < 3 && pos < target; k++) {
        let n = min(G.lot, target - pos), from = null, cost = 0; let m = null, stock = 0; for (const q of this.makers[g]) { if (q === b) continue; const v = this.book.has(q.id, g) - (this.promised[q.id + g] || 0); if (v > stock) { stock = v; m = q; } }
        if (m && stock >= min(n, 3)) { from = m.id; n = min(n, stock); cost = this.local(G, n); } if (!from) { if (!G.from) { b.unmet[g] = b.unmet[g] || 0; break; } from = OUTSIDE; cost = this.landed(G, n); } let fee = this.fee(g, n);
        if (cost + fee > left) { n = floor(n * max(0, left - fee) / cost); if (b.member ? n * G.value * 0.25 < RULES.least : n < min(6, target - pos) && n < target * 0.2 || n < 1) { s.today.poor[b.id] = 1; b.poor++; break; } cost = from === OUTSIDE ? this.landed(G, n) : this.local(G, n); fee = this.fee(g, n); if (cost + fee > left) break; }
        this.order(g, n, from, b.id, b.id, cost); left -= cost + fee; pos += n;
      }
    } }
  }
  /** the next load for this person, or nothing. Porters carry food before anything else */
  job(p) {
    const s = this.s; if (s.load[p.id]) return s.orders.find(o => o.id === s.load[p.id]) || null; const J = this.pays[p.id], b = this.shop(p); if (J.fetch && b) return s.orders.find(o => o.by < 0 && (o.to === b.id || o.from === b.id)) || null; if (!J.orders && !J.helps) return null;
    const l = s.orders.filter(o => o.by < 0 && this.T.t - o.t >= (this.selfish(o) ? 360 : J.helps ? 240 : 0)); return l.find(o => GOODS[o.good].food && o.to !== OUTSIDE) || l[0] || null;
  }
  selfish(o) { const b = this.s.shops[o.to] || this.s.shops[o.from]; return b && this.pays[b.owner].fetch; }
  source(o) { if (o.from !== OUTSIDE) return this.T.places[this.s.shops[o.from].place]; return this.gate(GOODS[o.good].from); }
  target(o) { return o.to === OUTSIDE ? this.gate('quay') : this.T.places[this.s.shops[o.to].place]; }
  gate(kind) { const l = this.T.first([kind, 'edge', 'gate', 'quay', 'square']); return l[floor(this.rnd() * l.length)]; }
  claim(p, o) { o.by = p.id; this.s.load[p.id] = o.id; }
  /** at the seller's: the money goes there, the goods onto the pole */
  pick(p, o) {
    const B = this.book, acc = 'l' + p.id; if (o.carried) return true; if (!B.acc[acc]) B.open(acc); if (o.from !== OUTSIDE && B.has(o.from, o.good) < o.n || !this.pay(o.payer, o.from, o.cost, o.from === OUTSIDE ? 'bought in' : 'between trades')) { this.drop(o); delete this.s.load[p.id]; this.s.today.lost++; return false; }
    if (o.from === OUTSIDE) B.make(acc, o.good, o.n, 'came in'); else { B.move(o.from, acc, o.good, o.n); const m = this.s.shops[o.from]; if (m.sells.includes(o.good) && o.to !== OUTSIDE) m.sold[o.good] = (m.sold[o.good] || 0) + o.n; this.promised[o.from + o.good] -= o.n; } if (o.payer && this.s.shops[o.payer]?.member) this.s.shops[o.payer].spent += o.cost + (o.fee ?? RULES.porterage); o.carried = true; return true;
  }
  /** at the buyer's: the goods onto the shelf, the porter is paid */
  deliver(p, o) {
    const acc = 'l' + p.id, h = this.house(p); if (o.to === OUTSIDE) { this.book.use(acc, o.good, o.n, 'sent out'); this.pay(OUTSIDE, o.payer, shipped(GOODS[o.good], o.n), 'sold outside'); } else this.book.move(acc, o.to, o.good, o.n);
    if (this.pays[p.id].orders || this.pays[p.id].helps) { const fee = min(o.fee ?? RULES.porterage, this.book.cash(o.payer)); this.pay(o.payer, h.id, fee, 'carrying'); } this.drop(o); delete this.s.load[p.id]; this.s.today.loads++;
  }

  // ---- the end of a day
  night(day) {
    const { T, s } = this, B = this.book, H = Object.values(s.houses).filter(h => !h.away);
    for (const p of T.people) { if (p.player) continue; const J = this.pays[p.id], h = s.homeOf[p.id], b = this.shop(p), part = min(1, (s.minutes[p.id] || 0) / RULES.full); s.minutes[p.id] = 0; if (J.pay === 'salary') this.pay(OUTSIDE, h, p.off ? J.wage : round(J.wage * part), 'salary'); else if (J.pay === 'piece') this.pay(OUTSIDE, h, round(J.wage * part), 'spinning and sewing'); else if (J.pay === 'estate') this.pay(OUTSIDE, h, J.wage, 'income from land'); else if (b && b.owner !== p.id && (J.wage || J.pay === 'wage')) b.owes[p.id] = (b.owes[p.id] || 0) + round((J.wage || 70) * part); else if (J.pay === 'wage' && !b) this.pay(OUTSIDE, h, round(J.wage * part), 'salary'); }
    for (const h of H) if (h.kin) this.pay(OUTSIDE, h.id, h.kin * RULES.remittance, 'sent by kin');
    for (const b of this.all) {
      const J = this.pays[b.owner]; if (J.guests) { const n = round(J.guests * (0.6 + 0.6 * this.rnd())); this.pay(OUTSIDE, b.id, n * 20, 'guests'); } for (const id in b.owes) { const c = min(b.owes[id], B.cash(b.id)); if (c) this.pay(b.id, s.homeOf[id], c, 'wages'); b.owes[id] -= c; if (!b.owes[id]) delete b.owes[id]; }
      this.pay(b.id, OUTSIDE, min(B.cash(b.id), floor(b.taxed * RULES.tax)), 'tax'); b.taxed = 0; for (const g of new Set([...Object.keys(b.turn), ...Object.keys(b.sold), ...Object.keys(b.unmet)])) b.turn[g] = smooth(b.turn[g] || 0, (b.sold[g] || 0) + (b.unmet[g] || 0) * 0.7);
      if (b.member) continue; let keep = 60; for (const g of this.needs(b)) keep += b.turn[g] * GOODS[g].value * 2.2; keep = ceil(keep) + sum(Object.values(b.owes)) + (J.ship ? 1500 : 0) + b.staff.length * 90; const c = this.free(b), purse = B.cash(b.house), n = s.houses[b.house].who.length; if (c > keep) this.pay(b.id, b.house, c - keep, 'profit'); else { const give = min(keep - c, max(0, floor((purse - n * 60) * 0.6))); if (give > 0) this.pay(b.house, b.id, give, 'put into the business'); else if (purse < n * 60 && c > 30) this.pay(b.id, b.house, min(n * 40, floor(c * 0.3)), 'profit'); }
    }
    let granary = 0; for (const h of H) {
      const n = h.who.length, L = this.plenty(h), purse = B.cash(h.id), due = (h.edge ? 0 : n * RULES.rent) + floor(max(0, purse - n * RULES.comfort) * RULES.land); this.pay(h.id, OUTSIDE, min(due, max(0, purse - n * 60)), 'rent'); if (!h.player) granary += floor(max(0, purse - n * RULES.comfort) * RULES.land * RULES.relief); for (const g in WEAR) { h.wear[g] = (h.wear[g] || 0) + WEAR[g] * n * L ** 1.3 * (0.6 + 0.8 * this.rnd()); if (h.wear[g] >= 1) { h.wear[g] = min(1, h.wear[g] - 1); if (B.has(h.id, g)) B.use(h.id, g, 1, 'worn out'); } }
      for (const k in SERVICES) h.wear[k] = min(2, (h.wear[k] || 0) + SERVICES[k].each * n * L);
      if (RULES.alms && !this.food(h) && B.cash(h.id) < n * 12) { B.make(h.id, 'rice', ceil(n * RULES.meals), 'temple kitchen'); s.today.alms += n; }
    }
    // part of what the rich pay goes to the poorest, as the granaries of the Song did
    const poor = H.filter(h => !h.player && B.cash(h.id) < h.who.length * RULES.need).sort((a, b) => B.cash(a.id) / a.who.length - B.cash(b.id) / b.who.length); s.today.dole = 0; for (const h of poor) { const c = min(granary, h.who.length * RULES.dole, h.who.length * RULES.need - B.cash(h.id)); if (c < 1) continue; this.pay(OUTSIDE, h.id, c, 'granary'); granary -= c; s.today.dole++; }
    for (const a of [...H, ...this.all]) for (const g in GOODS) if (GOODS[g].spoils && B.has(a.id, g)) B.use(a.id, g, floor(B.has(a.id, g) * GOODS[g].spoils), 'gone bad');
    const want = {}, have = {}; for (const b of this.all) for (const g of [...b.sells, ...this.needs(b)].filter((g, i, l) => l.indexOf(g) === i)) { want[g] = (want[g] || 0) + (b.sold[g] || 0) + (b.unmet[g] || 0); have[g] = (have[g] || 0) + B.has(b.id, g) / (GOODS[g].spoils ? 1.1 : RULES.usual); }
    for (const g in GOODS) { s.demand[g] = smooth(s.demand[g] ?? want[g] ?? 0, want[g] || 0); s.factor[g] = round(100 * smooth(this.f(g), scarcity(s.demand[g], have[g] || 0))) / 100; } this.write(day); for (const b of this.all) { b.sold = {}; b.unmet = {}; b.idle = 0; } for (const h of H) { h.week = [...(h.week || []), { in: h.in, out: h.out }].slice(-7); h.in = {}; h.out = {}; } this.blank();
  }
  /** who has gone without a meal, and why. Called every half hour */
  watch(mins) {
    const s = this.s; for (const p of this.T.people) { if (p.player) continue; if (p.hunger < 0.97) { s.hungry[p.id] = 0; continue; } if (p.act === 'sleep_side') continue; const was = s.hungry[p.id] || 0, now = s.hungry[p.id] = was + mins; if (now >= 600 && was < 600) { const h = this.house(p), purse = this.book.cash(h.id), low = min(...this.kitchens.map(b => { const d = b.serves.filter(d => DISHES[d].meal).map(d => this.dish(d)); return d.length ? min(...d) : 99; }), this.price('rice', 1)); s.today.hungry.push({ p: p.id, why: this.food(h) ? 'food at home, no time for it' : purse < low ? 'no money and nothing at home' : !this.sellers.rice.some(b => this.book.has(b.id, 'rice')) ? 'no rice in any shop' : 'money, but nobody has gone shopping' }); } }
  }
  write(day) {
    const s = this.s, B = this.book, cash = l => sum(l.map(x => B.cash(x.id))), H = Object.values(s.houses), heads = H.map(h => round(B.cash(h.id) / h.who.length)).sort((a, b) => a - b), last = s.last || { flows: {}, made: {}, used: {} }, less = (a, b) => { const o = {}; for (const k in a) { const v = a[k] - (b[k] || 0); if (v) o[k] = v; } return o; }, flat = o => { const r = {}; for (const g in o) for (const w in o[g]) r[g + '|' + w] = o[g][w]; return r; }, made = flat(B.made), used = flat(B.used), flows = { ...B.flows };
    const stock = {}; for (const b of this.all) for (const g in B.acc[b.id].goods) stock[g] = (stock[g] || 0) + B.acc[b.id].goods[g]; const bare = this.all.flatMap(b => b.sells.filter(g => !B.has(b.id, g)).map(g => [b.id, g]));
    s.history.push({ day, price: { ...s.factor }, houses: cash(H), shops: cash(this.all), heads: [0.1, 0.25, 0.5, 0.75, 0.9].map(q => heads[floor(q * (heads.length - 1))]), flows: less(flows, last.flows), made: less(made, last.made), used: less(used, last.used), stock, bare, hungry: s.today.hungry, alms: s.today.alms, dole: s.today.dole, loads: s.today.loads, idle: s.today.idle, late: s.today.late, lost: s.today.lost, poor: Object.keys(s.today.poor), open: s.orders.length }); s.last = { flows, made, used };
    if (this.record) this.record(day);
  }
  check() { const bad = this.book.check(); for (const o of this.s.orders) if (o.carried && this.book.has('l' + o.by, o.good) < o.n) bad.push(`order ${o.id}: ${o.n} ${o.good} are not with their porter`); return bad; }
}
