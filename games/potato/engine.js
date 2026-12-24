/* Hot Potato Prompts: rules engine. Contract: games/potato/BRIEF.md.
   Pure functions, no DOM, no Math.random, no Date.now.
   The fuse length is chosen secretly by `rng` at the start of each round and is NEVER
   exposed in any view. `spark` (0..1) rises only in the final 6 seconds.
   Fewest penalty points after `rounds` rounds wins. */
(function (root) {
"use strict";

const PROMPT_DATA = typeof require === "function"
  ? require("./content/prompts.json")
  : (root.GameContent || {})["potato/prompts"] || { prompts: [] };
const DARE_DATA = typeof require === "function"
  ? require("./content/dares.json")
  : (root.GameContent || {})["potato/dares"] || { dares: [] };

function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

function buildPrompts(categories, rng, avoid) {
  const all = Array.isArray(PROMPT_DATA.prompts) ? PROMPT_DATA.prompts : [];
  const cats = Array.isArray(categories) && categories.length ? categories : ["everyday", "food", "places"];
  const skip = new Set(avoid || []);
  const inCats = all.map((p, i) => ({ p, i })).filter(x => cats.includes(x.p.category));
  const fresh = inCats.filter(x => !skip.has(x.i));
  const filtered = (fresh.length >= 30 ? fresh : inCats).map(x => x.p.prompt);
  const pool = filtered.length ? filtered : all.map(p => p.prompt);
  return shuffle(pool.length ? pool : ["Name a fruit", "Name something in a kitchen"], rng);
}

function buildDares(rng) {
  const list = Array.isArray(DARE_DATA.dares) ? DARE_DATA.dares : [];
  return shuffle(list.length ? list : ["Give a dramatic 10-second weather report"], rng);
}

function pickFuseMs(minSec, maxSec, rng) {
  const lo = Math.max(5, Math.min(60, Number(minSec) || 15));
  const hi = Math.max(lo, Math.min(90, Number(maxSec) || 45));
  return Math.round((lo + rng() * (hi - lo)) * 1000);
}

function newGame(config, rng) {
  rng = rng || Math.random;
  const n = Math.max(3, Math.min(12, (config && config.players) | 0 || 3));
  const rawNames = (config && config.names) || [];
  const names = Array.from({ length: n }, (_, i) => (rawNames[i] && String(rawNames[i]).trim()) || ("Player " + (i + 1)));
  const o = Object.assign({ rounds: 5, fuseMin: 15, fuseMax: 45, dares: false, categories: ["everyday", "food", "places"] }, config && config.options);
  const rounds = Math.max(1, Math.min(12, Number(o.rounds) || 5));
  const fuseMin = Math.max(5, Math.min(60, Number(o.fuseMin) || 15));
  const fuseMax = Math.max(fuseMin, Math.min(90, Number(o.fuseMax) || 45));
  const dares = o.dares === true || o.dares === "true";
  const categories = Array.isArray(o.categories) && o.categories.length ? o.categories.slice() : ["everyday", "food", "places"];

  const promptDeck = buildPrompts(categories, rng, config && config.options && config.options.avoid);
  const dareDeck = buildDares(rng);
  const prompt = promptDeck.pop();

  return {
    n,
    names,
    options: { rounds, fuseMin, fuseMax, dares, categories },
    phase: "ready",
    round: 1,
    totalRounds: rounds,
    holder: 0,
    prompt,
    promptDeck,
    dareDeck,
    passes: 0,
    fuseMs: pickFuseMs(fuseMin, fuseMax, rng),
    elapsedMs: 0,
    boomOn: null,
    dare: null,
    penalty: Array(n).fill(0),
    heldFrom: 0,
    holds: [],
    asked: [prompt]
  };
}

function computeSpark(s) {
  if (s.phase === "boom") return 1;
  if (s.phase !== "burning") return 0;
  const rem = Math.max(0, s.fuseMs - s.elapsedMs);
  if (rem > 6000) return 0;
  return Math.round(((6000 - rem) / 6000) * 100) / 100;
}

function view(s, p) {
  const v = {
    phase: s.phase,
    me: typeof p === "number" ? p : null,
    holder: s.holder,
    turn: (s.phase === "ready" || s.phase === "burning") ? s.holder : 0,
    prompt: s.prompt,
    passes: s.passes,
    twist: s.twist || "",
    spark: computeSpark(s),
    penalty: s.penalty.slice(),
    round: s.round,
    totalRounds: s.totalRounds
  };
  if (s.boomOn !== null && (s.phase === "boom" || s.phase === "roundResult" || s.phase === "over")) {
    v.boomOn = s.boomOn;
    v.heldMs = s.heldMs || 0;
  }
  if (s.phase === "boom") {
    v.dare = s.dare || null;
  }
  return v;
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "ready" || s.phase === "burning") return [s.holder];
  if (s.phase === "boom" || s.phase === "roundResult") return [0];
  return [];
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "ready") return p === s.holder ? [{ type: "start" }] : [];
  if (s.phase === "burning") return p === s.holder ? [{ type: "pass" }, { type: "tick", ms: 3000 }] : [];
  if (s.phase === "boom" || s.phase === "roundResult") return p === 0 ? [{ type: "next" }] : [];
  return [];
}

