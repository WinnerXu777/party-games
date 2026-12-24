/* Telephone Doodle (doodle): rules engine. Contract: games/doodle/BRIEF.md & ENGINE_TASK.md. Pure functions, no DOM, no Math.random.
   Every player starts a chain and passes it along alternating write -> draw -> describe -> draw.
   Modes: "normal"; "secret" (the same steps, the page hides your own lines while you draw); "copycat" (write -> draw -> copy ... copy -> describe:
   a copy step shows the drawing for LOOK_MS, the player's `looked` takes it away for good, and then it is drawn again from memory).
   At the reveal every book is turned by its own owner.
   No numeric `turn` key in view() (uses `stepNo`) because everyone submits concurrently. People-only: no botDecide. */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
const MAX_STROKES = 150, MAX_POINTS = 400;
const LOOK_MS = 5000, MODES = ["normal", "secret", "copycat"];
const COLORS = /^#[0-9a-fA-F]{6}$/;

/* A drawing has to fit into one request of the room server (16 KB), so a page may send a stroke as { color, width, p } with p = pack(points): four letters a point. */
const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const two = v => { const k = Math.max(0, Math.min(1000, Math.round(v * 1000))); return ABC[k >> 6] + ABC[k & 63]; };
const pack = points => points.map(q => two(q[0]) + two(q[1])).join("");
function unpack(str) {
  if (str.length % 4 || str.length > MAX_POINTS * 4) throw new Error("Stroke is too long (max " + MAX_POINTS + " points).");
  const out = [], num = i => { const a = ABC.indexOf(str[i]), b = ABC.indexOf(str[i + 1]); if (a < 0 || b < 0) throw new Error("Bad stroke point."); return Math.min(1000, a * 64 + b) / 1000; };
  for (let i = 0; i < str.length; i += 4) out.push([num(i), num(i + 2)]);
  return out;
}

function phrases() {
  if (typeof module !== "undefined" && module.exports) { try { return require("./content/phrases.json"); } catch (e) {} }
  const gc = root.GameContent && root.GameContent["doodle/phrases"];
  return Array.isArray(gc) ? gc : (gc && gc.phrases) || [];
}

function cleanStrokes(raw) {
  if (!Array.isArray(raw)) throw new Error("Drawing must be a list of strokes.");
  if (raw.length > MAX_STROKES) throw new Error("Too many strokes (max " + MAX_STROKES + ").");
  return raw.map(st => {
    if (st && typeof st.p === "string") st = { color: st.color, width: st.width, points: unpack(st.p) };
    if (!st || !Array.isArray(st.points) || !st.points.length) throw new Error("Empty stroke.");
    if (st.points.length > MAX_POINTS) throw new Error("Stroke is too long (max " + MAX_POINTS + " points).");
    const color = COLORS.test(st.color) ? st.color.toLowerCase() : "#26211d";
    const isNorm = st.points.every(q => Array.isArray(q) && q.length === 2 && isFinite(q[0]) && isFinite(q[1]) && q[0] >= 0 && q[0] <= 1.05 && q[1] >= 0 && q[1] <= 1.05);
    const width = isNorm ? Math.max(0.002, Math.min(0.15, +st.width || 0.016)) : Math.max(2, Math.min(40, Math.round(+st.width || 6)));
    const pts = st.points.map(q => {
      if (!Array.isArray(q) || q.length !== 2 || !isFinite(q[0]) || !isFinite(q[1])) throw new Error("Bad stroke point.");
      if (isNorm) return [Math.max(0, Math.min(1, Math.round(q[0] * 1000) / 1000)), Math.max(0, Math.min(1, Math.round(q[1] * 1000) / 1000))];
      return [Math.max(0, Math.min(1000, Math.round(q[0]))), Math.max(0, Math.min(750, Math.round(q[1])))];
    });
    return { color, width, points: pts };
  });
}

