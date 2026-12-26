/* A test bench for One Too Many, for somebody who plays it with pictures and commands instead of a phone.
     NODE_PATH=$(npm root -g) node tools/toomany-newcomer.js [--ending] [--zh] [--port=4600]
   It starts the room server, one phone page and one friend (two with --ending) who only stand there. A computer without a graphics chip
   draws a few pictures a second, so here the game's clock moves with the pictures (at most 90 ms each), on the page and on the server
   alike, and it stands still between two commands. Send the commands with curl; each answers with the pictures it took:
     curl 'localhost:4600/look'                     a picture (almost no time passes)
     curl 'localhost:4600/wait?s=5&every=2'         let 5 seconds pass, with a picture every 2 seconds
     curl 'localhost:4600/tap?x=195&y=600'          a short touch
     curl 'localhost:4600/hold?x=195&y=600&s=3'     a finger that stays for 3 seconds (with &x2=…&y2=… a second finger as well)
     curl 'localhost:4600/drag?x=300&y=300&tox=200&toy=300&s=0.5'    a finger that moves, and is lifted at the end (with &stay=3 it rests there first)
     curl 'localhost:4600/quit'
   --ending: starts when the night's work is over, a few steps from the front gate. */
"use strict";
const { chromium } = require("playwright"), http = require("http"), path = require("path"), fs = require("fs");
const E = require("../games/toomany/engine.js"), { server, rooms } = require("../server/server.js");
const args = process.argv.slice(2), flag = f => args.includes("--" + f), PORT = +(args.find(a => a.startsWith("--port=")) || "=4600").split("=")[1];
const W = 390, H = 664, STEP = 90, COARSE = 0.35, DIR = fs.mkdtempSync(path.join(process.env.TMPDIR || "/tmp", "newcomer-")), ENDING = flag("ending"), n = ENDING ? 3 : 2;
const real = Date.now.bind(Date), base = real(); let clock = 0; Date.now = () => base + clock;      // the server's time is the page's time
const sleep = ms => new Promise(r => setTimeout(r, ms));
E.WAKE.most = 300000;                                                              // nobody wakes up before the far rooms are there

/* in the page: time moves with the pictures, and only while a command runs */
function inPage([base, step]) {
  let t = +sessionStorage.getItem("bench.t") || 0, last = 0, budget = 0, id = 1; const raf = window.requestAnimationFrame.bind(window), set = window.setTimeout.bind(window), clear = window.clearTimeout.bind(window), late = new Map(), asked = new Map(), t0 = performance.timeOrigin; let origin = t;
  Date.now = () => base + Math.round(t); performance.now = () => t - origin + 1; void t0;
  window.requestAnimationFrame = f => { asked.set(++id, f); return id; }; window.cancelAnimationFrame = k => asked.delete(k);
  window.setTimeout = (f, ms = 0, ...a) => { if (!(ms > 120) || typeof f !== "function") return set(f, ms, ...a); const k = 1e9 + ++id; late.set(k, { at: t + ms, f: () => f(...a) }); return k; };
  window.clearTimeout = k => { if (!late.delete(k)) clear(k); };
  window.__bench = { run: ms => { budget = ms; last = 0; }, get left() { return budget; } };
  const frame = real => {
    if (budget > 0) {
      const dt = Math.min(step, last ? real - last : 16, budget); last = real; t += dt; budget -= dt; if (budget < 0.5) budget = 0; sessionStorage.setItem("bench.t", t); window.__clock(t);
      for (const [k, q] of [...late]) if (q.at <= t && late.delete(k)) { try { q.f(); } catch (e) { console.error(e); } }
      const l = [...asked.values()]; asked.clear(); for (const f of l) { try { f(t - origin + 1); } catch (e) { console.error(e); } }
    }
    raf(frame);
  }; raf(frame);
}