function drawPrompt(s, rng) {
  let deck = s.promptDeck.slice();
  if (!deck.length) deck = buildPrompts(s.options.categories, rng);
  const prompt = deck.pop();
  return { prompt, deck };
}

function act(s, p, a, rng) {
  rng = rng || Math.random;
  if (s.phase === "over") throw new Error("The game is already over.");
  if (!a || typeof a !== "object") throw new Error("Choose an action.");

  if (a.type === "start") {
    if (s.phase !== "ready") throw new Error("The fuse is already burning.");
    if (p !== s.holder) throw new Error("Only the player holding the bomb can light the fuse.");
    const ns = Object.assign({}, s, { phase: "burning", heldFrom: 0, elapsedMs: 0, passes: 0, dir: 1, twist: "" });
    return { state: ns, events: [{ type: "fuseLit" }] };
  }

  if (a.type === "tick") {
    if (s.phase !== "burning") return { state: Object.assign({}, s), events: [] };
    const ms = Math.max(50, Math.min(5000, Number(a.ms) || 250));
    const elapsedMs = s.elapsedMs + ms;
    if (elapsedMs >= s.fuseMs) {
      const penalty = s.penalty.slice();
      penalty[s.holder]++;
      let dare = null;
      let dareDeck = s.dareDeck;
      if (s.options.dares) {
        dareDeck = s.dareDeck.slice();
        if (!dareDeck.length) dareDeck = buildDares(rng);
        dare = dareDeck.pop();
      }
      const ns = Object.assign({}, s, {
        phase: "boom",
        elapsedMs,
        penalty,
        boomOn: s.holder,
        heldMs: elapsedMs - (s.heldFrom || 0),
        holds: (s.holds || []).concat({ p: s.holder, ms: elapsedMs - (s.heldFrom || 0), boom: true }),
        dare,
        dareDeck
      });
      return {
        state: ns,
        events: [
          { type: "boom", player: s.holder },
          { type: "penalty", player: s.holder }
        ]
      };
    }
    return { state: Object.assign({}, s, { elapsedMs }), events: [] };
  }

  if (a.type === "pass") {
    if (s.phase !== "burning") throw new Error("Light the fuse before passing.");
    if (p !== s.holder) throw new Error("Only the current holder can pass the bomb.");
    const n = s.n;
    // now and then the next bomb is special: the direction flips, two answers are needed, or it must be whispered
    const roll = s.passes >= 2 ? rng() : 1;
    const twist = roll < 0.07 ? "reverse" : roll < 0.14 ? "double" : roll < 0.2 ? "whisper" : "";
    const dir = (s.dir || 1) * (twist === "reverse" ? -1 : 1);
    const nextHolder = (s.holder + dir + n) % n;
    const drawn = drawPrompt(s, rng);
    const ns = Object.assign({}, s, {
      holder: nextHolder,
      dir,
      twist,
      passes: s.passes + 1,
      holds: (s.holds || []).concat({ p: s.holder, ms: s.elapsedMs - (s.heldFrom || 0) }),
      heldFrom: s.elapsedMs,
      asked: (s.asked || []).concat(drawn.prompt),
      prompt: drawn.prompt,
      promptDeck: drawn.deck
    });
    return { state: ns, events: [{ type: "passed", from: p, to: nextHolder, prompt: drawn.prompt }] };
  }

  if (a.type === "next") {
    if (s.phase === "boom") {
      return { state: Object.assign({}, s, { phase: "roundResult" }), events: [] };
    }
    if (s.phase === "roundResult") {
      if (s.round >= s.totalRounds) {
        let winner = 0;
        for (let i = 1; i < s.n; i++) {
          if (s.penalty[i] < s.penalty[winner]) winner = i;
        }
        return { state: Object.assign({}, s, { phase: "over" }), events: [{ type: "gameOver", winner }] };
      }
      const nextRound = s.round + 1;
      const nextHolder = (s.boomOn != null ? (s.boomOn + 1) % s.n : nextRound % s.n);
      const drawn = drawPrompt(s, rng);
      const ns = Object.assign({}, s, {
        phase: "ready",
        round: nextRound,
        holder: nextHolder,
        prompt: drawn.prompt,
        promptDeck: drawn.deck,
        passes: 0,
        fuseMs: pickFuseMs(s.options.fuseMin, s.options.fuseMax, rng),
        elapsedMs: 0,
        boomOn: null,
        heldMs: 0,
        heldFrom: 0,
        asked: (s.asked || []).concat(drawn.prompt),
        dare: null
      });
      return { state: ns, events: [] };
    }
    throw new Error("Finish the round before advancing.");
  }

  throw new Error("Unknown action for Hot Potato Prompts.");
}

