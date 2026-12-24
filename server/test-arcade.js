"use strict";
/* Real-time race layer tests: node server/test-arcade.js
   Real HTTP against the real server, with a real glowpath race (short ones: 5 to 40 seconds) and computer players. A "phone" here is a small
   client that plays a run locally with sim.js and reports it the way games/glowpath/index.html does: batched ticks with the input log. */
process.env.BOT_DELAY_MS = "0";
process.env.ARCADE_COUNTDOWN_MS = "400"; process.env.ARCADE_GRACE_MS = "1500"; process.env.ARCADE_TICK_MS = "250";
const http = require("http"), assert = require("assert");
const { server, rooms, hits } = require("./server.js");
const Sim = require("../games/glowpath/sim.js");
let base, passed = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const test = async (name, fn) => { const t0 = Date.now(); try { await fn(); passed++; console.log("ok  " + name + "  (" + ((Date.now() - t0) / 1000).toFixed(1) + " s)"); } catch (e) { console.error("FAIL " + name + "\n" + (e.stack || e)); process.exitCode = 1; } };

function call(method, path, body) {
  return new Promise((resolve, reject) => {
    const u = new URL(base + path), data = body ? JSON.stringify(body) : null;
    const req = http.request({ hostname: u.hostname, port: u.port, path: u.pathname + u.search, method, headers: data ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(data) } : {} }, res => {
      let s = ""; res.on("data", c => s += c); res.on("end", () => { let j = null; try { j = JSON.parse(s); } catch (e) {} resolve({ status: res.statusCode, body: j }); });
    });
    req.on("error", reject); if (data) req.write(data); req.end();
  });
}
function stream(code, tok) {
  const out = { last: null, res: null };
  return new Promise((resolve, reject) => {
    const u = new URL(base + "/api/rooms/" + code + "/stream?token=" + tok);
    const req = http.get({ hostname: u.hostname, port: u.port, path: u.pathname + u.search }, res => {
      out.res = res; let buf = ""; res.setEncoding("utf8");
      res.on("data", c => { buf += c; let i; while ((i = buf.indexOf("\n\n")) >= 0) { const chunk = buf.slice(0, i); buf = buf.slice(i + 2); const ev = /event: (.*)/.exec(chunk), d = /data: (.*)/.exec(chunk); if (ev && d && ev[1] === "state") out.last = JSON.parse(d[1]); } });
      resolve(out);
    });
    req.on("error", reject); out.close = () => req.destroy();
  });
}
const until = async (s, fn, ms = 4000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (s.last && fn(s.last)) return s.last; await sleep(10); } throw new Error("timeout waiting for state; last status " + (s.last && s.last.status) + " phase " + (s.last && s.last.view && s.last.view.phase)); };
const arcade = (code, tok, body) => call("POST", "/api/rooms/" + code + "/arcade?token=" + tok, body);

/* A room with `humans` people and the given computer levels, started with a race of `length` seconds. Returns once the race is running. */
async function race(humans, bots, length) {
  const host = (await call("POST", "/api/rooms", { name: "Ann" })).body, code = host.code, who = [host];
  for (let i = 1; i < humans; i++) who.push((await call("POST", "/api/rooms/" + code + "/join", { name: "Bo" + i })).body);
  assert.strictEqual((await call("POST", "/api/rooms/" + code + "/select", { token: host.token, gameId: "glowpath" })).status, 200);
  for (const lv of bots) assert.strictEqual((await call("POST", "/api/rooms/" + code + "/bot", { token: host.token, level: lv })).status, 200);
  const streams = []; for (const w of who) streams.push(await stream(code, w.token));
  const st = await call("POST", "/api/rooms/" + code + "/start", { token: host.token, options: { length } }); assert.strictEqual(st.status, 200, JSON.stringify(st.body));
  return { code, who, streams, host, t0: Date.now() };
}
const ready = async (r, i) => { await until(r.streams[i], s => s.view && s.view.phase === "ready"); assert.strictEqual((await call("POST", "/api/rooms/" + r.code + "/act", { token: r.who[i].token, action: { type: "ready" } })).status, 200); };
const running = (r, i) => until(r.streams[i], s => s.view && s.view.phase === "running" && s.arcade && s.arcade.startAt);