server.listen(0, async () => { const B = "http://localhost:" + server.address().port; try {
  const post = (p, b) => fetch(B + p, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }).then(async r => { const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || r.status); return d; });
  const names = ["You", "Bo", "Cy"].slice(0, n), host = await post("/api/rooms", { name: names[0] }), code = host.code, tok = [host.token]; for (const x of names.slice(1)) tok.push((await post(`/api/rooms/${code}/join`, { name: x })).token);
  await post(`/api/rooms/${code}/select`, { token: tok[0], gameId: "toomany" }); await post(`/api/rooms/${code}/start`, { token: tok[0], options: { scares: "full" } });
  const room = rooms.get(code), st = () => room.state, act = (i, action) => post(`/api/rooms/${code}/act`, { token: tok[i], action }), friends = names.map((_, i) => i).slice(1);
  for (const i of friends) (async () => { const res = await fetch(`${B}/api/rooms/${code}/stream?token=${tok[i]}`); for await (const _ of res.body); })().catch(e => console.log("a friend's line was cut:", e.message));      // without it they count as gone
  /* the friends only stand where they are, and say so like a phone does */
  const place = [null, [0.9, -15.3, 0], [-0.9, -15.6, 0]]; let woke = false;
  setInterval(() => { if (!woke && st().phase === "search" && st().starts[1]) { woke = true; if (!ENDING) for (const i of friends) { const q = st().starts[i]; if (q) place[i] = [q.x, q.y, 0]; } } for (const i of friends) post(`/api/rooms/${code}/where`, { token: tok[i], x: place[i][0], y: place[i][1], a: place[i][2], r: 0 }).catch(() => {}); }, 1500);

  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: true, isMobile: true }), p = await ctx.newPage(); p.setDefaultTimeout(600000);
  p.on("pageerror", e => console.log("page error:", e.message.slice(0, 300)));
  await p.exposeBinding("__clock", (_, t) => { clock = Math.max(clock, t); });
  await p.addInitScript(([t, zh]) => { localStorage.setItem("party-games.room.v1", JSON.stringify(t)); if (zh) localStorage.setItem("party-games.lang.v1", "zh"); }, [{ server: B, code, token: tok[0] }, flag("zh")]);
  await p.addInitScript(inPage, [base, STEP]);
  const cdp = await ctx.newCDPSession(p), touch = (type, l) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: l.map(([x, y], id) => ({ x, y, id })) });
  const sharp = r => p.evaluate(r => { const H = window.__toomany && __toomany.H; if (!H || !H._ready || H.renderer.getPixelRatio() === r) return; H.quality.auto = false; H.renderer.setPixelRatio(r); dispatchEvent(new Event("resize")); }, r);      // coarse while time passes, sharp for the picture
  const go = async ms => { await p.evaluate(ms => __bench.run(ms), ms); await p.waitForFunction(() => __bench.left === 0, null, { polling: 50 }); }, run = async s => { await sharp(COARSE); await go(s * 1000); };
  let k = 0; const shot = async () => { await sharp(1); await go(20); const f = path.join(DIR, String(++k).padStart(3, "0") + ".jpg"); await p.screenshot({ path: f, type: "jpeg", quality: 85 }); return f; };
  const pass = async (s, every) => { const out = []; while (every && s > every) { await run(every); out.push(await shot()); s -= every; } if (s > 0) await run(s); return out; };
  /* let time pass until the page has come to something */
  const until = async f => { await p.evaluate(() => __bench.run(1e9)); await p.waitForFunction(f, null, { polling: 100 }); await p.evaluate(() => __bench.run(0)); };

  await p.goto(B + "/games/toomany/?room=" + code); await until(() => window.__toomany && __toomany.H._ready); await run(1.5);
  if (ENDING) {
    await p.evaluate(() => document.querySelector("#sign").click()); for (const i of friends) { await act(i, { type: "sign" }); await act(i, { type: "far" }); }
    await until(() => __toomany.phase === "tale" && document.querySelector("#tale .skip:not([hidden])")); for (const i of friends) await act(i, { type: "skip" }); await p.evaluate(() => document.querySelector("#tale .skip").click());
    await until(() => __toomany.phase === "search" && !__toomany.scene && !__toomany.film);
    const s = JSON.parse(JSON.stringify(st())); s.watch = 2; s.signs = []; s.tasks.forEach((t, i) => { if (!t.story) t.story = Object.keys(require("../games/toomany/tasks.js").STORIES)[i]; t.at = t.list.length; }); s.haunted[1] = s.ever[1] = true; s.story.push({ k: "caught", seat: 1, t: 2000 }); s.ends = Date.now(); room.state = s;
    place[1] = [-1.2, -9.6, 3]; place[2] = [1.2, -9.4, 3]; await act(1, { type: "back" }); await until(() => __toomany.phase === "home"); await p.evaluate(() => { const m = __toomany.H.me; m.x = 0; m.y = -5; m.glide = null; m.vx = m.vy = 0; __toomany.H.view.yaw = Math.PI; __toomany.H.view.pitch = 0; });
    setInterval(() => { if (st().phase === "choice") for (const i of friends) if (!st().choice[i]) act(i, { type: "choose", target: 0, trust: true }).catch(() => {}); }, 1000);
  } else { for (const i of friends) { await act(i, { type: "sign" }); await act(i, { type: "far" }); } const t = setInterval(() => { if (st().phase === "tale") { clearInterval(t); for (const i of friends) act(i, { type: "skip" }).catch(() => {}); } }, 300); }
  await run(1);

  let busy = Promise.resolve();
  http.createServer((req, res) => { const u = new URL(req.url, "http://x"), q = k => +u.searchParams.get(k) || 0, what = u.pathname.slice(1); const job = busy.then(async () => {
    let out = []; const two = u.searchParams.has("x2") ? [[q("x2"), q("y2")]] : [], every = q("every");
    if (what === "wait") out = await pass(q("s") || 1, every);
    else if (what === "tap") { await touch("touchStart", [[q("x"), q("y")]]); await run(0.12); await touch("touchEnd", []); await run(q("s") || 1); }
    else if (what === "hold") { await touch("touchStart", [[q("x"), q("y")], ...two]); out = await pass(q("s") || 1, every); out.push(await shot()); await touch("touchEnd", []); await run(0.3); }
    else if (what === "drag") { const N = 8; await touch("touchStart", [[q("x"), q("y")], ...two]); for (let i = 1; i <= N; i++) { await run((q("s") || 0.5) / N); await touch("touchMove", [[q("x") + (q("tox") - q("x")) * i / N, q("y") + (q("toy") - q("y")) * i / N], ...two]); } if (q("stay")) out = await pass(q("stay"), every); await touch("touchEnd", []); await run(0.3); }
    else if (what === "quit") { res.end("bye\n"); await b.close(); process.exit(0); }
    else if (what !== "look") return "look, wait, tap, hold, drag or quit\n";
    out.push(await shot()); return out.join("\n") + "\n";
  }); busy = job.catch(() => {}); job.then(t => res.end(t), e => { res.statusCode = 500; res.end(e.message + "\n"); }); }).listen(PORT, "127.0.0.1", () => console.log("ready on port " + PORT + ", pictures in " + DIR));
} catch (e) { console.error(e); process.exit(1); } });
