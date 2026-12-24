/* 涂鸦猜词 Doodle Guess: rules engine. Contract: games/draw/BRIEF.md. Pure functions, no DOM, no Math.random.
   One player draws a secret Chinese word on a shared canvas, the others type guesses. The drawing is a list of strokes kept in the state,
   so every phone can redraw it from view().strokes. A line may arrive in pieces while it is being drawn: { id, at, p } adds the points p to line `id`
   from its point number `at` on, so a piece that is sent twice does no harm. In the view a line's points are packed into a short text (see pack): the
   whole drawing goes to every phone with each piece. People only: a computer player cannot see a drawing, so there is no botDecide. */
(function (root) {
"use strict";

const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
const MAX_STROKES = 150, MAX_POINTS = 400, MAX_LINE = 1200, MAX_GUESSES = 8, BOARD_W = 1000, BOARD_H = 1000;
const COLORS = /^#[0-9a-fA-F]{6}$/;
const POINTS_BY_ORDER = [5, 3, 2], LATER_POINTS = 1, DRAWER_PER_GUESS = 2;

/* Four letters a point: two for x, two for y, both 0 to 1000. */
const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const pack = pts => pts.map(q => ABC[q[0] >> 6] + ABC[q[0] & 63] + ABC[q[1] >> 6] + ABC[q[1] & 63]).join("");
function unpack(str) {
  const n = i => { const a = ABC.indexOf(str[i]), b = ABC.indexOf(str[i + 1]); if (a < 0 || b < 0) throw new Error("Bad stroke."); return a * 64 + b; }, out = [];
  for (let i = 0; i < str.length; i += 4) out.push([n(i), n(i + 2)]);
  return out;
}

function content() {
  if (typeof module !== "undefined" && module.exports) { try { return require("./content/words.json").words; } catch (e) {} }
  return (root.GameContent && root.GameContent["draw/words"] && root.GameContent["draw/words"].words) || [];
}
function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const DIFF_NAME = { 1: "easy", 2: "medium", 3: "hard" };

/* Guesses match after removing spaces and punctuation and folding full-width forms. Chinese words have no case; Latin letters are lowercased. */
const norm = t => String(t == null ? "" : t).normalize("NFKC").toLowerCase().replace(/[\s\p{P}\p{S}]/gu, "");
const chars = w => Array.from(w);

function pickChoices(s, rng) {
  const all = content(), want = s.options.difficulty === "easy" ? [1] : s.options.difficulty === "hard" ? [3] : null;
  const seen = new Set(s.avoid || []);                       // words this phone has had in earlier games
  let pool = all.filter((w, i) => !seen.has(i) && !s.used.includes(w.w) && (!want ? true : want.includes(w.d)));
  if (pool.length < 3 || (!want && [1, 2, 3].some(d => !pool.some(w => w.d === d)))) pool = all.filter(w => !s.used.includes(w.w) && (!want ? true : want.includes(w.d)));
  if (pool.length < 3) pool = all.filter(w => !s.used.includes(w.w));
  if (pool.length < 3) pool = all;
  const out = [];
  if (!want) { [1, 2, 3].forEach(d => { const p = shuffle(pool.filter(w => w.d === d), rng); if (p.length && out.length < 3) out.push(p[0]); }); }
  shuffle(pool, rng).forEach(w => { if (out.length < 3 && !out.some(o => o.w === w.w)) out.push(w); });
  return out.slice(0, 3).map(w => ({ word: w.w, category: w.cat, difficulty: DIFF_NAME[w.d], alts: w.alts || [] }));
}

function startTurn(s, rng) {
  const n = s.n, drawer = (s.turn) % n;                       // turn is the number of finished turns; seat order repeats
  const t = Object.assign({}, s, { phase: "pick", drawer, turn: s.turn + 1, word: null, choice: null, strokes: [], strokeId: 0, guesses: [], solved: Array(n).fill(false), passed: Array(n).fill(false), guessCount: Array(n).fill(0), order: [], hintLevel: 0, results: null });
  t.choices = pickChoices(t, rng);
  return t;
}

function newGame(config, rng) {
  const n = Math.max(3, Math.min(10, config.players | 0 || 3)), o = Object.assign({ rounds: 2, seconds: 90, difficulty: "mixed" }, config.options);
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("玩家" + (names.length + 1));
  const base = { n, names, options: { rounds: [1, 2, 3].includes(+o.rounds) ? +o.rounds : 2, seconds: [60, 90, 120].includes(+o.seconds) ? +o.seconds : 90, difficulty: ["easy", "mixed", "hard"].includes(o.difficulty) ? o.difficulty : "mixed" },
    avoid: (Array.isArray(o.avoid) ? o.avoid : []).filter(Number.isInteger).slice(0, 1000), log: [], scores: Array(n).fill(0), turn: 0, used: [], winner: null, phase: "pick" };
  base.totalTurns = n * base.options.rounds;
  return startTurn(base, rng);
}

function hintFor(s) {                                         // revealed characters: nothing at level 0, then roughly a third, then two thirds
  if (!s.word) return [];
  const cs = chars(s.word.word), k = s.hintLevel === 0 ? 0 : Math.min(cs.length - 1, Math.max(1, Math.round(cs.length * (s.hintLevel === 1 ? 0.34 : 0.67))));
  const order = cs.map((_, i) => i).sort((a, b) => ((a * 7 + s.word.word.length * 3) % 11) - ((b * 7 + s.word.word.length * 3) % 11) || a - b);   // fixed, word-based order so every phone agrees
  const show = new Set(order.slice(0, k));
  return cs.map((c, i) => (cs.length > 1 && show.has(i) ? c : null));
}

function view(s, p) {
  const isDrawer = p === s.drawer, revealed = s.phase === "reveal" || s.phase === "over";
  const v = {
    id: "draw", phase: s.phase, turnNo: s.turn, totalTurns: s.totalTurns, me: p, drawer: s.drawer, names: s.names.slice(), options: clone(s.options), scores: s.scores.slice(),
    seconds: s.options.seconds, strokes: (s.strokes || []).map(l => ({ id: l.id, color: l.color, width: l.width, p: pack(l.points) })), guesses: clone(s.guesses || []), solved: s.solved.slice(), passed: s.passed.slice(), hintLevel: s.hintLevel
  };
  if (s.word) { v.wordLength = chars(s.word.word).length; v.hint = hintFor(s); v.category = s.word.category; v.difficulty = s.word.difficulty; }
  if (s.phase === "pick" && isDrawer) v.choices = s.choices.map(c => ({ word: c.word, category: c.category, difficulty: c.difficulty }));
  if (s.word && (revealed || isDrawer || (p != null && s.solved[p]))) v.word = s.word.word;
  if (isDrawer && s.phase === "draw") v.nextLine = (s.strokeId || 0) + 1;
  if (p != null && p !== s.drawer) v.guessesLeft = Math.max(0, MAX_GUESSES - s.guessCount[p]);
  if (s.results) v.results = clone(s.results);
  if (s.phase === "over") { v.winner = s.winner; v.log = (s.log || []).map(t => ({ drawer: t.drawer, word: t.word, solved: t.solved.slice() })); }
  return v;
}

const guessers = s => Array.from({ length: s.n }, (_, i) => i).filter(i => i !== s.drawer);
const open = s => guessers(s).filter(i => !s.solved[i] && !s.passed[i] && s.guessCount[i] < MAX_GUESSES);

function actions(s, p) {
  if (s.phase === "reveal") return [{ type: "next" }];
  if (s.phase === "pick") return p === s.drawer ? s.choices.map((_, index) => ({ type: "pick", index })) : [];
  if (s.phase !== "draw") return [];
  if (p === s.drawer) {
    const out = [{ type: "timeUp" }]; if (s.strokes.length < MAX_STROKES) out.push({ type: "stroke", color: "#222222", width: 6, points: [[100, 100], [900, 650]] });
    if (s.strokes.length) out.push({ type: "undo" }, { type: "clear" }); if (s.hintLevel < 2) out.push({ type: "hint" }); return out;
  }
  if (s.solved[p] || s.passed[p]) return [];
  return [{ type: "guess", text: "猜测" }, { type: "pass" }];
}

function endTurn(s, events) {                                 // scores and reveal
  const results = [], solvedBy = s.order.slice();
  solvedBy.forEach((p, i) => { const pts = i < POINTS_BY_ORDER.length ? POINTS_BY_ORDER[i] : LATER_POINTS; s.scores[p] += pts; results.push({ player: p, points: pts, order: i + 1 }); });
  const dp = DRAWER_PER_GUESS * solvedBy.length; s.scores[s.drawer] += dp; results.push({ player: s.drawer, points: dp, drawer: true });
  (s.log = s.log || []).push({ drawer: s.drawer, word: s.word.word, solved: solvedBy, lines: s.strokes.length, hints: s.hintLevel,
    wrong: s.names.map((_, i) => s.guesses.filter(g => g.player === i && !g.correct).length), close: s.names.map((_, i) => s.guesses.filter(g => g.player === i && g.close).length) });
  s.results = results; s.phase = "reveal"; events.push({ type: "turnOver", word: s.word.word });
  if (s.turn >= s.totalTurns) { const best = Math.max(...s.scores); s.winner = s.scores.indexOf(best); }
}

function addLine(s, l) {                                      // a whole line, or a piece of the line that is being drawn
  const pts = typeof l.p === "string" ? unpack(l.p) : l.points; if (!Array.isArray(pts) || !pts.length) throw new Error("Draw something first.");
  if (pts.length > MAX_POINTS) throw new Error("That stroke is too long.");
  const clean = pts.map(q => { if (!Array.isArray(q) || q.length !== 2 || !isFinite(q[0]) || !isFinite(q[1])) throw new Error("Bad stroke."); return [Math.max(0, Math.min(BOARD_W, Math.round(q[0]))), Math.max(0, Math.min(BOARD_H, Math.round(q[1])))]; });
  const last = s.strokes[s.strokes.length - 1], next = (s.strokeId || 0) + 1, id = l.id == null ? next : l.id, at = l.at == null ? 0 : l.at;
  if (!Number.isInteger(id) || !Number.isInteger(at) || at < 0) throw new Error("Bad stroke.");
  if (id < next) {
    if (!last || last.id !== id || at > last.points.length) throw new Error("That line is finished.");
    if (at + clean.length > MAX_LINE) throw new Error("That stroke is too long.");
    last.points = last.points.slice(0, at).concat(clean); return;
  }
  if (at) throw new Error("That line is finished.");
  if (s.strokes.length >= MAX_STROKES) throw new Error("The board is full. Clear or undo. 画板满了，请清除。");
  s.strokes.push({ id, color: COLORS.test(l.color) ? l.color.toLowerCase() : "#222222", width: Math.max(2, Math.min(40, Math.round(+l.width || 6))), points: clean }); s.strokeId = id;
}

function act(state, p, a, rng) {
  if (state.phase === "over") throw new Error("游戏结束了。The game is over.");
  if (!a) throw new Error("Choose a move.");
  const s = clone(state), events = [];
  if (s.phase === "reveal") {
    if (a.type !== "next") throw new Error("Continue to the next turn. 请继续下一轮。");
    if (s.winner != null) { s.phase = "over"; events.push({ type: "gameOver", winner: s.winner }); return { state: s, events }; }
    return { state: startTurn(s, rng), events };
  }
  if (s.phase === "pick") {
    if (p !== s.drawer) throw new Error(s.names[s.drawer] + " is choosing a word. 请等待出题。");
    if (a.type !== "pick" || !Number.isInteger(a.index) || a.index < 0 || a.index >= s.choices.length) throw new Error("Pick one of the three words. 请选一个词。");
    s.word = s.choices[a.index]; s.used.push(s.word.word); s.phase = "draw"; events.push({ type: "wordPicked" }); return { state: s, events };
  }
  if (a.type === "guess") {
    if (p === s.drawer) throw new Error("The drawer cannot guess. 画的人不能猜。");
    if (s.solved[p]) throw new Error("You already got it. 你已经猜对了。");
    if (s.passed[p]) throw new Error("You passed this turn. 这轮你已放弃。");
    if (s.guessCount[p] >= MAX_GUESSES) throw new Error("You have used all " + MAX_GUESSES + " guesses. 猜测次数已用完。");
    const text = String(a.text == null ? "" : a.text).trim().slice(0, 30), g = norm(text);
    if (!g) throw new Error("Type a guess first. 请先输入答案。");
    s.guessCount[p]++;
    const target = [s.word.word].concat(s.word.alts || []).map(norm);
    if (target.includes(g)) {
      s.solved[p] = true; s.order.push(p); s.guesses.push({ player: p, correct: true }); events.push({ type: "guessed", player: p, correct: true, close: false });
    } else {
      const w = chars(norm(s.word.word)), gc = chars(g), same = gc.filter(c => w.includes(c)).length, close = gc.length === w.length && same >= Math.ceil(w.length / 2) && w.length > 1;
      s.guesses.push({ player: p, text, close }); events.push({ type: "guessed", player: p, correct: false, close });
    }
    if (!open(s).length) endTurn(s, events);
    return { state: s, events };
  }
  if (a.type === "pass") {
    if (p === s.drawer) throw new Error("The drawer cannot pass. 画的人不能放弃。");
    if (s.solved[p] || s.passed[p]) throw new Error("You are already done this turn. 这轮你已完成。");
    s.passed[p] = true; if (!open(s).length) endTurn(s, events); return { state: s, events };
  }
  if (a.type === "timeUp" && p === null && s.phase === "draw") { endTurn(s, events); return { state: s, events }; }   // the room server's clock ran out (deadline below)
  // the rest are the drawer's
  if (p !== s.drawer) throw new Error("Only " + s.names[s.drawer] + " draws. 只有画的人可以操作。");
  if (a.type === "stroke") {
    const list = Array.isArray(a.lines) ? a.lines : [a]; if (!list.length || list.length > 40) throw new Error("Draw something first.");
    list.forEach(l => addLine(s, l || {})); events.push({ type: "stroke", n: s.strokes.length }); return { state: s, events };
  }
  /* { type: "undo", id } takes back that line only: sending it twice after a lost connection does not take back another one */
  if (a.type === "undo" && a.id != null && !(s.strokes.length && s.strokes[s.strokes.length - 1].id === a.id)) return { state: s, events };
  if (a.type === "undo") { if (!s.strokes.length) throw new Error("Nothing to undo."); s.strokes.pop(); events.push({ type: "strokesChanged" }); return { state: s, events }; }
  if (a.type === "clear") { if (!s.strokes.length) throw new Error("The board is already clear."); s.strokes = []; events.push({ type: "strokesChanged" }); return { state: s, events }; }
  if (a.type === "hint") { if (s.hintLevel >= 2) throw new Error("No more hints."); s.hintLevel++; events.push({ type: "hint", level: s.hintLevel }); return { state: s, events }; }
  if (a.type === "timeUp") { endTurn(s, events); return { state: s, events }; }
  throw new Error("Choose a move.");
}

const waitingOn = s => (s.phase === "over" ? [] : s.phase === "draw" ? [s.drawer].concat(open(s)) : [s.drawer]);
function autoplay(s, p) {
  if (s.phase === "reveal") return { type: "next" };
  if (s.phase === "pick") return { type: "pick", index: 0 };
  if (p === s.drawer) return { type: "timeUp" };
  return { type: "pass" };
}

/* The room server's clock (docs/game-contract.md): each drawing turn lasts options.seconds, then { type: "timeUp" } plays as seat null.
   Pass-the-phone play times the turn on the page and the drawer's phone sends timeUp. */
function deadline(s) {
  if (s.phase !== "draw") return null;
  return { key: "turn" + s.turn, ms: s.options.seconds * 1000, action: { type: "timeUp" } };
}

/* After the answer the next turn starts by itself (docs/game-contract.md, "Rounds that move on by themselves"). */
const autoNext = s => (s.phase === "reveal" ? { key: "turn" + s.turn, seat: s.drawer, action: { type: "next" }, after: 1500 } : null);
function used(s) { const at = new Map(content().map((w, i) => [w.w, i])); return s.used.map(w => at.get(w)).filter(Number.isInteger); }

/* Awards for the shared ending: only things that can be counted. */
function awards(s) {
  const log = s.log || [], out = [], sum = f => s.names.map((_, i) => log.reduce((a, t) => a + f(t, i), 0));
  const top = (list, min, title, detail, extra) => { const m = Math.max(...list); if (m >= min) list.forEach((x, seat) => { if (x === m) out.push({ seat, title, detail, vars: Object.assign({ n: m }, extra && extra(seat)) }); }); };
  log.filter(t => t.solved.length && t.solved.length === s.n - 1).sort((a, b) => a.lines - b.lines).forEach(t => out.push({ seat: t.drawer, title: "Clear as day", detail: "Everybody got “{word}”", vars: { word: t.word } }));
  top(sum((t, i) => (t.solved[0] === i ? 1 : 0)), 1, "Quickest eye", "First with the answer, times: {n}");
  log.filter(t => t.solved.length && t.lines >= 1 && t.lines <= 4).sort((a, b) => a.lines - b.lines).slice(0, 1).forEach(t => out.push({ seat: t.drawer, title: "Less is more", detail: "“{word}” was guessed after {n} lines", vars: { word: t.word, n: t.lines } }));
  top(sum((t, i) => t.close[i]), 2, "So close", "Guesses that were nearly right: {n}");
  top(sum((t, i) => t.wrong[i]), 4, "Never gives up", "Wrong guesses, and still going: {n}");
  const most = log.slice().sort((a, b) => b.lines - a.lines)[0]; if (most && most.lines >= 20) out.push({ seat: most.drawer, title: "Every last detail", detail: "{n} lines for “{word}”", vars: { n: most.lines, word: most.word } });
  return out;
}

const GameEngine = {
  id: "draw", deadline, minPlayers: 3, maxPlayers: 10,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  ranking: s => {
    const val = s.scores;                                         // higher is better
    const out = [];
    val.map((_, i) => i).sort((a, b) => val[b] - val[a] || a - b).forEach(i => { const g = out[out.length - 1]; if (g && val[g[0]] === val[i]) g.push(i); else out.push([i]); });
    return out.filter(g => g.length);
  },
  autoNext, awards, used, pack, unpack,
  waitingOn, autoplay, onlineOptions: ["rounds", "seconds", "difficulty"]
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