function newGame(config, rng) {
  const n = Math.max(4, Math.min(10, config.players | 0 || 4));
  const o = Object.assign({ drawSeconds: 60, writeSeconds: 40, promptSeed: "free", mode: "normal" }, config.options);
  const drawSeconds = [45, 60, 90].includes(+o.drawSeconds) ? +o.drawSeconds : 60;
  const writeSeconds = [30, 40, 60].includes(+o.writeSeconds) ? +o.writeSeconds : 40;
  const promptSeed = ["free", "suggested"].includes(o.promptSeed) ? o.promptSeed : "free";
  const mode = MODES.includes(o.mode) ? o.mode : "normal";
  const names = (config.names || []).slice(0, n);
  while (names.length < n) names.push("Player " + (names.length + 1));

  // Total steps = n (step 0: write, step 1: draw, step 2: describe, ...)
  const s = {
    n, names, options: { drawSeconds, writeSeconds, promptSeed, mode },
    phase: "write", round: 0, totalSteps: n,
    chains: Array.from({ length: n }, () => []),
    submitted: Array(n).fill(false), looked: Array(n).fill(false),
    revealChain: 0, revealIndex: 0,
    crowns: Array(n).fill(0), crownedBy: Array(n).fill(null)
  };
  return s;
}

const modeOf = s => s.options.mode || "normal";                        // a game saved before there were modes
function taskFor(s) {
  const r = s.round;
  if (r === 0) return "write";
  if (modeOf(s) === "copycat") return r === 1 ? "draw" : r === s.totalSteps - 1 ? "describe" : "copy";
  return r % 2 === 1 ? "draw" : "describe";
}
const drawn = s => ["draw", "copy"].includes(taskFor(s));
const chainOwnerFor = (s, p) => ((p - s.round) % s.n + s.n) % s.n;

function view(s, p) {
  const mine = p != null && p >= 0 && p < s.n;
  const task = taskFor(s);
  let input = null;
  if (mine && s.phase === "round" && !s.submitted[p]) {
    const owner = chainOwnerFor(s, p);
    const prev = s.chains[owner][s.round - 1];
    input = prev && !(task === "copy" && s.looked && s.looked[p]) ? clone(prev.data) : null;      // a copied drawing is gone once you have looked
  }
  let reveal = null;
  if (s.phase === "reveal" || s.phase === "over") {
    const items = s.chains[s.revealChain] || [];
    reveal = {
      chainOwner: s.revealChain,
      index: s.phase === "over" ? items.length : s.revealIndex,
      items: clone(items.slice(0, s.phase === "over" ? items.length : s.revealIndex + 1)),
      totalItems: items.length,
      totalChains: s.n
    };
  }
  const isDraw = drawn(s);
  const v = {
    id: "doodle", phase: s.phase, round: s.round, stepNo: s.round + 1, totalSteps: s.totalSteps,
    me: mine ? p : null, names: s.names.slice(), options: clone(s.options),
    task, input, submitted: s.submitted.slice(), reveal,
    deadline: isDraw ? s.options.drawSeconds : s.options.writeSeconds,
    clockGraceMs: GRACE_MS, lookMs: LOOK_MS,
    crowns: s.crowns.slice()
  };
  if (mine) v.myCrown = s.crownedBy[p];
  if (mine && task === "copy" && s.phase === "round") v.iLooked = !!(s.looked && s.looked[p]);
  if (s.phase === "reveal") v.turn = s.revealChain;                      // everybody watches the same page, and the owner of the book turns it
  if (s.phase === "over") {
    v.chains = clone(s.chains);
    const best = Math.max(...s.crowns);
    v.winner = best > 0 ? s.crowns.indexOf(best) : null;
  }
  return v;
}

function actions(s, p) {
  if (s.phase === "over") return [];
  if (s.phase === "write" || s.phase === "round") {
    if (s.submitted[p]) return [];
    const task = taskFor(s);
    if (task === "copy" && !(s.looked && s.looked[p])) return [{ type: "looked" }];
    if (drawn(s)) return [{ type: "submitDrawing", strokes: [{ color: "#26211d", width: 0.016, points: [[0.2, 0.2], [0.8, 0.8]] }] }];
    return [{ type: "submitText", text: "A smiling cat" }];
  }
  if (s.phase === "reveal") return p === s.revealChain ? [{ type: "revealNext" }] : [];
  return [];
}

function advanceIfAllSubmitted(s, events) {
  if (!s.submitted.every(Boolean)) return;
  if (s.round + 1 >= s.totalSteps) {
    s.phase = "reveal";
    s.revealChain = 0;
    s.revealIndex = 0;
    events.push({ type: "roundAdvanced", phase: "reveal" });
    events.push({ type: "revealStep", chain: 0, index: 0 });
  } else {
    s.round++;
    s.phase = "round";
    s.submitted = Array(s.n).fill(false); s.looked = Array(s.n).fill(false);
    events.push({ type: "roundAdvanced", round: s.round, task: taskFor(s) });
  }
}

