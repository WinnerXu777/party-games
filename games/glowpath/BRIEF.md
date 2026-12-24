# Glowpath

> Reference game for the real-time "arcade" family. Read `docs/arcade-contract.md` first: it explains the race protocol every game of this family shares. If something is missing or wrong, write it in `games/glowpath/NEEDS.md` and Claude will update the brief, the engine and the simulation.

**Players:** 1 to 8   **Modes:** pass the phone, own phones (room code, everyone races at the same moment)
**Owner split:** Claude wrote `engine.js`, `sim.js`, the tests, the server side and a complete working `index.html` with procedural art (everything is drawn with canvas shapes, no image files needed). Antigravity may replace the drawing and add the art listed in `assets/games/glowpath/manifest.json` without touching `sim.js` or `engine.js`.

A lamplighter runs through a cave at night for one minute, three lanes wide. Dodge stones and pillars, leap the chasms, gather embers. Every light that goes out makes the cave darker. Everyone runs the same cave at the same time; the most light wins.

## Rules (what the engine and the simulation implement)

- The cave is made from a seed the server picks when the race starts. It is the same for every runner, so the race is fair and no positions need to travel between phones.
- You run forward by yourself, faster as time passes (7.5 m/s rising to a 14 m/s cap). You only choose a lane (left, middle, right) and when to jump.
- **Stones** (low): jump over them. **Pillars** (tall): you must change lane. **Chasms**: jump across, or take a lane without one. **Low beams**: slide under (0.57 s; pressed in the air it drops you to the ground first), or change lane. Each row can be passed with a lane change, a jump or a slide.
- The path runs through **four places**: the cave first, then a crystal hall, an underground river and a temple in an order the seed picks, changing about every 15 seconds (by distance, so everyone sees the same course). Each place makes its own obstacle twice as likely: stones, pillars, chasms, beams.
- **Side paths** (`course.sides`, lane -1 on the left or 3 on the right): one lane thick with embers, with something to jump or slide under every few metres. You can step in from the outer lane in the first 7 m and must then stay until it joins again.
- A hit or a fall costs one of your 3 lights, slows you for a moment and shields you for 1.3 s. With no light left your run ends where you stand.
- **Embers** are worth 4 points each; the floating ones over stones and chasms need a jump. **Oil** adds a light (or 3 embers if you are already at 3).
- Score = metres run + 4 per ember + 60 per light still burning when time is up (only if you were still running at the end). Equal scores share a place.
- Race length is the host's choice: 30, 45 or 60 seconds (`options.length`, 5 to 90 allowed by the engine).
- Pass-the-phone: each runner takes a turn on the same cave and the scores are compared at the end. Room: everyone runs together; a countdown ends at the same instant on every phone.

## Theme: Lantern in the cave

Deep blue-black cave, warm amber lantern light, teal glow-crystals. Rounded display lettering (Lilita One), friendly body text (Quicksand).

| | |
|---|---|
| Background | `#0E1B2C` |
| Text | `#FFF3D6` |
| Accent | `#FFB84D` |
| Secondary | `#3FD0C9` |
| Display font | Lilita One (Google Fonts) |
| Body font | Quicksand |

This theme belongs to this game alone. Do not reuse it in another game, and do not use the home page's white theme here. The small **Games** link (`href="../../"`) is in the top-left corner.

## Screens

- Setup (pass-the-phone): 1 to 6 runners with names, run length, How to play
- "Pass the phone to <name>" gate, then a 3-2-1-Go countdown over the cave
- The run: canvas cave in perspective (3 lanes, parallax cave walls, stones, pillars, chasms, embers, oil), HUD with score, embers, 3 lanterns and a time bar, controls (swipe or tap, four big buttons), the lantern light shrinks as lights go out
- Between runners: that runner's score and the pass screen
- Final standings
- Room only: "Getting ready" list while phones load, the live standings strip during the run, "Waiting for the others" after your run ends, then the same final standings

Controls: swipe left or right (or the arrow buttons) to change lane; tap, swipe up, or the JUMP button to jump; swipe down or the SLIDE button to slide; keyboard arrows and space. Touch targets are at least 44 px (the pad buttons are at least 52 px high). `prefers-reduced-motion` switches off shake, sparks, bobbing and lane easing. Sound is off until the player switches it on.

## Alone: medals, the run of the day, an instant restart

`ArcadeSolo` in `platform/arcade-client.js` does this for all five races. With one player the page keeps no podium: after a run it shows the medal, how far the next one is, the best so far on this phone, "Run again" (the same course, no countdown, about a third of a second) and a new course. A round button on the course starts the run again at any time. The run of the day takes its seed from the phone's date, so everyone gets the same one, and counts the best of three tries; a try is used when the run starts. Nothing leaves the phone.

`medals.js` holds bronze, silver, gold and the maker's medal for each length. `tools/race-medals.js` makes it from computer runs (the middle Easy, Medium and Hard run, and the best Hard run of 200). **Run it again after any change to `sim.js`**: `node tools/race-medals.js <id>`; the engine test fails when the file is out of date.

## The others on your screen

In a room the others are drawn see-through on your own course. A phone reports its place about once a second, so `ArcadeClient.rivals` moves each of them on at the speed between the two newest verified samples. Decoration only: the server decides the scores.

## Engine contract

Config passed to `newGame`:

```
{ players: 1..8, names, options: { length: 60 } }
```

Phases: ready → running → over. There is no `turn` key on purpose: everyone acts at once.

`view(state, p)` (p = seat, or null for the public view):

```
{ id, phase, me, n, names, fps: 60, frames, length,
  seed,                         // null in `ready`; the cave's seed once the race is running
  ready: [bool],                // who has loaded the page (ready phase)
  runners: [{ seat, name, z, score, embers, lives, f, done, dnf, out }],   // public: everyone's verified progress
  mine,                         // your own verified run state (null for the public view and before the race), so a reloaded phone can carry on
  ranking?, scores? }           // only in `over`: ranking = number[][] best first, ties share a group
```

Actions accepted by `act(state, p, action)`:

- `{ type:'ready' }` the page has loaded (room pages send it by themselves)
- `{ type:'tick', from, upTo, log }` progress: `log` is the list of `[frame, code]` inputs (1 left, 2 right, 3 jump, 4 slide) from frame `from` up to frame `upTo`. The engine replays them through `sim.js`; a phone never sends a score.
- `{ type:'end' }` only the server's race clock (seat `null`) may send it

Events: `started`, `progress {seat}`, `finished {seat, score, dnf}`, `over`.

Hidden information: none, except that the seed is withheld until the race is on.

## Art

`assets/games/glowpath/manifest.json` lists optional sprites and backgrounds. The page draws everything with shapes so the game plays with none of them; each image that lands in `assets/games/glowpath/generated/` should replace its shape (wire them in `draw()` in `index.html`; keep one camera angle and the same light direction).
