#!/usr/bin/env node
/* Measurements behind docs/arcade-contract.md. Usage:
     node tools/measure-arcade.js limits            # the 120-requests-a-minute problem, several phones behind one address
     node tools/measure-arcade.js replay            # CPU cost of verifying a run on the server
     node tools/measure-arcade.js clock [url]       # round-trip time and how well one request-response estimates the server clock
   Every "phone" below is a real HTTP client talking to the real server code in this repo. Phones in different scenarios get different
   loopback source addresses (127.0.0.2, 127.0.0.3 ...), so the scenarios run side by side and each is "one Wi-Fi network".
   A scenario lasts 62 seconds because the server's limit is a sliding 60 second window. */
"use strict";
const http = require("http"), https = require("https"), path = require("path");
process.env.BOT_DELAY_MS = "0";

const sleep = ms => new Promise(r => setTimeout(r, ms));

function client(base, localAddress) {
  const u = new URL(base), agent = new http.Agent({ keepAlive: true, localAddress, maxSockets: 64 });
  return (method, p, body) => new Promise(resolve => {
    const data = body ? JSON.stringify(body) : null;
    const req = http.request({ hostname: u.hostname, port: u.port, path: p, method, agent, headers: data ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(data) } : {} }, res => {
      let s = ""; res.on("data", c => s += c); res.on("end", () => { let j = null; try { j = JSON.parse(s); } catch (e) {} resolve({ status: res.statusCode, body: j }); });
    });
    req.on("error", () => resolve({ status: 0, body: null })); if (data) req.write(data); req.end();
  });
}

/* One scenario: n phones behind one address. Each phone joins a room, then for `seconds` sends one request every `everyMs`
   (a progress tick, or a batch of ticks) to the endpoint a tick would use. A "critical" request (the host pressing a button) is sent
   every 10 seconds on top, to show what the limit does to everything else on that Wi-Fi. */
async function scenario(base, ip, o) {
  const call = client(base, ip), stats = { sent: 0, limited: 0, critical: 0, criticalLimited: 0, setup: 0 };
  const count = r => { stats.sent++; if (r.status === 429) stats.limited++; return r; };
  const host = count(await call("POST", "/api/rooms", { name: "P1" })); stats.setup++;
  const code = host.body.code, toks = [host.body.token];
  for (let i = 1; i < o.phones; i++) { const j = count(await call("POST", "/api/rooms/" + code + "/join", { name: "P" + (i + 1) })); stats.setup++; toks.push(j.body && j.body.token); }
  for (let i = 0; i < o.phones; i++) { count(await call("GET", "/api/health")); stats.setup++; }             // each phone's first request when its page loads, as a stand-in for the event stream and clock samples
  const setupLimited = stats.limited;
  const t0 = Date.now(), until = t0 + o.seconds * 1000;
  await Promise.all(toks.map(async (tok, i) => {
    await sleep((i * o.everyMs) / o.phones);                                                                  // phones are not in lock step
    for (let next = Date.now(); Date.now() < until; next += o.everyMs) {
      await sleep(Math.max(0, next - Date.now()));
      count(await call("POST", o.path(code), o.body(tok)));
    }
  }));
  // the critical requests: one every 10 s from the host, spread over the run (measured separately so they do not distort the tick rate)
  return { setupLimited, ...stats };
}

/* The same phones, but in a live glowpath race, reporting to POST /api/rooms/:code/arcade with the per-token budget. */
async function raceScenario(base, ip, o) {
  const call = client(base, ip), stats = { sent: 0, limited: 0 };
  const host = await call("POST", "/api/rooms", { name: "P1" }), code = host.body.code, toks = [host.body.token];
  for (let i = 1; i < o.phones; i++) toks.push((await call("POST", "/api/rooms/" + code + "/join", { name: "P" + (i + 1) })).body.token);
  await call("POST", "/api/rooms/" + code + "/select", { token: toks[0], gameId: "glowpath" });
  await call("POST", "/api/rooms/" + code + "/start", { token: toks[0], options: { length: 90 } });
  for (const t of toks) await call("POST", "/api/rooms/" + code + "/act", { token: t, action: { type: "ready" } });   // every page's first real request
  const until = Date.now() + o.seconds * 1000;
  await Promise.all(toks.map(async (tok, i) => {
    await sleep((i * o.everyMs) / o.phones);
    for (let next = Date.now(); Date.now() < until; next += o.everyMs) {
      await sleep(Math.max(0, next - Date.now()));
      const r = await call("POST", "/api/rooms/" + code + "/arcade?token=" + tok, { sync: true, tick: { from: 0, upTo: 0, log: [] } }); stats.sent++; if (r.status === 429) stats.limited++;
    }
  }));
  const other = await call("GET", "/api/health");                                  // can the rest of the Wi-Fi still use the API afterwards?
  return Object.assign(stats, { otherCallOk: other.status === 200 });
}

