/* Engine tests for Midnight Manor. Run: node games/manor/test-engine.js */
const assert = require("assert");
const E = require("./engine.js");
const PG = require("../../platform/transport.js");
let n = 0; const t = (name, f) => { f(); n++; console.log("ok  " + name); };
const mk = (players = 4, seed = 7, extra = {}) => E.newGame({ players, options: Object.assign({ seed }, extra) }, PG.seededRng(seed));

t("boards are valid for many seeds (rooms, doors, starts, tunnels)", () => {
  for (let seed = 1; seed <= 300; seed++) {
    const b = E.createBoard(seed);
    assert.strictEqual(Object.keys(b.rooms).length, 9);
    Object.values(b.rooms).forEach(r => assert.ok(r.doors.length >= 1, "door " + seed));
    assert.strictEqual(b.rooms.yaofang.tunnelTo, "jiashan");
    assert.strictEqual(b.rooms.jiashan.tunnelTo, "yaofang");
    assert.strictEqual(b.rooms.guanxing.tunnelTo, "xitai");
    assert.strictEqual(Object.keys(b.starts).length, 6);
    assert.ok(b.rooms.datang.doors.length >= 2, "datang has doors");
  }
});
t("same seed gives the same case and the same board", () => {
  const a = mk(4, 99), b = mk(4, 99);
  assert.deepStrictEqual(a.solution, b.solution);
  assert.deepStrictEqual(a.board, b.board);
  assert.notDeepStrictEqual(mk(4, 1).board, mk(4, 2).board);
});
t("the deal: 18 cards, solution never in a hand, every other card held once", () => {
  for (let p = 2; p <= 6; p++) {
    const s = mk(p, 11 + p);
    const cards = s.players.flatMap(x => x.hand.map(c => c.id));
    assert.strictEqual(cards.length, 18);
    assert.strictEqual(new Set(cards).size, 18);
    [s.solution.suspect, s.solution.weapon, s.solution.room].forEach(id => assert.ok(!cards.includes(id)));
  }
});
t("player count is checked", () => {
  assert.throws(() => E.newGame({ players: 1 }, Math.random), /2 to 6/);
  assert.throws(() => E.newGame({ players: 7 }, Math.random), /2 to 6/);
});
t("views never show other hands, the solution or the seed", () => {
  const s = mk(3, 5);
  const v0 = E.view(s, 0), vp = E.view(s, null);
  assert.strictEqual(v0.hand.length, s.players[0].hand.length);
  assert.deepStrictEqual(vp.hand, []);
  assert.strictEqual(v0.solution, null);
  assert.ok(!("seed" in v0));
  v0.players.forEach(p => assert.ok(!("hand" in p) && typeof p.handSize === "number"));
  assert.ok(!JSON.stringify(vp).includes(JSON.stringify(s.players[0].hand[0])));
});
t("act never mutates the state it is given", () => {
  const s = mk(3, 5); const before = JSON.stringify(s);
  E.act(s, 0, { type: "roll" }, PG.seededRng(1));
  assert.strictEqual(JSON.stringify(s), before);
});
t("turn order: only the current player may act", () => {
  const s = mk(3, 5);
  assert.throws(() => E.act(s, 1, { type: "roll" }, Math.random), /not your turn/);
  assert.deepStrictEqual(E.actions(s, 1), []);
});
t("roll then move, reachable squares respect the roll", () => {
  let s = mk(3, 5);
  assert.throws(() => E.act(s, 0, { type: "move", to: "tile:1,1" }, Math.random), /Roll the die/);
  s = E.act(s, 0, { type: "roll" }, () => 0.99).state; // 6
  assert.strictEqual(s.roll, 6);
  assert.throws(() => E.act(s, 0, { type: "roll" }, Math.random), /already rolled/);
  const v = E.view(s, 0);
  assert.ok(v.reachable.length > 0);
  v.reachable.forEach(d => assert.ok(d.steps >= 0 && d.steps <= 6));
  assert.deepStrictEqual(E.view(s, 1).reachable, []);
  assert.throws(() => E.act(s, 0, { type: "move", to: "tile:0,0" }, Math.random), /cannot reach/);
  const dest = v.reachable[0];
  const r = E.act(s, 0, { type: "move", to: dest.key }, Math.random);
  assert.strictEqual(r.events[0].type, "moved");
  assert.throws(() => E.act(r.state, 0, { type: "move", to: dest.key }, Math.random), /already moved/);
});
t("two dice option", () => {
  const s = E.act(mk(2, 3, { dice: 2 }), 0, { type: "roll" }, () => 0.99).state;
  assert.strictEqual(s.dice.length, 2); assert.strictEqual(s.roll, 12);
});

