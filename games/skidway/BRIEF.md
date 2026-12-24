# Skidway

> A real-time race for the "arcade" family: every phone drives the same slippery track at the same moment. Read `docs/arcade-contract.md` first: it explains the race protocol every game of this family shares

**Players:** 1 to 8   **Modes:** pass the phone, own phones (room code, everyone races at the same moment)
**Owner split:** Claude wrote `engine.js`, `sim.js`, the tests, the server side, `platform/wheel.js` and a complete working `index.html` with procedural art (everything is drawn with canvas shapes, no image files needed).

Three laps round an icy night circuit in a car that drives itself: you only steer. The car keeps sliding the way it was going, so steer early and swing the back round with the handbrake. Now and then your steering flips left and right for a few seconds, everyone's at the same moments. The fastest finisher wins.

## Rules (what the engine and the simulation implement)

- The track is one of eight hand-made loops (mirrored half the time) of 600 to 700 units, in four places (harbour, forest, city, glacier; two loops each, one of them a figure of eight and one a hairpin mountain road), made from a seed the server picks when the race starts. Everybody drives the same track and starts side by side on the line, in a lane picked by seat. There are no collisions: a car can drive through another, so nobody can block anybody and the race is the same for every phone.
- The car accelerates by itself to a top speed of about 47 units a second. The road is 14 to 24 units wide and changes along the lap. Off the road the car is slowed hard. Farther than 28 units from the road it is put back on the road, facing the right way, and sits still for three quarters of a second.
- Steering sets how fast the heading turns (a level from -10 to 10). Only the heading turns at once: the car's speed keeps its old direction and the tyres remove only a sixth of the sideways slide every frame (a normal car removes about half), so it drifts through every corner.
- **On the road** (the seed decides which pads and patches are there and on which side): **boost pads** double the thrust for 0.6 seconds; **ramps** throw a car that is fast enough into the air for about half a second, where it cannot steer off its line; **packed snow** makes the tyres grip four times as hard. Two loops have a **shortcut**, a 7 unit wide track that joins the road again further on: it counts as part-way between its two ends.
- **Handbrake** (hold): the tyres almost let go and the engine eases off, but the car turns half as fast again, so it swings round in a hairpin.
- **Twist** (the default; the host can switch it off or make it permanent): the seed also schedules two or three "flips", each between 5 and 8 seconds long, the first only after the time an Easy driver needs for lap one (`lap` in `LOOPS`), so everyone has a full lap of ordinary steering, at least 5.5 seconds apart. While a flip is on every steering level is multiplied by -1. A yellow warning counts down for the 2 seconds before each flip. `twist: "backwards"` reverses the whole race, `"off"` never.
- Three laps end the run. Score = distance driven (units) + for a finisher 2000 + one point for every frame left of the race limit (so the faster finisher always scores more). Someone who did not finish scores their distance. Equal scores share a place.
- Race limit (host's choice 60, 90 or 120 seconds; the engine allows 10 to 150). A hard computer finishes in about 41 seconds, a person typically 60 to 90.
- Pass-the-phone: each driver takes a turn on the same track and the scores are compared at the end. The best run so far drives along as a ghost (its input log is replayed beside you), and "Same track" on the last screen races it again. Room: everyone races together; a countdown ends at the same instant on every phone and the other cars drift across your screen as ghosts placed from their last verified position.

## Theme: Neon night on ice

Midnight navy, an ice-white road with magenta and white kerbs, cyan and lemon neon accents, tyre marks that fade. Chunky sign lettering (Russo One), plain body text (Rubik).

| | |
|---|---|
| Background | `#0E1233` |
| Text | `#EAF4FF` |
| Accent | `#37E6FF` |
| Secondary | `#FF4FA3` |
| Display font | Russo One (Google Fonts) |
| Body font | Rubik |

This theme belongs to this game alone. Do not reuse it in another game, and do not use the home page's white theme here. The small **Games** link (`href="../../"`) is in the top-left corner.

## Screens

- Setup (pass-the-phone): 1 to 6 players with names, steering twist (surprise flips / off / always reversed), race limit, How to play
- "Pass the phone to <name>" gate, then a 3-2-1-Go countdown over the track
- The race: canvas top view, the camera turning with the car so the car always points up; a mini-map with a dot for every car; ghost cars for the others (a name over each); tyre marks; HUD with lap, score, time and (room) place; a yellow flip warning and a magenta "CONTROLS REVERSED" banner; at the bottom the steering pad (`platform/wheel.js`: drag-to-direction by default, or a wheel) and a big HANDBRAKE button
- Between players: that player's score and the pass screen
- Final standings
- Room only: "Getting ready" list while phones load, then "Waiting for the others" after your run ends, then the same final standings

Controls: touch the pad and drag toward where you want the car to go (up is straight on, sideways is full turn); the Steering button swaps it for a wheel you turn by its rim. Keyboard: arrow keys or A and D to steer, space or shift for the handbrake. Touch targets are at least 44 px.

## Alone: medals, the run of the day, an instant restart

`ArcadeSolo` in `platform/arcade-client.js` does this for all five races. With one player the page keeps no podium: after a run it shows the medal, how far the next one is, the best so far on this phone, "Run again" (the same course, no countdown, about a third of a second) and a new course. A round button on the course starts the run again at any time. The run of the day takes its seed from the phone's date, so everyone gets the same one, and counts the best of three tries; a try is used when the run starts. Nothing leaves the phone.

`medals.js` holds bronze, silver, gold and the maker's medal for each length. `tools/race-medals.js` makes it from computer runs (the middle Easy, Medium and Hard run, and the best Hard run of 200). **Run it again after any change to `sim.js`**: `node tools/race-medals.js <id>`; the engine test fails when the file is out of date.

## The others on your screen

In a room the others are drawn see-through on your own course. A phone reports its place about once a second, so `ArcadeClient.rivals` moves each of them on at the speed between the two newest verified samples. Decoration only: the server decides the scores.

## Engine contract

Config passed to `newGame`:

```
{ players: 1..8, names, options: { length: 90, twist: "twist" | "off" | "backwards", grip? } }
```

`grip` is a developer knob (0.03 to 0.5, default 0.06, a normal car is about 0.5).

Phases: ready → running → over. There is no `turn` key on purpose: everyone acts at once.

`view(state, p)` (p = seat, or null for the public view):

```
{ id, phase, me, n, names, fps: 60, frames, length, twist, grip, laps: 3,
  seed,                         // null in `ready`; the track's seed once the race is running
  ready: [bool],
  runners: [{ seat, name, secs, score, lap, frac, s, x, y, h, fin, f, done, dnf }],   // public: everyone's verified position, so phones can draw the others
  mine,                         // your own verified run state (null for the public view and before the race)
  ranking?, scores? }           // only in `over`
```

Actions: `{type:'ready'}`; `{type:'tick', from, upTo, log}` where `log` is a list of `[frame, code]`: `20..40` steering level `code - 30` (a level stays until the next one; the page sends at most one change every 3 frames), `2` handbrake down, `3` handbrake up; `{type:'end'}` only the server's race clock may send it.

Events: `started`, `progress {seat}`, `finished {seat, score, dnf}`, `over`.

Hidden information: none, except that the seed is withheld until the race is on.

## Files

`sim.js` (the run, shared with the server), `engine.js`, `places.js` (the ground, the road and the scenery of the four places), `look.js` (sound, settings, car art), `index.html`.

## Art

`assets/games/skidway/manifest.json` lists optional sprites and backgrounds. The page draws everything with shapes so the game plays with none of them; each image that lands in `assets/games/skidway/generated/` should replace a drawn shape.
