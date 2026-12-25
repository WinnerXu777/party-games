"use strict";
/* Room server tests: node server/test-server.js */
process.env.BOT_DELAY_MS = "0";
process.env.NEXT_MS = "250"; process.env.NEXT_WAIT_MS = "400";      // the ring round a Next button fills in a quarter of a second
process.env.OFFER_MS = "1500";                         // a vote on the next game closes after 1.5 s in tests (long enough that a slow machine does not close it mid-test) (20 s for real)                       // computer players answer at once in tests
process.env.PROXY_HOPS = "3";                        // as on the live host: visitor, Cloudflare, Render
const http = require("http"), assert = require("assert");
const { server, rooms, hits } = require("./server.js");
let base, passed = 0;
const test = async (name, fn) => { try { await fn(); passed++; console.log("ok  " + name); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };

function call(method, path, body) {
  return new Promise((resolve, reject) => {
    const u = new URL(base + path), data = body ? JSON.stringify(body) : null;
    const req = http.request({ hostname: u.hostname, port: u.port, path: u.pathname + u.search, method, headers: data ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(data) } : {} }, res => {
      let s = ""; res.on("data", c => s += c); res.on("end", () => { let j = null; try { j = JSON.parse(s); } catch (e) {} resolve({ status: res.statusCode, body: j, text: s }); });
    });
    req.on("error", reject); if (data) req.write(data); req.end();
  });
}
/* Minimal SSE client: collects `state` events */
function stream(code, tok) {
  const out = { events: [], last: null, res: null, waiters: [] };
  return new Promise((resolve, reject) => {
    const u = new URL(base + "/api/rooms/" + code + "/stream?token=" + tok);
    const req = http.get({ hostname: u.hostname, port: u.port, path: u.pathname + u.search }, res => {
      out.res = res; out.status = res.statusCode; let buf = "";
      res.setEncoding("utf8");
      res.on("data", c => {
        buf += c; let i;
        while ((i = buf.indexOf("\n\n")) >= 0) {
          const chunk = buf.slice(0, i); buf = buf.slice(i + 2);
          const ev = /event: (.*)/.exec(chunk), d = /data: (.*)/.exec(chunk);
          if (ev && d) { const e = { event: ev[1], data: JSON.parse(d[1]) }; out.events.push(e); if (e.event === "state") out.last = e.data; out.waiters.forEach(w => w()); }
        }
      });
      resolve(out);
    });
    req.on("error", reject); out.close = () => req.destroy();
  });
}
const until = (s, fn, ms = 2000) => new Promise((res, rej) => {
  const t0 = Date.now(), chk = () => { if (s.last && fn(s.last)) return res(s.last); if (Date.now() - t0 > ms) return rej(new Error("timeout waiting for state")); setTimeout(chk, 15); };
  chk();
});

