# Arcade contract: real-time race games

Branch `arcade-games`. Reference game: `games/glowpath/`. Read `docs/game-contract.md` first; this page only adds what a real-time game needs on top of it.

An **arcade game** is a short race (about a minute) that every phone in a room plays **at the same moment on its own screen**. Nothing travels between phones while they play. Each phone runs the same deterministic course locally, sends what it pressed, and the server checks it by running the same code.

## 1. What I kept from the brief, and what I changed

Kept: one `seed` chosen by the server; a pure, shared `sim.js` with a fixed time step; the server stamps the start time; computer players run headlessly on the same `sim.js`; the engine ranks with `ranking(state)`; pass-the-phone is a time trial on the same seed.

**Changed: phones send their inputs, not their results.** The brief proposed sparse progress ticks (distance, alive, score) plus a final result, with the server rejecting results that are faster than the maximum speed allows. A phone here sends the list of **inputs it pressed** (`[frame, code]`, about 45 pairs for a whole 60 second run, 437 bytes) and the engine **replays them through the same `sim.js`**. The score is whatever the replay produced.

Why this is better:

| | Claimed result + speed check | Input log + replay (chosen) |
|---|---|---|
| A phone can lie about its score | Yes, anything under the speed limit | No: it cannot send a score at all; extra fields are ignored (tested) |
| A lost or repeated message | Progress is lost or double counted | Every tick carries everything since the last frame the server acknowledged, so it is idempotent and self-healing (tested) |
| A phone drops | "Last tick" is a claim the engine cannot check | Progress is the verified state at the last tick the server received, exact |
| Live standings | Trusts what phones say | Derived by the server from the replay |
| Computer players | A second code path | The same path: a bot's plan is a log, ticked like a human's |
| Cost | none | `sim.js` must give bit-identical results on every device (rules in section 6) |

Verification costs nothing: replaying a full 60 second run takes **0.08 ms** of server CPU; eight phones ticking once a second cost about 0.05 ms of CPU per second (`node tools/measure-arcade.js replay`). The determinism risk is real, so it is tested across environments: `tools/arcade-ui.js` plays a run in Chromium and checks that the score the Node server computed equals the score the page's own sim reported, for two phones.

What this does **not** stop: a friend who writes a program to play perfectly. That was already accepted in the brief.

Alternatives I rejected:

- **Server-authoritative real-time simulation** (phones send inputs 10+ times a second, the server steps the world and sends frames back). Input lag makes jump timing unfair, the free plan sleeps and rooms live in memory, and it needs the connection to be good the whole minute. The local sim has none of these problems.
- **Peer-to-peer** (WebRTC). Needs STUN/TURN and a dependency-free signalling stack for no benefit when the server already sees everyone.
- **No ticks at all** (result only). Simplest, but a minute of racing without seeing anyone else is flat, and the server could not recover anything from a phone that drops. Ticks are kept, but they are cosmetic for the standings strip and the safety net for disconnects, not the source of truth.

## 2. The rate limit (measured)

The server allows 120 requests a minute per address and friends in a room share one Wi-Fi address. Measured with `node tools/measure-arcade.js limits`: real HTTP clients against the real server code, one loopback source address per scenario, 62 seconds each (the limit is a sliding 60 second window). Before the change:

| Scenario (phones behind one address) | Requests/min needed | Refused with 429 |
|---|---|---|
| 4 phones, a tick every 1 s | 240 | **54%** |
| 4 phones, a tick every 2 s | 120 | 10% |
| 4 phones, a batch every 3 s | 80 | 0% |
| 6 phones, a batch every 3 s | 120 | 14% |
| 8 phones, a batch every 3 s | 160 | **37%** |
| 8 phones, a batch every 5 s | 96 | 0% (but about 20 requests a minute of headroom for everything else the room does) |
| 8 phones, a batch every 8 s | 60 | 0% |

Two things make batching alone a poor answer. First, a room is up to 8 phones, so batching has to get to 5 seconds just to fit, and then the standings strip is five seconds stale. Second, the limit is per address: once it trips, **every** call from that Wi-Fi is refused, including the `ready` button, the host's Start and the series buttons, not just ticks.

