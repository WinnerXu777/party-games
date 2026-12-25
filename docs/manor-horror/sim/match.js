/* Three nights in a row. A new group starts easy; a group that has played before starts where it left off. The house gets harder after the friends win and easier after they lose: node match.js [matches] [players] */
"use strict";
const { night, SKILL, RULES } = require("./nights.js"), N = +process.argv[2] || 300, only = +process.argv[3] || 0;
const LEVEL = l => ({ ...RULES, need: { 2: Math.max(3, 4 + l), 3: Math.max(4, 7 + l), 4: Math.max(5, 11 + 2 * l) }, ghost: { 2: 1.1 * 1.18 ** l, 3: 2.1 * 1.18 ** l, 4: 3.0 * 1.18 ** l }, bold: 0.3, harder: Math.max(0, 0.5 + 0.35 * l), stare: Math.max(2.5, 4 - 0.4 * l), first: 15, haunt2: 45, immune: 40, count: 1 });
const STEP = { won: 2, lost: -1.5 }, pc = (a, f) => String(Math.round(100 * a.filter(f).length / a.length)).padStart(3) + "%";
module.exports = { LEVEL };
if (require.main === module) for (const n of only ? [only] : [2, 3, 4]) for (const s of Object.keys(SKILL)) {
  const nights = [[], [], []], sweep = []; for (let m = 0; m < N; m++) { let l = s === "first" ? -2 : s === "expert" ? 2 : 0, w = 0; for (let k = 0; k < 3; k++) { const r = night(n, SKILL[s], LEVEL(Math.round(l))); nights[k].push(r); w += r.won; l += r.won ? STEP.won : STEP.lost; } sweep.push(w); }
  const all = nights.flat(); console.log(`${n}p ${s.padEnd(6)} friends win night 1/2/3: ${nights.map(a => pc(a, r => r.won)).join(" ")} · all three ${pc(sweep, w => w === 3)}, none ${pc(sweep, w => w === 0)} · ${(all.reduce((a, r) => a + r.t, 0) / all.length / 60).toFixed(1)} min a night · somebody joins the ghost ${pc(all, r => r.turned > 0)} · saved ${(all.reduce((a, r) => a + r.saved, 0) / all.length).toFixed(1)} · still haunted at the end ${pc(all, r => r.haunted > 0)} · gate showdown ${pc(all, r => r.why.startsWith("left") || r.why.startsWith("one"))}`);
}