/* a phone that plays `plan` (a precomputed run: { log, end frame }) against the real clock, ticking every 500 ms; stops after the final frame is reported */
async function runPhone(r, i, plan, opts) {
  opts = opts || {}; const snap = await running(r, i), startAt = snap.arcade.startAt, frames = snap.view.frames; let acked = 0, last = null, replies = [];
  const end = Math.min(frames, plan.end);
  while (acked < end) {
    const elapsed = Math.floor((Date.now() - startAt) * Sim.FPS / 1000);
    const upTo = opts.ahead ? frames : Math.min(end, Math.max(0, elapsed));
    if (upTo > acked || opts.ahead) {
      const res = await arcade(r.code, r.who[i].token, { sync: true, tick: { from: acked, upTo, log: plan.log.filter(e => e[0] >= acked && e[0] < upTo) } });
      assert.strictEqual(res.status, 200, JSON.stringify(res.body)); last = res.body; replies.push(res.body);
      assert(res.body.ok, res.body.error); acked = res.body.acked;
      if (opts.once) break;
    }
    await sleep(500);
  }
  return { last, replies };
}
const honest = (seed, frames, level) => { const r = Sim.botRun(Sim.makeCourse(seed), level, Sim.mulberry32(seed + 5), frames); return { log: r.log, end: r.run.f, run: r.run }; };
const suicide = (seed, frames) => {
  const c = Sim.makeCourse(seed), r = Sim.startRun(frames), log = [];
  while (!r.end) { let code = 0; const nx = c.items.find(i => i.k === "pillar" && i.b > r.z + 0.5); if (nx && nx.a - r.z < 9) code = nx.lane < r.lane ? 1 : nx.lane > r.lane ? 2 : 0; if (code) log.push([r.f, code]); Sim.step(r, c, code); }
  return { log, end: r.f, run: r };
};
const validPartition = (g, n) => { const flat = g.flat().sort(); return flat.length === n && flat.every((x, i) => x === i); };