After the change (race calls have their own budget, and do not count against the address):

| Scenario | Requests/min | Refused | Rest of the API afterwards |
|---|---|---|---|
| 4 phones, a tick every 1 s | 240 | 0 | fine |
| 8 phones, a tick every 1 s | 480 | **0** | fine |
| 8 phones, a tick every 0.5 s | 960 | 21 (over the per-phone budget) | fine |
| 1 phone, a tick every 0.25 s | 240 | 127 (a buggy or hostile phone is slowed, nobody else is) | fine |

### Recommendation: a separate per-token limit, plain HTTP, about one tick a second

- **Batching** is built in anyway (a tick is a batch of inputs, and a client never has more than one request in flight), but it is not the fix.
- **A separate per-token limit** is a few lines in `server/arcade.js`: a token bucket of 30 requests with 3 a second refill (180 a minute) per phone, and it works through every proxy and captive network a phone may sit behind. A request with an unknown token is not exempt: it counts against the address like any other. A phone in a live race that spams is refused alone.
- **A dependency-free WebSocket** (RFC 6455 framing, about 100 lines plus the upgrade handshake) would avoid the HTTP overhead and give lower latency. I did not build it because nothing in this design needs it: correctness does not depend on tick latency (the replay is exact whenever the log arrives), a tick is about 70 bytes up and 980 bytes down for eight runners, one request a second is negligible CPU, and clock accuracy does not depend on it (section 4). It also adds a failure mode HTTP does not have: some school and office networks block or kill upgraded connections.

**Tripwires for revisiting**: a game that needs more than about 2 updates a second per phone (live ghost positions, a shared moving object), or real-world reports of phones failing behind proxies for the plain POST (the existing event stream would suffer first). Then add the WebSocket next to the same `handle()` function; the engine and the protocol do not change.

## 3. Protocol

### What an engine provides

The normal engine interface plus:

```js
E.arcade = { fps: 60, countdownMs: 4000, graceMs: 12000, tickMs: 1000 }   // marks the game as a race (server/arcade.js applies its layer)
E.ranking(state)  -> number[][]                                           // required (series), as for every 2+ player game
E.botDecide(view, level, mem, rng) -> { type:"tick", from, upTo, log }    // a whole planned run; see computer players below
```

Phases `ready` → `running` → `over`. There is no `turn` key (several phones act at once, and the room bar would say "Your turn"). `view` always contains: `phase`, `me`, `names`, `fps`, `frames` (race length), `seed` (null while `ready`, so nobody can practise the course beforehand), `ready: [bool]`, `runners: [{seat, name, z, score, ...}]` (public, verified progress), `mine` (your own verified run state: a reloaded phone carries on from it), and in `over` `ranking` and `scores`.

Actions (all validated; every bad one is a plain sentence):

| Action | From | Meaning |
|---|---|---|
| `{type:"ready"}` | a seat | the page has loaded. Repeats are harmless. When every seat is ready the phase becomes `running` and the engine emits `{type:"started"}` |
| `{type:"tick", from, upTo, log}` | a seat | `log` = `[[frame, code], ...]`, sorted, inputs at frames `from..upTo-1`. The engine replays them from the seat's verified frame to `upTo`. `from` greater than the verified frame is refused ("some earlier moves did not arrive"); `from` lower is fine (resend). Max 1500 inputs per tick and 3 per frame |
| `{type:"end"}` | seat `null` only | the race clock is up: unfinished seats keep their verified progress and are marked `dnf` |

`waitingOn` = seats not ready, then seats not done. `autoplay(state, seat)` = `ready`, then a tick that changes nothing (a silent phone is not finished by the AFK sweep; the race ends by the clock). `actions()` returns a legal 60-frame tick so the conformance harness can play any game.

### What the server adds (`server/arcade.js`)

