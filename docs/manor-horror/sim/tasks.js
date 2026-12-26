/* The night tasks of One Too Many in the same rough model as nights.js: node tasks.js [nights per line] [easy|normal|hard]
   Each task is a function of the world W. play(p) says where a friend wants to go, tick() moves the task on, spoil() is what a haunted player can do to it, finished() opens the gate.
   k is the difficulty: 0 easy, 1 normal, 2 hard. */
"use strict";
const { night, SKILL } = require("./nights.js"), { LEVEL } = require("./match.js"), by = (a, f) => a.slice().sort((x, y) => f(x) - f(y));
const stay = q => ({ goal: q, stay: true }), go = q => ({ goal: q, stay: false }), at = (W, p, q, r = 1.2) => (W.dist(p, q) < r ? stay(q) : go(q));

/* Keep the flames: candles all over the yard burn down. A friend's light shows how much is left of yours. Only while all of them burn does the watchman's incense move on. */
const candles = k => W => {
  const m = { 2: 3, 3: 4, 4: 5 }[W.n], burn = 62 - 6 * k, C = Array.from({ length: m }, (_, i) => ({ x: 7.5 * Math.sin(i * 6.283 / m), y: 7.5 * Math.cos(i * 6.283 / m), left: burn * (0.5 + 0.5 * W.rnd()), work: 0 })); let held = 0; const need = { 2: 70, 3: 85, 4: 95 }[W.n] * W.R.amount * (1 + 0.15 * k);
  return { tick(dt) { C.forEach(c => { c.left -= dt; }); if (C.every(c => c.left > 0)) held += dt; }, finished: () => held >= need,
    play(p, dt) { const mine = by(C.filter(c => !W.friends().some(q => q !== p && q.aim === c && W.dist(q, c) < W.dist(p, c))), c => Math.max(0, c.left) + W.dist(p, c) * 2 + W.rnd() * 6 / W.sk.wait)[0] || C[0]; p.aim = mine; const near = W.dist(p, mine) < 1.4; if (near && mine.left < burn * 0.6 && (mine.work += dt) >= 3) { mine.left = burn; mine.work = 0; } return at(W, p, mine); },
    spoil(p, dt, unseen) { p.pinch = (p.pinch === undefined ? 20 : p.pinch) - dt; const c = C.find(c => c.left > 0 && W.dist(p, c) < 2.5); if (c && unseen && p.pinch <= 0) { c.left = 0; p.pinch = 28; } } };
};

/* Carry it together: something heavy goes from the stage to the gate. Whoever carries has no hand for a lantern; threads with little bells cross the way, and only somebody else's light shows them. */
const carry = k => W => {
  const loads = Math.round(3 * W.R.amount + 0.5 * k), box = { x: 0, y: 7, n: 0, down: 0 }, hands = Math.min(2, W.n - 1); let threads = []; const lay = () => { threads = Array.from({ length: 2 + k }, (_, i) => ({ y: 4.5 - i * 11 / (2 + k) - W.rnd() * 2, cut: false })); }; lay();
  const team = () => by(W.friends().filter(p => p.lit), p => p.i); let carriers = [];
  return { finished: () => box.n >= loads,
    tick(dt) { const t = team(); carriers = t.slice(0, Math.max(1, Math.min(hands, t.length - 1))); const guide = t[carriers.length], there = carriers.filter(p => W.dist(p, box) < 1.8); if (box.down > 0) { box.down -= dt; return; } if (!there.length) return;
      const v = (there.length > 1 ? 0.62 : W.n === 2 ? 0.52 : 0.3) * W.sk.walk / 1.5, y = box.y - v * dt, th = threads.find(q => !q.cut && q.y < box.y && q.y >= y); box.y = y; there.forEach(p => { p.x = box.x + (p.i % 2 ? 0.5 : -0.5); p.y = box.y + 0.6; p.a = Math.PI; });
      if (th) { th.cut = true; const shown = guide && W.dist(guide, box) < 4; if (shown && W.rnd() < 0.55 + 0.4 * W.sk.wait) box.down = 3; else { W.call(12); box.down = 2; } }
      if (box.y < -8.5) { box.n++; box.y = 7; box.down = 6; lay(); } },
    play(p) { const mine = carriers.includes(p); return mine ? at(W, p, box, 1) : at(W, p, { x: box.x + (p.i % 2 ? 1.6 : -1.6), y: box.y - 1.5 }, 0.8); },
    spoil(p, dt) { p.pinch = (p.pinch === undefined ? 15 : p.pinch) - dt; if (p.pinch <= 0 && W.dist(p, box) < 3) { if (W.rnd() < 0.5) box.down = 6; else W.call(10); p.pinch = 25; } } };
};

