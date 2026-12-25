/* A portrait weeps blood once somebody is converted (Winner's idea, 25 December 2026). When may it start without naming the person? node tears.js [nights]
   A night: people are touched in the second watch and in both halves of the third, all touches look alike, some convert. A friend hears about 6 of 10 touches, looks at the portrait on 7 of 10 nights, and sees through a friend for sure as often as `know` says.
   Everybody judges as well as the facts allow: a first run counts how often each friend was converted after exactly the same clues, a second run lifts the bar for the least suspicious one (rules of the gate: bar.js on claude/project-thread-8shasj, short time at a shut gate 0.7).
   `named`: nights with somebody converted on which a friend is at least 90 % sure of one person by touches and tears alone. `calm`: nights with nobody converted on which a friend is at least 97 % sure that all are human. What this cannot show: lying, talking, fear. */
"use strict";
const N = +process.argv[2] || 60000, R = Math.random, HEAR = 0.6, LOOK = 0.7, pick = a => a[Math.floor(R() * a.length)], pc = v => (100 * v).toFixed(0).padStart(4) + " %";
const COUNT = { 3: [0.25, 0.75], 4: [0.2, 0.4, 0.4] };                                     // how many the house wants to convert tonight: none, one, two
function night(n, know) {
  let want = 0, r = R(); while (r > COUNT[n][want]) r -= COUNT[n][want++];
  const evil = Array(n).fill(false), T = []; for (const [part, k] of [[0, 1 + (R() < 0.6) + (n > 3 && R() < 0.5)], [1, +(R() < 0.7)], [2, +(R() < 0.7)]]) for (let i = 0; i < k; i++) { const live = evil.map((e, q) => q).filter(q => !evil[q]); if (live.length < 2) break; const who = pick(live), turns = want > 0 && R() < 0.5; if (turns) { evil[who] = true; want--; } T.push({ part, who, turns, heard: Array.from({ length: n }, (_, q) => q === who || R() < HEAR) }); }
  return { n, evil, T, look: evil.map(() => R() < LOOK), sure: evil.map(() => evil.map(() => R() < know)) };
}
/* when it starts: the number of the touch it follows at once, or the bell (1 midnight, 2 the half hour after), or null */
const RULES = {
  "no tears": () => null,
  "at once": v => { const i = v.T.findIndex(t => t.turns); return i < 0 ? null : "t" + i; },
  "at the next bell": v => { for (const b of [1, 2]) if (v.T.some(t => t.turns && t.part < b)) return b; return null; },
  "next bell, two touched": v => { for (const b of [1, 2]) { const h = v.T.filter(t => t.part < b); if (h.some(t => t.turns) && new Set(h.map(t => t.who)).size > 1) return b; } return null; },
  "midnight only, two touched": v => { const h = v.T.filter(t => t.part < 1); return h.some(t => t.turns) && new Set(h.map(t => t.who)).size > 1 ? 1 : null; },
};
const clues = (v, me, start, f) => {                                                        // what `me` knows about friend f: touches of f, of me and of the others by part, and the tears
  const c = [0, 0, 0, 0, 0, 0, 0, 0, 0]; let at = ""; v.T.forEach((t, i) => { if (!t.heard[me]) return; c[(t.who === f ? 0 : t.who === me ? 3 : 6) + t.part]++; });
  if (!v.look[me]) return c.join("") + "?"; if (typeof start === "string") { const t = v.T[+start.slice(1)]; at = t.heard[me] ? (t.who === f ? "F" : t.who === me ? "M" : "O") : "u" + t.part; } else at = String(start); return c.join("") + at; };
for (const n of [3, 4]) for (const know of [0, 0.25]) {
  console.log(`\n${n} players, knows ${know ? "a quarter of the others for sure" : "nobody for sure"}\n                            |  home | converted leaves | named | calm`);
  for (const [name, rule] of Object.entries(RULES)) {
    const M = new Map(), Q = new Map(), add = (m, k, x) => { const a = m.get(k) || [0, 0]; a[0] += x; a[1]++; m.set(k, a); }, all = (v, me, s) => v.evil.map((_, f) => f).filter(f => f !== me).map(f => clues(v, me, s, f)).sort().join("|");
    for (let i = 0; i < N * 3; i++) { const v = night(n, 0), s = rule(v); for (let me = 0; me < n; me++) if (!v.evil[me]) { let any = 0; for (let f = 0; f < n; f++) if (f !== me) { add(M, clues(v, me, s, f), +v.evil[f]); any |= v.evil[f]; } add(Q, all(v, me, s), any); } }
    let home = 0, good = 0, out = 0, bad = 0, named = 0, nb = 0, calm = 0, nc = 0;
    for (let i = 0; i < N; i++) {
      const v = night(n, know), s = rule(v), some = v.evil.some(Boolean), lift = v.evil.map((e, me) => {
        if (e) return null; const l = v.evil.map((_, f) => f).filter(f => f !== me).map(f => { const a = M.get(clues(v, me, s, f)) || [0, 1], raw = a[0] / a[1]; return { f, raw, p: v.sure[me][f] ? (v.evil[f] ? 2 : -1) : raw + R() * 1e-6 }; });
        if (some) { nb++; if (l.some(x => x.raw >= 0.9 && v.evil[x.f])) named++; } else { nc++; const a = Q.get(all(v, me, s)) || [1, 1]; if (a[0] / a[1] < 0.03) calm++; } return l.sort((a, b) => a.p - b.p)[0].f; });
      lift.forEach((f, me) => { if (f === null) { bad++; if (lift.includes(me)) out++; } else { good++; if (!v.evil[f] && (lift.includes(me) || R() < 0.7)) home++; } });
    }
    console.log(`${name.padEnd(27)} | ${pc(home / good)} |      ${pc(out / bad)}      | ${pc(named / nb)} | ${pc(calm / nc)}`);
  }
}