- **Time** enters through the action: for every action in a race room the server deletes any `t` the phone sent and sets `t` = milliseconds since `startAt` (server clock). The engine clamps every tick to `floor(t * fps / 1000) + 45` frames (0.75 s of slack), so **no phone can be ahead of the race clock**. The engine never reads a clock; with no `t` (pass-the-phone) there is no clamp. A clamped tick is accepted up to the clamp and the rest is resent next time.
- **startAt**: when the last seat is ready the server sets `startAt = now + countdownMs` and publishes it in the snapshot as `snapshot.arcade = { startAt, now, fps, tickMs, countdownMs, graceMs }`.
- **The end**: the engine reports `over` when every seat is done. Otherwise the server's timer ends the race at `startAt + length + graceMs` with the `end` action. Also, as soon as nobody the game is still waiting for is a person who might yet report (everyone else finished, left, or is a computer), the computers are finished at once and the race ends: a human who dies at 12 s does not wait until 60 s.
- **Computer players** are planned once, at the start, by `botDecide` from `view(state, seat)` (the seed and its verified state, which is exactly what a phone knows), and handed out over the race clock in pieces of `tickMs`, as ordinary ticks. Their progress on the standings strip is paced like a person's. They run `sim.js`, so their results are real. A tick is tagged `trusted` only when the server flushes a bot at the end.
- **Endpoint** `POST /api/rooms/:code/arcade?token=...` with `{ sync: true, tick: {from, upTo, log} }` (either or both). The reply always has `now` (server clock), `startAt`, `status`, `phase`, `acked` (the verified frame: resend from here) and `runners` (the standings). An engine refusal is `{ok:false, error, acked}` with status 200 so the phone just resends; a spammer gets 429. Progress ticks are **not** broadcast to the event stream (the reply already carries the standings); only milestones are: race started, a seat finished, race over.
- **Test knobs** (like `BOT_DELAY_MS`): `ARCADE_COUNTDOWN_MS`, `ARCADE_GRACE_MS`, `ARCADE_TICK_MS`.

### What changed in `server/server.js` (about 20 lines)

`require` + `Arcade.init(...)`; `arcade: null` on the room and `room.arcade = Arcade.attach(room)` in `startRoom`; in `applyAct`: `Arcade.stamp` before the engine and `Arcade.after` after it (plus an `opts` argument: `quiet` skips the broadcast for plain ticks, `trusted` skips the clock clamp); `pumpBots` returns early while a race is running; `snapshot.arcade`; in `handleApi` the limiter is skipped for a known race token, and one route in the handler table. Everything else is in the new module, so merging `main` should stay easy.

## 4. The clock

Goal: the countdown ends within about 100 ms on every phone.

1. The snapshot carries `startAt` (server clock) and `now`.
2. Each phone measures its offset from the server clock with **request/response samples**: `offset = server_now - (t0 + t1) / 2`, and keeps the sample with the **shortest round trip** (the least queueing, so the least asymmetry). The page takes 5 samples while it waits for the others in the `ready` phase, then keeps refining on every tick. It uses a monotonic clock (`performance.timeOrigin + performance.now()`), not `Date.now()`.
3. The sim is driven by the clock, not by `requestAnimationFrame` counts: due frame = `floor((clock - origin) * 60 / 1000)`, so a 30 fps phone steps twice per picture. After a stall the run waits (at most 20 frames at once) instead of racing ahead blind.

Measured: with the first phone's clock 5 s ahead and 60 ms of added delay on every race request, both phones began running **32 ms** apart (`tools/arcade-ui.js`, Chromium at 390 px). Expected error is at most half the one-way asymmetry (the 60 ms delay is one-sided, so about 30 ms) plus up to one 16.7 ms frame. For other networks (a simulation, not measurements of real phones: each direction a base delay plus an exponential tail, 10 000 phones per cell, `node tools/measure-arcade.js clock`):

| Network | 1 sample, p50 / p95 | best of 5, p50 / p95 | best of 8, p50 / p95 / p99 |
|---|---|---|---|
| good Wi-Fi | 2 / 9 ms | 1 / 3 ms | 1 / 2 / 3 ms |
| busy Wi-Fi | 8 / 38 ms | 3 / 12 ms | 3 / 9 / 13 ms |
| 4G | 14 / 60 ms | 5 / 20 ms | 4 / 15 / 22 ms |
| bad signal | 41 / 180 ms | 16 / 61 ms | 12 / 44 / 64 ms |

