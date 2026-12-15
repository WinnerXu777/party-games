# Skidway: design for a live multi-phone race (slippery car, reversed steering, drag wheel)

Status: **built** (see the outcome below; the rest of this note is the design as it was written). Written after reading what Antigravity put on `ag/round-six` and `ag/round-seven` (they are not on `main`).

## Outcome: what was built, and where it differs from the design

Decisions (all three answered yes by the owner): build model A first; `twist` is **on by default**; the name is Skidway. Implementation notes are in `docs/arcade-contract.md` section 13. Differences from the plan below:

- **Grip is 0.06**, not 0.1 (a normal car is about 0.5). The spike's pure-pursuit driver left the road at that grip, but a driver that steers against its *sliding* direction (heading error plus velocity error) and uses the handbrake in tight corners finishes three laps on every tested seed at every level: hard about 41 s, medium about 45 s, easy about 58 s.
- **Score** is distance driven + (for a finisher) 2000 + frames left on the clock, not gates: there are no gates, because the car is put back on the road, facing the way round, when it is more than 28 units from it, and the road itself is the checkpoint (progress is arc length along the loop).
- **Twist is the default.** First flip 7 to 12 s in, two or three flips of 5 to 8 s, 7 s apart at least, a 2 s warning. A computer notices a flip `lag` frames late (easy 32, medium 14, hard 3), which is the only way the levels differ in twist mode besides noise and look-ahead.
- **Drag-to-direction** measures the angle of the drag from straight up on the screen (not from the car's heading). Since the camera turns with the car, up is the nose, so the two are the same.
- **tickMs is 500** and the per-token budget is 3 a second (changed in `server/arcade.js`). Eight simulated phones sending real ticks for 30 seconds: nothing refused, 2 ms median. Not measured: a real phone on a mobile network.
- Race limit default is 90 s (the engine accepts 10 to 150), because a person on a slippery car takes longer than the bot.

Still not verified: real phones (drift feel, thumb comfort), the live Render instance, and the half-second feed under real mobile latency.

## 1. What Antigravity researched, and what it means for a race game

- **Round six** (`ag/round-six`): four turn or clock games (Lonely Number, Claimstake, Lantern Hunt, Once Upon a Chain). Nothing about real-time play.
- **Round seven** (`ag/round-seven`): three clock games (Ballpark, Scramble Sprint, Echo Chamber) with a server-enforced round deadline, plus three real-time documents:
  - `docs/realtime-sync-design.md`: a design for a **live shared world** (4 phones in one dungeon): server-authoritative state at 20 Hz over a WebSocket, client-side prediction with reconciliation for your own hero, 100 ms interpolation buffer for everyone else.
  - `games/torchkeep/`: a playable prototype of that design (`sim.js`, `net-loop.js`) running on a simulated bad network (LAN, home Wi-Fi 80 ms, flaky 4G 180 ms with 8% loss). It is not wired to a server.
  - `docs/light-fps-ideas.md`: eight light first-person games. Their own matrix marks the one with no shared world (Balloon Blitz) as "Arcade Race, works today, zero WebSockets" and the others as needing the 20 Hz sync.
- **Nothing there designs a car race.** The useful findings are: (1) rendering is not the bottleneck, sync is; (2) *design* hides latency better than code does (slow visible things, generous hitboxes); (3) there are two sync models and they cost very different amounts.
- **The server has no WebSocket today.** The 20 Hz model needs a new `server/ws.js` (they estimate about 100 lines) and a free Render instance that sleeps when idle.

## 2. Can everyone race together, in sync? Yes, in two different senses

| | A. Synchronised race (the arcade layer we have) | B. Live shared arena (Antigravity's 20 Hz design) |
|---|---|---|
| Everyone starts on the same frame | yes (measured: two phones within 32 ms, one with a clock 5 s off) | yes |
| Everyone drives the same track | yes (seed) | yes |
| You see the others moving | yes, as rivals drawn from the server's verified positions, about half a second behind | yes, interpolated, about 100 ms behind |
| Cars can bump each other | **no** (each phone simulates only its own car) | yes |
| Works on the free Render plan today | yes (plain HTTP) | needs a WebSocket server written, tested and kept awake |
| Cheating | impossible: the server replays the inputs | impossible: the server owns the world |
| Computer players, Series mode, replay | already work | need new code |
| One phone lagging | only that phone's view of others is stale | that car rubber-bands |

**Recommendation: build A first.** It is a real race with a shared start, a shared track and live rivals, it reuses everything that is already tested (protocol, clock sync, bots, Series, Render), and it is the better answer to "everyone together and in sync" for 1 minute games on phones. B is only needed for the one thing A cannot do, cars hitting each other, and it should wait until A shows that people want it. If they do, the work is Antigravity's `sim.js` + `net-loop.js` contract plus `server/ws.js`, and Skidway's sim moves across unchanged because both are plain pure `sim.js` modules.

## 3. The game: Skidway

A top-down race for 1 to 8 phones, 3 laps of a short looping track, about 60 to 75 seconds. Auto-gas; you only steer (and optionally hold the handbrake).

### Very slippery car
- Car state: position, velocity, heading (one of 128 directions from a literal table, so no `Math.sin` or `Math.cos`), a handbrake flag. Each frame the engine adds thrust along the heading, then removes a fraction `GRIP` of the sideways velocity. A normal car has `GRIP` about 0.5; Skidway uses **0.06 to 0.1**, so the car keeps sliding the way it was going and you steer *into* a slide.
- Handbrake (hold): halves the grip and the thrust for the held frames, so a sharp corner is a deliberate drift.
- Off the road is grass: more drag, no walls (a bounce wall in a slippery game is frustrating, and walls would make the cars' shared-track fairness harder to prove). Gates must be passed in order, so cutting across the infield does not count.
- Spike (throwaway, not committed): a simple pure-pursuit driver on a loop of about 600 units. With the steering rate at 1.4 it stays on the road at grip 0.5, 0.2 and 0.1 with zero off-road frames, and the lap count drops from 12 to 9 as the grip falls; at grip 0.06 and below it leaves the road for hundreds of frames. So 0.1 is "slippery but drivable" and 0.06 is "a real skill tier" for a harder setting. The final numbers must be tuned on a real phone: a `?grip=` dev parameter is part of the plan.

### Reversed steering mode
- Room option `twist`: `off` (default), `backwards` (the whole race is left-right reversed, announced at the countdown) and `twist` (steering flips on a schedule made from the seed: two or three flips of 5 to 8 seconds, each announced 2 seconds before by a banner and by the wheel graphic turning upside down).
- The flip is part of the sim (it multiplies the steering value by -1 while a flip is active), and the schedule comes from the seed, so **every phone is flipped at the same moment** and the engine can check it. The page only shows the warning, using the same exported function.

### Controls: a wheel component, not an iframe
- An iframe would be the wrong tool: a separate page cannot share the sim's frame counter, adds a `postMessage` delay to every touch, and splits touch events at its border. What is wanted is a **reusable control component** in `platform/wheel.js`, a canvas or DOM element drawn inside the page, with two modes the player can switch in the page (a device setting, not a room option):
  1. **Wheel**: drag the rim to rotate it; the angle gives the steering amount (-1 to 1); on release it springs back to centre.
  2. **Drag to direction** (the default): put a finger anywhere and drag; the direction of the drag, relative to the screen's up, is where you want the car to go, and the steering amount is how far that is from the car's current heading. The camera turns with the car so "up" is always the car's nose, which makes this natural.
- Both produce the same thing, a **steering level from -10 to 10**. The page sends it as `[frame, 20 + level]` only when it changes and at most once every 3 frames (the same sampling as Brolly Dash, about 20 entries a second). The engine does not know which control the player used. The handbrake is `[frame, 2]` (down) and `[frame, 3]` (up), a button the size of a thumb.
- The component can later be reused by any game that wants a wheel or a drag-to-direction pad.

### Score and ranking
- Finishing three laps ends your run. Score: 100 per gate passed, plus for a finisher 5000 minus the finishing frame, so a finisher always beats a non-finisher and an earlier finish beats a later one. Ties share a place, as in every race game. Race time limit 75 seconds (host option `length`).

### Computer players
- Pure pursuit with a lookahead scaled by speed, tried on a copy of the run with the real physics (like Ridge Leap's bots). Levels differ in lookahead, steering noise and whether they use the handbrake. The hard level must finish three laps in every test seed.

## 4. How the others show up (the "together" feeling in model A)
- The engine's `runner()` adds the verified position, heading and speed of each car to the public view. Each phone draws the rivals as translucent cars, extrapolating from the last position, plus a position badge (1st, 2nd...) from the standings.
- Today the server hands out standings once a second. For a race this is stale, so Skidway would set `tickMs` to 500 and the per-token request budget (30 burst, 1.5 a second) to 3 a second, still far below the cost of an HTTP request that replays 30 frames (measured 0.08 ms for a full run). This is the main thing to measure before promising the feel.
- No car collisions in A. A cheap and honest substitute: a **slipstream** (a car just behind another gets a short speed boost), computed by each phone from the *rival's published position*, which is not authoritative and so is left out of v1.

## 5. Plan
1. `games/skidway/sim.js` (car, track tables, gates, twist schedule) and `test-engine.js`: determinism scan, track is fair (every gate reachable), twist schedule valid, hard bot finishes, levels ordered.
2. `engine.js` (copy of Brolly's, codes 2, 3, 20..40; positions in the runner view).
3. `platform/wheel.js` plus the page; BRIEF; manifest; scaffold registration; Series test; a 390 px browser check with Playwright (drag on the wheel and on the direction pad).
4. Measure the half-second standings feed with four simulated phones before claiming it feels live.
5. Optional, later: model B for bumping, on Antigravity's contract.

## 6. Not verified
Real phones (drift feel, thumb comfort), the live Render instance, the half-second feed under real mobile latency, and the spike above is a crude one-track test, not the final physics.

## 7. Decisions for the owner (all three answered: yes to A first, `twist` on by default, the name Skidway)
1. Build A first (recommended), or go straight to B (live bumping, needs a WebSocket server first).
2. Default for `twist`: off, or `twist` on by default for the party feel.
3. The name (Skidway is a working title).