async function limits() {
  const { server, hits } = require("../server/server.js");
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const base = "http://127.0.0.1:" + server.address().port;
  const tickPath = code => "/api/rooms/" + code + "/act";                 // what a tick would be today: one POST per message
  const tickBody = tok => ({ token: tok, action: { type: "tick" } });
  const rows = [
    { name: "4 phones, a tick every 1 s", phones: 4, everyMs: 1000 },
    { name: "4 phones, a tick every 2 s", phones: 4, everyMs: 2000 },
    { name: "4 phones, a batch every 3 s", phones: 4, everyMs: 3000 },
    { name: "6 phones, a batch every 3 s", phones: 6, everyMs: 3000 },
    { name: "8 phones, a batch every 3 s", phones: 8, everyMs: 3000 },
    { name: "8 phones, a batch every 5 s", phones: 8, everyMs: 5000 },
    { name: "8 phones, a batch every 8 s", phones: 8, everyMs: 8000 }
  ];
  const seconds = +(process.env.SECONDS || 62);
  console.log("Scenario length " + seconds + " s, limit 120 requests per 60 s per address (current server)\n");
  const res = await Promise.all(rows.map((r, i) => scenario(base, "127.0.0." + (i + 2), { phones: r.phones, everyMs: r.everyMs, seconds, path: tickPath, body: tickBody })));
  console.log("scenario".padEnd(32) + "requests/min needed".padEnd(22) + "sent".padEnd(7) + "refused (429)".padEnd(16) + "share refused");
  rows.forEach((r, i) => {
    const need = Math.round(r.phones * 60000 / r.everyMs), s = res[i];
    console.log(r.name.padEnd(32) + String(need).padEnd(22) + String(s.sent).padEnd(7) + String(s.limited).padEnd(16) + Math.round(100 * s.limited / s.sent) + "%");
  });
  const rrows = [
    { name: "4 phones, a tick every 1 s", phones: 4, everyMs: 1000 },
    { name: "8 phones, a tick every 1 s", phones: 8, everyMs: 1000 },
    { name: "8 phones, a tick every 0.5 s", phones: 8, everyMs: 500 },
    { name: "1 phone, a tick every 0.25 s (too fast)", phones: 1, everyMs: 250 }
  ];
  const rres = await Promise.all(rrows.map((r, i) => raceScenario(base, "127.0.1." + (i + 2), { phones: r.phones, everyMs: r.everyMs, seconds })));
  console.log("\nWith the race endpoint (its own budget of 30 burst + 1.5 a second per phone, the address's budget untouched)\n");
  console.log("scenario".padEnd(42) + "requests/min".padEnd(14) + "sent".padEnd(7) + "refused".padEnd(10) + "other API call afterwards");
  rrows.forEach((r, i) => console.log(r.name.padEnd(42) + String(Math.round(r.phones * 60000 / r.everyMs)).padEnd(14) + String(rres[i].sent).padEnd(7) + String(rres[i].limited).padEnd(10) + (rres[i].otherCallOk ? "ok" : "REFUSED")));
  server.close(); process.exit(0);
}