So five samples meet the goal everywhere short of a really bad signal, which is why the clock needs nothing better than HTTP. (Round trips to the deployed server from a datacenter: min 85, median 91, max 280 ms over 15 requests; the server is not near the phones, which is exactly the case the minimum-round-trip rule is for.) The rate budget covers it: the burst of 30 requests per phone covers the samples.

**Late and reloaded phones.** A phone whose page opens more than 1.5 s after `startAt` gets its own short countdown and runs from frame 0, so it has less time before the cut-off but is never thrown into the middle of the course. A phone that reloads mid-race resumes from `view.mine` (the last frame the server verified) and loses only the unacknowledged second.

## 5. Disconnects

- A phone that loses its connection **keeps playing locally** (the sim needs no network) and keeps the whole input log. When it is back, its next tick carries everything since the last acknowledged frame.
- The cut-off is `startAt + length + graceMs` (default 12 s after the end of the course). After it the engine uses the last verified frame of every silent seat (`dnf: true`); its score is its verified distance and embers, with no light bonus.
- The 25 second AFK sweep does not finish a racing seat early: `autoplay` in `running` is a tick that changes nothing, so a phone that dropped for 40 s can still come back and report.
- A player who **leaves** the room is not waited for (section 3: the sweep ends the race within 5 s of the leave if they were the last one outstanding).

## 6. Writing a game on this protocol (checklist for the next five)

1. `sim.js`, shared by browser and Node: no `Math.random`, `Date.now`, `performance.now`, timers or DOM; only `+ - * /` and `Math.floor/min/max/abs/sqrt`; **never `Math.sin/cos/pow/exp/log`** (engines may differ in the last digit and a replay would drift; `test-engine.js` greps for them). Fixed 60 steps per second. State is plain JSON. Make the course a pure function of the seed (use a small PRNG such as mulberry32 in the file itself).
2. Inputs are small integers. A run is `[frame, code]` pairs. Score is a pure function of the run state.
3. `engine.js`: copy `games/glowpath/engine.js`. It keeps `runs[seat]`, replays ticks, clamps by `t`, exposes `view`, `ranking`, `waitingOn`, `autoplay`, `botDecide`, `arcade`.
4. Computer players: three levels with real differences, and a test that hard usually beats easy (`games/glowpath/test-engine.js` shows the numbers).
5. The page: `RoomShell.boot` for room mode and `ArcadeClient` (`platform/arcade-client.js`) for the clock and ticks; pass-the-phone uses `createLocal` and one runner at a time. Copy the structure of `games/glowpath/index.html`; the drawing is the only part that is the game's own.
6. Checks: `node tools/test-engines.js <id>`, `node games/<id>/test-engine.js`, `node server/test-arcade.js`, then `tools/arcade-ui.js` (edit its selectors) at 390 px.

## 7. Series mode and arcade games

An arcade game is eligible for a series automatically (`ranking` and `maxPlayers >= 2`), and the lobby and results sheet need no change.

- **When the series records the game.** `recordSeries` runs inside `applyAct` at the moment the engine reports `isOver`: that is the last outstanding human's final accepted tick, or the server's `end` action (clock cut-off or "nobody left to wait for"). Computer players are already finished by then (flushed first). The state is frozen after that: a late tick from a phone gets `ok: true` and `status: "over"`, never an error, and its phone shows the results.
- **Whom `ranking` ranks.** Seats by score, best first, equal scores sharing a place (and so sharing points: two tied for first of four get 3.5 each). A seat that went silent is ranked by its last verified progress. A player who **left** the room mid-game is moved below everyone who stayed by `recordSeries` whatever their score, as for every game.
- **What is new in the snapshot.** `snapshot.arcade` (`startAt`, `now`, `fps`, `tickMs`, `countdownMs`, `graceMs`) from the moment a race game starts; `view.runners` and `view.mine`. `series` is unchanged.
- **How long a game takes.** Everyone ready (typically a few seconds; the AFK sweep readies a phone that never opens the page after 25 s) + 4 s countdown + the race (30 to 60 s) + up to 12 s grace only if a phone went silent. A 5 game series of 60 s races is about 7 to 8 minutes of racing.
- **Computer players in a series** score like anyone else. The series logic already skips games that cannot seat computers; Glowpath has all three levels.
- **Solo.** Glowpath seats 1 to 8. Alone in a room a series gives the lone player 1 point a game; nothing breaks, it is just meaningless.
- **Tested.** `server/test-arcade.js` plays a three game series through the real HTTP API with two computer players: game 1 a hard run, game 2 a phone that never reports (finishes last, 1 point), game 3 an easy run; every game hands out 3+2+1 points and the totals add up.