function autoplay(s, p) {
  if (s.phase === "over") return null;
  if (s.phase === "ready" && p === s.holder) return { type: "start" };
  if (s.phase === "burning" && p === s.holder) return { type: "tick", ms: 3000 };
  if (s.phase === "boom" || s.phase === "roundResult") return { type: "next" };
  return null;
}

/* ---------------- computer players ----------------
   Bots hold the potato for a level-dependent number of ticks before passing:
   - easy: holds long (3-4 ticks of 2500ms) -> often caught by the boom.
   - medium: holds moderately (2 ticks of 1500ms).
   - hard: passes quickly (1 tick of 800ms, or immediately when sparks rise!). */
function botDecide(v, level, mem, rng) {
  rng = rng || Math.random;
  if (v.phase === "ready") return { type: "start" };
  if (v.phase === "boom" || v.phase === "roundResult") return { type: "next" };
  if (v.phase === "burning") {
    const key = v.round + ":" + v.passes;
    if (mem) {
      if (mem.holdKey !== key) {
        mem.holdKey = key;
        mem.ticks = 0;
      }
    }
    const ticks = (mem && mem.ticks) || 0;
    if (level === "hard") {
      if (v.spark > 0.1 || ticks >= 1) return { type: "pass" };
      if (mem) mem.ticks = ticks + 1;
      return { type: "tick", ms: 800 };
    }
    if (level === "medium") {
      if (v.spark > 0.85 || ticks >= 2) return { type: "pass" };
      if (mem) mem.ticks = ticks + 1;
      return { type: "tick", ms: 2500 };
    }
    // easy: holds too long
    if (ticks >= 4) return { type: "pass" };
    if (mem) mem.ticks = ticks + 1;
    return { type: "tick", ms: 2500 };
  }
  return null;
}

function used(s) {
  const said = new Set(s.asked || []), all = PROMPT_DATA.prompts || [];
  return all.map((p, i) => (said.has(p.prompt) ? i : -1)).filter(i => i >= 0);
}
function awards(s) {
  const holds = s.holds || [], out = [], seats = Array.from({ length: s.n }, (_, i) => i);
  if (!holds.length) return out;
  const mine = i => holds.filter(h => h.p === i);
  const give = (vals, pick, title, detail, key) => {
    const list = vals.filter(x => x != null);
    if (!list.length) return;
    const m = pick(...list);
    vals.forEach((x, i) => { if (x === m) out.push({ seat: i, title, detail, vars: { n: key(m) } }); });
  };
  const sec = ms => Math.max(1, Math.round(ms / 1000));
  give(seats.map(i => (s.penalty[i] === 0 ? mine(i).length || null : null)), Math.max, "Never burnt", "Passed it on {n} times and was never caught", x => x);
  give(seats.map(i => { const h = mine(i).filter(x => !x.boom); return h.length >= 2 ? h.reduce((a, x) => a + x.ms, 0) / h.length : null; }), Math.min, "Quickest hands", "Passed in about {n} s", sec);
  give(seats.map(i => (mine(i).length ? Math.max(...mine(i).map(x => x.ms)) : null)), Math.max, "Iron grip", "Held it for {n} s in one go", sec);
  give(seats.map(i => mine(i).length || null), Math.max, "Hot hands", "Times holding the bomb: {n}", x => x);
  return out;
}
const GameEngine = {
  id: "potato",
  minPlayers: 3,
  maxPlayers: 12,
  newGame,
  view,
  actions,
  act,
  isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.penalty.map(x => -x);                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  },
  waitingOn,
  autoplay,
  used,
  awards,
  onlineOptions: ["rounds", "dares"],
  botLevels: ["easy", "medium", "hard"],
  botDecide
};

root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
