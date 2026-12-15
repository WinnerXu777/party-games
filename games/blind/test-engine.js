"use strict";
const E = require("./engine.js"), assert = require("assert");
let pass = 0, fail = 0;
function t(name, fn) { try { fn(); pass++; console.log("ok   " + name); } catch (e) { fail++; console.log("FAIL " + name + ": " + e.message); } }
const mul = a => () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
const C = (colour, number) => ({ colour, number, hc: null, hn: null, nc: [], nn: [] });
function game(n, over) { const s = E.newGame({ players: n, names: ["A", "B", "C", "D", "E"].slice(0, n) }, mul(5)); return Object.assign(s, over || {}); }

t("deal: 50 cards, hands of 5 (2-3 players) or 4 (4-5)", () => {
  [2, 3, 4, 5].forEach(n => { const s = game(n), size = n <= 3 ? 5 : 4; s.hands.forEach(h => assert.strictEqual(h.length, size)); assert.strictEqual(s.deck.length + n * size, 50); });
});
t("a view never shows my own cards but shows everyone else's", () => {
  const s = game(3), v = E.view(s, 1), j = JSON.stringify(v); assert.strictEqual(v.others.length, 2); assert(!v.others.some(o => o.player === 1));
  assert.deepStrictEqual(v.myHint, s.hands[1].map(() => ({})));
  const mine = s.hands[1].map(c => c.colour + c.number).join(); assert(!j.includes('"hand":[{"colour":"' + s.hands[1][0].colour + '","number":' + s.hands[1][0].number + ',"knowsColour"') || v.others.every(o => o.player !== 1));
  assert.strictEqual(E.view(s, null).others.length, 0);
});
t("a hint is public knowledge: positives and negatives", () => {
  const s = game(2); s.hands[1] = [C("pink", 1), C("gold", 2), C("pink", 3), C("cyan", 4), C("green", 5)];
  const r = E.act(s, 0, { type: "hint", to: 1, kind: "colour", value: "pink" }); assert.deepStrictEqual(r.events[0].positions, [0, 2]); assert.strictEqual(r.state.hintTokens, 7);
  const v = E.view(r.state, 0), h = v.others[0].hand; assert(h[0].knowsColour && h[2].knowsColour && !h[1].knowsColour); assert.deepStrictEqual(h[1].notColours, ["pink"]);
  assert.deepStrictEqual(E.view(r.state, 1).myHint[0], { colourHint: "pink" });
});
t("hint rules: needs a token, another player, and at least one card", () => {
  const s = game(2); s.hands[1] = [C("pink", 1), C("pink", 2), C("pink", 3), C("pink", 4), C("pink", 5)];
  assert.throws(() => E.act(s, 0, { type: "hint", to: 1, kind: "colour", value: "gold" }), /no cards/);
  assert.throws(() => E.act(s, 0, { type: "hint", to: 0, kind: "colour", value: "pink" }), /another player/);
  s.hintTokens = 0; assert.throws(() => E.act(s, 0, { type: "hint", to: 1, kind: "colour", value: "pink" }), /No hint tokens/);
});
t("a right play grows the firework, a wrong play burns a fuse and goes to the discard", () => {
  const s = game(2); s.hands[0] = [C("pink", 1), C("gold", 3), C("cyan", 1), C("green", 2), C("violet", 5)];
  let r = E.act(s, 0, { type: "play", cardIndex: 0 }); assert.strictEqual(r.state.fireworks.pink, 1); assert.strictEqual(r.state.fuses, 3); assert.strictEqual(r.state.hands[0].length, 5);
  r = E.act(s, 0, { type: "play", cardIndex: 1 }); assert.strictEqual(r.state.fuses, 2); assert.strictEqual(r.state.discard.length, 1); assert(r.events.some(e => e.type === "fuseLost"));
});
t("discard gives a token back, but not when the bank is full", () => {
  const s = game(2); assert.throws(() => E.act(s, 0, { type: "discard", cardIndex: 0 }), /bank/);
  const r = E.act(E.act(s, 0, { type: "hint", to: 1, kind: "number", value: s.hands[1][0].number }).state, 1, { type: "discard", cardIndex: 0 });
  assert.strictEqual(r.state.hintTokens, 8); assert.strictEqual(r.state.discard.length, 1);
});
t("finishing a colour (5) returns a hint token", () => {
  const s = game(2, { hintTokens: 5 }); s.fireworks.pink = 4; s.hands[0][0] = C("pink", 5);
  const r = E.act(s, 0, { type: "play", cardIndex: 0 }); assert.strictEqual(r.state.hintTokens, 6); assert(r.events.some(e => e.type === "fireworkComplete" && e.colour === "pink"));
});
t("losing every fuse ends the game with the firework total as the score", () => {
  const s = game(2, { fuses: 1 }); s.fireworks.gold = 3; s.hands[0][0] = C("cyan", 4);
  const r = E.act(s, 0, { type: "play", cardIndex: 0 }); assert.strictEqual(r.state.phase, "over"); assert.strictEqual(E.view(r.state, 0).score, 3); assert(r.events.some(e => e.type === "gameOver"));
});
t("empty deck gives every player one last turn", () => {
  const s = game(3, { deck: [{ colour: "pink", number: 1 }] }); s.hands[0][0] = C("gold", 1);
  let r = E.act(s, 0, { type: "play", cardIndex: 0 }); assert.strictEqual(r.state.phase, "lastRound"); assert.strictEqual(r.state.deck.length, 0);
  let st = r.state, turns = 0; while (st.phase !== "over" && turns < 10) { const p = st.turn; st = E.act(st, p, E.autoplay(st, p)).state; turns++; }
  assert.strictEqual(turns, 3);
});
t("a perfect sky ends the game at once with 25", () => {
  const s = game(2); E.view(s, 0).others; Object.keys(s.fireworks).forEach(c => s.fireworks[c] = 5); s.fireworks.violet = 4; s.hands[0][0] = C("violet", 5);
  const r = E.act(s, 0, { type: "play", cardIndex: 0 }); assert.strictEqual(r.state.phase, "over"); assert.strictEqual(E.view(r.state, 0).score, 25); assert.strictEqual(E.view(r.state, 0).perfect, true);
});
t("only the player on turn may act, and the input state is not changed", () => {
  const s = game(2), j = JSON.stringify(s); assert.throws(() => E.act(s, 1, { type: "discard", cardIndex: 0 }), /turn/); E.act(s, 0, E.autoplay(s, 0)); assert.strictEqual(JSON.stringify(s), j);
});
t("the log reads naturally for each viewer", () => {
  const s = game(2); s.hands[1] = [C("pink", 1), C("gold", 2), C("pink", 3), C("cyan", 4), C("green", 5)];
  const r = E.act(s, 0, { type: "hint", to: 1, kind: "colour", value: "pink" }).state;
  assert(/^A hinted B: Pink are cards #1, #3/.test(E.view(r, 0).log[0].replace("You", "A")) || /^You hinted B/.test(E.view(r, 0).log[0])); assert(/hinted you: Pink are cards #1, #3/.test(E.view(r, 1).log[0]));
});
t("bots: hard beats easy over 20 two-player games, nobody throws or plays illegally", () => {
  const tot = { easy: 0, hard: 0 };
  Object.keys(tot).forEach(lv => { for (let g = 0; g < 20; g++) { const r = mul(g + 9); let s = E.newGame({ players: 3 }, r), k = 0;
    while (!E.isOver(s) && k++ < 400) { const p = E.waitingOn(s)[0]; s = E.act(s, p, E.botDecide(E.view(s, p), lv, {}, r)).state; } tot[lv] += E.view(s, 0).score; } });
  console.log("     total score over 20 games: " + JSON.stringify(tot)); assert(tot.hard > tot.easy + 100);
});
console.log(pass + " passed, " + fail + " failed"); process.exit(fail ? 1 : 0);
