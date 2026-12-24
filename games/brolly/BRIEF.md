# Brolly Dash

> A real-time race for the "arcade" family: every phone dodges the same weather at the same moment. Read `docs/arcade-contract.md` first: it explains the race protocol every game of this family shares (this game copies Glowpath's). If something is missing or wrong, write it in `games/brolly/NEEDS.md` and Claude will update the brief, the engine and the simulation.

**Players:** 1 to 8   **Modes:** pass the phone, own phones (room code, everyone races at the same moment)
**Owner split:** Claude wrote `engine.js`, `sim.js`, the tests, the server side and a complete working `index.html` with procedural art (everything is drawn with canvas shapes, no image files needed). Antigravity may replace the drawing and add the art listed in `assets/games/brolly/manifest.json` without touching `sim.js` or `engine.js`.

Rain, hail and falling flowerpots: slide your umbrella along a rooftop ledge, catch the coins and keep your three raincoats dry. Everyone gets the same weather at the same time; the highest score wins.

## Rules (what the engine and the simulation implement)

- The weather is a schedule of falling things made from a seed the server picks when the race starts. It is the same for every player, so the race is fair and no positions need to travel between phones.
- A front view of a rooftop ledge, 7 columns wide. Things appear at the top (from the clouds) and fall. Your umbrella is at the bottom and slides along the ledge at up to 9 columns a second toward the position you choose (25 positions, a quarter of a column apart).
- **Hail**: small and fast. **Flowerpots**: big (two columns wide) and slow, never two close together that would shut the whole ledge. **Coins**: worth 3 points, caught by the umbrella. Everything falls faster as the race goes on (up to 45% faster after a minute).
- Anything but a coin that touches the umbrella costs one of your **3 raincoats**. You flash for one second afterwards and things bounce off harmlessly. With no raincoat left your run ends where you stand.
- **Weather**: the first 28% of the run is drizzle, then a **storm** up to 78%, then a **rainbow**. In the storm gusts push the umbrella up to 1.3 columns off your finger for about two seconds; a yellow sign shows the side one second before. Under the rainbow no more pots fall and half of the hail turns into coins (the rest is gone).
- **Kitten on a balloon**: two to four in a run, slow, swaying from side to side, worth **15 points**.
- **Roofs of different heights** (`course.roofs`): the roofs roll past from right to left at 1.5 columns a second (`ROLL`), each 0, 0.8 or 1.6 rows high and never as high as the one before. The runner hops up and down by itself and the umbrella goes with it, so on a high roof everything arrives sooner.
- **Attic windows** (`course.loot`): about twenty in a full race, more often on high roofs. The window glows, then stays open for one second (`OPEN` frames). Whoever stands in front of it while it is open gets **3 coins** (`LOOT`), once.
- **Tap** (or the OPEN UMBRELLA button, or space) opens the umbrella for one second: it blocks everything and scoops coins from 1.4 columns away instead of 0.6. After opening it needs 5 seconds before it can open again.
- Score = whole seconds survived + 3 per coin + 15 per kitten + 40 per raincoat left when time is up (only if you were still dry at the end). Equal scores share a place.
- Race length is the host's choice: 30, 45 or 60 seconds (`options.length`, 5 to 90 allowed by the engine).
- Pass-the-phone: each player takes a turn on the same weather and the scores are compared at the end. Room: everyone plays together; a countdown ends at the same instant on every phone.

## Theme: Rainy rooftops

Pale rain-washed sky, grey-blue clouds at the top, terracotta roof tiles along the bottom, an orange-and-coral umbrella. Round friendly lettering (Fredoka), warm body text (Nunito).

| | |
|---|---|
| Background | `#CFE8F5` |
| Text | `#1D3557` |
| Accent | `#F4A261` |
| Secondary | `#E76F51` |
| Display font | Fredoka (Google Fonts) |
| Body font | Nunito |

This theme belongs to this game alone. Do not reuse it in another game, and do not use the home page's white theme here. The small **Games** link (`href="../../"`) is in the top-left corner.

## Screens

- Setup (pass-the-phone): 1 to 6 players with names, race length, How to play
- "Pass the phone to <name>" gate, then a 3-2-1-Go countdown over the ledge
- The run: canvas front view, close enough that five and a quarter of the seven columns are on the screen; the camera follows the runner (clouds, rain streaks, rooftops, the ledge, falling hail, pots and coins, the umbrella with a person under it, a bubble when open), HUD with score, coins, 3 raincoats and a time bar, a full-width OPEN UMBRELLA button that fills while it recharges
- Between players: that player's score and the pass screen
- Final standings
- Room only: "Getting ready" list while phones load, the live standings strip during the run, "Waiting for the others" after your run ends, then the same final standings

Controls: drag anywhere on the canvas (relative to where the umbrella is, so your finger never hides it); a short touch with almost no movement is a tap; arrow keys and space on a keyboard. Touch targets are at least 44 px (the button is 64 px high). `prefers-reduced-motion` switches off shake, sparks, rain, cloud drift and the pots' wobble. Sound is off until the player switches it on.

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
  seed,                         // null in `ready`; the weather's seed once the race is running
  ready: [bool],                // who has loaded the page (ready phase)
  runners: [{ seat, name, secs, score, coins, cats, lives, hits, f, done, dnf, out }],   // public: everyone's verified progress
  mine,                         // your own verified run state (null for the public view and before the race), so a reloaded phone can carry on
  ranking?, scores? }           // only in `over`: ranking = number[][] best first, ties share a group
```

Actions accepted by `act(state, p, action)`:

- `{ type:'ready' }` the page has loaded (room pages send it by themselves)
- `{ type:'tick', from, upTo, log }` progress: `log` is the list of `[frame, code]` inputs from frame `from` up to frame `upTo`: `10..34` slide to position `code - 10` (the page sends at most one every 3 frames, and only when the position changed), `2` open the umbrella. The engine replays them through `sim.js`; a phone never sends a score.
- `{ type:'end' }` only the server's race clock (seat `null`) may send it

Events: `started`, `progress {seat}`, `finished {seat, score, dnf}`, `over`.

Hidden information: none, except that the seed is withheld until the race is on.

## Art

`assets/games/brolly/manifest.json` lists optional sprites and backgrounds. The page draws everything with shapes so the game plays with none of them; each image that lands in `assets/games/brolly/generated/` should replace its shape (wire them in `drawObjL()` and `drawRunner()` in `look.js`; the sky, roofs, rain, gusts and kitten are in `weather.js`; keep a front view with the light from above).
