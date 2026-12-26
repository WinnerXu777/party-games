"use strict";
/* Shared positions: node server/test-where.js
   Real HTTP and streams against the real server, with games/toomany and phones that are only a position and a stream. */
const http = require("http"), assert = require("assert");
const { server, rooms, hits } = require("./server.js"), Where = require("./where.js"), E = require("../games/toomany/engine.js");
const TALE = E.NIGHT.tale; E.NIGHT.tale = 0;                                       // no opening film here, but the old gate, except in the test about the film
let base, passed = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const test = async (name, fn) => { try { await fn(); passed++; console.log("ok  " + name); } catch (e) { console.error("FAILED  " + name + "\n", e); process.exitCode = 1; } };
function call(path, body) {
  return new Promise((resolve, reject) => {
    const u = new URL(base + path), data = JSON.stringify(body);
    const req = http.request({ hostname: u.hostname, port: u.port, path: u.pathname, method: "POST", headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(data) } }, res => { let s = ""; res.on("data", c => s += c); res.on("end", () => resolve({ status: res.statusCode, body: JSON.parse(s) })); });
    req.on("error", reject); req.end(data);
  });
}
function stream(code, tok) {
  const o = { state: null, where: null, count: 0, bytes: 0 };
  return new Promise((resolve, reject) => { const req = http.get(base + "/api/rooms/" + code + "/stream?token=" + tok, res => { let buf = ""; res.setEncoding("utf8"); res.on("data", c => { buf += c; let i; while ((i = buf.indexOf("\n\n")) >= 0) { const m = /event: (\w+)\ndata: (.*)/.exec(buf.slice(0, i)); if (m && (m[1] === "state" || m[1] === "where")) { o[m[1]] = JSON.parse(m[2]); if (m[1] === "where") { o.count++; o.bytes += i; } } buf = buf.slice(i + 2); } }); resolve(o); }); req.on("error", reject); o.close = () => req.destroy(); });
}
async function night(k) {
  hits.clear(); const who = [(await call("/api/rooms", { name: "P0" })).body], code = who[0].code;
  for (let i = 1; i < k; i++) who.push((await call("/api/rooms/" + code + "/join", { name: "P" + i })).body);
  assert.equal((await call("/api/rooms/" + code + "/select", { token: who[0].token, gameId: "toomany" })).status, 200);
  const s = []; for (const w of who) s.push(await stream(code, w.token));
  assert.equal((await call("/api/rooms/" + code + "/start", { token: who[0].token, options: {} })).status, 200);
  return { code, who, s, room: rooms.get(code), act: (i, a) => call("/api/rooms/" + code + "/act", { token: who[i].token, action: a }), at: (i, x, y, r) => call("/api/rooms/" + code + "/where", { token: who[i].token, x, y, a: 0.5, r: r ? 1 : 0 }), end() { s.forEach(z => z.close()); rooms.delete(code); } };
}
const until = async (f, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (f()) return; await sleep(20); } throw new Error("timeout: " + f); };

