// The book of the town: who owns which coins and goods. Nothing changes hands except through here, so everything can be added up.
// Coins are whole and never made: they only move. `outside` is the rest of the empire, the only account that may be in debt.
// Goods are made (harvest, catch, work, import) and used (eaten, burnt, worn, exported), and both are counted.
export const OUTSIDE = 'outside';
export class Book {
  constructor(saved) { Object.assign(this, saved || { acc: {}, made: {}, used: {}, flows: {}, coins: 0 }); if (!this.acc[OUTSIDE]) this.open(OUTSIDE); }
  /** a new account; its first coins come from outside, so the sum stays nought */
  open(id, cash = 0) { this.acc[id] = { cash: 0, goods: {} }; if (cash) this.pay(OUTSIDE, id, cash, 'start'); return this.acc[id]; }
  cash(id) { return this.acc[id].cash; }
  has(id, good) { return this.acc[id].goods[good] || 0; }
  /** false, and nothing happens, when the payer cannot */
  pay(from, to, coins, why) {
    if (!Number.isInteger(coins) || coins < 0) throw new Error(`${why}: ${coins} is no sum of coins`); const a = this.acc[from], b = this.acc[to]; if (!a || !b) throw new Error(`${why}: no account ${a ? to : from}`);
    if (from !== OUTSIDE && a.cash < coins) return false; a.cash -= coins; b.cash += coins; this.flows[why] = (this.flows[why] || 0) + coins; return true;
  }
  move(from, to, good, n) { whole(n, good); if (this.has(from, good) < n) return false; if (!n) return true; this.acc[from].goods[good] -= n; this.acc[to].goods[good] = this.has(to, good) + n; return true; }
  make(to, good, n, why) { whole(n, good); this.acc[to].goods[good] = this.has(to, good) + n; tally(this.made, good, why, n); }
  use(from, good, n, why) { whole(n, good); if (this.has(from, good) < n) return false; if (!n) return true; this.acc[from].goods[good] -= n; tally(this.used, good, why, n); return true; }
  /** what does not add up; nothing when all is well */
  check() {
    const bad = [], sum = {}; let coins = 0; for (const [id, a] of Object.entries(this.acc)) { coins += a.cash; if (a.cash < 0 && id !== OUTSIDE) bad.push(`${id} has ${a.cash} coins`); if (!Number.isInteger(a.cash)) bad.push(`${id} has a broken coin`); for (const g in a.goods) { if (!Number.isInteger(a.goods[g]) || a.goods[g] < 0) bad.push(`${id} has ${a.goods[g]} ${g}`); sum[g] = (sum[g] || 0) + a.goods[g]; } }
    if (coins !== 0) bad.push(`${coins} coins from nowhere`); const all = o => Object.values(o || {}).reduce((s, v) => s + v, 0); for (const g of new Set([...Object.keys(sum), ...Object.keys(this.made)])) { const want = all(this.made[g]) - all(this.used[g]); if ((sum[g] || 0) !== want) bad.push(`${g}: ${sum[g] || 0} there, ${want} by the book`); } return bad;
  }
}
const whole = (n, g) => { if (!Number.isInteger(n) || n < 0) throw new Error(`${n} ${g} is no number of goods`); }, tally = (o, g, why, n) => { if (n) (o[g] ||= {})[why] = (o[g][why] || 0) + n; };
