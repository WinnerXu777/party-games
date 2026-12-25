/* The gate as a circle: everybody walks round the incense burner, each behind somebody's back. Is it a friend behind you? Then do not look back. Is it no longer one? Then look back, or it goes home in your place. See ../one-long-night.md.
   node circle.js [rounds]
   `know`: how often a friend knows for sure what another person is. A friend who does not know looks back as often as `look`. Before the circle closes everybody moves a few times: friends want somebody behind them whom they know, the converted want to be behind a friend who does not know them.
   Beside it the plain choice of one person ("hand"): choose somebody you know is human, otherwise anybody. */
"use strict";
const N = +process.argv[2] || 40000, R = Math.random, range = n => Array.from({ length: n }, (_, i) => i), shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, pc = (a, b) => (b ? Math.round(100 * a / b) + "%" : "-").padStart(4);
function gate(n, bad, know, look, moves) {
  const evil = range(n).map(i => i < bad), K = range(n).map(i => range(n).map(j => !evil[i] && i !== j && R() < know)); let ring = shuffle(range(n));                      // ring[k] has ring[k + 1] behind it
  const behind = (r, i) => r[(r.indexOf(i) + 1) % n], front = (r, i) => r[(r.indexOf(i) + n - 1) % n], like = (r, i) => (evil[i] ? (evil[front(r, i)] ? 0 : K[front(r, i)][i] ? 1 : 2) : K[i][behind(r, i)] ? 1 : 0);
  for (let m = 0; m < moves * n; m++) { const i = Math.floor(R() * n), rest = ring.filter(j => j !== i), all = range(n - 1).map(k => rest.slice(0, k + 1).concat(i, rest.slice(k + 1))), best = Math.max(...all.map(r => like(r, i))); if (best > like(ring, i)) ring = shuffle(all.filter(r => like(r, i) === best))[0]; }
  let home = 0, out = 0; for (const i of range(n)) if (!evil[i]) { const b = behind(ring, i), turn = K[i][b] ? evil[b] : R() < look; if (turn === evil[b]) home++; else if (evil[b]) out++; }
  let hand = 0; const took = new Set(); for (const i of range(n)) if (!evil[i]) { const o = range(n).filter(j => j !== i), sure = o.filter(j => K[i][j] && !evil[j]), maybe = o.filter(j => !K[i][j]), c = sure.length ? shuffle(sure)[0] : maybe.length ? shuffle(maybe)[0] : null; if (c === null || !evil[c]) hand++; else took.add(c); }
  return [home, out, hand, took.size];
}
for (const n of [2, 3, 4]) for (let bad = 0; bad < n; bad++) {
  const row = (know, look) => { const s = [0, 0, 0, 0]; for (let i = 0; i < N; i++) gate(n, bad, know, look, 3).forEach((v, k) => { s[k] += v; }); return [pc(s[0], N * (n - bad)), pc(s[1], N * bad), pc(s[2], N * (n - bad)), pc(s[3], N * bad)]; };
  const a = [[0, 0], [0, 1], [0, 0.5], [0.5, 0.5], [0.8, 0.5]].map(([k, l]) => row(k, l));
  console.log(`${n} players, ${bad} converted · a friend gets home: never looks ${a[0][0]}, always looks ${a[1][0]}, a coin ${a[2][0]}, knows half of them ${a[3][0]}, knows most ${a[4][0]} · a converted one gets out: ${a.slice(2).map(r => r[1]).join(" /")} · plain choice, a friend: ${a.slice(2).map(r => r[2]).join(" /")}, a converted one: ${a.slice(2).map(r => r[3]).join(" /")}`);
}