/* One lantern: a single flame for everybody. Whoever holds it sees where the others must go, never their own place, and has to hand it on. Outside its light the ghost does not need to wait until nobody looks. */
const flame = k => W => {
  const need = { 2: 5, 3: 7, 4: 8 }[W.n] * W.R.amount + k, sign = who => ({ who, ...W.place(), work: 0 }); let S = W.P.map(p => sign(p.i)), h = 0, n = 0, held = 0, target = null;
  return { finished: () => n >= need, tick(dt) { held += dt; const f = W.P[h]; if (!f.lit || f.haunted && (f.keep = (f.keep || 0) + dt) > 15) { const q = by(W.friends().filter(q => q.lit), q => W.dist(q, f))[0]; if (q) { h = q.i; held = 0; f.keep = 0; target = null; } }
      const open = S.filter(s => s.who !== h && !W.P[s.who].haunted && W.P[s.who].lit); if (!target || !open.includes(target)) target = by(open, s => W.dist(s, W.P[h]))[0] || null; if (held > 22) { const q = by(W.friends().filter(q => q.lit && q.i !== h), q => W.dist(q, W.P[h]))[0]; if (q && W.dist(q, W.P[h]) < 3) { h = q.i; held = 0; target = null; } } },
    play(p, dt) { const f = W.P[h]; if (p.i === h) return target ? at(W, p, target, 1.6) : at(W, p, by(W.P.filter(q => q !== p), q => W.dist(p, q))[0], 2); if (target && target.who === p.i && W.dist(target, f) < 3.6) { const r = at(W, p, target); if (r.stay && (target.work += dt) >= 5) { S[S.indexOf(target)] = sign(p.i); target = null; n++; } return r; } return at(W, p, f, 2.2); },
    spoil() {} };
};

/* The wrong guest: twelve paper guests sit in the yard, one of them is not paper. Everybody carries a clue on their own back, so your friends read yours and you read theirs; all lanterns go up at the same guest. */
const guest = k => W => {
  const need = Math.round(3 * W.R.amount + 0.5 * k); let n = 0, think = 0, seat = W.place(), took = 0; const fresh = () => { seat = { x: W.rnd() * 12 - 6, y: W.rnd() * 10 - 5 }; think = 0; took = (30 + 6 * k) * (0.7 + 0.8 * W.rnd()) / (0.6 + 0.5 * W.sk.wait); }; fresh();
  return { finished: () => n >= need, tick(dt) { const f = W.friends().filter(p => p.lit); think += dt * Math.min(1.15, 0.4 + 0.25 * f.length); if (think < took) return; const bad = W.P.some(p => p.haunted) ? 0.12 : 0, right = W.rnd() < 0.62 + 0.3 * W.sk.wait - 0.06 * k - bad; if (right) { n++; fresh(); } else { const q = f[Math.floor(W.rnd() * f.length)]; if (q) { q.lit = false; q.dark = 0; } W.call(10); think = took * 0.45; } },
    play(p) { if (!p.look || W.dist(p, p.look) < 1.3 && W.rnd() < 0.08) p.look = { x: seat.x + W.rnd() * 9 - 4.5, y: seat.y + W.rnd() * 9 - 4.5 }; return at(W, p, p.look); }, spoil() {} };
};