/* How much CPU does verifying a run cost the server? Everything is measured with performance.now() around the real engine. */
function replay() {
  const E = require("../games/glowpath/engine.js"), S = require("../games/glowpath/sim.js"), { performance } = require("perf_hooks");
  const mk = n => { let s = E.newGame({ players: n, names: [], options: { length: 60 } }, S.mulberry32(3)); for (let i = 0; i < n; i++) s = E.act(s, i, { type: "ready" }).state; return s; };
  const s = mk(8), c = S.makeCourse(s.seed), plan = S.botRun(c, "hard", S.mulberry32(1), 3600), body = JSON.stringify({ tick: { from: 0, upTo: plan.run.f, log: plan.log } });
  const time = (fn, n) => { for (let i = 0; i < 20; i++) fn(); const t = performance.now(); for (let i = 0; i < n; i++) fn(); return (performance.now() - t) / n; };
  const whole = time(() => E.act(s, 0, { type: "tick", from: 0, upTo: plan.run.f, log: plan.log }), 200);
  const slice = plan.log.filter(e => e[0] < 60), one = time(() => E.act(s, 0, { type: "tick", from: 0, upTo: 60, log: slice }), 2000);
  const s8 = (() => { let x = s; for (let i = 0; i < 8; i++) x = E.act(x, i, { type: "tick", from: 0, upTo: 1800, log: plan.log.filter(e => e[0] < 1800) }).state; return x; })();
  const mid = time(() => E.act(s8, 3, { type: "tick", from: 1800, upTo: 1860, log: plan.log.filter(e => e[0] >= 1800 && e[0] < 1860) }), 2000), vw = time(() => E.view(s8, 3), 5000);
  const course = time(() => { S.makeCourse(Math.floor(Math.random() * 1e9)); }, 200);
  console.log("one full 60 s run, " + plan.log.length + " inputs, " + body.length + " bytes of JSON: " + whole.toFixed(2) + " ms to replay and verify");
  console.log("one 1 s tick from the start of a run (" + slice.length + " inputs): " + one.toFixed(3) + " ms; in the middle of a run: " + mid.toFixed(3) + " ms");
  console.log("building a view for 8 runners: " + vw.toFixed(3) + " ms; generating a course from its seed: " + course.toFixed(2) + " ms (cached afterwards)");
  const perSec8 = 8 * (mid + vw);
  console.log("8 phones ticking once a second cost about " + perSec8.toFixed(2) + " ms of CPU per second (" + (perSec8 / 10).toFixed(2) + "% of one core)");
}

/* Clock offset from request/response samples. Monte Carlo over made-up but plausible phone networks (the delay each way is a base plus an
   exponential tail, up and down independent), plus real round-trip times to the deployed server when a URL is given. */
function clock(url) {
  const mulberry = require("../games/glowpath/sim.js").mulberry32, rng = mulberry(12345), exp = mean => -mean * Math.log(1 - rng());
  const nets = [{ name: "good Wi-Fi", base: 8, tail: 6 }, { name: "busy Wi-Fi", base: 15, tail: 25 }, { name: "4G", base: 35, tail: 40 }, { name: "bad signal", base: 60, tail: 120 }];
  const trial = (net, k) => { let best = null;
    for (let i = 0; i < k; i++) { const up = net.base + exp(net.tail), down = net.base + exp(net.tail), rtt = up + down, err = (up - down) / 2; if (!best || rtt < best.rtt) best = { rtt, err }; }
    return Math.abs(best.err); };
  const pct = (a, q) => { a = a.slice().sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(q * a.length))]; };
  console.log("offset error after picking the lowest-round-trip sample of k (milliseconds; 10000 simulated phones per cell)\n");
  console.log("network".padEnd(14) + "k=1 p50 / p95".padEnd(20) + "k=5 p50 / p95".padEnd(20) + "k=8 p50 / p95 / p99");
  nets.forEach(n => { const r = k => { const e = Array.from({ length: 10000 }, () => trial(n, k)); return e; }, a = r(1), b = r(5), c = r(8);
    console.log(n.name.padEnd(14) + (pct(a, .5).toFixed(0) + " / " + pct(a, .95).toFixed(0)).padEnd(20) + (pct(b, .5).toFixed(0) + " / " + pct(b, .95).toFixed(0)).padEnd(20) + pct(c, .5).toFixed(0) + " / " + pct(c, .95).toFixed(0) + " / " + pct(c, .99).toFixed(0)); });
  if (!url) return;
  const u = new URL(url), samples = []; (async () => {
    const get = () => new Promise(resolve => { const t = process.hrtime.bigint(); https.get({ hostname: u.hostname, path: "/api/health" }, res => { res.resume(); res.on("end", () => resolve(Number(process.hrtime.bigint() - t) / 1e6)); }).on("error", () => resolve(null)); });
    await get();                                                              // wake a sleeping free-plan server, not counted
    for (let i = 0; i < 15; i++) { const r = await get(); if (r != null) samples.push(r); await sleep(400); }
    samples.sort((a, b) => a - b); console.log("\nround trips to " + u.hostname + " from this machine (a datacenter, not a phone), n=" + samples.length + ": min " + samples[0].toFixed(0) + " ms, median " + samples[samples.length >> 1].toFixed(0) + " ms, max " + samples[samples.length - 1].toFixed(0) + " ms");
  })();
}

module.exports = { client, scenario, sleep };
if (require.main === module) {
  const cmd = process.argv[2];
  if (cmd === "limits") limits();
  else if (cmd === "replay") replay();
  else if (cmd === "clock") clock(process.argv[3]);
  else { console.log("usage: node tools/measure-arcade.js limits | replay | clock"); process.exit(1); }
}
