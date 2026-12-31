// The memory tensor: what everybody remembers about everybody, as numbers that the choice table can read.
//   M[me][other] = [warm, grudge, owed, known]
// Under it lies a list of real memories for each head, so that every number has a reason. A deed is remembered only by those
// who did it, felt it, saw it or were told of it. Small things fade in days; what was done to oneself stays for ever.
export const DAY = 1440, WARM = 0, GRUDGE = 1, OWED = 2, KNOWN = 3, CH = 4, CAP = 90;
export const DEED = {
  served: { v: 0.07, half: 9, say: 'sold me good things at' }, cheated: { v: -0.95, half: 14, tell: 1.3, forever: true, say: 'cheated on the weight at' }, helped: { v: 0.6, half: 10, tell: 0.8, forever: true, say: 'helped with the load at' },
  gave: { v: 0.35, half: 6, tell: 0.4, say: 'brought a present at' }, quarrel: { v: -0.4, half: 5, tell: 0.7, say: 'shouted at' }, talked: { v: 0.05, half: 2, say: 'talked at' }, stole: { v: -1.1, half: 14, tell: 1.4, forever: true, say: 'stole at' }, feast: { v: 0.08, half: 20, say: 'celebrated at' }
};
export class Memory {
  constructor(n) { this.n = n; this.M = new Float32Array(n * n * CH); this.base = new Float32Array(n * n); this.heads = Array.from({ length: n }, () => []); this.told = Array.from({ length: n }, () => new Map()); this.events = 0; this.on = true; }
  at(a, b, c) { return this.on ? this.M[(a * this.n + b) * CH + c] : c === KNOWN || c === WARM ? this.base[a * this.n + b] : 0; }
  /** family and old friends: for ever */
  bond(a, b, v) { this.base[a * this.n + b] = Math.max(v, this.base[a * this.n + b]); this.base[b * this.n + a] = Math.max(v, this.base[b * this.n + a]); this.sum(a, b); this.sum(b, a); }
  /** something happened. who did it to whom, where, and who saw it */
  deed(did, who, whom, place, t, seen = []) { const e = { id: ++this.events, did, who, whom, place, t }; this.keep(who, e, 'self'); if (whom >= 0) this.keep(whom, e, 'self'); for (const w of seen) if (w !== who && w !== whom) this.keep(w, e, 'saw'); return e; }
  keep(p, e, how, from = -1) {
    const head = this.heads[p]; if (head.some(m => m.id === e.id)) return false; head.push({ ...e, how, from, me: e.whom === p }); if (head.length > CAP) this.fade(p, e.t);
    this.sum(p, e.who, e.t); if (e.whom >= 0) this.sum(p, e.whom, e.t); return true;
  }
  strength(m, t) { const d = DEED[m.did]; return m.me && d.forever ? Math.max(0.45, 0.5 ** ((t - m.t) / DAY / d.half / 3)) : 0.5 ** ((t - m.t) / DAY / d.half) * (m.how === 'heard' ? 0.65 : 1); }
  /** works out the four numbers again from what is remembered */
  sum(p, q, t = this.now || 0) {
    if (p === q) return; let s = this.base[p * this.n + q], owe = 0, seen = 0; for (const m of this.heads[p]) { if (m.who !== q && m.whom !== q) continue; const k = this.strength(m, t); seen += 0.12 * k; if (m.who === q) { s += DEED[m.did].v * k * (m.me ? 1.4 : 0.55); if (m.me && (m.did === 'helped') && !this.heads[p].some(o => o.did === 'gave' && o.who === p && o.whom === q && o.t > m.t)) owe = Math.max(owe, k); } }
    const i = (p * this.n + q) * CH, v = Math.tanh(s); this.M[i + WARM] = Math.max(0, v); this.M[i + GRUDGE] = Math.max(0, -v - 0.08); this.M[i + OWED] = owe; this.M[i + KNOWN] = Math.min(1, this.base[p * this.n + q] + seen);
  }
  /** the best piece of news p has for q */
  news(p, q, t) { let best = null, bs = 0.22; const said = this.told[p].get(q); for (const m of this.heads[p]) { const k = DEED[m.did].tell; if (!k || m.who === q || m.whom === q || (m.who === p && DEED[m.did].v < 0) || said?.includes(m.id) || t - m.t > 8 * DAY) continue; const s = this.strength(m, t) * k * (this.at(q, m.who, KNOWN) > 0.05 ? 1 : 0.5); if (s > bs) { bs = s; best = m; } } return best; }
  tell(p, q, m, t) { let l = this.told[p].get(q); if (!l) this.told[p].set(q, l = []); l.push(m.id); if (l.length > 24) l.shift(); const { how, from, me, ...e } = m; this.now = t; return this.keep(q, e, 'heard', p); }
  fade(p, t) { const h = this.heads[p]; for (const m of h) m.k = this.strength(m, t); h.sort((a, b) => b.k - a.k); const lost = h.splice(Math.floor(CAP * 0.75)); h.sort((a, b) => a.t - b.t); this.now = t; for (const q of new Set(lost.flatMap(m => [m.who, m.whom]))) if (q >= 0 && q !== p) this.sum(p, q, t); }
  /** once a night: small things fade */
  night(t) { this.now = t; for (let p = 0; p < this.n; p++) { const h = this.heads[p], who = new Set(h.flatMap(m => [m.who, m.whom])); this.heads[p] = h.filter(m => this.strength(m, t) > 0.05); for (const q of who) if (q >= 0) this.sum(p, q, t); } }
  save() { return { heads: this.heads, events: this.events }; }
  load(s, t) { this.heads = s.heads; this.events = s.events; this.now = t; for (let p = 0; p < this.n; p++) for (const q of new Set(this.heads[p].flatMap(m => [m.who, m.whom]))) if (q >= 0) this.sum(p, q, t); }
}