## 8. Known limits

- A phone running an old cached `sim.js` against a newer server would compute different runs; the server's replay is the truth and its score is what everyone sees. Static files are served `no-cache`, so this only matters for a deployed static site with its own cache rules: keep `sim.js` changes rare and deploy server and site together.
- A race with several silent phones waits out the 12 s grace (tunable per game with `graceMs`).
- No ghost runners yet (they would need the logs of other phones, which the server could forward; see the WebSocket tripwire).
- The sweep that ends a race after a player leaves runs every 5 seconds.
- Replay time grows with course length, not with the number of players; a 90 s race with 8 phones costs well under a millisecond per second.

## 9. Files

| File | What |
|---|---|
| `server/arcade.js`, `server/test-arcade.js` | the layer and its tests (8 tests, about 30 s, real HTTP and real timers) |
| `platform/arcade-client.js` | clock sync and tick batching for pages |
| `games/glowpath/` | the reference game: `BRIEF.md`, `sim.js`, `engine.js`, `test-engine.js`, `index.html` |
| `assets/games/glowpath/manifest.json` | optional art (the page draws everything with shapes) |
| `tools/measure-arcade.js` | the measurements on this page (`limits`, `replay`, `clock`) |
| `tools/arcade-ui.js` | browser check at 390 px: pass-the-phone and a two-phone room race with a skewed clock |
| `games/ridgeleap/*`, `tools/ridge-ui.js` | Ridge Leap, the second race game (section 11) |
| `games/brolly/*`, `tools/brolly-ui.js` | Brolly Dash, the third race game (section 12) |
| `games/skidway/*`, `platform/wheel.js`, `tools/skid-ui.js` | Skidway, the fourth race game (section 13), and its reusable steering control |
| `games/pennant/*`, `tools/pennant-ui.js` | Pennant Dash, the fifth race game (section 14) |
| `games/{sprinkle,dollhouse}/BRIEF.md` | the next two race games (not registered until they have a page) |

## 10. The second family: secret-plan games (Bump Island)

Not every "everyone at the same moment" game needs the race protocol. When players decide at the same time but nothing has to be timed to the millisecond, use the **ordinary turn contract** with several seats waited on at once:

- `waitingOn(state)` lists everyone who has not decided yet; `act` accepts each player's secret plan in any order; the engine resolves when the last live player has planned. The server's usual default move (`autoplay`) and computer-player hooks cover anyone who is away. No clock, no endpoints, no rate-limit concern: a round is one request per phone.
- A plan stays in `state` and out of every other seat's `view` until the resolve; `view` only says *who* has planned. The resolve is a pure function in a shared `sim.js` (same determinism rules as section 6), and the result travels in `view.last` (start, plans, sampled frames, end) so every phone animates the same thing.
- A short resting phase after the resolve (`bump`) makes everyone tap Next, so a quick phone does not skip the animation for the others.
- Omit the `turn` key: the room bar would say "Waiting for ..." about one person.

Choose this family over a race when a decision is the fun part (aim, bid, bluff, place), and the race family when execution is (timing, dodging). Computer players work the same way as everywhere: `botDecide(view, level, mem, rng)`, here simulating candidate plans through the shared sim.