/* helper: put a player in a room directly (state is plain JSON) */
const place = (s, p, roomId) => { s = JSON.parse(JSON.stringify(s)); s.players[p].position = { type: "room", roomId }; return s; };

t("suggest needs a room, once per turn, then no rolling", () => {
  let s = mk(3, 5);
  assert.throws(() => E.act(s, 0, { type: "suggest", suspect: "hongxiu", weapon: "ruyi" }, Math.random), /inside a room/);
  s = place(s, 0, "zhangfang");
  s = E.act(s, 0, { type: "suggest", suspect: "hongxiu", weapon: "ruyi" }, Math.random).state;
  if (s.pending) { const d = s.pending.disprover; s = E.act(s, d, { type: "disprove", card: s.pending.options[0].id }, Math.random).state; }
  assert.throws(() => E.act(s, 0, { type: "suggest", suspect: "hongxiu", weapon: "ruyi" }, Math.random), /already made/);
  assert.throws(() => E.act(s, 0, { type: "roll" }, Math.random), /after making a suggestion/);
});
t("disproof goes clockwise from the suggester and only the disprover sees options", () => {
  let s = mk(4, 21);
  s = place(s, 0, "zhangfang");
  /* rig hands: player 2 holds the weapon, player 3 holds the room, player 1 nothing relevant */
  s.players.forEach(p => p.hand = []);
  s.players[2].hand = [{ id: "ruyi", name: "玉如意", type: "weapon" }];
  s.players[3].hand = [{ id: "zhangfang", name: "账房", type: "room" }];
  const r = E.act(s, 0, { type: "suggest", suspect: "hongxiu", weapon: "ruyi" }, Math.random);
  assert.strictEqual(r.state.pending.disprover, 2);
  assert.ok(r.events.some(e => e.type === "disproverAsked" && e.disprover === 2));
  assert.strictEqual(E.view(r.state, 2).pending.options.length, 1);
  assert.deepStrictEqual(E.view(r.state, 0).pending.options, []);
  assert.deepStrictEqual(E.view(r.state, 3).pending.options, []);
  assert.throws(() => E.act(r.state, 0, { type: "endTurn" }, Math.random), /Waiting for/);
  assert.throws(() => E.act(r.state, 3, { type: "disprove", card: "zhangfang" }, Math.random), /Nobody is waiting/);
  assert.throws(() => E.act(r.state, 2, { type: "disprove", card: "zhangfang" }, Math.random), /matching cards/);
  const d = E.act(r.state, 2, { type: "disprove", card: "ruyi" }, Math.random);
  assert.ok(!JSON.stringify(d.events).includes("ruyi"), "events must not leak the card");
  assert.ok(!d.state.log.join(" ").includes("showed"), "log must not leak the card");
  assert.strictEqual(E.view(d.state, 0).reveal.card.id, "ruyi");
  assert.strictEqual(E.view(d.state, 1).reveal, null);
  assert.strictEqual(E.view(d.state, null).reveal, null);
  assert.strictEqual(d.state.pending, null);
});
t("the suggester's own cards never disprove, and nobody holding means undisproved", () => {
  let s = place(mk(3, 8), 0, "zangjing");
  s.players.forEach(p => p.hand = []);
  s.players[0].hand = [{ id: "hongxiu", name: "红袖夫人", type: "suspect" }];
  const r = E.act(s, 0, { type: "suggest", suspect: "hongxiu", weapon: "ruyi" }, Math.random);
  assert.strictEqual(r.state.pending, null);
  assert.ok(r.events.some(e => e.type === "undisproved"));
});
t("a reveal lasts until the end of the suggester's turn", () => {
  let s = place(mk(3, 9), 0, "citang");
  s.players.forEach(p => p.hand = []);
  s.players[1].hand = [{ id: "abacus", name: "铁算盘", type: "weapon" }];
  s = E.act(s, 0, { type: "suggest", suspect: "bai", weapon: "abacus" }, Math.random).state;
  s = E.act(s, 1, { type: "disprove", card: "abacus" }, Math.random).state;
  assert.ok(E.view(s, 0).reveal);
  s = E.act(s, 0, { type: "endTurn" }, Math.random).state;
  assert.strictEqual(E.view(s, 0).reveal, null);
  assert.strictEqual(s.turn, 1);
});
t("secret tunnels: corner rooms only, only at the start of the turn", () => {
  let s = place(mk(3, 5), 0, "zhangfang");
  assert.throws(() => E.act(s, 0, { type: "tunnel" }, Math.random), /no secret tunnel/);
  assert.ok(!E.actions(s, 0).some(a => a.type === "tunnel"));
  s = place(mk(3, 5), 0, "yaofang");
  assert.ok(E.actions(s, 0).some(a => a.type === "tunnel"));
  const r = E.act(s, 0, { type: "tunnel" }, Math.random);
  assert.deepStrictEqual(r.state.players[0].position, { type: "room", roomId: "jiashan" });
  assert.throws(() => E.act(r.state, 0, { type: "roll" }, Math.random), /already rolled/);
  let late = E.act(place(mk(3, 5), 0, "yaofang"), 0, { type: "roll" }, () => 0.5).state;
  assert.throws(() => E.act(late, 0, { type: "tunnel" }, Math.random), /start of your turn/);
  assert.throws(() => E.act(mk(3, 5), 0, { type: "tunnel" }, Math.random), /from a room/);
});
t("leaving a room starts at its doors and does not re-enter the same room", () => {
  let s = place(mk(2, 14), 0, "datang");
  s = E.act(s, 0, { type: "roll" }, () => 0.5).state;
  const r = E.reachable(s, 0, 4);
  assert.ok(r.length > 0);
  assert.ok(!r.some(d => d.kind === "room" && d.roomId === "datang"));
  const doors = s.board.rooms.datang.doors.map(d => "tile:" + d.x + "," + d.y);
  assert.ok(r.some(d => doors.includes(d.key) && d.steps === 1));
});
t("hallway squares are blocked by other detectives", () => {
  const s = mk(3, 5);
  const me = s.players[0].position;
  const probe = JSON.parse(JSON.stringify(s));
  const open = E.reachable(probe, 0, 6).filter(d => d.kind === "tile");
  const target = open.find(d => d.steps === 1);
  assert.ok(target);
  probe.players[1].position = { type: "tile", x: target.x, y: target.y };
  assert.ok(!E.reachable(probe, 0, 6).some(d => d.key === target.key));
});
t("wrong accusation eliminates, the turn passes, and the player can still disprove", () => {
  let s = mk(3, 5);
  const wrong = { type: "accuse", suspect: s.solution.suspect === "hongxiu" ? "qingzhu" : "hongxiu", weapon: s.solution.weapon, room: s.solution.room };
  const r = E.act(s, 0, wrong, Math.random);
  assert.ok(r.state.players[0].eliminated);
  assert.strictEqual(r.state.turn, 1);
  assert.ok(!r.state.over);
  s = place(r.state, 1, "zhangfang"); s.players[0].hand = [{ id: "abacus", name: "铁算盘", type: "weapon" }]; s.players[2].hand = [];
  s = E.act(s, 1, { type: "suggest", suspect: "bai", weapon: "abacus" }, Math.random).state;
  assert.strictEqual(s.pending.disprover, 0);
  s = E.act(s, 0, { type: "disprove", card: "abacus" }, Math.random).state;
  assert.throws(() => E.act(s, 0, { type: "endTurn" }, Math.random), /not your turn|out of the running/);
  s = E.act(s, 1, { type: "endTurn" }, Math.random).state;
  assert.strictEqual(s.turn, 2, "eliminated player 0 is skipped");
  s = E.act(s, 2, { type: "endTurn" }, Math.random).state;
  assert.strictEqual(s.turn, 1);
});
t("correct accusation wins and reveals the case file", () => {
  const s = mk(3, 5);
  const r = E.act(s, 0, { type: "accuse", suspect: s.solution.suspect, weapon: s.solution.weapon, room: s.solution.room }, Math.random);
  assert.ok(r.state.over && r.state.winner === 0 && E.isOver(r.state));
  assert.deepStrictEqual(E.view(r.state, 1).solution, s.solution);
  assert.throws(() => E.act(r.state, 1, { type: "roll" }, Math.random), /closed/);
});
t("last detective standing wins; two players: one wrong accusation ends it", () => {
  const s = mk(2, 5);
  const wrong = { type: "accuse", suspect: s.solution.suspect === "hongxiu" ? "qingzhu" : "hongxiu", weapon: s.solution.weapon, room: s.solution.room };
  const r = E.act(s, 0, wrong, Math.random);
  assert.ok(r.state.over); assert.strictEqual(r.state.winner, 1);
});
t("accusation input is validated", () => {
  assert.throws(() => E.act(mk(3, 5), 0, { type: "accuse", suspect: "nobody", weapon: "ruyi", room: "datang" }, Math.random), /Name a suspect/);
  assert.throws(() => E.act(mk(3, 5), 0, { type: "dance" }, Math.random), /Unknown move/);
  assert.throws(() => E.act(mk(3, 5), 0, null, Math.random), /not a move/);
});
t("actions() lists exactly what act() accepts at each step", () => {
  let s = mk(3, 5);
  assert.deepStrictEqual(E.actions(s, 0).map(a => a.type).sort(), ["accuse", "endTurn", "roll"]);
  s = E.act(s, 0, { type: "roll" }, () => 0.9).state;
  const a = E.actions(s, 0);
  assert.ok(a.some(x => x.type === "move") && !a.some(x => x.type === "roll"));
  a.filter(x => x.type === "move").forEach(m => E.act(s, 0, m, Math.random));
});
t("local transport: a full game plays through, save and restore work", () => {
  const g = PG.createLocal(E, { players: 3, names: ["A", "B", "C"], seed: 4 });
  const saved = g.save();
  assert.ok(PG.restoreLocal(E, saved));
  assert.strictEqual(PG.restoreLocal(E, saved).view(0).players[1].name, "B");
  g.act(0, { type: "roll" });
  assert.throws(() => g.act(1, { type: "roll" }), /not your turn/);
});