/* The last performance: drum, zither, curtain and lamp. Your cue glows only in a friend's light, so everybody plays and lights somebody else at once, with the ghost walking behind you. The lamps in the yard are out: nobody sees further than four metres. */
const play = k => W => {
  const posts = [[-3, 5], [3, 5], [-3, 8.5], [3, 8.5]].slice(0, W.n).map(([x, y]) => ({ x, y })), need = { 2: 24, 3: 36, 4: 46 }[W.n] * W.R.amount * (1 + 0.12 * k); let hits = 0, beat = 0; const gap = 4.2 - 0.4 * k;
  return { finished: () => hits >= need, tick(dt) { if ((beat += dt) < gap) return; beat = 0; const on = W.friends().filter(p => p.lit && W.dist(p, posts[p.i]) < 1.5); on.forEach(p => { if (on.length > 1 && W.rnd() < 0.35 + 0.55 * W.sk.wait - (W.P.some(q => q.haunted) ? 0.1 : 0)) hits++; else if (W.rnd() < 0.05) W.call(8); }); },
    play: p => { const r = at(W, p, posts[p.i]); const q = posts[(p.i + 1) % W.n]; if (r.stay && W.rnd() < 0.4) p.a = Math.atan2(q.x - p.x, q.y - p.y); return r; }, spoil() {} };
};
const TASKS = { search: null, candles, carry, flame, guest, play };
/* [how much of the task, how fast the ghost] for 2, 3 and 4 players, found by trying until ordinary players win about two normal nights in three in about three and a half minutes */
const TUNE = {
  search: { 2: [0.5, 0.7], 3: [0.9, 0.7], 4: [0.95, 1.6] }, candles: { 2: [2.4, 1.8], 3: [1.7, 1.3], 4: [2, 1.4] }, carry: { 2: [1, 1.8], 3: [1.2, 1.7], 4: [1.2, 1.9] },
  flame: { 2: [1.4, 1.7], 3: [1.9, 1], 4: [2, 0.9] }, guest: { 2: [1, 0.8], 3: [1.4, 0.9], 4: [1.55, 0.7] }, play: { 2: [1.7, 0.6], 3: [2.4, 1], 4: [2.4, 0.9] }
};
const setup = (name, k, n) => { const R = { ...LEVEL(k), task: TASKS[name] && TASKS[name](k) }, [amount, ghost] = TUNE[name][n]; return { ...R, amount, sight: name === "play" ? 4 : 15, need: { [n]: Math.round(R.need[n] * amount) }, ghost: { [n]: R.ghost[n] * ghost } }; };
module.exports = { TASKS, TUNE, setup };
if (require.main === module) { const N = +process.argv[2] || 400, k = { easy: 0, normal: 1, hard: 2 }[process.argv[3] || "normal"], plain = process.argv.includes("--no-sabotage");
  for (const name of Object.keys(TASKS)) for (const n of [2, 3, 4]) { const r = Array.from({ length: N }, () => night(n, SKILL.usual, plain ? { ...setup(name, k, n), tools: false } : setup(name, k, n))), pc = (f, a = r) => String(Math.round(100 * a.filter(f).length / Math.max(1, a.length))).padStart(3) + "%", why = {}; r.forEach(x => { why[x.why] = (why[x.why] || 0) + 1; });
    console.log(`${name.padEnd(8)} ${n}p friends win ${pc(x => x.won)} · after somebody changed sides ${pc(x => x.won, r.filter(x => x.turned))} · ${(r.reduce((a, x) => a + x.t, 0) / N / 60).toFixed(1)} min · somebody changes sides ${pc(x => x.turned)} · haunted at the end ${pc(x => x.haunted)} · ${Object.entries(why).sort((a, b) => b[1] - a[1]).map(([a, c]) => a + " " + Math.round(100 * c / N) + "%").join(", ")}`); } }