(async () => {
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  base = "http://127.0.0.1:" + server.address().port;

  await test("glowpath is served as a race game, and the snapshot has no race clock before the race", async () => {
    assert((await call("GET", "/api/health")).body.games.includes("glowpath"));
    const host = (await call("POST", "/api/rooms", { name: "Ann" })).body; await call("POST", "/api/rooms/" + host.code + "/select", { token: host.token, gameId: "glowpath" });
    const s = await stream(host.code, host.token); await until(s, x => x.gameId === "glowpath"); assert.strictEqual(s.last.arcade, undefined); s.close();
  });

  await test("a race call has its own budget per phone and does not use up the address's 120 requests a minute", async () => {
    const r = await race(1, ["easy"], 5); await ready(r, 0); await running(r, 0);
    const ip = [...hits.keys()][0], before = hits.get(ip).length;
    let ok = 0, slow = 0; for (let i = 0; i < 45; i++) { const x = await arcade(r.code, r.who[0].token, { sync: true }); if (x.status === 200) ok++; else if (x.status === 429) slow++; }
    assert(ok >= 30 && ok <= 34, "a burst of 30 plus a little refill, got " + ok); assert(slow >= 11, "the rest are asked to slow down");
    assert.strictEqual(hits.get(ip).length, before, "none of the 45 requests counted against the address");
    assert.strictEqual((await call("GET", "/api/health")).status, 200, "the same address can still use the rest of the API");
    const x = await arcade(r.code, "wrong-token", { sync: true }); assert.strictEqual(x.status, 403); assert.strictEqual(hits.get(ip).length, before + 1, "an unknown token is an ordinary request and is counted");
    r.streams.forEach(s => s.close());
    // another phone in the same room is not affected by this phone using up its budget
    const r2 = await race(2, [], 5); await ready(r2, 0); await ready(r2, 1); await running(r2, 0);
    for (let i = 0; i < 40; i++) await arcade(r2.code, r2.who[0].token, { sync: true });
    assert.strictEqual((await arcade(r2.code, r2.who[1].token, { sync: true })).status, 200, "the other phone has its own bucket");
    r2.streams.forEach(s => s.close());
  });

  const scenarios = [];

  scenarios.push(test("race: one person and two computers; the server replays the phone's moves and ranks all three", async () => {
    const r = await race(1, ["medium", "hard"], 6); await ready(r, 0);
    const snap = await running(r, 0), plan = honest(snap.view.seed, 360, "hard"), local = Sim.startRun(360); Sim.advance(local, Sim.makeCourse(snap.view.seed), plan.log, 360);
    assert(snap.arcade.startAt > snap.arcade.now - 1 && snap.arcade.startAt - snap.arcade.now <= 400, "startAt is set a countdown ahead of the server clock");
    const { replies } = await runPhone(r, 0, plan);
    const mid = replies.find(x => x.runners.some((q, k) => k > 0 && q.f > 30)); assert(mid, "the computers' progress shows on the strip while the race runs");
    assert(replies.every((x, i) => i === 0 || x.acked >= replies[i - 1].acked), "acked never goes backwards");
    const fin = await until(r.streams[0], s => s.status === "over", 5000), v = fin.view;
    assert.strictEqual(v.phase, "over"); assert(validPartition(v.ranking, 3), JSON.stringify(v.ranking));
    assert.strictEqual(v.scores[0], Sim.score(local), "the server's score for the phone is the replay of its moves");
    assert.strictEqual(v.runners[0].done && v.runners[1].done && v.runners[2].done, true);
    assert(Date.now() - r.t0 < 400 + 6000 + 2500, "the race ended with the last report, not at the grace deadline");
    r.streams.forEach(s => s.close());
  }));

  scenarios.push(test("a phone cannot be ahead of the race clock, and cannot send a score", async () => {
    const r = await race(1, [], 20); await ready(r, 0); const snap = await running(r, 0);
    await sleep(snap.arcade.startAt - Date.now() + 500);                                    // 0.5 s into the race
    const x = (await arcade(r.code, r.who[0].token, { tick: { from: 0, upTo: 1200, log: [] }, score: 99999 })).body;
    assert(x.acked <= 30 + 45 + 12, "acked " + x.acked + " is no more than the clock plus the slack");
    const early = (await arcade(r.code, r.who[0].token, { tick: { from: x.acked + 500, upTo: 1200, log: [] } })).body;
    assert.strictEqual(early.ok, false); assert(/did not arrive/.test(early.error), early.error); assert.strictEqual(early.acked, x.acked, "the reply says where to resend from");
    r.streams.forEach(s => s.close());
  }));

  scenarios.push(test("a phone that dropped keeps its last verified progress: the race ends at the clock plus a grace period and it is marked dnf", async () => {
    const r = await race(2, [], 5); await ready(r, 0); await ready(r, 1); const snap = await running(r, 0);
    const plan = honest(snap.view.seed, 300, "hard"); await runPhone(r, 0, plan);          // the second phone never reports anything
    await sleep(100); assert.strictEqual(r.streams[0].last.status, "playing", "still waiting for the other person");
    const fin = await until(r.streams[0], s => s.status === "over", 5000), v = fin.view;
    assert(Date.now() - r.t0 >= 400 + 5000 + 1400, "it waited out the grace period"); assert(Date.now() - r.t0 < 400 + 5000 + 1500 + 1500, "and no longer");
    assert.strictEqual(v.runners[1].dnf, true); assert.strictEqual(v.runners[0].dnf, false); assert.deepStrictEqual(v.ranking[0], [0]);
    r.streams.forEach(s => s.close());
  }));

  scenarios.push(test("when the only person still racing is out, the computers are finished at once and the race ends (a player who left is not waited for)", async () => {
    const r = await race(2, ["hard"], 40); await ready(r, 0); await ready(r, 1); const snap = await running(r, 0);
    await call("POST", "/api/rooms/" + r.code + "/leave", { token: r.who[1].token });
    const plan = suicide(snap.view.seed, 2400); assert(plan.end > 300 && plan.end < 1500, "the suicidal run ends early: frame " + plan.end);
    await runPhone(r, 0, plan);
    const fin = await until(r.streams[0], s => s.status === "over", 9000), v = fin.view, took = Date.now() - r.t0;
    assert(took < 400 + 1000 * (plan.end / 60) + 9000 && took < 20000, "the race ended soon after the phone's last report, not at 40 s: " + took);
    assert(v.runners[2].f > (took / 1000) * 60 + 100, "the computer was finished ahead of the clock (it ran " + v.runners[2].f + " frames in " + (took / 1000).toFixed(1) + " s)");
    assert.strictEqual(v.runners[1].dnf, true, "the player who left is a dnf"); assert(validPartition(v.ranking, 3));
    r.streams.forEach(s => s.close());
  }));

  scenarios.push(test("a player who leaves after everyone else has finished is not waited for: the room's sweep ends the race within a few seconds", async () => {
    const r = await race(2, [], 40); await ready(r, 0); await ready(r, 1); const snap = await running(r, 0);
    const plan = suicide(snap.view.seed, 2400); await runPhone(r, 0, plan);
    await until(r.streams[0], s => s.view.runners[0].done, 4000); assert.strictEqual(r.streams[0].last.status, "playing", "still waiting for the second phone");
    const t = Date.now(); await call("POST", "/api/rooms/" + r.code + "/leave", { token: r.who[1].token });
    const fin = await until(r.streams[0], s => s.status === "over", 9000); assert(Date.now() - t < 7000, "ended " + (Date.now() - t) + " ms after the leave");
    assert.strictEqual(fin.view.runners[1].dnf, true); r.streams.forEach(s => s.close());
  }));

  await Promise.all(scenarios);

  await test("series: three race games in a row with computers; places become points, a no-show finishes last, totals add up", async () => {
    const host = (await call("POST", "/api/rooms", { name: "Ann" })).body, code = host.code, tok = host.token;
    await call("POST", "/api/rooms/" + code + "/select", { token: tok, gameId: "glowpath" });
    await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "medium" }); await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "hard" });
    const s = await stream(code, tok);
    const sr = await call("POST", "/api/rooms/" + code + "/series", { token: tok, total: 3, pool: ["glowpath"], order: "random" }); assert.strictEqual(sr.status, 200, JSON.stringify(sr.body));
    const places = [];
    for (let g = 1; g <= 3; g++) {
      await until(s, x => x.status === "lobby" && x.gameId === "glowpath");
      assert.strictEqual((await call("POST", "/api/rooms/" + code + "/start", { token: tok, options: { length: 5 } })).status, 200);
      const r = { code, who: [host], streams: [s] };
      await ready(r, 0); const snap = await running(r, 0);
      if (g !== 2) await runPhone(r, 0, honest(snap.view.seed, 300, g === 1 ? "hard" : "easy"));       // game 2: this phone does not report at all
      const over = await until(s, x => x.status === "over", 7000);
      assert.strictEqual(over.series.counted, true, "the race counted for the series"); assert.strictEqual(over.series.played, g);
      places.push(over.series.last.places.slice().sort((a, b) => a.seat - b.seat));
      if (g < 3) assert.strictEqual((await call("POST", "/api/rooms/" + code + "/lobby", { token: tok })).status, 200);
    }
    const fin = s.last.series; assert.strictEqual(fin.done, true); assert.strictEqual(fin.played, 3);
    places.forEach((p, i) => assert.strictEqual(p.reduce((a, x) => a + x.points, 0), 6, "game " + (i + 1) + " hands out 3+2+1 points"));
    assert.strictEqual(places[1][0].place, 3, "the phone that never reported came last in game 2"); assert.strictEqual(places[1][0].points, 1);
    assert.strictEqual(fin.scores.reduce((a, x) => a + x, 0), 18); assert.deepStrictEqual(fin.scores, [0, 1, 2].map(seat => places.reduce((a, p) => a + p[seat].points, 0)));
    s.close();
  });

  await test("series: three Bump Island games (secret plans, not a race) with two computers; every game hands out 6 points", async () => {
    hits.clear();                                                  // earlier tests in this file used up the per-address budget
    const BS = require("../games/bumpisland/sim.js");
    const host = (await call("POST", "/api/rooms", { name: "Ann" })).body, code = host.code, tok = host.token;
    await call("POST", "/api/rooms/" + code + "/select", { token: tok, gameId: "bumpisland" });
    await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "easy" }); await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "hard" });
    const s = await stream(code, tok);
    const sr = await call("POST", "/api/rooms/" + code + "/series", { token: tok, total: 3, pool: ["bumpisland"], order: "random" }); assert.strictEqual(sr.status, 200, JSON.stringify(sr.body));
    const places = [];
    for (let g = 1; g <= 3; g++) {
      await until(s, x => x.status === "lobby" && x.gameId === "bumpisland");
      assert.strictEqual((await call("POST", "/api/rooms/" + code + "/start", { token: tok, options: {} })).status, 200);
      const t0 = Date.now();
      while (!(s.last && s.last.status === "over" && s.last.series && s.last.series.played === g)) {
        assert(Date.now() - t0 < 20000, "game " + g + " did not finish");
        const v = s.last && s.last.status === "playing" && s.last.view;
        if (v && v.blobs[v.me].alive) {
          if (v.phase === "plan" && !v.mine) await call("POST", "/api/rooms/" + code + "/act", { token: tok, action: { type: "plan", dir: BS.towardCentre(v.blobs[v.me]), strength: 1 } });
          else if (v.phase === "bump" && !v.planned[v.me]) await call("POST", "/api/rooms/" + code + "/act", { token: tok, action: { type: "next" } });
        }
        await sleep(25);
      }
      const over = s.last; assert.strictEqual(over.series.counted, true, "the game counted for the series");
      places.push(over.series.last.places.slice().sort((a, b) => a.seat - b.seat));
      if (g < 3) assert.strictEqual((await call("POST", "/api/rooms/" + code + "/lobby", { token: tok })).status, 200);
    }
    const fin = s.last.series; assert.strictEqual(fin.done, true); assert.strictEqual(fin.played, 3);
    places.forEach((p, i) => assert.strictEqual(p.reduce((a, x) => a + x.points, 0), 6, "game " + (i + 1) + " hands out 3+2+1 points"));
    assert.strictEqual(fin.scores.reduce((a, x) => a + x, 0), 18); assert.deepStrictEqual(fin.scores, [0, 1, 2].map(seat => places.reduce((a, p) => a + p[seat].points, 0)));
    s.close();
  });

  await test("series: three Bullseye Breeze games (secret aims, not a race) with two computers; every game hands out 6 points", async () => {
    hits.clear();                                                  // earlier tests in this file used up the per-address budget
    const BS = require("../games/breeze/sim.js");
    const host = (await call("POST", "/api/rooms", { name: "Ann" })).body, code = host.code, tok = host.token;
    await call("POST", "/api/rooms/" + code + "/select", { token: tok, gameId: "breeze" });
    await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "easy" }); await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "hard" });
    const s = await stream(code, tok);
    const sr = await call("POST", "/api/rooms/" + code + "/series", { token: tok, total: 3, pool: ["breeze"], order: "random" }); assert.strictEqual(sr.status, 200, JSON.stringify(sr.body));
    const places = [];
    for (let g = 1; g <= 3; g++) {
      await until(s, x => x.status === "lobby" && x.gameId === "breeze");
      assert.strictEqual((await call("POST", "/api/rooms/" + code + "/start", { token: tok, options: {} })).status, 200);
      const t0 = Date.now(); let acted = null;
      while (!(s.last && s.last.status === "over" && s.last.series && s.last.series.played === g)) {
        assert(Date.now() - t0 < 20000, "game " + g + " did not finish");
        const v = s.last && s.last.status === "playing" && s.last.view;
        if (v) {
          const key = g + ":" + v.round + ":" + v.phase;
          if (key !== acted && v.phase === "plan" && !v.mine) { acted = key; await call("POST", "/api/rooms/" + code + "/act", { token: tok, action: Object.assign({ type: "plan", style: "steady" }, BS.cancel(v.range, v)) }); }
          else if (key !== acted && v.phase === "reveal" && !v.planned[v.me]) { acted = key; await call("POST", "/api/rooms/" + code + "/act", { token: tok, action: { type: "next" } }); }
        }
        await sleep(25);
      }
      const over = s.last; assert.strictEqual(over.series.counted, true, "the game counted for the series");
      places.push(over.series.last.places.slice().sort((a, b) => a.seat - b.seat));
      if (g < 3) assert.strictEqual((await call("POST", "/api/rooms/" + code + "/lobby", { token: tok })).status, 200);
    }
    const fin = s.last.series; assert.strictEqual(fin.done, true); assert.strictEqual(fin.played, 3);
    places.forEach((p, i) => assert.strictEqual(p.reduce((a, x) => a + x.points, 0), 6, "game " + (i + 1) + " hands out 3+2+1 points"));
    assert.strictEqual(fin.scores.reduce((a, x) => a + x, 0), 18); assert.deepStrictEqual(fin.scores, [0, 1, 2].map(seat => places.reduce((a, p) => a + p[seat].points, 0)));
    s.close();
  });

  for (const mode of ["volley", "turns"]) await test("series: three Boomhill games in " + mode + " mode with two computers; every game hands out 6 points", async () => {
    hits.clear();
    const host = (await call("POST", "/api/rooms", { name: "Ann" })).body, code = host.code, tok = host.token;
    await call("POST", "/api/rooms/" + code + "/select", { token: tok, gameId: "boomhill" });
    await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "easy" }); await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "hard" });
    const s = await stream(code, tok);
    const sr = await call("POST", "/api/rooms/" + code + "/series", { token: tok, total: 3, pool: ["boomhill"], order: "random" }); assert.strictEqual(sr.status, 200, JSON.stringify(sr.body));
    const places = [];
    for (let g = 1; g <= 3; g++) {
      await until(s, x => x.status === "lobby" && x.gameId === "boomhill");
      assert.strictEqual((await call("POST", "/api/rooms/" + code + "/start", { token: tok, options: { mode } })).status, 200);
      const t0 = Date.now(); let acted = null;
      while (!(s.last && s.last.status === "over" && s.last.series && s.last.series.played === g)) {
        assert(Date.now() - t0 < 30000, "game " + g + " did not finish");
        const v = s.last && s.last.status === "playing" && s.last.view;
        if (v && v.tanks[v.me].alive) {
          const key = g + ":" + v.step, mine = v.mode === "turns" ? v.turn === v.me : !v.mine;
          if (key !== acted && mine) { acted = key; await call("POST", "/api/rooms/" + code + "/act", { token: tok, action: { type: "fire", angle: 45 + 5 * v.step, power: 60, weapon: "shell" } }); }
        }
        await sleep(25);
      }
      const over = s.last; assert.strictEqual(over.series.counted, true, "the game counted for the series");
      places.push(over.series.last.places.slice().sort((a, b) => a.seat - b.seat));
      if (g < 3) assert.strictEqual((await call("POST", "/api/rooms/" + code + "/lobby", { token: tok })).status, 200);
    }
    const fin = s.last.series; assert.strictEqual(fin.done, true); assert.strictEqual(fin.played, 3);
    places.forEach((p, i) => assert.strictEqual(p.reduce((a, x) => a + x.points, 0), 6, "game " + (i + 1) + " hands out 3+2+1 points"));
    assert.strictEqual(fin.scores.reduce((a, x) => a + x, 0), 18);
    s.close();
  });

  await test("series: three Ridge Leap races (a side-view race with one hold-to-hop input) with two computers; a no-show finishes last, every game hands out 6 points", async () => {
    hits.clear();
    const LS = require("../games/ridgeleap/sim.js");
    const host = (await call("POST", "/api/rooms", { name: "Ann" })).body, code = host.code, tok = host.token;
    await call("POST", "/api/rooms/" + code + "/select", { token: tok, gameId: "ridgeleap" });
    await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "medium" }); await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "hard" });
    const s = await stream(code, tok);
    const sr = await call("POST", "/api/rooms/" + code + "/series", { token: tok, total: 3, pool: ["ridgeleap"], order: "random" }); assert.strictEqual(sr.status, 200, JSON.stringify(sr.body));
    const places = [];
    for (let g = 1; g <= 3; g++) {
      await until(s, x => x.status === "lobby" && x.gameId === "ridgeleap");
      assert.strictEqual((await call("POST", "/api/rooms/" + code + "/start", { token: tok, options: { length: 5 } })).status, 200);
      const r = { code, who: [host], streams: [s] };
      await ready(r, 0); const snap = await running(r, 0);
      if (g !== 2) { const b = LS.botRun(LS.makeCourse(snap.view.seed), g === 1 ? "hard" : "easy", LS.mulberry32(g), 300); await runPhone(r, 0, { log: b.log, end: b.run.f, run: b.run }); }       // game 2: this phone does not report at all
      const over = await until(s, x => x.status === "over", 7000);
      assert.strictEqual(over.series.counted, true, "the race counted for the series"); assert.strictEqual(over.series.played, g);
      places.push(over.series.last.places.slice().sort((a, b) => a.seat - b.seat));
      if (g < 3) assert.strictEqual((await call("POST", "/api/rooms/" + code + "/lobby", { token: tok })).status, 200);
    }
    const fin = s.last.series; assert.strictEqual(fin.done, true); assert.strictEqual(fin.played, 3);
    places.forEach((p, i) => assert.strictEqual(p.reduce((a, x) => a + x.points, 0), 6, "game " + (i + 1) + " hands out 3+2+1 points"));
    assert.strictEqual(places[1][0].place, 3, "the phone that never reported came last in game 2");
    assert.strictEqual(fin.scores.reduce((a, x) => a + x, 0), 18);
    s.close();
  });

  await test("series: three Brolly Dash races (a dodger with a dragged position as input) with two computers; a no-show finishes last, every game hands out 6 points", async () => {
    hits.clear();
    const BS = require("../games/brolly/sim.js");
    const host = (await call("POST", "/api/rooms", { name: "Ann" })).body, code = host.code, tok = host.token;
    await call("POST", "/api/rooms/" + code + "/select", { token: tok, gameId: "brolly" });
    await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "medium" }); await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "hard" });
    const s = await stream(code, tok);
    const sr = await call("POST", "/api/rooms/" + code + "/series", { token: tok, total: 3, pool: ["brolly"], order: "random" }); assert.strictEqual(sr.status, 200, JSON.stringify(sr.body));
    const places = [];
    for (let g = 1; g <= 3; g++) {
      await until(s, x => x.status === "lobby" && x.gameId === "brolly");
      assert.strictEqual((await call("POST", "/api/rooms/" + code + "/start", { token: tok, options: { length: 5 } })).status, 200);
      const r = { code, who: [host], streams: [s] };
      await ready(r, 0); const snap = await running(r, 0);
      if (g !== 2) { const b = BS.botRun(BS.makeCourse(snap.view.seed), g === 1 ? "hard" : "easy", BS.mulberry32(g), 300); await runPhone(r, 0, { log: b.log, end: b.run.f, run: b.run }); }       // game 2: this phone does not report at all
      const over = await until(s, x => x.status === "over", 7000);
      assert.strictEqual(over.series.counted, true, "the race counted for the series"); assert.strictEqual(over.series.played, g);
      places.push(over.series.last.places.slice().sort((a, b) => a.seat - b.seat));
      if (g < 3) assert.strictEqual((await call("POST", "/api/rooms/" + code + "/lobby", { token: tok })).status, 200);
    }
    const fin = s.last.series; assert.strictEqual(fin.done, true); assert.strictEqual(fin.played, 3);
    places.forEach((p, i) => assert.strictEqual(p.reduce((a, x) => a + x.points, 0), 6, "game " + (i + 1) + " hands out 3+2+1 points"));
    assert.strictEqual(places[1][0].place, 3, "the phone that never reported came last in game 2");
    assert.strictEqual(fin.scores.reduce((a, x) => a + x, 0), 18);
    s.close();
  });

  await test("series: three Skidway races (a car that slides, with twisting steering) with two computers; a no-show finishes last, every game hands out 6 points", async () => {
    hits.clear();
    const BS = require("../games/skidway/sim.js");
    const host = (await call("POST", "/api/rooms", { name: "Ann" })).body, code = host.code, tok = host.token;
    await call("POST", "/api/rooms/" + code + "/select", { token: tok, gameId: "skidway" });
    await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "medium" }); await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "hard" });
    const s = await stream(code, tok);
    const sr = await call("POST", "/api/rooms/" + code + "/series", { token: tok, total: 3, pool: ["skidway"], order: "random" }); assert.strictEqual(sr.status, 200, JSON.stringify(sr.body));
    const places = [];
    for (let g = 1; g <= 3; g++) {
      await until(s, x => x.status === "lobby" && x.gameId === "skidway");
      assert.strictEqual((await call("POST", "/api/rooms/" + code + "/start", { token: tok, options: { length: 10 } })).status, 200);
      const r = { code, who: [host], streams: [s] };
      await ready(r, 0); const snap = await running(r, 0);
      if (g !== 2) { const b = BS.botRun(BS.makeCourse(snap.view.seed, snap.view.twist, snap.view.grip), g === 1 ? "hard" : "easy", BS.mulberry32(g), 600); await runPhone(r, 0, { log: b.log, end: b.run.f, run: b.run }); }       // game 2: this phone does not report at all
      const over = await until(s, x => x.status === "over", 16000);
      assert.strictEqual(over.series.counted, true, "the race counted for the series"); assert.strictEqual(over.series.played, g);
      places.push(over.series.last.places.slice().sort((a, b) => a.seat - b.seat));
      if (g < 3) assert.strictEqual((await call("POST", "/api/rooms/" + code + "/lobby", { token: tok })).status, 200);
    }
    const fin = s.last.series; assert.strictEqual(fin.done, true); assert.strictEqual(fin.played, 3);
    places.forEach((p, i) => assert.strictEqual(p.reduce((a, x) => a + x.points, 0), 6, "game " + (i + 1) + " hands out 3+2+1 points"));
    assert.strictEqual(places[1][0].place, 3, "the phone that never reported came last in game 2");
    assert.strictEqual(fin.scores.reduce((a, x) => a + x, 0), 18);
    s.close();
  });

  await test("series: three Pennant Dash races (a rhythm sprint with one tap as input) with two computers; a no-show finishes last, every game hands out 6 points", async () => {
    hits.clear();
    const BS = require("../games/pennant/sim.js");
    const host = (await call("POST", "/api/rooms", { name: "Ann" })).body, code = host.code, tok = host.token;
    await call("POST", "/api/rooms/" + code + "/select", { token: tok, gameId: "pennant" });
    await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "medium" }); await call("POST", "/api/rooms/" + code + "/bot", { token: tok, level: "hard" });
    const s = await stream(code, tok);
    const sr = await call("POST", "/api/rooms/" + code + "/series", { token: tok, total: 3, pool: ["pennant"], order: "random" }); assert.strictEqual(sr.status, 200, JSON.stringify(sr.body));
    const places = [];
    for (let g = 1; g <= 3; g++) {
      await until(s, x => x.status === "lobby" && x.gameId === "pennant");
      assert.strictEqual((await call("POST", "/api/rooms/" + code + "/start", { token: tok, options: { length: 10 } })).status, 200);
      const r = { code, who: [host], streams: [s] };
      await ready(r, 0); const snap = await running(r, 0);
      if (g !== 2) { const b = BS.botRun(BS.makeCourse(snap.view.seed), g === 1 ? "hard" : "easy", BS.mulberry32(g), 600); await runPhone(r, 0, { log: b.log, end: b.run.f, run: b.run }); }       // game 2: this phone does not report at all
      const over = await until(s, x => x.status === "over", 16000);
      assert.strictEqual(over.series.counted, true, "the race counted for the series"); assert.strictEqual(over.series.played, g);
      places.push(over.series.last.places.slice().sort((a, b) => a.seat - b.seat));
      if (g < 3) assert.strictEqual((await call("POST", "/api/rooms/" + code + "/lobby", { token: tok })).status, 200);
    }
    const fin = s.last.series; assert.strictEqual(fin.done, true); assert.strictEqual(fin.played, 3);
    places.forEach((p, i) => assert.strictEqual(p.reduce((a, x) => a + x.points, 0), 6, "game " + (i + 1) + " hands out 3+2+1 points"));
    assert.strictEqual(places[1][0].place, 3, "the phone that never reported came last in game 2");
    assert.strictEqual(fin.scores.reduce((a, x) => a + x, 0), 18);
    s.close();
  });

  await sleep(50);
  console.log(passed + " arcade tests passed");
  server.close(); process.exit(process.exitCode || 0);
})();