Reference: `games/bumpisland/` (design in `docs/superpowers/specs/2026-12-15-bump-island-design.md`). Second member: `games/breeze/` (Bullseye Breeze, archery in a public wind with a hidden per-player wobble; design in `docs/superpowers/specs/2026-12-15-bullseye-breeze-design.md`), which shows how little a game of this kind needs: a 50-line `sim.js` of integer sums and the same engine skeleton. Third member: `games/boomhill/` (artillery on destructible hills, design in `docs/superpowers/specs/2026-12-15-boomhill-design.md`). It runs in two modes from one engine, **Turns** (an ordinary turn game: one seat waited on, a `turn` key) and **Volley** (everyone aims in secret, all shells fly in one shared step loop), and drops the acknowledgement phase: with `view.last.n` counting resolved shots, each phone finishes animating `last` before it shows its controls, so a fast phone cannot skip anything for the others. Its sim is the largest so far (a few hundred lines, an integer crater table instead of square roots) and bots search it directly: a hard bot simulates about 2,000 shots per decision in a few milliseconds. A possible next game: Marble Drop (one launch each onto the same seeded board). A third family, reaction duels against the server clock, belongs with the race protocol.

Files: `games/{bumpisland,breeze,boomhill}/{BRIEF.md,sim.js,engine.js,test-engine.js,index.html}`, `assets/games/{bumpisland,breeze,boomhill}/manifest.json`, `tools/bump-ui.js`, `tools/breeze-ui.js` and `tools/boom-ui.js` (390 px browser checks), and one Series test each in `server/test-arcade.js`.

## 11. The second race game (Ridge Leap): what changed when the protocol met a different input

Ridge Leap copied Glowpath's engine almost line for line (ready, running, over; replay-verified ticks; the race clock; `E.arcade`; computer players that plan a whole run). Four things differ, and they are the things the next race games will meet too:

- **An input with a duration.** The log is `[frame, 1]` for finger down and `[frame, 2]` for finger up; the hold is the gap between them. Nothing in the protocol needed to change: the engine only widened `checkLog` to codes 1 to 2. The sim reads the press at once (a hop starts in the frame of the press, so the game feels immediate) and lets the *held* state add push for up to 15 frames, so a tap and a hold are both valid inputs and a phone that loses the finger-up message cannot hop for longer than a quarter of a second. A press just before landing is kept for 6 frames (an input buffer) so a human who is a few milliseconds early is not punished; the buffer is part of the sim, so every machine agrees on it.
- **A course made of geometry, not a lane grid.** The course maker proves fairness by *simulating* the hop it promises: a gap is at most 72% of what a full hold clears at the speed you will have there (`flight`), and a step up must be reachable before you pass its wall (`heightAt`). Both found real bugs in the first draft (a gap of 1.2 m beside a step of 0.9 m could not be crossed). The test `a course ... is fair` checks every island of 150 seeds against the same two functions.
- **Computer players that use the real physics.** A bot copies its run, tries each hold length on the copy, picks the one that lands nearest the middle of the next island, and waits for the take-off point. Levels differ only in noise (hold error, take-off error, a share of blunders), so the spread in the test (easy 960, medium 1140, hard 1300 on 40 seeds) comes from skill, not from different rules. The hard bot never runs out of feathers in 300 seeds.
- **Scores that depend on consistency, not speed.** The runner moves at a fixed pace, so distance is nearly equal for everyone; the ranking comes from falls, perfect-landing streaks and stars. This is deliberate: it keeps a one-minute race decided by nerve rather than by who started 100 ms earlier, which suits the clock-sync limits in section 4.