function act(state, p, a) {
  if (state.phase === "over") throw new Error("The storybook is finished.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];

  if (s.phase === "write" || s.phase === "round") {
    if (a.type === "timeUp") {                                       // the room server's clock (seat null): fill in for everyone still drawing or writing
      if (p !== null) throw new Error("The step ends when the clock runs out.");
      for (let q = 0; q < s.n; q++) if (!s.submitted[q]) {
        const auto = autoplay(s, q), owner = chainOwnerFor(s, q);
        s.chains[owner].push(auto.type === "submitDrawing" ? missed(s, q) : { by: q, kind: "text", data: auto.text, missed: true });
        s.submitted[q] = true;
        events.push({ type: "submitted", player: q, timedOut: true });
      }
      advanceIfAllSubmitted(s, events);
      return { state: s, events };
    }
    if (p == null || p < 0 || p >= s.n) throw new Error("Unknown player.");
    if (s.submitted[p]) throw new Error("You have already submitted this step.");
    const task = taskFor(s);
    const owner = chainOwnerFor(s, p);
    if (a.type === "looked") {
      if (task !== "copy") throw new Error("There is nothing to memorise in this step.");
      s.looked = s.looked || Array(s.n).fill(false); s.looked[p] = true;
      return { state: s, events };
    }
    if (drawn(s)) {
      if (a.type !== "submitDrawing") throw new Error("Submit your drawing for this step.");
      const strokes = cleanStrokes(a.strokes || []);
      s.chains[owner].push(strokes.length ? { by: p, kind: "drawing", data: strokes } : missed(s, p));
    } else {
      if (a.type !== "submitText") throw new Error("Write a short phrase for this step.");
      const text = String(a.text == null ? "" : a.text).trim().slice(0, 120);
      if (!text) throw new Error("Type a phrase before submitting.");
      s.chains[owner].push({ by: p, kind: "text", data: text });
    }
    s.submitted[p] = true;
    events.push({ type: "submitted", player: p });
    advanceIfAllSubmitted(s, events);
    return { state: s, events };
  }

  if (s.phase === "reveal") {
    if (a.type === "crown") {
      const c = a.chain;
      if (p == null || p < 0 || p >= s.n) throw new Error("Only a player can hand out a crown.");
      if (!Number.isInteger(c) || c < 0 || c >= s.n) throw new Error("Pick a valid chain.");
      if (s.crownedBy[p] != null) s.crowns[s.crownedBy[p]]--;
      s.crownedBy[p] = c;
      s.crowns[c]++;
      events.push({ type: "crowned", chain: c, player: p });
      return { state: s, events };
    }
    if (a.type === "revealNext" || a.type === "next") {
      if (p !== s.revealChain) throw new Error("This is " + s.names[s.revealChain] + "'s book: only they turn its pages.");
      const chainLen = (s.chains[s.revealChain] || []).length;
      if (s.revealIndex + 1 < chainLen) {
        s.revealIndex++;
      } else if (s.revealChain + 1 < s.n) {
        s.revealChain++;
        s.revealIndex = 0;
      } else {
        s.phase = "over";
        const best = Math.max(...s.crowns);
        events.push({ type: "gameOver", winner: best > 0 ? s.crowns.indexOf(best) : null });
        return { state: s, events };
      }
      events.push({ type: "revealStep", chain: s.revealChain, index: s.revealIndex });
      return { state: s, events };
    }
    throw new Error("Advance the storybook or crown a chain.");
  }

  throw new Error("Choose a move.");
}

function waitingOn(s) {
  if (s.phase === "over") return [];
  if (s.phase === "write" || s.phase === "round") return s.submitted.map((d, i) => (!d ? i : -1)).filter(i => i >= 0);
  if (s.phase === "reveal") return [s.revealChain];
  return [];
}

function autoplay(s, p) {
  if (s.phase === "reveal") return { type: "revealNext" };
  const task = taskFor(s);
  if (drawn(s)) return { type: "submitDrawing", strokes: [] };
  const list = phrases();
  const pick = list.length ? list[(p + s.round * 7) % list.length] : "A mysterious doodle";
  return { type: "submitText", text: pick };
}

/* The room server's clock (docs/game-contract.md): each step lasts its draw or write time plus GRACE_MS, then { type: "timeUp" }
   plays as seat null and fills in for anyone who has not submitted. Phones count down to the step time without the grace and
   submit what they have at zero, so the grace lets that last submission arrive before the clock fills in. */
const GRACE_MS = 3000;
function deadline(s) {
  if (s.phase !== "write" && s.phase !== "round") return null;
  const sec = drawn(s) ? s.options.drawSeconds : s.options.writeSeconds;
  return { key: "step" + s.round, ms: sec * 1000 + GRACE_MS + (taskFor(s) === "copy" ? LOOK_MS : 0), action: { type: "timeUp" } };
}

/* An empty page. In copycat the drawing they were given travels on unchanged, so that one sleepy player does not end the chain. */
function missed(s, q) {
  const prev = s.chains[chainOwnerFor(s, q)][s.round - 1], keep = taskFor(s) === "copy" && prev && prev.kind === "drawing" && prev.data.length;
  return { by: q, kind: "drawing", data: keep ? clone(prev.data) : [], missed: true };
}

/* Awards for the shared ending: only things that can be counted. */
const words = t => String(t).toLowerCase().normalize("NFKC").split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 2 && !["the", "and", "with", "for", "from", "his", "her", "its", "into", "that", "this", "are", "was"].includes(w));
const short = t => { t = String(t).trim(); return t.length > 36 ? t.slice(0, 35).trimEnd() + "…" : t; };
function awards(s) {
  const out = [], best = Math.max(0, ...s.crowns), ink = [];
  if (best > 0) s.crowns.forEach((k, i) => { if (k === best) out.push({ seat: i, title: "Book of the evening", detail: best === 1 ? "One crown for this book" : "{n} crowns for this book", vars: { n: best } }); });
  const ends = s.chains.map((c, owner) => {
    const texts = c.filter(x => x.kind === "text" && !x.missed); if (texts.length < 2) return null;
    const a = texts[0], z = texts[texts.length - 1], wa = [...new Set(words(a.data))], wz = new Set(words(z.data)); if (!wa.length || !wz.size) return null;
    return { owner, a, z, same: wa.filter(w => wz.has(w)).length / wa.length };
  }).filter(Boolean).sort((x, y) => x.same - y.same);
  ends.filter(e => e.same === 0).forEach(e => out.push({ seat: e.owner, title: "Lost in translation", detail: "“{a}” came back as “{b}”", vars: { a: short(e.a.data), b: short(e.z.data) } }));
  ends.filter(e => e.same >= .75).reverse().forEach(e => out.push({ seat: e.z.by, title: "Mind reader", detail: "Read “{a}” from the last drawing", vars: { a: short(e.a.data) } }));
  s.chains.forEach(c => c.forEach(x => { if (x.kind === "drawing" && x.data.length && !x.missed) ink.push({ seat: x.by, lines: x.data.length, colours: new Set(x.data.map(l => l.color)).size }); }));
  if (ink.length) {
    const most = ink.reduce((a, b) => (b.lines > a.lines ? b : a)), few = ink.reduce((a, b) => (b.lines < a.lines ? b : a)), box = ink.reduce((a, b) => (b.colours > a.colours ? b : a));
    if (most.lines >= 12) out.push({ seat: most.seat, title: "Every last detail", detail: "{n} lines in one drawing", vars: { n: most.lines } });
    if (few.lines <= 4) out.push({ seat: few.seat, title: "Less is more", detail: few.lines === 1 ? "A whole drawing in one line" : "A whole drawing in {n} lines", vars: { n: few.lines } });
    if (box.colours >= 4) out.push({ seat: box.seat, title: "The whole crayon box", detail: "{n} colours in one drawing", vars: { n: box.colours } });
  }
  const long = s.chains.flatMap(c => c.filter(x => x.kind === "text" && !x.missed).map(x => ({ seat: x.by, n: x.data.split(/\s+/).length }))).sort((a, b) => b.n - a.n)[0];
  if (long && long.n >= 9) out.push({ seat: long.seat, title: "Has a way with words", detail: "{n} words on one page", vars: { n: long.n } });
  return out;
}

const GameEngine = {
  id: "doodle", deadline, minPlayers: 4, maxPlayers: 10,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  series: false,
  waitingOn, autoplay, awards, pack, onlineOptions: ["drawSeconds", "writeSeconds", "promptSeed", "mode"]
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