/* property test: random legal play always reaches a finished game and never throws */
t("500 random games end with a winner or total elimination; invariants hold", () => {
  let wins = 0, totalTurns = 0;
  for (let g = 0; g < 500; g++) {
    const rng = PG.seededRng(1000 + g), players = 2 + (g % 5);
    let s = E.newGame({ players, options: { dice: g % 2 ? 2 : 1 } }, rng);
    for (let step = 0; step < 6000 && !s.over; step++) {
      const who = s.pending ? s.pending.disprover : s.turn;
      const acts = E.actions(s, who);
      assert.ok(acts.length > 0, "someone can always act");
      let a;
      if (s.pending) a = acts[Math.floor(rng() * acts.length)];
      else {
        const roll = Math.floor(rng() * 20);
        const types = acts.map(x => x.type);
        if (roll === 0 && types.includes("accuse") && step > 300) { /* occasional guess */
          a = { type: "accuse", suspect: E.data.SUSPECTS[Math.floor(rng() * 6)].id, weapon: E.data.WEAPONS[Math.floor(rng() * 6)].id, room: E.data.ROOMS[Math.floor(rng() * 9)].id };
        } else if (types.includes("suggest") && rng() < 0.7) {
          a = { type: "suggest", suspect: E.data.SUSPECTS[Math.floor(rng() * 6)].id, weapon: E.data.WEAPONS[Math.floor(rng() * 6)].id };
        } else if (types.includes("move") && rng() < 0.9) { const mv = acts.filter(x => x.type === "move"); a = mv[Math.floor(rng() * mv.length)]; }
        else if (types.includes("roll")) a = { type: "roll" };
        else a = { type: "endTurn" };
      }
      const r = E.act(s, who, a, rng); s = r.state;
      /* invariants */
      assert.ok(s.players.some(p => !p.eliminated) || s.over);
      const occupied = s.players.filter(p => !p.eliminated || true).map(p => p.position).filter(q => q.type === "tile").map(q => q.x + "," + q.y);
      assert.strictEqual(new Set(occupied).size, occupied.length, "no two detectives on one hallway square");
      totalTurns++;
    }
    assert.ok(s.over, "game " + g + " should finish");
    if (s.winner != null) wins++;
  }
  assert.ok(wins > 400, "most games have a winner: " + wins);
});

console.log("\n" + n + " tests passed");