server.listen(0, async () => {
  base = "http://localhost:" + server.address().port;
  await test("everybody hears where the others are, nobody hears about themselves", async () => {
    const g = await night(3); await g.at(0, 1, -13); await g.at(1, -1, -12.5, true); await until(() => g.s[0].where && g.s[0].where.f.length === 1 && g.s[2].where && g.s[2].where.f.length === 2);
    assert.deepEqual(g.s[0].where.f, [[1, -1, -12.5, 0.5, 1]]); assert.deepEqual(g.s[2].where.f.map(f => f[0]), [0, 1]); assert.equal(g.s[0].where.g, null); g.end();
  });
  await test("the opening film: the night begins when the last of the team has skipped it", async () => {
    E.NIGHT.tale = TALE; const g = await night(2); for (const i of [0, 1]) { await g.act(i, { type: "sign" }); await g.act(i, { type: "far" }); } await until(() => g.s[0].state.view.phase === "tale"); E.NIGHT.tale = 0;
    assert.equal((await g.act(0, { type: "skip" })).status, 200); await until(() => g.s[1].state.view.skipped[0]); assert.equal(g.s[1].state.view.phase, "tale"); assert.equal((await g.act(1, { type: "skip" })).status, 200); await until(() => g.s[0].state.view.phase === "dark"); await until(() => g.s[0].state.view.phase === "search", 9000); assert(g.s[0].state.view.start && !g.s[0].state.view.task.story, "awake, and nothing found yet"); g.end();
  });
  await test("a real gate: it opens for lanterns held up on the doorstep, and only then", async () => {
    const g = await night(2); for (const i of [0, 1]) assert.equal((await g.act(i, { type: "sign" })).status, 200); await until(() => g.s[0].state.view.phase === "gate");
    await g.at(0, 0, -12.4, true); await g.at(1, 0.8, -15, true); await sleep(3200); assert.equal(g.s[0].state.view.phase, "gate"); await g.at(1, 0.8, -12.4, true); await until(() => g.s[1].state.view.phase === "dark"); g.end();
  });
  await test("a phone cannot claim to stand somewhere else", async () => {
    const g = await night(2); for (const i of [0, 1]) await g.act(i, { type: "sign" }); await require("util").promisify(setImmediate)(); for (const type of ["doorOpens", "woke"]) g.room.state = E.act(g.room.state, null, { type }, Math.random).state;
const s = JSON.parse(JSON.stringify(g.room.state)), q = E.PLACES.chestE.at, p = { x: q[0], y: q[1] }; s.opened = []; g.room.state = s;
    await g.at(0, 0, -10); let r = await g.act(0, { type: "touch", place: "chestE", at: [p, p] }); assert.equal(r.status, 400); assert(/Walk up/.test(r.body.error)); await g.at(0, p.x, p.y - 0.5); r = await g.act(0, { type: "touch", place: "chestE" }); assert.equal(r.status, 200); assert(g.room.state.opened.includes("chestE")); g.end();
  });
  await test("two minutes of walking does not use up a player's moves, and flooding is refused", async () => {
    const g = await night(2); for (let i = 0; i < Where.BUCKET_MAX - 2; i++) assert.equal((await g.at(0, i / 50, -13)).status, 200); let no = 0; for (let i = 0; i < 30; i++) if ((await g.at(0, 0, -13)).status === 429) no++; assert(no > 10); assert.equal((await g.act(0, { type: "sign" })).status, 200); g.end();
  });
  await test("bad numbers and strangers are refused", async () => { const g = await night(2); assert.equal((await g.at(0, "x", 1)).status, 400); assert.equal((await g.at(0, 1e9, 1)).status, 400); assert.equal((await call("/api/rooms/" + g.code + "/where", { token: "no", x: 0, y: 0, a: 0 })).status, 403); g.end(); });
  await test("a phone that disconnects is no longer standing there; standing still is quiet", async () => {
    const g = await night(2); await g.at(0, 0, -13); await g.at(1, 1, -13); await until(() => g.s[0].where && g.s[0].where.f.length === 1); await sleep(400); const c = g.s[0].count; await sleep(1500); assert(g.s[0].count - c <= 1, "sent " + (g.s[0].count - c)); g.s[1].close(); await until(() => g.s[0].where.f.length === 0); g.end();
  });
  await test("the ghost is sent to every phone with a lantern of its own for each, and what only one phone may feel goes to that phone", async () => {
    const g = await night(3); for (const i of [0, 1, 2]) await g.act(i, { type: "sign" }); let s = g.room.state; for (const type of ["doorOpens", "woke"]) s = E.act(s, null, { type, clock: Date.now() }, Math.random).state; s = JSON.parse(JSON.stringify(s)); s.haunted[2] = true; const q = E.PLACES.chestE.at; s.signs = s.signs.filter(z => z.who !== 0 && z.place !== "chestE"); s.signs.push({ id: 99, who: 0, task: "mirror", place: "chestE", x: q[0], y: q[1], z: q[2], step: 0, hits: 0 }); g.room.state = s;
    await g.at(0, 6, -8); await g.at(1, q[0], q[1] - 1); await g.at(2, q[0] - 0.5, q[1] - 1); await until(() => g.s[2].where && g.s[2].where.e && g.s[2].where.e.s); assert(!g.s[0].where.e || !g.s[0].where.e.s); assert(!g.s[1].where.e || !g.s[1].where.e.s);
    g.room.where.world.g = { x: 0, y: 2, a: 0, r: [false, false, false], lit: true }; const copy = E.where.copy; E.where.copy = (s, w) => w.g; try { await g.at(0, 6, -8.4); await until(() => g.s.every(z => z.where && z.where.g), 6000); assert.equal(g.s[0].where.g.length, 5); } finally { E.where.copy = copy; } g.end();
  });
  await test("other games know nothing of this", async () => { hits.clear(); const a = (await call("/api/rooms", { name: "A" })).body; const r = await call("/api/rooms/" + a.code + "/where", { token: a.token, x: 0, y: 0, a: 0 }); assert.deepEqual(r.body, { ok: false }); });
  console.log(passed + " passed"); server.close(); setTimeout(() => process.exit(), 100);
});