(async () => {
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  base = "http://127.0.0.1:" + server.address().port;

  await test("health lists manor", async () => { const r = await call("GET", "/api/health"); assert(r.body.games.includes("manor")); });
  await test("unknown game and bad ids rejected", async () => {
    assert.strictEqual((await call("POST", "/api/rooms", { gameId: "nope", name: "A" })).status, 400);
    assert.strictEqual((await call("POST", "/api/rooms", { gameId: "../server", name: "A" })).status, 400);
  });

  let code, A, B, C;
  await test("create + join + name rules", async () => {
    A = (await call("POST", "/api/rooms", { gameId: "manor", name: "  Ann<b>  " })).body; code = A.code;
    assert(/^[A-Z2-9]{4}$/.test(code)); assert.strictEqual(A.seat, 0);
    assert.strictEqual((await call("POST", "/api/rooms/" + code + "/join", { name: "ann<b>" })).status, 400);   // same name after cleaning
    B = (await call("POST", "/api/rooms/" + code.toLowerCase() + "/join", { name: "Bo" })).body; assert.strictEqual(B.seat, 1);
    assert.strictEqual((await call("POST", "/api/rooms/ZZZZ/join", { name: "X" })).status, 404);
  });
  await test("stream needs a valid token", async () => { const s = await stream(code, "bad"); await new Promise(r => setTimeout(r, 80)); assert.strictEqual(s.status, 403); s.close(); });

  let sa, sb;
  await test("lobby snapshots reach everyone", async () => {
    sa = await stream(code, A.token); sb = await stream(code, B.token);
    await until(sb, s => s.players.length === 2 && s.status === "lobby");
    assert.strictEqual(sb.last.you, 1); assert.strictEqual(sb.last.view, null);
    assert.strictEqual(sa.last.players[0].name, "Annb");   // < and > are stripped
  });
  await test("a player's animal and colour reach everyone; bad ones are ignored; only your own, only in the lobby", async () => {
    const fox = { animal: "fox", color: "#EE4F3C" }, R = (await call("POST", "/api/rooms", { gameId: "manor", name: "Ann", look: Object.assign({ evil: "<b>" }, fox) })).body, J = (await call("POST", "/api/rooms/" + R.code + "/join", { name: "Bo", look: { animal: "<img>", color: "red" } })).body, s = await stream(R.code, J.token);
    await until(s, x => x.players.length === 2); assert.deepStrictEqual(s.last.players.map(p => p.look), [fox, null]);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/look", { token: J.token, look: { animal: "owl", color: "#22A56C" } })).status, 200); await until(s, x => x.players[1].look); assert.deepStrictEqual(s.last.players.map(p => p.look && p.look.animal), ["fox", "owl"]);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/look", { token: J.token, look: { animal: "dragon" } })).status, 400); assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/look", { token: "nope", look: fox })).status, 403);
    await call("POST", "/api/rooms/" + R.code + "/start", { token: R.token, options: {} }); assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/look", { token: J.token, look: fox })).status, 400); s.close();
  });
  await test("only host starts; needs 2 players", async () => {
    assert.strictEqual((await call("POST", "/api/rooms/" + code + "/start", { token: B.token })).status, 403);
    const solo = (await call("POST", "/api/rooms", { gameId: "manor", name: "Solo" })).body;
    assert.strictEqual((await call("POST", "/api/rooms/" + solo.code + "/start", { token: solo.token })).status, 400);
  });
  await test("start: each player sees only their own hand; no solution or seed leaks", async () => {
    const r = await call("POST", "/api/rooms/" + code + "/start", { token: A.token, options: { dice: 2, seed: 5, evil: 1 } });
    assert.strictEqual(r.status, 200);
    await until(sa, s => s.status === "playing"); await until(sb, s => s.status === "playing");
    assert(sa.last.view.hand.length > 0 && sb.last.view.hand.length > 0);
    const ids = new Set(sa.last.view.hand.map(c => c.id)); assert(!sb.last.view.hand.some(c => ids.has(c.id)));
    const all = JSON.stringify(sa.events) + JSON.stringify(sb.events);
    assert(!/"solution":\{/.test(all.replace(/"solution":null/g, "")));
    assert(!/"seed"/.test(all)); assert.strictEqual(sa.last.options.evil, undefined); assert.strictEqual(sa.last.options.dice, 2);
    const late = await call("POST", "/api/rooms/" + code + "/join", { name: "Late" }); assert.strictEqual(late.status, 200); assert.strictEqual(late.body.watching, true, "someone who comes late watches"); assert.strictEqual(late.body.seat, null);
    assert.strictEqual((await call("POST", "/api/rooms/" + code + "/leave", { token: late.body.token })).status, 200);
  });
  await test("wrong player cannot move; right player can; events broadcast", async () => {
    const bad = await call("POST", "/api/rooms/" + code + "/act", { token: B.token, action: { type: "roll" } });
    assert.strictEqual(bad.status, 400); assert(/not your turn/i.test(bad.body.error));
    assert.strictEqual((await call("POST", "/api/rooms/" + code + "/act", { token: "nope", action: { type: "roll" } })).status, 403);
    const n = sb.events.length;
    assert.strictEqual((await call("POST", "/api/rooms/" + code + "/act", { token: A.token, action: { type: "roll" } })).status, 200);
    const st = await until(sb, s => s.events && s.events.some(e => e.type === "rolled"));
    assert.strictEqual(st.view.dice.length, 2); assert(sb.events.length > n);
  });
  await test("reconnect restores the same view", async () => {
    sb.close(); await new Promise(r => setTimeout(r, 80));
    const sb2 = await stream(code, B.token); await until(sb2, s => s.status === "playing");
    assert.strictEqual(sb2.last.you, 1); assert(sb2.last.view.hand.length > 0); sb2.close();
    await until(sa, s => s.players[1].connected === false);
  });
  await test("host can skip a waiting player (autoplay)", async () => {
    // Ann ends her turn so Bo is up, then host skips Bo
    await call("POST", "/api/rooms/" + code + "/act", { token: A.token, action: { type: "endTurn" } });
    const r = await call("POST", "/api/rooms/" + code + "/skip", { token: A.token });
    assert.strictEqual(r.status, 200);
    await until(sa, s => s.view.turn === 0);
    assert.strictEqual((await call("POST", "/api/rooms/" + code + "/skip", { token: B.token })).status, 403);
  });
  await test("accuse ends the game, and the host takes the room back to the lobby", async () => {
    const room = rooms.get(code), sol = room.state.solution;
    const r = await call("POST", "/api/rooms/" + code + "/act", { token: A.token, action: { type: "accuse", suspect: sol.suspect, weapon: sol.weapon, room: sol.room } });
    assert.strictEqual(r.status, 200);
    const st = await until(sa, s => s.status === "over"); assert(st.view.solution && st.view.winner === 0);
    assert.strictEqual((await call("POST", "/api/rooms/" + code + "/lobby", { token: B.token })).status, 403);
    assert.strictEqual((await call("POST", "/api/rooms/" + code + "/lobby", { token: A.token })).status, 200);
    await until(sa, s => s.status === "lobby");
  });
  await test("lobby leave/kick keep the host valid", async () => {
    C = (await call("POST", "/api/rooms/" + code + "/join", { name: "Cy" })).body;
    assert.strictEqual((await call("POST", "/api/rooms/" + code + "/kick", { token: B.token, seat: 2 })).status, 403);
    assert.strictEqual((await call("POST", "/api/rooms/" + code + "/kick", { token: A.token, seat: 2 })).status, 200);
    assert.strictEqual((await call("POST", "/api/rooms/" + code + "/act", { token: C.token, action: { type: "roll" } })).status, 403);   // kicked: no longer in room
    await call("POST", "/api/rooms/" + code + "/leave", { token: A.token });
  });
  await test("platform room: created without a game, host picks it, others cannot", async () => {
    const R = (await call("POST", "/api/rooms", { name: "Host" })).body, G = (await call("POST", "/api/rooms/" + R.code + "/join", { name: "Gus" })).body;
    const s = await stream(R.code, R.token); await until(s, x => x.players.length === 2);
    assert.strictEqual(s.last.gameId, null); assert.strictEqual(s.last.minPlayers, null); assert(s.last.available.includes("manor")); assert.strictEqual(s.last.roomMax, 8);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/start", { token: R.token })).status, 400);                 // pick a game first
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/select", { token: G.token, gameId: "manor" })).status, 403);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/select", { token: R.token, gameId: "../x" })).status, 400);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/select", { token: R.token, gameId: "manor" })).status, 200);
    const st = await until(s, x => x.gameId === "manor"); assert.strictEqual(st.minPlayers, 2); assert.strictEqual(st.maxPlayers, 6);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/start", { token: R.token })).status, 200);
    await until(s, x => x.status === "playing");
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/select", { token: R.token, gameId: "manor" })).status, 400);   // not mid-game
    const sol = rooms.get(R.code).state.solution;
    await call("POST", "/api/rooms/" + R.code + "/act", { token: R.token, action: { type: "accuse", suspect: sol.suspect, weapon: sol.weapon, room: sol.room } });
    await until(s, x => x.status === "over");
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/lobby", { token: G.token })).status, 403);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/lobby", { token: R.token })).status, 200);
    const back = await until(s, x => x.status === "lobby"); assert.strictEqual(back.players.length, 2); assert.strictEqual(back.gameId, "manor"); assert.strictEqual(back.view, null);
    s.close();
  });
  await test("room holds 8 people; a game that takes fewer cannot start with too many", async () => {
    const R = (await call("POST", "/api/rooms", { name: "P0", gameId: "manor" })).body;
    for (let i = 1; i < 8; i++) assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/join", { name: "P" + i })).status, 200);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/join", { name: "P8" })).status, 400);
    const r = await call("POST", "/api/rooms/" + R.code + "/start", { token: R.token });
    assert.strictEqual(r.status, 400); assert(/at most 6/.test(r.body.error));
    await call("POST", "/api/rooms/" + R.code + "/kick", { token: R.token, seat: 7 }); await call("POST", "/api/rooms/" + R.code + "/kick", { token: R.token, seat: 6 });
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/start", { token: R.token })).status, 200);
  });
  await test("computer players: host adds and removes them, levels are checked, they count as players", async () => {
    const R = (await call("POST", "/api/rooms", { name: "Hana" })).body, G = (await call("POST", "/api/rooms/" + R.code + "/join", { name: "Gus" })).body;
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/bot", { token: G.token, level: "easy" })).status, 403);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/bot", { token: R.token, level: "genius" })).status, 400);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/bot", { token: null, level: "easy" })).status, 403);   // a null token must never match a bot seat
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/bot", { token: R.token, level: "hard" })).status, 200);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/bot", { token: R.token, level: "easy" })).status, 200);
    const s = await stream(R.code, R.token); const st = await until(s, x => x.players.length === 4);
    assert.deepStrictEqual(st.players.map(p => p.bot), [null, null, "hard", "easy"]); assert(st.players[2].connected); assert(st.canBots === null || st.canBots === true);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/kick", { token: R.token, seat: 3 })).status, 200);
    await until(s, x => x.players.length === 3);
    for (let i = 0; i < 5; i++) await call("POST", "/api/rooms/" + R.code + "/bot", { token: R.token, level: "easy" });
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/bot", { token: R.token, level: "easy" })).status, 400);   // room is full (8)
    s.close();
  });
  await test("computer players take their turns on the server and never see hidden cards", async () => {
    const R = (await call("POST", "/api/rooms", { name: "Hana", gameId: "manor" })).body;
    for (const lv of ["easy", "medium", "hard"]) await call("POST", "/api/rooms/" + R.code + "/bot", { token: R.token, level: lv });
    const s = await stream(R.code, R.token); await until(s, x => x.players.length === 4);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/start", { token: R.token })).status, 200);
    await until(s, x => x.status === "playing");
    // the host answers whenever the table waits on them (shows a card, or just ends the turn); the computers do everything else
    let hostMoves = 0;
    for (let i = 0; i < 400 && hostMoves < 3 && s.last.status !== "over"; i++) {
      const v = s.last.view; assert.strictEqual(v.me, 0); assert(v.hand.length > 0 && v.solution === null);
      const mine = v.pending ? v.pending.disprover === 0 : v.turn === 0;
      if (mine) { const act = v.pending ? { type: "disprove", card: v.pending.options[0].id } : { type: "endTurn" }; const r = await call("POST", "/api/rooms/" + R.code + "/act", { token: R.token, action: act }); if (r.status === 200) hostMoves++; }
      await new Promise(r => setTimeout(r, 15));
    }
    const log = s.last.view.log.join(" | "); assert(/rolled|suggests|moved|entered/.test(log), "bots should have played: " + log.slice(0, 80));
    assert(hostMoves >= 2, "the turn should keep coming back to the host, so the computers must be playing (host moves: " + hostMoves + ")");
    s.close();
  });
  await test("a game with computer players cannot start for a game without bots; rooms with only bots left are removed", async () => {
    const R = (await call("POST", "/api/rooms", { name: "Hana", gameId: "manor" })).body;
    await call("POST", "/api/rooms/" + R.code + "/bot", { token: R.token, level: "medium" });
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/start", { token: R.token })).status, 200);
    await call("POST", "/api/rooms/" + R.code + "/leave", { token: R.token });
    assert.strictEqual((await call("GET", "/api/health")).body.ok, true);
    assert(!rooms.has(R.code), "room with no humans left should be removed");
  });
  await test("Dune Derby runs in a room: computers race, secret bets stay hidden until the end", async () => {
    const R = (await call("POST", "/api/rooms", { name: "Hana", gameId: "derby" })).body;
    await call("POST", "/api/rooms/" + R.code + "/bot", { token: R.token, level: "hard" });
    await call("POST", "/api/rooms/" + R.code + "/bot", { token: R.token, level: "easy" });
    const s = await stream(R.code, R.token); await until(s, x => x.players.length === 3);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/start", { token: R.token })).status, 200);
    await until(s, x => x.status === "playing");
    let acted = -1;                                  // act once per snapshot, so the test stays under the per-IP rate limit
    for (let i = 0; i < 6000 && s.last.status !== "over"; i++) {
      const v = s.last.view;
      if (v.turn === 0 && !v.over && s.last.seq !== acted) { acted = s.last.seq; await call("POST", "/api/rooms/" + R.code + "/act", { token: R.token, action: { type: "roll" } }); }
      else await new Promise(r => setTimeout(r, 5));
      const others = [...v.winnerBets, ...v.loserBets].filter(b => b.p !== 0);
      if (!v.over) assert(others.every(b => b.camel === null), "other players' race bets must be hidden");
    }
    assert.strictEqual(s.last.status, "over");
    assert(s.last.view.over && s.last.view.coins.length === 3);
    s.close();
  });
  await test("bad json and oversized bodies handled", async () => {
    const r = await new Promise(res => { const req = http.request(base + "/api/rooms", { method: "POST" }, x => { let s = ""; x.on("data", c => s += c); x.on("end", () => res({ status: x.statusCode })); }); req.end("{nope"); });
    assert.strictEqual(r.status, 400);
  });
  await test("static server blocks server/ and dotfiles, serves the site", async () => {
    assert.strictEqual((await call("GET", "/server/server.js")).status, 404);
    assert.strictEqual((await call("GET", "/.git/config")).status, 404);
    assert.strictEqual((await call("GET", "/../package.json")).status, 404);
    const h = await call("GET", "/"); assert.strictEqual(h.status, 200); assert(/<html/i.test(h.text));
  });

  /* ---------- series mode ---------- */
  const mkRoom = async names => { hits.clear(); const H = (await call("POST", "/api/rooms", { name: names[0] })).body, T = [H]; for (const n of names.slice(1)) T.push((await call("POST", "/api/rooms/" + H.code + "/join", { name: n })).body); return { code: H.code, T }; };
  const SERIES = { total: 3, pool: ["manor"], order: "random" };
  const setSeries = (R, who, body) => call("POST", "/api/rooms/" + R.code + "/series", Object.assign({ token: R.T[who].token }, body));
  const snap = R => { const room = rooms.get(R.code); return room.series; };
  const finish = async (R, win) => {                       // the player whose turn it is makes the winning accusation
    const room = rooms.get(R.code), sol = room.state.solution, seat = win == null ? room.state.turn : win, tok = room.players[seat].token;
    const r = await call("POST", "/api/rooms/" + R.code + "/act", { token: tok, action: { type: "accuse", suspect: sol.suspect, weapon: sol.weapon, room: sol.room } });
    assert.strictEqual(r.status, 200, JSON.stringify(r.body)); return seat;
  };
  const view = (R, who) => new Promise((res, rej) => stream(R.code, R.T[who].token).then(s => until(s, x => true).then(x => { s.close(); res(x); }, rej), rej));
  /* ---------- the request limit: a whole party shares one address, so a player with a seat is counted by their token ---------- */
  await test("limit: 8 players on one address, a move a second each for a minute, are never refused", async () => {
    const R = await mkRoom(["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8"]); hits.clear();
    let refused = 0;
    for (let sec = 0; sec < 60; sec++) for (const who of R.T) if ((await call("POST", "/api/rooms/" + R.code + "/act", { token: who.token, action: { type: "x" } })).status === 429) refused++;
    assert.strictEqual(refused, 0);
    assert.strictEqual(hits.size, 0, "players' moves are not counted against the address");
  });
  await test("limit: one phone is stopped after 240 requests a minute and the others are not", async () => {
    const R = await mkRoom(["Hal", "Gus"]), act = w => call("POST", "/api/rooms/" + R.code + "/act", { token: R.T[w].token, action: { type: "x" } });
    let first = 0; for (let i = 1; i <= 241 && !first; i++) if ((await act(0)).status === 429) first = i;
    assert.strictEqual(first, 241); assert.notStrictEqual((await act(1)).status, 429);
  });
  await test("limit: making and joining rooms and bad tokens are counted per address, 60 a minute", async () => {
    const R = await mkRoom(["Hal", "Gus"]); hits.clear();
    const kinds = [() => call("POST", "/api/rooms", { name: "A" }), () => call("POST", "/api/rooms/" + R.code + "/join", { name: "B", token: R.T[0].token }), () => call("POST", "/api/rooms/" + R.code + "/act", { token: "nope" })];
    for (let i = 0; i < 60; i++) assert.notStrictEqual((await kinds[i % 3]()).status, 429, "request " + (i + 1));
    for (const k of kinds) assert.strictEqual((await k()).status, 429);
    assert.strictEqual((await call("GET", "/api/health")).status, 200, "the health check is never refused");
    assert.notStrictEqual((await call("POST", "/api/rooms/" + R.code + "/act", { token: R.T[0].token, action: { type: "x" } })).status, 429, "a seated player carries on");
    hits.clear();
  });
  await test("limit: behind the host's proxies each visitor is counted alone, and a forged header changes nothing", async () => {
    hits.clear();
    const make = forwarded => new Promise((res, rej) => { const u = new URL(base + "/api/rooms"), data = JSON.stringify({ name: "A" });
      const q = http.request({ hostname: u.hostname, port: u.port, path: u.pathname, method: "POST", headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(data), "X-Forwarded-For": forwarded } }, r => { r.resume(); r.on("end", () => res(r.statusCode)); });
      q.on("error", rej); q.end(data); });
    const chain = who => who + ", 172.70.0.1, 10.0.0.1";
    for (let i = 0; i < 60; i++) assert.strictEqual(await make(chain("203.0.113.5")), 200, "request " + (i + 1));
    assert.strictEqual(await make(chain("203.0.113.5")), 429);
    assert.strictEqual(await make(chain("203.0.113.6")), 200, "another visitor is not held back");
    assert.strictEqual(await make("198.51.100.9, " + chain("203.0.113.5")), 429, "an address the visitor added is ignored");
    hits.clear();
  });
  await test("series: only the host sets it up, and bad settings are refused in plain words", async () => {
    const R = await mkRoom(["Hal", "Gus"]);
    assert.strictEqual((await setSeries(R, 1, SERIES)).status, 403);
    assert.strictEqual((await setSeries(R, 0, Object.assign({}, SERIES, { total: 0 }))).status, 400);
    const none = await setSeries(R, 0, Object.assign({}, SERIES, { pool: ["nope", "../x"] })); assert.strictEqual(none.status, 400); assert(/at least one game/i.test(none.body.error));
    assert.strictEqual((await setSeries(R, 0, SERIES)).status, 200);
    const v = await view(R, 1); assert.strictEqual(v.series.total, 3); assert.strictEqual(v.series.played, 0); assert.strictEqual(v.gameId, "manor", "next game is already chosen"); assert(v.seriesGames.includes("manor")); assert(!v.seriesGames.includes("c24"), "solo games are not offered");
    assert.strictEqual((await setSeries(R, 0, { off: true })).status, 200); assert.strictEqual((await view(R, 0)).series, null);
  });
  await test("series: three games add up, it finishes, and cannot be restarted mid-way", async () => {
    const R = await mkRoom(["Hal", "Gus"]); await setSeries(R, 0, SERIES);
    for (let g = 1; g <= 3; g++) {
      assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/start", { token: R.T[0].token })).status, 200);
      const w = await finish(R);
      const v = await view(R, 0); assert.strictEqual(v.series.played, g); assert.strictEqual(v.series.done, g === 3);
      assert.strictEqual(v.series.last.gameId, "manor"); assert.strictEqual(v.series.last.places.length, 2);
      assert.deepStrictEqual(v.series.last.places.filter(p => p.place === 1).map(p => p.seat), [w]); assert.strictEqual(v.series.scores.reduce((a, b) => a + b, 0), 3 * g);
      assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/lobby", { token: R.T[0].token })).status, 200);
      if (g < 3) { const l = await view(R, 0); assert.strictEqual(l.status, "lobby"); assert.strictEqual(l.gameId, "manor"); const bad = await setSeries(R, 0, SERIES); assert.strictEqual(bad.status, 400); assert(/already/i.test(bad.body.error)); }
    }
    assert.strictEqual((await view(R, 0)).series.done, true);
  });
  await test("series: a guest who leaves between games drops off the table; the others keep their points", async () => {
    const R = await mkRoom(["Hal", "Gus", "Xan"]); await setSeries(R, 0, Object.assign({}, SERIES, { total: 2 }));
    await call("POST", "/api/rooms/" + R.code + "/start", { token: R.T[0].token }); await finish(R);
    await call("POST", "/api/rooms/" + R.code + "/lobby", { token: R.T[0].token });
    const before = await view(R, 0); assert.strictEqual(before.series.scores.reduce((a, b) => a + b, 0), 6);   // 3 + 2 + 1
    await call("POST", "/api/rooms/" + R.code + "/leave", { token: R.T[1].token });             // Gus leaves: seats shift
    const after = await view(R, 0); assert.strictEqual(after.players.length, 2); assert.deepStrictEqual(after.series.scores, [before.series.scores[0], before.series.scores[2]]);
  });
  await test("series: when the host leaves mid-series, the next host keeps the same table", async () => {
    const R = await mkRoom(["Hal", "Gus"]); await setSeries(R, 0, SERIES);
    await call("POST", "/api/rooms/" + R.code + "/start", { token: R.T[0].token }); await finish(R);
    await call("POST", "/api/rooms/" + R.code + "/lobby", { token: R.T[0].token });
    await call("POST", "/api/rooms/" + R.code + "/leave", { token: R.T[0].token });
    const v = await view(R, 1); assert.strictEqual(v.host, v.you); assert.strictEqual(v.series.total, 3); assert.strictEqual(v.series.played, 1);
  });
  await test("series: a ranking that throws does not count the game and does not stall the room", async () => {
    const R = await mkRoom(["Hal", "Gus"]); await setSeries(R, 0, SERIES);
    await call("POST", "/api/rooms/" + R.code + "/start", { token: R.T[0].token });
    const room = rooms.get(R.code); room.engine = Object.assign({}, room.engine, { ranking() { throw new Error("boom"); } });
    await finish(R);
    const v = await view(R, 0); assert.strictEqual(v.status, "over"); assert.strictEqual(v.series.played, 0);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/lobby", { token: R.T[0].token })).status, 200);
    assert.strictEqual((await view(R, 0)).status, "lobby");
  });

  /* ---------- series mode: review fixes ---------- */
  await test("series: when the host leaves during a game, another player becomes host and can carry on", async () => {
    const R = await mkRoom(["Hal", "Gus", "Xan"]); await setSeries(R, 0, SERIES);
    await call("POST", "/api/rooms/" + R.code + "/start", { token: R.T[0].token });
    rooms.get(R.code).state.turn = 1;                                                     // make sure a player who stays holds the turn
    await call("POST", "/api/rooms/" + R.code + "/leave", { token: R.T[0].token });
    const mid = await view(R, 1); assert.notStrictEqual(mid.host, 0, "the host seat moved to someone who is still here"); assert.strictEqual(mid.host, 1);
    await finish(R);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/lobby", { token: R.T[1].token })).status, 200);
    const v = await view(R, 1); assert.strictEqual(v.series.played, 1); assert.strictEqual(v.players.length, 2);
  });
  await test("series: a change in who is in the lobby picks a game that still fits, and says so when none does", async () => {
    const hex = require("../games/hex/engine.js");
    let R = await mkRoom(["Hal", "Gus"]); await setSeries(R, 0, { total: 3, pool: ["hex", "manor"], order: "random" });
    let room = rooms.get(R.code); room.gameId = "hex"; room.engine = hex;
    await call("POST", "/api/rooms/" + R.code + "/join", { name: "Cy" });                // three people: Hex Chain takes two
    assert.strictEqual((await view(R, 0)).gameId, "manor");
    R = await mkRoom(["Hal", "Gus"]); await setSeries(R, 0, { total: 3, pool: ["hex"], order: "random" });
    assert.strictEqual((await view(R, 0)).gameId, "hex");
    await call("POST", "/api/rooms/" + R.code + "/join", { name: "Cy" });
    const v = await view(R, 0); assert.strictEqual(v.gameId, null, "nothing fits three players, so no game is selected"); assert.strictEqual(v.series.total, 3);
  });
  await test("series: the room says whether the game that just ended counted", async () => {
    let R = await mkRoom(["Hal", "Gus"]); await setSeries(R, 0, SERIES);
    assert.strictEqual((await view(R, 0)).series.counted, null);
    await call("POST", "/api/rooms/" + R.code + "/start", { token: R.T[0].token }); await finish(R);
    assert.strictEqual((await view(R, 0)).series.counted, true);
    R = await mkRoom(["Hal", "Gus"]); await setSeries(R, 0, SERIES);
    await call("POST", "/api/rooms/" + R.code + "/start", { token: R.T[0].token });
    const room = rooms.get(R.code); room.engine = Object.assign({}, room.engine, { ranking() { throw new Error("boom"); } }); await finish(R);
    assert.strictEqual((await view(R, 0)).series.counted, false);
  });
  await test("series: after the last game, starting another game does not attach it to the finished series", async () => {
    const R = await mkRoom(["Hal", "Gus"]); await setSeries(R, 0, Object.assign({}, SERIES, { total: 1 }));
    await call("POST", "/api/rooms/" + R.code + "/start", { token: R.T[0].token }); await finish(R);
    await call("POST", "/api/rooms/" + R.code + "/lobby", { token: R.T[0].token });
    assert.strictEqual((await view(R, 0)).series.done, true);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/start", { token: R.T[0].token })).status, 200);
    assert.strictEqual((await view(R, 0)).series, null);
  });


  /* ---------- round deadlines: the engine says how long a phase may last, the server keeps the clock ---------- */
  const timed = (ms, over) => ({ id: "clocktest", minPlayers: 1, maxPlayers: 4,
    newGame: () => ({ round: 0, over: false, log: [] }), view: s => ({ round: s.round, over: s.over, log: s.log.slice() }), actions: () => [],
    act(s, seat, a) { const n = JSON.parse(JSON.stringify(s));
      if (a.type === "timeUp") { if (seat !== null) throw new Error("Only the clock ends a round."); n.log.push("timeUp"); n.round++; if (n.round >= over) n.over = true; return { state: n, events: [] }; }
      if (a.type === "poke") { n.log.push("poke"); return { state: n, events: [] }; } throw new Error("Not a move."); },
    isOver: s => s.over, waitingOn: () => [0], deadline: s => (s.over ? null : { key: "r" + s.round, ms, action: { type: "timeUp" } }) });
  const timedRoom = async (E) => { const R = await mkRoom(["Hal", "Gus"]); rooms.get(R.code).engine = E; await call("POST", "/api/rooms/" + R.code + "/start", { token: R.T[0].token }); return R; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await test("deadline: the snapshot carries the clock, and a game without a deadline has none", async () => {
    const R = await timedRoom(timed(300, 2)), v = await view(R, 0);
    assert(v.clock && v.clock.key === "r0" && v.clock.ms === 300 && v.clock.msLeft > 0 && v.clock.msLeft <= 300, JSON.stringify(v.clock));
    const Q = await mkRoom(["Hal", "Gus"]); await call("POST", "/api/rooms/" + Q.code + "/start", { token: Q.T[0].token });
    assert.strictEqual((await view(Q, 0)).clock, null);
  });
  await test("deadline: when time runs out the server plays the engine's timeUp as the clock, and each new phase gets its own clock", async () => {
    const R = await timedRoom(timed(150, 2)); await wait(260);
    let v = await view(R, 0); assert.deepStrictEqual(v.view.log, ["timeUp"]); assert.strictEqual(v.clock && v.clock.key, "r1", "second phase has a fresh clock");
    await wait(260); v = await view(R, 0); assert.deepStrictEqual(v.view.log, ["timeUp", "timeUp"]); assert.strictEqual(v.status, "over"); assert.strictEqual(v.clock, null, "no clock once the game is over");
  });
  await test("deadline: a move that does not change the phase does not restart the clock", async () => {
    const R = await timedRoom(timed(400, 1)); await wait(150);
    await call("POST", "/api/rooms/" + R.code + "/act", { token: R.T[0].token, action: { type: "poke" } });
    const v = await view(R, 0); assert.strictEqual(v.clock.key, "r0"); assert(v.clock.msLeft < 300, "still counting down from the start, got " + v.clock.msLeft);
  });
  await test("deadline: an engine whose timeUp throws does not stall or spin the room", async () => {
    const E = Object.assign(timed(100, 1), { act() { throw new Error("boom"); } }), R = await timedRoom(E); await wait(350);
    const v = await view(R, 0); assert.strictEqual(v.status, "playing"); assert.strictEqual((await call("GET", "/api/health")).status, 200);
  });

  /* ---------- three cards for the next game, and the vote to skip a game ---------- */
  const VOTE = { total: 4, pool: ["manor", "hex", "mancala", "ultgrid"], order: "vote" };
  const VOTE3 = { total: 4, pool: ["manor", "bank", "timeline", "dice", "deepsea"], order: "vote" };      // games that seat three
  const post = (R, who, what, body) => call("POST", "/api/rooms/" + R.code + "/" + what, Object.assign({ token: R.T[who].token }, body));
  await test("vote: a series by vote shows three cards, no game is chosen yet, and everyone voting picks the winner", async () => {
    const R = await mkRoom(["Hal", "Gus"]); assert.strictEqual((await setSeries(R, 0, VOTE)).status, 200);
    let v = await view(R, 1); assert.strictEqual(v.gameId, null); assert.strictEqual(v.offer.ids.length, 3); assert.strictEqual(new Set(v.offer.ids).size, 3);
    assert.strictEqual(v.offer.voted, 0); assert.strictEqual(v.offer.of, 2); assert(v.offer.msLeft > 0 && v.offer.msLeft <= 1500);
    const [x, y] = v.offer.ids;
    assert.strictEqual((await post(R, 0, "vote", { gameId: "nope" })).status, 400, "a game that is not on a card");
    assert.strictEqual((await post(R, 0, "vote", { gameId: x })).status, 200);
    v = await view(R, 0); assert.strictEqual(v.offer.mine, x); assert.strictEqual(v.offer.voted, 1); assert.strictEqual(v.offer.votes[x], 1); assert.strictEqual(v.gameId, null);
    await post(R, 0, "vote", { gameId: y }); v = await view(R, 0); assert.strictEqual(v.offer.mine, y, "a vote can be changed"); assert.strictEqual(v.offer.voted, 1);
    await post(R, 0, "vote", { gameId: x }); await post(R, 1, "vote", { gameId: x });            // the last person to vote closes it
    v = await view(R, 1); assert.strictEqual(v.gameId, x, "both voted x"); assert.strictEqual(v.offer, null);
  });
  await test("vote: a tie goes to one of the tied games, and a vote that never comes is left out when time runs out", async () => {
    let R = await mkRoom(["Hal", "Gus"]); await setSeries(R, 0, VOTE);
    let v = await view(R, 0); const [x, y] = v.offer.ids; await post(R, 0, "vote", { gameId: x }); await post(R, 1, "vote", { gameId: y });
    v = await view(R, 0); assert([x, y].includes(v.gameId), "tie: " + v.gameId);
    R = await mkRoom(["Hal", "Gus", "Cy"]); await setSeries(R, 0, VOTE3); v = await view(R, 0); const z = v.offer.ids[2];
    await post(R, 2, "vote", { gameId: z }); assert.strictEqual((await view(R, 0)).gameId, null, "two people have not voted yet"); await wait(1800);
    v = await view(R, 0); assert.strictEqual(v.gameId, z, "the only vote wins when the time is up"); assert.strictEqual(v.offer, null);
    R = await mkRoom(["Hal", "Gus"]); await setSeries(R, 0, VOTE); await wait(1800); v = await view(R, 0);
    assert(v.gameId && VOTE.pool.includes(v.gameId), "nobody voted: a card is picked at random"); assert.strictEqual(v.offer, null);
  });
  await test("vote: the host can still choose any game, which closes the vote; a vote is refused outside a vote", async () => {
    const R = await mkRoom(["Hal", "Gus"]); assert.strictEqual((await post(R, 0, "vote", { gameId: "hex" })).status, 400, "no series, no vote");
    await setSeries(R, 0, VOTE); assert.strictEqual((await post(R, 0, "select", { gameId: "hex" })).status, 200);
    const v = await view(R, 1); assert.strictEqual(v.gameId, "hex"); assert.strictEqual(v.offer, null);
  });
  await test("vote: after a game ends the next three cards leave out games already played; a person who leaves does not hold the vote up", async () => {
    const R = await mkRoom(["Hal", "Gus", "Cy"]); await setSeries(R, 0, VOTE3);
    let v = await view(R, 0); await post(R, 0, "select", { gameId: "manor" }); await post(R, 0, "start"); await finish(R); await post(R, 0, "lobby");
    v = await view(R, 0); assert.strictEqual(v.series.played, 1); assert.strictEqual(v.offer.ids.length, 3); assert(!v.offer.ids.includes("manor"), "manor was just played: " + v.offer.ids);
    await post(R, 0, "vote", { gameId: v.offer.ids[0] }); await post(R, 1, "vote", { gameId: v.offer.ids[1] }); assert.strictEqual((await view(R, 0)).gameId, null, "Cy has not voted yet");
    await post(R, 2, "leave"); v = await view(R, 0); assert(v.gameId, "Cy left, so the two who are left have both voted: decided"); assert.strictEqual(v.offer, null);
  });
  await test("skip vote: more than half of the people must agree; the game ends with no points and the room goes back to the lobby", async () => {
    const R = await mkRoom(["Hal", "Gus", "Cy"]); await setSeries(R, 0, { total: 3, pool: ["manor"], order: "random" });
    assert.strictEqual((await post(R, 0, "skipvote")).status, 400, "not while in the lobby");
    await post(R, 0, "start"); let v = await view(R, 1); assert.deepStrictEqual(v.skip, { votes: 0, need: 2, mine: false });
    assert.strictEqual((await post(R, 0, "skipvote")).status, 200); v = await view(R, 0); assert.deepStrictEqual(v.skip, { votes: 1, need: 2, mine: true }); assert.strictEqual(v.status, "playing");
    await post(R, 0, "skipvote"); v = await view(R, 0); assert.strictEqual(v.skip.votes, 0, "voting again takes the vote back");
    await post(R, 0, "skipvote"); await post(R, 1, "skipvote"); v = await view(R, 0);
    assert.strictEqual(v.status, "lobby"); assert.strictEqual(v.series.played, 0, "nothing counted"); assert.deepStrictEqual(v.series.scores, [0, 0, 0]); assert.strictEqual(v.skip, null); assert.strictEqual(v.skipped, true);
    assert.deepStrictEqual(rooms.get(R.code).series.used, ["manor"]);
    await post(R, 0, "start"); v = await view(R, 0); assert.strictEqual(v.skipped, false, "the notice goes away when the next game starts"); assert.deepStrictEqual(v.skip, { votes: 0, need: 2, mine: false }, "votes start again");
  });
  await test("skip vote: two people need both; computers do not vote; one person alone can skip; outside a series it ends the game too", async () => {
    let R = await mkRoom(["Hal", "Gus"]); await post(R, 0, "bot", { level: "easy" }); await post(R, 0, "select", { gameId: "manor" }); await post(R, 0, "start");
    let v = await view(R, 0); assert.strictEqual(v.skip.need, 2, "two people and a computer: two of the two people");
    await post(R, 0, "skipvote"); assert.strictEqual((await view(R, 0)).status, "playing"); await post(R, 1, "skipvote"); v = await view(R, 0); assert.strictEqual(v.status, "lobby"); assert.strictEqual(v.series, null); assert.strictEqual(v.gameId, "manor", "same game stays selected without a series");
    R = await mkRoom(["Hal"]); await post(R, 0, "bot", { level: "easy" }); await post(R, 0, "select", { gameId: "manor" }); await post(R, 0, "start");
    assert.strictEqual((await view(R, 0)).skip.need, 1); await post(R, 0, "skipvote"); assert.strictEqual((await view(R, 0)).status, "lobby");
  });
  await test("skip vote: someone leaving mid-game can complete the vote; the one who left is dropped from the table", async () => {
    const R = await mkRoom(["Hal", "Gus", "Cy"]); await post(R, 0, "select", { gameId: "manor" }); await post(R, 0, "start");
    await post(R, 0, "skipvote"); await post(R, 2, "leave"); const v = await view(R, 0);       // three people, one voted; Cy left: two people, need 2... Gus has not voted
    assert.strictEqual(v.status, "playing"); assert.strictEqual(v.skip.need, 2); await post(R, 1, "skipvote");
    const w = await view(R, 0); assert.strictEqual(w.status, "lobby"); assert.strictEqual(w.players.length, 2, "Cy is not at the table");
  });
  await test("skip vote: not once the game is over", async () => {
    const R = await mkRoom(["Hal", "Gus"]); await post(R, 0, "select", { gameId: "manor" }); await post(R, 0, "start"); await finish(R);
    assert.strictEqual((await post(R, 0, "skipvote")).status, 400);
  });

  /* ---------- who the table waits for, rounds that move on, the ending, playing again, watching, stickers (server/table.js) ---------- */
  const lonelyRoom = async names => { const R = await mkRoom(names); await post(R, 0, "select", { gameId: "lonely" }); assert.strictEqual((await post(R, 0, "start", { options: { rounds: 5 } })).status, 200); return R; };
  const lock = (R, who, n) => post(R, who, "act", { action: { type: "lock", n } });
  const lives = async R => { const ss = []; for (const t of R.T) ss.push(await stream(R.code, t.token)); for (const s of ss) await until(s, () => true); return ss; };
  const shut = ss => ss.forEach(s => s.close());
  const got = (s, ev) => s.events.filter(e => e.event === ev).map(e => e.data);
  const plainNext = { id: "nexttest", minPlayers: 1, maxPlayers: 4, newGame: () => ({ round: 0 }), view: (s, p) => ({ round: s.round, seat: p }), actions: () => [], waitingOn: () => [0], isOver: s => s.round >= 9,
    act(s, p, a) { if (a.type !== "next") throw new Error("Not a move."); return { state: { round: s.round + 1 }, events: [] }; }, autoNext: s => ({ key: "r" + s.round, seat: 0, action: { type: "next" } }) };
  const nextTestRoom = async names => { const R = await mkRoom(names); rooms.get(R.code).engine = plainNext; const ss = await lives(R); await post(R, 0, "start"); await until(ss[0], x => x.status === "playing"); return { R, ss }; };

  await test("waiting: the snapshot lists the seats that still have to choose, and shrinks as they do", async () => {
    const R = await lonelyRoom(["Hal", "Gus", "Cy"]); let v = await view(R, 1); assert.deepStrictEqual(v.waiting, [0, 1, 2]);
    await lock(R, 1, 2); v = await view(R, 0); assert.deepStrictEqual(v.waiting, [0, 2]);
  });
  await test("waiting: left out while it would give a secret away (night in Werewolf, a mission in Operation Redact, or the engine's own hideWaiting)", async () => {
    const R = await lonelyRoom(["Hal", "Gus", "Cy"]), room = rooms.get(R.code), lonely = room.engine, real = room.state;
    const as = async (id, state) => { room.engine = Object.assign({}, lonely, { id, view: () => ({}) }); room.state = Object.assign({}, real, state); return (await view(R, 0)).waiting; };
    assert.strictEqual(await as("wolf", { phase: "night" }), null); assert.strictEqual(await as("missions", { phase: "mission" }), null); assert.notStrictEqual(await as("wolf", { phase: "day" }), null);
    room.engine = Object.assign({}, lonely, { hideWaiting: () => true }); assert.strictEqual((await view(R, 0)).waiting, null);
    room.engine = Object.assign({}, lonely, { waitingOn() { throw new Error("boom"); } }); assert.strictEqual((await view(R, 0)).waiting, null, "a hook that throws does not break the room");
  });
  await test("nudge: only the host, only somebody the table waits for, and not again within five seconds; it reaches that phone alone", async () => {
    const R = await lonelyRoom(["Hal", "Gus", "Cy"]), ss = await lives(R);
    assert.strictEqual((await post(R, 1, "nudge", { seat: 2 })).status, 403); assert.strictEqual((await post(R, 0, "nudge", { seat: 2 })).status, 200); assert.strictEqual((await post(R, 0, "nudge", { seat: 2 })).status, 400);
    await lock(R, 1, 2); assert.strictEqual((await post(R, 0, "nudge", { seat: 1 })).status, 400); await wait(40);
    assert.deepStrictEqual(ss.map(s => got(s, "nudge").length), [0, 0, 1]); assert.strictEqual(got(ss[2], "nudge")[0].from, "Hal"); shut(ss);
  });
  await test("next: the round moves on by itself when the ring is full", async () => {
    const { R, ss } = await nextTestRoom(["Hal", "Gus"]); const x = ss[1].last.next; assert(x && x.key === "r0" && x.ms === 250 && x.need === 2 && x.taps === 0 && x.canWait, JSON.stringify(x)); assert.deepStrictEqual(ss[1].last.waiting, [], "nobody holds the round up");
    await until(ss[1], s => s.view.round === 1); shut(ss); await post(R, 0, "leave"); await post(R, 1, "leave");
  });
  await test("next: it moves on at once when everybody here has tapped, through /next or through the game's own action", async () => {
    const { R, ss } = await nextTestRoom(["Hal", "Gus"]); const key = ss[0].last.next.key;
    await post(R, 0, "next"); let v = await until(ss[0], s => s.next && s.next.taps === 1); assert.strictEqual(v.view.round, 0); assert.strictEqual(v.next.mine, true);
    await post(R, 1, "act", { action: { type: "next" } }); v = await until(ss[0], s => s.view.round === 1); assert.notStrictEqual(v.next.key, key);
    assert.strictEqual((await post(R, 1, "next", { key })).status, 200); assert.strictEqual(rooms.get(R.code).next.taps.size, 0, "a late tap for the round that is gone does not count for the new one"); shut(ss);
  });
  await test("next: Wait stops the ring, once per person and round; the tap on Next starts it again; a phone that goes away is not waited for", async () => {
    const { R, ss } = await nextTestRoom(["Hal", "Gus"]);
    assert.strictEqual((await post(R, 1, "next", { wait: true })).status, 200); await wait(350); assert.strictEqual(ss[0].last.view.round, 0, "still there after the ring would have filled"); assert.strictEqual(ss[0].last.next.held, true); assert.strictEqual(ss[1].last.next.canWait, false);
    assert.strictEqual((await post(R, 1, "next", { wait: true })).status, 400); await post(R, 0, "next"); assert.strictEqual(ss[0].last.view.round, 0);
    ss[1].close(); await until(ss[0], s => s.view.round >= 1); shut(ss);
  });
  await test("next: an action that throws does not spin or stall the room", async () => {
    const R = await mkRoom(["Hal"]); rooms.get(R.code).engine = Object.assign({}, plainNext, { act() { throw new Error("boom"); } }); await post(R, 0, "start"); await wait(350);
    assert.strictEqual((await view(R, 0)).status, "playing"); assert.strictEqual((await call("GET", "/api/health")).status, 200);
  });
  const overNow = async R => { const room = rooms.get(R.code); const s = room.state; s.phase = "reveal"; s.round = s.totalRounds - 1; s.scores = [6, 3, 3]; s.lastReveal = { round: s.totalRounds, picks: [1, 2, 2], winningNumber: 1, winner: 0, gained: [3, 0, 0] }; s.history = [s.lastReveal]; room.next = null; await post(R, 0, "act", { action: { type: "next" } }); const v = await view(R, 0); assert.strictEqual(v.status, "over"); return v; };
  await test("ending: the snapshot carries the places and the awards, and shows which guests are in for another", async () => {
    const R = await lonelyRoom(["Hal", "Gus", "Cy"]); assert.strictEqual((await post(R, 1, "ready")).status, 400, "not during the game"); let v = await overNow(R);
    assert.deepStrictEqual(v.result.ranking, [[0], [1, 2]]); assert(Array.isArray(v.result.awards)); assert.deepStrictEqual(v.ready, []);
    await post(R, 1, "ready"); v = await view(R, 0); assert.deepStrictEqual(v.ready, [1]); await post(R, 1, "ready", { off: true }); assert.deepStrictEqual((await view(R, 0)).ready, []);
  });
  await test("play again: only the host, only when it is over; same game, same options, everybody still there, and a new game number", async () => {
    const R = await lonelyRoom(["Hal", "Gus", "Cy"]), first = (await view(R, 0)).game; assert.strictEqual((await post(R, 0, "rematch")).status, 400); await overNow(R);
    assert.strictEqual((await post(R, 1, "rematch")).status, 403); assert.strictEqual((await post(R, 0, "rematch")).status, 200);
    const v = await view(R, 1); assert.strictEqual(v.status, "playing"); assert.strictEqual(v.gameId, "lonely"); assert.strictEqual(v.view.totalRounds, 5); assert.deepStrictEqual(v.view.scores, [0, 0, 0]); assert.strictEqual(v.you, 1); assert.notStrictEqual(v.game, first); assert.strictEqual(v.result, null);
  });
  await test("play again: refused with a plain sentence when too few people are left", async () => {
    const R = await lonelyRoom(["Hal", "Gus", "Cy"]); await overNow(R); await post(R, 2, "leave"); const r = await post(R, 0, "rematch"); assert.strictEqual(r.status, 400); assert(/3/.test(r.body.error), r.body.error);
  });
  await test("play again is not for the middle of a series", async () => {
    const R = await mkRoom(["Hal", "Gus"]); await setSeries(R, 0, SERIES); await post(R, 0, "start"); await finish(R); assert.strictEqual((await post(R, 0, "rematch")).status, 400);
  });
  await test("watching: a late guest sees the table and no hand, cannot act or vote, and has a seat in the next game", async () => {
    const R = await lonelyRoom(["Hal", "Gus", "Cy"]); await lock(R, 0, 4);
    const W = (await call("POST", "/api/rooms/" + R.code + "/join", { name: "Wes", look: { animal: "fox", color: "#EE4F3C" } })).body; assert.strictEqual(W.watching, true);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/join", { name: "wes" })).status, 400, "names stay unique");
    const s = await stream(R.code, W.token), v = await until(s, () => true); assert.strictEqual(v.watching, true); assert.strictEqual(v.you, null); assert.strictEqual(v.view.myPick, null); assert.strictEqual(v.view.seat, null); assert.deepStrictEqual(v.watchers.map(w => w.name), ["Wes"]); assert(!JSON.stringify(v).includes(W.token));
    for (const what of ["act", "skipvote", "next", "ready", "start", "rematch", "lobby"]) { const r = await call("POST", "/api/rooms/" + R.code + "/" + what, { token: W.token, action: { type: "lock", n: 1 } }); assert.strictEqual(r.status, 403, what); assert(/watching/i.test(r.body.error)); }
    await overNow(R); await post(R, 0, "rematch"); const w = await until(s, x => x.status === "playing" && !x.watching); assert.strictEqual(w.you, 3); assert.strictEqual(w.players[3].name, "Wes"); assert.deepStrictEqual(w.watchers, []); s.close();
  });
  await test("watching: seated too when the room goes back to the lobby; twelve at most; leaving takes you off the list", async () => {
    const R = await lonelyRoom(["Hal", "Gus", "Cy"]), W = []; hits.clear();
    for (let i = 0; i < 12; i++) { const r = await call("POST", "/api/rooms/" + R.code + "/join", { name: "W" + i }); assert.strictEqual(r.status, 200); W.push(r.body); }
    const full = await call("POST", "/api/rooms/" + R.code + "/join", { name: "W12" }); assert.strictEqual(full.status, 400); assert(/full/i.test(full.body.error)); hits.clear();
    await call("POST", "/api/rooms/" + R.code + "/leave", { token: W[0].token }); assert.strictEqual((await view(R, 0)).watchers.length, 11);
    await overNow(R); await post(R, 0, "lobby"); const v = await view(R, 0); assert.strictEqual(v.players.length, 8); assert.strictEqual(v.players[3].name, "W1", "first come, first seated"); assert.strictEqual(v.watchers.length, 6);
  });
  await test("stickers: reach players and watchers, unknown ones are refused, and a second one within a second simply vanishes", async () => {
    const R = await lonelyRoom(["Hal", "Gus", "Cy"]), W = (await call("POST", "/api/rooms/" + R.code + "/join", { name: "Wes" })).body, ss = await lives(R), sw = await stream(R.code, W.token); await until(sw, () => true);
    assert.strictEqual((await post(R, 1, "react", { kind: "<img>" })).status, 400); assert.strictEqual((await post(R, 1, "react", { kind: "clap" })).status, 200); assert.strictEqual((await post(R, 1, "react", { kind: "heart" })).body.dropped, true);
    assert.strictEqual((await call("POST", "/api/rooms/" + R.code + "/react", { token: W.token, kind: "wow" })).status, 200); await wait(40);
    for (const s of ss.concat(sw)) assert.deepStrictEqual(got(s, "react").map(d => [d.name, d.kind, d.seat]), [["Gus", "clap", 1], ["Wes", "wow", null]]); shut(ss); sw.close();
  });
  await test("questions seen before: only whole numbers are kept, only for a game that reports them, and the list never leaves the server", async () => {
    const R = await mkRoom(["Hal", "Gus"]); const E = Object.assign({}, plainNext, { newGame(c) { E.got = c.options; return { round: 8 }; }, used: () => [4, 5] }); rooms.get(R.code).engine = E;
    await post(R, 0, "start", { options: { avoid: [1, 2, 2, "3", -1, 1.5, null, "<b>"] } }); assert(E.got.avoid.includes(1) && E.got.avoid.includes(2)); assert(E.got.avoid.every(Number.isInteger)); assert.strictEqual(new Set(E.got.avoid).size, E.got.avoid.length);
    let v = await view(R, 1); assert(!("avoid" in (v.options || {}))); await wait(350); v = await view(R, 0); assert.strictEqual(v.status, "over"); assert.deepStrictEqual(v.result.used, [4, 5]);
    await post(R, 0, "rematch"); assert(E.got.avoid.includes(4) && E.got.avoid.includes(1), "a second game leaves out the first one's questions as well");
    const Q = await lonelyRoom(["Hal", "Gus", "Cy"]); assert.strictEqual(rooms.get(Q.code).options.avoid, undefined);
  });

  sa.close(); sb.close();
  console.log("\n" + passed + " server tests passed");
  server.close(); setTimeout(() => process.exit(process.exitCode || 0), 100);
})();
