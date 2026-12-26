/* Two gates for 2 to 8 people, with any number converted. See ../the-gate.md. node circle.js [rounds]
   "back": everybody walks in a circle, each behind somebody. Trust whoever is behind you and do not look: home if it is a friend, lost if it is not. Look back: you face the ghost alone and hold still, briefly if it was no friend (`short`: how often people manage), long if it was one (`long`).
   "fire": everybody takes fire from one person. Living fire carries you home, dead fire does not. From nobody: the long time with the ghost. `many`: a flame can be taken by any number of people; `once`: by one only, whoever comes first, and the converted take living flames too.
   `know`: how often a friend knows for sure what another person is. In "fire" friends tell each other whom they are sure of (`talk`). A friend who knows nothing about somebody goes by the odds, which nobody is told: here a coin. */
"use strict";
const N = +process.argv[2] || 20000, SHORT = 0.85, LONG = 0.35, R = Math.random, range = n => Array.from({ length: n }, (_, i) => i), shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, pc = v => (Math.round(100 * v) + "%").padStart(4);
const setup = (n, bad, know) => { const evil = range(n).map(i => i < bad); return { evil, K: range(n).map(i => range(n).map(j => !evil[i] && i !== j && R() < know)) }; };
function back(n, bad, know, look) {
  const { evil, K } = setup(n, bad, know); let ring = shuffle(range(n)), home = 0, out = 0; const behind = (r, i) => r[(r.indexOf(i) + 1) % n], front = (r, i) => r[(r.indexOf(i) + n - 1) % n], like = (r, i) => (evil[i] ? (evil[front(r, i)] ? 0 : K[front(r, i)][i] ? 1 : 2) : K[i][behind(r, i)] ? (evil[behind(r, i)] ? 1 : 2) : 0);
  for (let m = 0; m < 3 * n; m++) { const i = Math.floor(R() * n), rest = ring.filter(j => j !== i), all = range(n - 1).map(k => rest.slice(0, k + 1).concat(i, rest.slice(k + 1))), best = Math.max(...all.map(r => like(r, i))); if (best > like(ring, i)) ring = shuffle(all.filter(r => like(r, i) === best))[0]; }
  for (const i of range(n)) if (!evil[i]) { const b = behind(ring, i), turn = K[i][b] ? evil[b] : R() < look; if (turn) { if (R() < (evil[b] ? SHORT : LONG)) home++; } else if (evil[b]) out++; else home++; } return [home, out];
}
function fire(n, bad, know, once, talk) {
  const { evil, K } = setup(n, bad, know), good = range(n).filter(i => !evil[i]), sure = (i, j) => K[i][j] || talk && good.some(k => k !== j && K[k][j]), used = new Set(), gone = new Set(); let home = 0;
  for (const i of shuffle(range(n))) { const o = range(n).filter(j => j !== i && !(once && used.has(j))); if (evil[i]) { if (once) { const g = o.filter(j => !evil[j]); if (g.length) used.add(shuffle(g)[0]); } continue; }
    const s = o.filter(j => sure(i, j) && !evil[j]), m = o.filter(j => !sure(i, j)), c = s.length ? shuffle(s)[0] : m.length ? shuffle(m)[0] : null; if (c === null) { if (R() < LONG) home++; continue; } used.add(c); if (evil[c]) gone.add(c); else home++; }
  return [home, gone.size];
}
const run = (n, bad, f) => { let a = 0, b = 0; for (let i = 0; i < N; i++) { const r = f(); a += r[0]; b += r[1]; } return pc(a / N / (n - bad)) + " " + (bad ? pc(b / N / bad) : "   -"); };
console.log("how often a friend gets home, and how often a converted one leaves in somebody's place\n people converted | back: never looks | always looks | a coin    | knows half | knows most | fire, many: knows nothing | knows half | half, talking | once: nothing | half, talking | most, talking");
for (const [n, bad] of [[2, 0], [2, 1], [3, 0], [3, 1], [3, 2], [4, 1], [4, 2], [4, 3], [6, 1], [6, 2], [6, 3], [8, 0], [8, 2], [8, 4]])
  console.log(`   ${n}      ${bad}     | ` + [() => back(n, bad, 0, 0), () => back(n, bad, 0, 1), () => back(n, bad, 0, 0.5), () => back(n, bad, 0.5, 0.5), () => back(n, bad, 0.8, 0.5), () => fire(n, bad, 0, false, false), () => fire(n, bad, 0.5, false, false), () => fire(n, bad, 0.5, false, true), () => fire(n, bad, 0, true, false), () => fire(n, bad, 0.5, true, true), () => fire(n, bad, 0.8, true, true)].map(f => run(n, bad, f)).join("  | "));
