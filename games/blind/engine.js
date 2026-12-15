/* Blind Hand: rules engine. Contract: games/blind/BRIEF.md. Pure functions, no DOM, no Math.random.
   A co-op card game: you see everyone's cards but your own. Hints, discards and plays build five fireworks. Hint knowledge (including what a hint ruled out) is public. */
(function (root) {
"use strict";

const COLOURS = ["pink", "gold", "cyan", "green", "violet"], COPIES = { 1: 3, 2: 2, 3: 2, 4: 2, 5: 1 }, LOG_KEEP = 8;
const clone = o => JSON.parse(JSON.stringify(o));
const rnd = rng => (rng || Math.random)();
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const cardName = c => cap(c.colour) + " " + c.number;
function shuffle(a, rng) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(rng) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const newCard = c => ({ colour: c.colour, number: c.number, hc: null, hn: null, nc: [], nn: [] });   // hc/hn: a hint named this colour/number; nc/nn: hints that ruled out colours/numbers

function newGame(config, rng) {
  const n = Math.max(2, Math.min(5, config.players | 0 || 2)), o = Object.assign({ colours: 5, hintTokens: 8, fuses: 3 }, config.options);
  const names = (config.names || []).slice(0, n); while (names.length < n) names.push("Player " + (names.length + 1));
  const colours = COLOURS.slice(0, [3, 4, 5].includes(+o.colours) ? +o.colours : 5), hints = [4, 6, 8].includes(+o.hintTokens) ? +o.hintTokens : 8, fuses = [2, 3].includes(+o.fuses) ? +o.fuses : 3;
  const deck = []; colours.forEach(colour => Object.keys(COPIES).forEach(k => { for (let i = 0; i < COPIES[k]; i++) deck.push({ colour, number: +k }); }));
  const size = n <= 3 ? 5 : 4, d = shuffle(deck, rng), hands = [];
  for (let p = 0; p < n; p++) hands.push(d.splice(0, size).map(newCard));
  const fireworks = {}; colours.forEach(c => fireworks[c] = 0);
  return { n, names, options: { colours: colours.length, hintTokens: hints, fuses }, colours, deck: d, hands, fireworks, hintTokens: hints, fuses, discard: [], log: [], turn: 0, phase: "playing", finalLeft: 0 };
}

const score = s => s.colours.reduce((a, c) => a + s.fireworks[c], 0);
const perfect = s => s.colours.every(c => s.fireworks[c] === 5);
const playable = (s, c) => s.fireworks[c.colour] === c.number - 1;

function fmtLog(s, e, p) {
  const nm = i => (i === p ? "you" : s.names[i]), who = i => (i === p ? "You" : s.names[i]);
  if (e.t === "hint") return (e.from === p ? "You" : s.names[e.from]) + " hinted " + (e.to === p ? "you" : s.names[e.to]) + ": " + (e.kind === "colour" ? cap(e.value) : e.value) + " " + (e.positions.length === 1 ? "is card #" + (e.positions[0] + 1) : "are cards " + e.positions.map(i => "#" + (i + 1)).join(", "));
  if (e.t === "play") return who(e.p) + " played " + cardName(e.card) + (e.ok ? " — launched!" : " — it fizzled!") + (e.complete ? " " + cap(e.card.colour) + " firework complete! (+1 hint)" : "");
  if (e.t === "discard") return who(e.p) + " discarded " + cardName(e.card) + " (+1 hint)";
  return e.text;
}

function view(s, p) {
  const seat = p != null && p >= 0 && p < s.n ? p : null;
  const v = {
    id: "blind", phase: s.phase, me: seat, turn: s.phase === "over" ? null : s.turn, names: s.names.slice(), options: clone(s.options),
    others: [], fireworks: clone(s.fireworks), hintTokens: s.hintTokens, maxHints: s.options.hintTokens, fuses: s.fuses, deckSize: s.deck.length,
    discard: clone(s.discard), log: s.log.slice(-LOG_KEEP).map(e => fmtLog(s, e, seat)), score: score(s), handSizes: s.hands.map(h => h.length)
  };
  if (s.phase === "over") v.perfect = perfect(s);
  if (seat != null) {
    s.hands.forEach((h, q) => { if (q === seat) return;
      v.others.push({ player: q, hand: h.map(c => ({ colour: c.colour, number: c.number, knowsColour: c.hc != null, knowsNumber: c.hn != null, colourHint: c.hc, numberHint: c.hn, notColours: c.nc.slice(), notNumbers: c.nn.slice() })) }); });
    v.myHint = s.hands[seat].map(c => { const h = {}; if (c.hc != null) h.colourHint = c.hc; if (c.hn != null) h.numberHint = c.hn; if (c.nc.length) h.notColours = c.nc.slice(); if (c.nn.length) h.notNumbers = c.nn.slice(); return h; });
  } else if (s.phase === "over") {
    s.hands.forEach((h, q) => v.others.push({ player: q, hand: h.map(c => ({ colour: c.colour, number: c.number, knowsColour: c.hc != null, knowsNumber: c.hn != null })) }));
  }
  return v;
}

function hintTouches(s, to, kind, value) { const out = []; s.hands[to].forEach((c, i) => { if (kind === "colour" ? c.colour === value : c.number === +value) out.push(i); }); return out; }
const canDiscard = s => s.hintTokens < s.options.hintTokens;

function actions(s, p) {
  if (s.phase === "over" || p !== s.turn) return [];
  const out = [];
  s.hands[p].forEach((c, i) => out.push({ type: "play", cardIndex: i }));
  if (canDiscard(s)) s.hands[p].forEach((c, i) => out.push({ type: "discard", cardIndex: i }));
  if (s.hintTokens > 0) for (let to = 0; to < s.n; to++) { if (to === p) continue;
    s.colours.forEach(col => { if (hintTouches(s, to, "colour", col).length) out.push({ type: "hint", to, kind: "colour", value: col }); });
    for (let k = 1; k <= 5; k++) if (hintTouches(s, to, "number", k).length) out.push({ type: "hint", to, kind: "number", value: k }); }
  return out;
}

function endTurn(s, events) {
  if (s.fuses <= 0) { s.phase = "over"; s.log.push({ t: "note", text: "The last fuse burned out. Final score: " + score(s) + " / " + 5 * s.colours.length + "." }); events.push({ type: "gameOver", score: score(s) }); return; }
  if (perfect(s)) { s.phase = "over"; s.log.push({ t: "note", text: "A perfect sky! Final score: " + score(s) + " / " + 5 * s.colours.length + "." }); events.push({ type: "gameOver", score: score(s) }); return; }
  if (s.phase === "lastRound") { s.finalLeft--; if (s.finalLeft <= 0) { s.phase = "over"; s.log.push({ t: "note", text: "Final sky lit! Total score: " + score(s) + " / " + 5 * s.colours.length + "." }); events.push({ type: "gameOver", score: score(s) }); return; } }
  else if (s.deck.length === 0) { s.phase = "lastRound"; s.finalLeft = s.n; s.log.push({ t: "note", text: "Deck is empty — final turn for every player!" }); }
  s.turn = (s.turn + 1) % s.n;
}

function act(state, p, a) {
  if (state.phase === "over") throw new Error("The show is over.");
  if (!a) throw new Error("Choose a move.");
  if (p !== state.turn) throw new Error("It is " + state.names[state.turn] + "'s turn.");
  const s = clone(state), events = [], hand = s.hands[p];
  const draw = () => { if (s.deck.length) hand.push(newCard(s.deck.pop())); };
  if (a.type === "hint") {
    const to = a.to | 0;
    if (s.hintTokens <= 0) throw new Error("No hint tokens left. Play or discard a card.");
    if (to === p || to < 0 || to >= s.n || a.to == null) throw new Error("Choose another player to hint.");
    if (a.kind !== "colour" && a.kind !== "number") throw new Error("Hint a colour or a number.");
    const value = a.kind === "colour" ? String(a.value) : +a.value;
    if (a.kind === "colour" ? !s.colours.includes(value) : !(value >= 1 && value <= 5 && Number.isInteger(value))) throw new Error("That is not a colour or number in this game.");
    const pos = hintTouches(s, to, a.kind, value);
    if (!pos.length) throw new Error("That hint points at no cards. Pick a " + a.kind + " they are holding.");
    s.hands[to].forEach((c, i) => { const hit = pos.includes(i);
      if (a.kind === "colour") { if (hit) c.hc = value; else if (!c.nc.includes(value)) c.nc.push(value); }
      else { if (hit) c.hn = value; else if (!c.nn.includes(value)) c.nn.push(value); } });
    s.hintTokens--; s.log.push({ t: "hint", from: p, to, kind: a.kind, value, positions: pos });
    events.push({ type: "hinted", from: p, to, kind: a.kind, value, positions: pos });
  } else if (a.type === "play" || a.type === "discard") {
    const i = a.cardIndex | 0;
    if (a.cardIndex == null || i < 0 || i >= hand.length) throw new Error("Choose one of your cards.");
    if (a.type === "discard" && !canDiscard(s)) throw new Error("All hint tokens are in the bank. Give a hint or play a card instead.");
    const card = { colour: hand[i].colour, number: hand[i].number }; hand.splice(i, 1);
    if (a.type === "discard") { s.discard.push(card); s.hintTokens++; s.log.push({ t: "discard", p, card }); events.push({ type: "discarded", player: p, card }); }
    else if (playable(s, card)) {
      s.fireworks[card.colour]++; const complete = s.fireworks[card.colour] === 5;
      if (complete && s.hintTokens < s.options.hintTokens) s.hintTokens++;
      s.log.push({ t: "play", p, card, ok: true, complete }); events.push({ type: "played", player: p, card, ok: true });
      if (complete) events.push({ type: "fireworkComplete", colour: card.colour });
    } else { s.fuses--; s.discard.push(card); s.log.push({ t: "play", p, card, ok: false }); events.push({ type: "played", player: p, card, ok: false }, { type: "fuseLost" }); }
    draw();
  } else throw new Error("Choose a move.");
  endTurn(s, events);
  return { state: s, events };
}

const waitingOn = s => (s.phase === "over" ? [] : [s.turn]);
function autoplay(s, p) {
  const acts = actions(s, p), pick = t => acts.find(a => a.type === t);
  return pick("discard") || pick("hint") || pick("play");
}

/* ---------------- computer players ----------------
   Everything a bot knows is in its view: other hands, the public hint record, fireworks and discards. For each of its own cards it counts which identities are still
   possible (hint record minus every copy it can see) and how many of those would play now. easy only acts on certainties. medium plays on a good chance and
   hints playable cards. hard also simulates how the hinted player will read a hint and keeps clear of hints that would mislead them. */
const ALL = []; COLOURS.forEach(c => { for (let k = 1; k <= 5; k++) ALL.push({ colour: c, number: k }); });
function seenCounts(v, hiddenSeat) {                         // copies of each identity visible to seat `hiddenSeat`'s viewpoint: discards, fireworks, other hands
  const seen = {}; const add = (c, n) => { const k = c + n; seen[k] = (seen[k] || 0) + 1; };
  v.discard.forEach(c => add(c.colour, c.number));
  Object.keys(v.fireworks).forEach(c => { for (let k = 1; k <= v.fireworks[c]; k++) add(c, k); });
  v.others.forEach(o => { if (o.player !== hiddenSeat) o.hand.forEach(c => add(c.colour, c.number)); });
  return seen;
}
function candidates(card, v, seen) {                         // card: {hc,hn,nc,nn} like fields; returns [{colour,number,w}]
  const out = [];
  Object.keys(v.fireworks).forEach(colour => { for (let number = 1; number <= 5; number++) {
    if (card.hc && card.hc !== colour) continue; if (card.hn && card.hn !== number) continue;
    if (card.nc.includes(colour) || card.nn.includes(number)) continue;
    const w = COPIES[number] - (seen[colour + number] || 0); if (w > 0) out.push({ colour, number, w }); } });
  return out;
}
const isPlayable = (v, c) => v.fireworks[c.colour] === c.number - 1;
const isDead = (v, c) => v.fireworks[c.colour] >= c.number;
function probOf(v, cands, pred) { let tot = 0, ok = 0; cands.forEach(c => { tot += c.w; if (pred(c)) ok += c.w; }); return tot ? ok / tot : 0; }
function myCards(v) { const seen = seenCounts(v, v.me); return v.myHint.map(h => { const card = { hc: h.colourHint || null, hn: h.numberHint || null, nc: h.notColours || [], nn: h.notNumbers || [] }; return { card, cands: candidates(card, v, seen) }; }); }
function isCritical(v, c, seen) { return !isDead(v, c) && COPIES[c.number] - (seen[c.colour + c.number] || 0) <= 1 && c.number >= 1; }   // the last unseen copy

const TUNE = { easy: { play: 0.999, hint: 0.5, disc: 0 }, medium: { play: 0.7, hint: 1, disc: 1 }, hard: { play: 0.5, hint: 1, disc: 1 } };

function chooseHints(v, level, r) {                           // returns the best hint {to,kind,value,score} or null
  if (v.hintTokens <= 0) return null; let best = null;
  const seenAll = seenCounts(v, null);                        // what everyone sees together (a good stand-in for the hinted player's view)
  v.others.forEach(o => {
    const kinds = []; Object.keys(v.fireworks).forEach(c => { if (o.hand.some(x => x.colour === c)) kinds.push(["colour", c]); }); for (let k = 1; k <= 5; k++) if (o.hand.some(x => x.number === k)) kinds.push(["number", k]);
    kinds.forEach(([kind, value]) => {
      let sc = 0; const seenFor = seenCounts(v, o.player);
      o.hand.forEach(c => {
        const hit = kind === "colour" ? c.colour === value : c.number === value;
        const card = { hc: c.colourHint || null, hn: c.numberHint || null, nc: (c.notColours || []).slice(), nn: (c.notNumbers || []).slice() };
        const before = probOf(v, candidates(card, v, seenFor), x => isPlayable(v, x));
        if (hit) { if (kind === "colour") card.hc = value; else card.hn = value; } else { if (kind === "colour") { if (!card.nc.includes(value)) card.nc.push(value); } else if (!card.nn.includes(value)) card.nn.push(value); }
        const cands = candidates(card, v, seenFor), after = probOf(v, cands, x => isPlayable(v, x)), known = cands.length === 1;
        const real = isPlayable(v, c), dead = isDead(v, c);
        if (level === "hard") {
          const thr = TUNE.hard.play;
          if (real && after >= thr && before < thr) sc += 3 + (known ? 1 : 0);          // they will now play a card that works
          else if (!real && after >= thr) sc -= 3;                                        // they would misplay
          else if (real && after > before) sc += 0.9 + 2 * (after - before);
          if (!real && !dead && hit && c.number === 5 && !(c.numberHint)) sc += 0.8;     // protect a five
          if (dead && hit && kind === "number" && after === 0) sc += 0.3;
        } else {
          if (hit && real && !(c.colourHint && c.numberHint)) sc += 2 + (after > before ? 1 : 0);
          if (hit && !real && after >= TUNE.medium.play) sc -= 3;
          if (hit && !real && !dead) sc += 0.05;
        }
      });
      if (sc > 0) sc += r() * 0.1;
      if (!best || sc > best.score) best = { to: o.player, kind, value, score: sc };
    });
  });
  return best;
}

function botDecide(v, level, mem, rng) {
  const r = rng || Math.random, T = TUNE[level] || TUNE.medium, mine = myCards(v);
  const seen = seenCounts(v, v.me);
  let bestPlay = -1, bp = 0;                                  // 1. play the surest playable card
  mine.forEach((m, i) => { const pr = probOf(v, m.cands, c => isPlayable(v, c)); let need = T.play;
    if (v.fuses === 1 && level !== "easy") need = Math.max(need, 0.9); if (v.deckSize === 0 && level === "hard" && v.fuses > 1) need = 0.4;
    if (level === "easy" && m.cands.length !== 1) return;
    if (pr >= need && pr > bp) { bp = pr; bestPlay = i; } });
  if (bestPlay >= 0) return { type: "play", cardIndex: bestPlay };
  const lastRound = v.phase === "lastRound";
  const hint = chooseHints(v, level, r);                      // 2. a hint that sets up a play
  if (hint && hint.score >= (level === "easy" ? 1.5 : 1) && v.hintTokens > 0 && r() < T.hint) return { type: "hint", to: hint.to, kind: hint.kind, value: hint.value };
  const canDisc = v.hintTokens < v.maxHints;                  // 3. discard something safe
  if (canDisc) {
    let bi = -1, bs = -Infinity;
    mine.forEach((m, i) => { const dead = probOf(v, m.cands, c => isDead(v, c)), crit = probOf(v, m.cands, c => isCritical(v, c, seen));
      const knownBits = (m.card.hc ? 1 : 0) + (m.card.hn ? 1 : 0), sc = dead * 3 - crit * 4 - knownBits * 0.3 + (level === "easy" ? r() : r() * 0.05) - (T.disc ? 0 : 3 * (r() < 0.5 ? 1 : 0));
      if (sc > bs) { bs = sc; bi = i; } });
    if (bi >= 0 && (level !== "hard" || bs > -3.5 || v.hintTokens === 0 || !hint)) return { type: "discard", cardIndex: bi };
  }
  if (hint && v.hintTokens > 0) return { type: "hint", to: hint.to, kind: hint.kind, value: hint.value };
  if (canDisc) return { type: "discard", cardIndex: 0 };
  let guess = 0, gp = -1; mine.forEach((m, i) => { const pr = probOf(v, m.cands, c => isPlayable(v, c)); if (pr > gp) { gp = pr; guess = i; } });
  return { type: "play", cardIndex: guess };
}

const GameEngine = {
  id: "blind", minPlayers: 2, maxPlayers: 5,
  newGame, view, actions, act, isOver: s => s.phase === "over",
  series: false,
  waitingOn, autoplay, onlineOptions: ["hintTokens", "fuses"],
  botLevels: ["easy", "medium", "hard"], botDecide
};
root.GameEngine = GameEngine;
if (typeof module !== "undefined" && module.exports) module.exports = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