Files: `games/ridgeleap/{BRIEF.md,sim.js,engine.js,test-engine.js,index.html}`, `assets/games/ridgeleap/manifest.json`, `tools/ridge-ui.js` (390 px browser check, two phones and a computer, countdown within 100 ms, server-verified score equals the browser's), and one Series test in `server/test-arcade.js`.

## 12. The third race game (Brolly Dash): a position as the input

Brolly Dash (a rooftop dodger) again copies Glowpath's engine. What is new:

- **An analogue input sampled into a log.** The player drags a finger; the page turns the drag into one of 25 umbrella positions (a quarter of a column apart) and sends `[frame, 10 + position]` only when the position changed and at most once every 3 frames, so a hard-dragging player produces about 20 entries a second, a tenth of the engine's per-tick limit. The sim moves the umbrella toward the last chosen position at a fixed top speed, so the log is the *intent* and the physics is the sim's: a phone cannot teleport. The shield is code 2. `checkLog` accepts exactly those codes.
- **A schedule, not a track.** The camera never moves, so the course is a list of `{f, k, x, vy}` spawns sorted by frame. Fairness is proved the same way as in Ridge Leap, by play: `a hard computer player is never hit` runs 40 seeds, and the pot rule (two pots that fall together are at least 4.2 columns apart) is checked on 150 seeds.
- **Computer players that cannot see the future.** A bot tries every umbrella position on a copy of its run and keeps the cheapest, but the copy has the spawn list switched off, so it only dodges what is already on the screen, exactly what a person sees. It found one genuine pattern problem in the first draft: two rows of hail 68 frames apart need "wait, then move", which needs a delayed plan, so the hard and medium levels try plans of the form "stay for d frames, then go to k". Levels differ in how often they look, how far ahead, how many positions they try, how often they zone out, and whether they use the shield (easy never does).
- **No distance, no early end.** Everyone survives for the same number of seconds unless they run out of raincoats, so the ranking comes from raincoats kept (40 each) and coins (3 each), the same shape of score as Ridge Leap.

Files: `games/brolly/{BRIEF.md,sim.js,engine.js,test-engine.js,index.html}`, `assets/games/brolly/manifest.json`, `tools/brolly-ui.js` (390 px browser check, two phones and a computer), and one Series test in `server/test-arcade.js`.

## 13. The fourth race game (Skidway): a car you can see, a feed twice as fast, steering that flips

Skidway is the "everyone together, same track, slippery car" race the design in `docs/superpowers/specs/2026-12-15-skidway-design.md` asked for. It is model A of that note: no collisions, so nothing about another car can change your run, and the server never has to simulate more than one car at a time. What is new:

- **Other cars are visible.** `view.runners[i]` carries `x, y, h` (position and heading, rounded to a tenth), `s` (distance along the loop), `lap`, `fin` and `f`. The race endpoint already returns `runners` on every reply, so a phone gets everybody's last *verified* position for free. The page keeps the two latest samples per car and draws a translucent ghost at the verified position plus its velocity times the frames it is behind (clamped to 1.5 s), so cars glide instead of jumping at each reply. Because ghosts cannot touch you, being a little wrong costs nothing. Velocity vectors are deliberately not in the public view (a position difference gives them).
- **A half-second tick.** `E.arcade.tickMs` is 500 (everything else uses 1000), so a rival is on average a quarter of a second plus the round trip behind. To pay for it, the per-token bucket in `server/arcade.js` now refills at **3 requests a second** (it was 1.5); the burst stays 30. Measured with eight simulated phones on one address, a real tick every 500 ms for 30 seconds each (354 requests): none refused, median round trip 2 ms, p95 3 ms, and the server was never behind a phone after a reply. This is loopback: on a phone the delay you will see is the mobile round trip, plus the 0.5 s tick, so rivals are a second or less behind. That is fine for ghosts and would not be for anything you could bump into.
- **A track, not a schedule, and a steering level as the input.** The input is `[frame, 20 + 10 + level]` for steering levels -10 to 10 (sent only on change, at most once every 3 frames) and `[frame, 2]` / `[frame, 3]` for handbrake down / up. The track is a closed loop of 600 units picked from four hand-made shapes (mirrored half the time), smoothed with three Chaikin passes, measured from the seed only. The test checks a minimum corner radius and a minimum distance between far-apart stretches on 120 seeds, so no pinch is ever unfair. Headings come from a literal 128-entry table (no sine or cosine), and a square root is the only other function.
- **Slippery on purpose.** The sideways velocity is multiplied by `1 - GRIP` each frame with `GRIP = 0.06` (a normal car is about 0.5), the handbrake cuts grip to a third and thrust to 30% while raising the turn rate to 1.5×. All three computer levels finish three laps on every track in every mode, with no resets for medium and hard.
- **Twist.** The seed schedules two or three flips (5 to 8 s long, the first after 7 to 12 s, at least 7 s apart) during which the steering level is multiplied by -1 inside the simulation. The phone knows the schedule, shows a yellow warning for the last 2 s and a magenta banner during, and everyone's flips happen at the same frames. Modes: `twist` (default), `off`, `backwards` (reversed all race). The option travels as `options.twist`; the lobby offers it (`ROOM_OPTIONS` in `tools/scaffold-games.js`).
- **Score** = distance + for a finisher 2000 + one point per frame left of the limit, so the faster finisher always wins and a non-finisher ranks by distance.
- **A reusable steering control.** `platform/wheel.js` turns a finger into a steering level and calls back on change; it knows nothing about games. Modes: drag-to-direction (default; the arrow follows the finger, up is straight on) and a wheel (a quarter turn is full lock, springs back on release). It draws with the CSS variables `--wheel-rim`, `--wheel-hub`, `--wheel-knob` and `--wheel-mark`, so each game styles it. It is not an iframe: an iframe would put another event loop between the finger and the frame counter that stamps the input.
- **The room-shell bar.** The shared bar (code, clock, Leave) is a fixed element at the bottom of the screen. In a room the page keeps its 58 px of padding so the pad sits above the bar and a thumb cannot hit Leave by accident.

Files: `games/skidway/{BRIEF.md,sim.js,engine.js,test-engine.js,index.html}`, `platform/wheel.js`, `assets/games/skidway/manifest.json`, `tools/skid-ui.js` (390 px browser check: finger drags on the pad, the wheel and the handbrake, the twist banners, two phones and a computer, with the verified score equal to what the browser ran), and a Series test in `server/test-arcade.js`.

## 14. The fifth race game (Pennant Dash): timing to the frame, and a tap stamped with its own time

Pennant Dash is a sports-day sprint to a footstep drum. It is the first game of the family where the *exact frame* of an input is the whole game, so it tests the protocol harder than the others. What is new:

- **The tap is stamped with the frame of the touch event, not the frame being drawn.** The page converts the pointer event's own `timeStamp` (the same clock as `ArcadeClient.clock()`) into a frame number and applies the tap when the simulation reaches that frame, so a slow draw or a late `requestAnimationFrame` never turns a perfect into a good. A tap whose timestamp is more than 250 ms away from the page's clock is stamped with the page's clock instead. The log is `[frame, 1]`, tiny (about 100 entries in 45 seconds), and the engine accepts only code 1.
- **Judgement windows are in frames.** Perfect is 5 frames (83 ms), good 10 (167 ms), each side of the beat. Because a beat 26 to 36 frames apart has a 21-frame window, the first tap in a window is judged and any second tap for the same beat counts as a stray tap, so mashing is punished (`mashing every 4 frames` is a test: it scores less than tapping 8 frames late on every beat).
- **The beat is the frame counter.** The drum is a list of beat frames made from the seed (three or more tempo segments, each changing by 2 to 4 frames). Audio is off by default and only decoration, and a phone with a slow speaker or a Bluetooth headset loses nothing. The phone's touch and display latency (typically 30 to 80 ms) is the same for every beat, so a player adapts to it in a few beats, but it is *not* compensated for in the engine. A per-phone offset setting would be easy to add (shift the stamped frame), and is left out because the engine cannot tell a calibration from a cheat.
- **Speed is a smoothed rhythm quality.** `q` moves a quarter of the way toward the quality of each beat (perfect 1, good 0.3, miss 0), speed is `3 + 10 q²` metres a second, so the best player runs about 13 m/s and a sloppy one about 6. The spread between computer levels (easy about 360, medium about 570, hard about 640 over 45 seconds) comes only from the timing noise and the odd forgotten beat (`sigma` 5.2, 3 and 1.3 frames).
- **Hurdles are beats, not obstacles.** A hurdle is a beat where your tap is also the jump; missing it halves `q` and halves the speed for half a second. There is no way to die and no early finish, so every phone runs until the whistle.
- **Known limit: a macro could tap perfectly.** The beats are computable from the seed, so a tampered page could send perfect taps, as a tampered page could in any game here (a bot does exactly this in the tests). The server proves the *replay* is honest, not that a person's thumb made it. For a party game with friends this is the same trust as every other game; it would matter in a ranked setting.

Files: `games/pennant/{BRIEF.md,sim.js,engine.js,test-engine.js,index.html}`, `assets/games/pennant/manifest.json`, `tools/pennant-ui.js` (390 px browser check: real taps by button, track and space bar judged on the beat, two phones and a computer, the verified score equal to what the browser ran), and a Series test in `server/test-arcade.js`.
