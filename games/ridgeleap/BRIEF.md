# Ridge Leap

> A real-time race for the "arcade" family: every phone hops across the same chain of floating islands at the same moment. Read `docs/arcade-contract.md` first: it explains the race protocol every game of this family shares (this game copies Glowpath's). If something is missing or wrong, write it in `games/ridgeleap/NEEDS.md` and Claude will update the brief, the engine and the simulation.

**Players:** 1 to 8   **Modes:** pass the phone, own phones (room code, everyone races at the same moment)
**Owner split:** Claude wrote `engine.js`, `sim.js`, the tests, the server side and a complete working `index.html` with procedural art (everything is drawn with canvas shapes, no image files needed). Antigravity may replace the drawing and add the art listed in `assets/games/ridgeleap/manifest.json` without touching `sim.js` or `engine.js`.

A little hopper runs by itself across floating sky islands at dawn. One thumb, one control: press to hop, keep pressing to hop higher and farther. Land in the middle of every island, grab the stars over the gaps, keep your three feathers. Everyone hops the same sky at the same time; the highest score wins.

## Rules (what the engine and the simulation implement)

- The sky is a list of islands made from a seed the server picks when the race starts. It is the same for every hopper, so the race is fair and no positions need to travel between phones.
- You run to the right by yourself, faster as you go (6 m/s rising to 9 m/s). You only choose when to hop and how long to push.
- **The hop:** finger down on an island hops at once (a tap rises about 0.5 m and flies about 2.3 m at the start speed). Keeping the finger down pushes for up to 15 more frames (a quarter of a second): the full hold rises 1.3 m and flies about 4 m at the start speed, 6 m at full speed. A press just before landing (6 frames) hops on landing.
- **Gaps** are between 1.2 m and 72% of what a full hold clears. Some islands are up to 0.9 m higher or 1.2 m lower than the last one. Running off an island's end, landing short, or hitting the side of a higher island is a **fall**.
- A fall costs one of your 3 feathers, puts you back on the island you last landed on (1.2 m from its left end), and leaves you dazed for 0.6 s. With no feather left your run ends.
- **Sinking islands** (`k: 1`, grey with arrows) start to go down a moment after you land and stop one metre lower. The next island is always lower and the gap allows for it.
- **Mushrooms** (`k: 2`, 3 m wide) throw you up by themselves, far enough to reach the next island from anywhere on the cap.
- **Wind rings** (`course.winds`), one every 70 to 130 m over a gap: after flying through one you have 80 frames in which holding the finger glides along a line of five stars, 35% faster than running. Letting go drops you.
- **The cloud path** (`k: 3` and `course.hi`), about one every 100 to 150 m: a perfect landing on the island with the gold spring, and only that, throws you up to 4 or 5 clouds about four metres above. Each cloud has a perfect middle like an island, and the gold stars (`n: 3`) count as three. You come down when the clouds end or when you miss one. Over a gap a puff of cloud throws you up again until you stand on something, so the high path never costs a feather.
- **Perfect landing:** land on a new island in its middle half. It builds a streak: each perfect landing is worth 3 points times the streak length (at most 5). Any other landing, or a fall, resets the streak.
- **Stars** (5 points each) float above gaps (higher the wider the gap) and sit in short rows on some islands. Each star counts once.
- Score = metres reached + 5 per star + streak points + 40 per feather left when time is up (only if you were still hopping at the end). Equal scores share a place.
- Race length is the host's choice: 30, 45 or 60 seconds (`options.length`, 5 to 90 allowed by the engine).
- Pass-the-phone: each hopper takes a turn on the same sky and the scores are compared at the end. Room: everyone hops together; a countdown ends at the same instant on every phone.

## Theme: Sky islands from dawn to night

The sky follows the distance: dawn, day (120 m), dusk (260 m), night (350 m), and dawn again at 600 m. The islands change with it: mint with blossom, meadow with palms, autumn, moonlight with crystals. `world.js` draws the sky, the special islands and the rings. The page itself keeps the dawn colours: violet night fading to a coral and peach horizon, mint-grass islands with plum rock underneath, a gold sun. Round friendly lettering (Baloo 2), warm body text (Nunito).

| | |
|---|---|
| Background | `#3A2A5C` |
| Text | `#FFEFD6` |
| Accent | `#FF8A5B` |
| Secondary | `#7BD8C8` |
| Display font | Baloo 2 (Google Fonts) |
| Body font | Nunito |

This theme belongs to this game alone. Do not reuse it in another game, and do not use the home page's white theme here. The small **Games** link (`href="../../"`) is in the top-left corner.

## Screens

- Setup (pass-the-phone): 1 to 6 hoppers with names, race length, How to play
- "Pass the phone to <name>" gate, then a 3-2-1-Go countdown over the sky
- The run: canvas side view (parallax clouds and far rocks, islands with a lighter middle stripe that marks the perfect zone, stars, the hopper with a hold meter above its head while pushing), HUD with score, stars, 3 feathers and a time bar, a full-width HOLD button as well as the whole canvas as the touch area
- Between hoppers: that hopper's score and the pass screen
- Final standings
- Room only: "Getting ready" list while phones load, the live standings strip during the run, "Waiting for the others" after your run ends, then the same final standings

Controls: press and hold anywhere on the canvas, or the big button, or space / arrow up. Touch targets are at least 44 px (the button is 68 px high). `prefers-reduced-motion` switches off shake, sparks, bobbing, cloud drift and camera easing. Sound is off until the player switches it on.

## Alone: medals, the run of the day, an instant restart

`ArcadeSolo` in `platform/arcade-client.js` does this for all five races. With one player the page keeps no podium: after a run it shows the medal, how far the next one is, the best so far on this phone, "Run again" (the same course, no countdown, about a third of a second) and a new course. A round button on the course starts the run again at any time. The run of the day takes its seed from the phone's date, so everyone gets the same one, and counts the best of three tries; a try is used when the run starts. Nothing leaves the phone.

`medals.js` holds bronze, silver, gold and the maker's medal for each length. `tools/race-medals.js` makes it from computer runs (the middle Easy, Medium and Hard run, and the best Hard run of 200). **Run it again after any change to `sim.js`**: `node tools/race-medals.js <id>`; the engine test fails when the file is out of date.

## The others on your screen

In a room the others are drawn see-through on your own course. A phone reports its place about once a second, so `ArcadeClient.rivals` moves each of them on at the speed between the two newest verified samples. Decoration only: the server decides the scores.

## Engine contract

Config passed to `newGame`:

```
{ players: 1..8, names, options: { length: 45 } }
```

Phases: ready → running → over. There is no `turn` key on purpose: everyone acts at once.

`view(state, p)` (p = seat, or null for the public view):

```
{ id, phase, me, n, names, fps: 60, frames, length,
  seed,                         // null in `ready`; the sky's seed once the race is running
  ready: [bool],                // who has loaded the page (ready phase)
  runners: [{ seat, name, z, score, stars, feathers, perfects, f, done, dnf, out }],   // public: everyone's verified progress (z = metres reached)
  mine,                         // your own verified run state (null for the public view and before the race), so a reloaded phone can carry on
  ranking?, scores? }           // only in `over`: ranking = number[][] best first, ties share a group
```

Actions accepted by `act(state, p, action)`:

- `{ type:'ready' }` the page has loaded (room pages send it by themselves)
- `{ type:'tick', from, upTo, log }` progress: `log` is the list of `[frame, code]` inputs (1 = finger down, 2 = finger up) from frame `from` up to frame `upTo`. The engine replays them through `sim.js`; a phone never sends a score.
- `{ type:'end' }` only the server's race clock (seat `null`) may send it

Events: `started`, `progress {seat}`, `finished {seat, score, dnf}`, `over`.

Hidden information: none, except that the seed is withheld until the race is on.

## Art

`assets/games/ridgeleap/manifest.json` lists optional sprites and backgrounds. The page draws everything with shapes so the game plays with none of them; each image that lands in `assets/games/ridgeleap/generated/` should replace its shape (wire them in `draw()` in `index.html`; keep a side view and the light from the low sun on the right).
