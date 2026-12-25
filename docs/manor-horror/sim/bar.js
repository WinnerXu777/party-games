/* "Hold the Bar" for 2 to 8 people, with any number converted. See ../picks-from-winners-side.md. node bar.js [rounds]
   Everybody lifts the bar for one other person, or bolts alone. Lift for a converted one: they leave, you stay. Lift for a living one: you go home if a living hand lifts for you, otherwise you are left at a shut gate and hold still (`left`: how often people manage).
   Bolting alone: `long`, or `short` if no other living person is in the house. `know`: how often a friend knows for sure what another person is. `bolt`: how often somebody who is sure of nobody human bolts. `talk`: friends share whom they are sure of.
   `backup`: a second choice counts when others already lift for the first one, and both are living. Converted players only leave through a living hand: Antigravity's two other ways out (two converted opening for each other, slipping out behind somebody who fell) are not in here. */
"use strict";
const N = +process.argv[2] || 20000, R = Math.random, range = n => Array.from({ length: n }, (_, i) => i), pick = a => a[Math.floor(R() * a.length)], shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, pc = v => (Math.round(100 * v) + "%").padStart(4);
function round(n, bad, know, bolt, o) {
  const ids = range(n), evil = ids.map(i => i < bad), K = ids.map(i => ids.map(j => i !== j && R() < know)), good = ids.filter(i => !evil[i]);
  const sure = (i, j) => K[i][j] || (o.talk && good.some(k => k !== j && K[k][j])), first = Array(n).fill(null), second = Array(n).fill(null);
  for (const i of good) { const rest = shuffle(ids.filter(j => j !== i)), human = rest.filter(j => sure(i, j) && !evil[j]), open = rest.filter(j => !sure(i, j)); const list = human.length ? human.concat(open) : open.length && R() >= bolt ? open : []; first[i] = list[0] ?? null; second[i] = list[1] ?? null; }
  const lifted = Array(n).fill(0), out = new Set(), state = Array(n).fill("shut"); let lost = 0, home = 0;
  for (const i of shuffle(good.slice())) { let x = first[i]; if (x === null) { state[i] = "bolt"; continue; } if (!evil[x] && lifted[x] && o.backup && second[i] !== null) x = second[i]; if (evil[x]) { state[i] = "lost"; out.add(x); } else lifted[x]++; }
  for (const i of good) { const alone = good.length === 1; let ok; if (state[i] === "lost") ok = false; else if (state[i] === "bolt") ok = R() < (alone ? o.short : o.long); else ok = lifted[i] > 0 || R() < (alone ? o.short : o.left); if (ok) home++; else lost++; }
  return [home / good.length, bad ? out.size / bad : 0];
}
const TABLES = [[2, 0], [2, 1], [3, 0], [3, 1], [3, 2], [4, 0], [4, 1], [4, 2], [4, 3], [6, 1], [6, 2], [6, 3], [8, 0], [8, 2], [8, 4]];
const ways = [["blind", 0, 0], ["all bolt", 0, 1], ["a coin", 0, 0.5], ["knows 1/4", 0.25, 0], ["knows half", 0.5, 0], ["half, talk", 0.5, 0, true], ["knows most", 0.8, 0]];
const RULES = { "one choice, shut gate = long time": { short: 0.7, long: 0.2, left: 0.2 }, "one choice, shut gate = short time (chosen)": { short: 0.7, long: 0.2, left: 0.7 }, "first and backup, shut gate = long time (Antigravity)": { short: 0.85, long: 0.2, left: 0.2, backup: true }, "first and backup, shut gate = short time": { short: 0.7, long: 0.2, left: 0.7, backup: true } };
for (const [name, o] of Object.entries(RULES)) { console.log("\n" + name + "\n people converted | " + ways.map(w => w[0].padEnd(10)).join(" | "));
  for (const [n, bad] of TABLES) console.log(`   ${n}      ${bad}      | ` + ways.map(([, k, b, talk]) => { let h = 0, e = 0; for (let i = 0; i < N; i++) { const r = round(n, bad, k, b, Object.assign({ talk }, o)); h += r[0]; e += r[1]; } return pc(h / N) + " " + (bad ? pc(e / N) : "   -") + " "; }).join(" | ")); }
