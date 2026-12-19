/* Make 24 Race: rules engine. Contract: games/m24/BRIEF.md.
   Pure functions, no DOM, no Math.random, no eval/Function.
   Uses exact rational arithmetic (numerator/denominator with GCD reduction) for both
   expression parsing and solvable-hand generation.
   All non-locked-out seats race simultaneously in `playing`; bots solve after a
   level-dependent elapsed delay (`hard` fastest, `medium` mid, `easy` slowest). */
(function (root) {
"use strict";

/* ---------------- exact rational arithmetic ---------------- */
function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { const t = a % b; a = b; b = t; }
  return a || 1;
}
function frac(n, d) {
  if (d === 0) return null;
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d);
  return [n / g, d / g];
}
function fAdd(a, b) { return frac(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function fSub(a, b) { return frac(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function fMul(a, b) { return frac(a[0] * b[0], a[1] * b[1]); }
function fDiv(a, b) { return b[0] === 0 ? null : frac(a[0] * b[1], a[1] * b[0]); }

/* ---------------- recursive-descent expression parser (no eval) ---------------- */
function parseAndEval(raw) {
  const s = String(raw == null ? "" : raw)
    .replace(/×/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-").replace(/\s+/g, "");
  if (!s) return { error: "Enter an expression using all four numbers." };
  if (/[^0-9+\-*/()]/.test(s)) return { error: "Only numbers, + - * / and brackets are allowed." };

  let pos = 0;
  const used = [];

  function peek() { return s[pos]; }
  function parseExpr() {
    let left = parseTerm();
    if (left.error) return left;
    while (peek() === "+" || peek() === "-") {
      const op = s[pos++];
      const right = parseTerm();
      if (right.error) return right;
      const val = op === "+" ? fAdd(left.val, right.val) : fSub(left.val, right.val);
      left = { val };
    }
    return left;
  }
  function parseTerm() {
    let left = parseFactor();
    if (left.error) return left;
    while (peek() === "*" || peek() === "/") {
      const op = s[pos++];
      const right = parseFactor();
      if (right.error) return right;
      const val = op === "*" ? fMul(left.val, right.val) : fDiv(left.val, right.val);
      if (!val) return { error: "Cannot divide by zero." };
      left = { val };
    }
    return left;
  }
  function parseFactor() {
    if (peek() === "(") {
      pos++;
      const inner = parseExpr();
      if (inner.error) return inner;
      if (peek() !== ")") return { error: "Missing closing bracket." };
      pos++;
      return inner;
    }
    if (peek() >= "0" && peek() <= "9") {
      const start = pos;
      while (pos < s.length && s[pos] >= "0" && s[pos] <= "9") pos++;
      const num = parseInt(s.slice(start, pos), 10);
      used.push(num);
      return { val: frac(num, 1) };
    }
    return { error: "Expression has a syntax error." };
  }

  const res = parseExpr();
  if (res.error) return res;
  if (pos !== s.length) return { error: "Unexpected characters in expression." };
  return { val: res.val, used };
}

function sameMultiset(a, b) {
  if (a.length !== b.length) return false;
  const sa = a.slice().sort((x, y) => x - y);
  const sb = b.slice().sort((x, y) => x - y);
  for (let i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return false;
  return true;
}

/* ---------------- exact 24 solver ---------------- */
function solve24(nums) {
  const items = nums.map(n => ({ val: frac(n, 1), expr: String(n) }));

  function search(arr) {
    if (arr.length === 1) {
      return arr[0].val[0] === 24 && arr[0].val[1] === 1 ? arr[0].expr : null;
    }
    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        const rest = [];
        for (let k = 0; k < arr.length; k++) if (k !== i && k !== j) rest.push(arr[k]);
        const a = arr[i], b = arr[j];
        const cands = [
          { val: fAdd(a.val, b.val), expr: `(${a.expr} + ${b.expr})` },
          { val: fMul(a.val, b.val), expr: `(${a.expr} * ${b.expr})` },
          { val: fSub(a.val, b.val), expr: `(${a.expr} - ${b.expr})` },
          { val: fSub(b.val, a.val), expr: `(${b.expr} - ${a.expr})` }
        ];
        const d1 = fDiv(a.val, b.val);
        if (d1) cands.push({ val: d1, expr: `(${a.expr} / ${b.expr})` });
        const d2 = fDiv(b.val, a.val);
        if (d2) cands.push({ val: d2, expr: `(${b.expr} / ${a.expr})` });

        for (const c of cands) {
          rest.push(c);
          const found = search(rest);
          if (found) return found;
          rest.pop();
        }
      }
    }
    return null;
  }

  const sol = search(items);
  if (!sol) return null;
  // Strip outer redundant parens
  return sol.startsWith("(") && sol.endsWith(")") ? sol.slice(1, -1) : sol;
}

function dealSolvable(rng) {
  for (let tries = 0; tries < 200; tries++) {
    const nums = [
      1 + Math.floor(rng() * 13),
      1 + Math.floor(rng() * 13),
      1 + Math.floor(rng() * 13),
      1 + Math.floor(rng() * 13)
    ];
    const sol = solve24(nums);
    if (sol) return { nums, sol };
  }
  return { nums: [6, 6, 4, 2], sol: "(6 + 6) * (4 - 2)" };
}

/* ---------------- engine ---------------- */
function newGame(config, rng) {
  rng = rng || Math.random;
  const n = Math.max(2, Math.min(12, (config && config.players) | 0 || 2));
  const rawNames = (config && config.names) || [];
  const names = Array.from({ length: n }, (_, i) => (rawNames[i] && String(rawNames[i]).trim()) || ("Player " + (i + 1)));
  const o = Object.assign({ targetWins: 7, lockoutSeconds: 3 }, config && config.options);
  const targetWins = Math.max(1, Math.min(15, Number(o.targetWins) || 7));
  const lockoutSeconds = Math.max(1, Math.min(10, Number(o.lockoutSeconds) || 3));
  const deal = dealSolvable(rng);

  return {
    n,
    names,
    options: { targetWins, lockoutSeconds },
    phase: "countdown",
    round: 1,
    numbers: deal.nums,
    sampleSolution: deal.sol,
    scores: Array(n).fill(0),
    lockoutMs: Array(n).fill(0),
    buzzed: null,
    winner: null,
    solution: null,
    elapsed: 0,
    deadline: 3
  };
}

function view(s, p) {
  return {
    phase: s.phase,
    round: s.round,
    me: typeof p === "number" ? p : null,
    numbers: s.numbers.slice(),
    scores: s.scores.slice(),
    lockedOut: s.lockoutMs.map(ms => ms > 0),
    lockLeft: s.lockoutMs.map(ms => Math.ceil(ms / 1000)),
    buzzed: s.buzzed,
    winner: s.winner,
    solution: (s.phase === "roundOver" || s.phase === "over") ? s.solution : null,
    elapsed: s.elapsed,
    deadline: s.deadline
  };
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "countdown" || s.phase === "roundOver") return [0];
  if (s.phase === "playing") {
    const out = [];
    for (let i = 0; i < s.n; i++) if (s.lockoutMs[i] <= 0) out.push(i);
    return out.length ? out : [0];
  }
  return [];
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "countdown") return p === 0 || p === null ? [{ type: "timeUp" }] : [];
  if (s.phase === "roundOver") return p === 0 ? [{ type: "next" }] : [];
  if (s.phase === "playing") {
    if (!Number.isInteger(p) || p < 0 || p >= s.n) return [];
    const out = [{ type: "tick", ms: 1000 }];
    if (s.lockoutMs[p] <= 0) {
      out.push({ type: "submit", expr: s.sampleSolution });
      if (s.buzzed === null) out.push({ type: "buzz" });
    }
    return out;
  }
  return [];
}

function act(s, p, a, rng) {
  rng = rng || Math.random;
  if (s.phase === "over") throw new Error("The race is already over.");
  if (!a || typeof a !== "object") throw new Error("Choose an action.");

  if (a.type === "timeUp") {
    if (s.phase === "countdown") {
      if (p !== null && p !== 0) throw new Error("Only the host can start the round early.");
      const ns = Object.assign({}, s, {
        phase: "playing",
        elapsed: 0,
        deadline: 70,
        buzzed: null,
        lockoutMs: Array(s.n).fill(0)
      });
      return { state: ns, events: [{ type: "roundStarted" }] };
    }
    if (s.phase === "playing") {
      if (p !== null) throw new Error("The round ends when the clock runs out.");
      const ns = Object.assign({}, s, {
        phase: "roundOver",
        winner: null,
        buzzed: null,
        solution: s.sampleSolution + " = 24",
        deadline: null
      });
      return { state: ns, events: [] };
    }
    throw new Error("There is no active timer right now.");
  }

  if (a.type === "tick") {
    if (s.phase !== "playing" || p !== null) return { state: Object.assign({}, s), events: [] };   // only the clock (seat null) moves time; a bot's tick just waits
    const ms = Math.max(100, Math.min(5000, Number(a.ms) || 1000));
    const elapsed = s.elapsed + ms;
    const lockoutMs = s.lockoutMs.map(l => Math.max(0, l - ms));
    const deadline = Math.max(0, Math.ceil((70000 - elapsed) / 1000));
    if (elapsed >= 70000) {
      const ns = Object.assign({}, s, {
        phase: "roundOver",
        elapsed,
        lockoutMs,
        winner: null,
        buzzed: null,
        solution: s.sampleSolution + " = 24",
        deadline: null
      });
      return { state: ns, events: [] };
    }
    const events = [];
    if (s.elapsed < 40000 && elapsed >= 40000) {
      events.push({ type: "hint", pair: [s.numbers[0], s.numbers[1]] });
    }
    return { state: Object.assign({}, s, { elapsed, lockoutMs, deadline }), events };
  }

  if (a.type === "buzz") {
    if (s.phase !== "playing") throw new Error("Wait for the cards to drop before buzzing.");
    if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player seat.");
    if (s.lockoutMs[p] > 0) throw new Error("You are locked out briefly after a wrong answer.");
    return { state: Object.assign({}, s, { buzzed: p }), events: [] };
  }

  if (a.type === "submit") {
    if (s.phase !== "playing") throw new Error("The round is not active.");
    if (!Number.isInteger(p) || p < 0 || p >= s.n) throw new Error("Unknown player seat.");
    if (s.lockoutMs[p] > 0) throw new Error("You are locked out briefly after a wrong answer.");
    const parsed = parseAndEval(a.expr);
    let failReason = null;
    if (parsed.error) failReason = parsed.error;
    else if (!sameMultiset(parsed.used, s.numbers)) failReason = "Use each of the four cards exactly once.";
    else if (parsed.val[0] !== 24 || parsed.val[1] !== 1) failReason = "That expression does not equal 24.";

    if (failReason) {
      const lockoutMs = s.lockoutMs.slice();
      lockoutMs[p] = s.options.lockoutSeconds * 1000;
      const ns = Object.assign({}, s, { lockoutMs, buzzed: null });
      return {
        state: ns,
        events: [
          { type: "wrongAnswer", player: p, reason: failReason },
          { type: "lockout", player: p }
        ]
      };
    }

    const scores = s.scores.slice();
    scores[p]++;
    const cleanExpr = String(a.expr).replace(/×/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-").trim();
    const solution = cleanExpr + " = 24";
    const events = [{ type: "roundWon", player: p, expr: cleanExpr }];
    const reached = scores[p] >= s.options.targetWins;
    if (reached) events.push({ type: "gameOver", winner: p });
    const ns = Object.assign({}, s, {
      phase: reached ? "over" : "roundOver",
      scores,
      winner: p,
      solution,
      buzzed: p,
      lockoutMs: Array(s.n).fill(0),
      deadline: null
    });
    return { state: ns, events };
  }

  if (a.type === "next") {
    if (s.phase !== "roundOver") throw new Error("Finish the current round first.");
    const deal = dealSolvable(rng);
    const ns = Object.assign({}, s, {
      phase: "countdown",
      round: s.round + 1,
      numbers: deal.nums,
      sampleSolution: deal.sol,
      lockoutMs: Array(s.n).fill(0),
      buzzed: null,
      winner: null,
      solution: null,
      elapsed: 0,
      deadline: 3
    });
    return { state: ns, events: [] };
  }

  throw new Error("Unknown action for Make 24 Race.");
}

function autoplay(s, p) {
  if (s.phase === "over") return null;
  if (s.phase === "countdown") return { type: "timeUp" };
  if (s.phase === "roundOver") return { type: "next" };
  if (s.phase === "playing") return { type: "tick", ms: 1000 };
  return null;
}

/* ---------------- computer players ----------------
   Bots solve using only `v.numbers` from the view after a level-dependent elapsed delay:
   - hard: ~2.0–3.5s
   - medium: ~5.0–7.5s
   - easy: ~9.0–13.0s
   Before their delay elapses, bots send `{ type: "tick" }`, which only waits: time moves on the clock's
   own ticks (seat null), so bots never speed up the round. */
const SOLVE_MS = { hard: [1800, 3200], medium: [4500, 7200], easy: [8500, 12500] };

function botDecide(v, level, mem, rng) {
  rng = rng || Math.random;
  if (v.phase === "countdown") return { type: "timeUp" };
  if (v.phase === "roundOver") return { type: "next" };
  if (v.phase === "playing") {
    const me = typeof v.me === "number" ? v.me : 0;
    if (v.lockedOut && v.lockedOut[me]) return { type: "tick", ms: 1000 };
    if (mem && mem.round !== v.round) {
      const range = SOLVE_MS[level] || SOLVE_MS.medium;
      mem.round = v.round;
      mem.targetMs = range[0] + Math.floor(rng() * (range[1] - range[0]));
    }
    const need = (mem && typeof mem.targetMs === "number") ? mem.targetMs : 5000;
    if ((v.elapsed || 0) < need) return { type: "tick", ms: 1000 };
    const sol = solve24(v.numbers || []);
    if (sol) return { type: "submit", expr: sol };
    return { type: "tick", ms: 1000 };
  }
  return null;
}

/* The room server's clock (docs/game-contract.md, deadline): 3 s before the cards drop, then a 1 s heartbeat
   that plays { type: "tick" } as seat null, which runs the 70 s round, the 40 s hint and every lockout.
   Pass-the-phone play does the same from the page with game.act(null, ...). */
function deadline(s) {
  if (s.phase === "countdown") return { key: "r" + s.round + ":count", ms: 3000, action: { type: "timeUp" } };
  if (s.phase === "playing") return { key: "r" + s.round + ":t" + s.elapsed, ms: 1000, action: { type: "tick", ms: 1000 } };
  return null;
}

const GameEngine = {
  id: "m24",
  deadline,
  minPlayers: 2,
  maxPlayers: 12,
  newGame,
  view,
  actions,
  act,
  isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.scores;                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    const w = s.winner;
    if (w === 0 || w > 0) { out.forEach(g => { const k = g.indexOf(w); if (k >= 0) g.splice(k, 1); }); out.unshift([w]); }
    return out.filter(g => g.length);
  },
  waitingOn,
  autoplay,
  onlineOptions: ["targetWins", "lockoutSeconds"],
  botLevels: ["easy", "medium", "hard"],
  botDecide,
  // Exposed for unit tests
  _parseAndEval: parseAndEval,
  _solve24: solve24
};

root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
