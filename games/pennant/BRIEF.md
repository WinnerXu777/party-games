# Pennant Dash

> A real-time race for the "arcade" family: every phone runs the same sports-day sprint at the same moment, to the same drum. Read `docs/arcade-contract.md` first: it explains the race protocol every game of this family shares

**Players:** 1 to 8   **Modes:** pass the phone, own phones (room code, everyone races at the same moment)
**Owner split:** Claude wrote `engine.js`, `sim.js`, the tests, the server side and a complete working `index.html` with procedural art (everything is drawn with canvas shapes, no image files needed).

Sports day: sprint down a track by tapping in time with the footstep drum. The better your timing, the faster you run, and on every hurdle beat your tap is the jump. The runner who gets furthest wins.

## Rules (what the engine and the simulation implement)

- The drum is a list of beat frames made from a seed the server picks when the race starts: about 106 to 133 beats a minute, changing tempo every 20 to 30 beats by 2 to 4 frames. It is the same for every player. The first beat is 1.2 seconds after the whistle.
- The only input is a tap, `[frame, 1]`. A tap within **5 frames (83 ms)** of the next unjudged beat is **perfect**, within **10 frames (167 ms)** it is **good**. A tap anywhere else, or a second tap for a beat already taken, is a **stray tap**. A beat with no tap by 10 frames after it is a **miss**.
- Speed is `3 + 10 q²` metres a second, where `q` (0 to 1, starting at 0.3) is a rhythm quality smoothed over the last few beats: a perfect pulls it a quarter of the way to 1, a good a quarter of the way to 0.3, a miss a quarter of the way to 0, a stray tap multiplies it by 0.9. Precision is worth a lot (about 12.9 m/s for someone perfect, about 6 for someone who is merely good, about 4 for someone who never taps) and mashing is worse than tapping late.
- About one beat in four is a **hurdle** (gaps of 2 to 6 beats, never in the first six beats). The tap on a hurdle beat is the jump. Missing it **clips** the hurdle: `q` is halved and the runner is at half speed for 30 frames.
- Score = whole metres run + 5 for every fifth perfect in a row. There is no early end: every runner runs until the whistle (30, 45 or 60 seconds, `options.length`, 10 to 90 allowed by the engine). Equal scores share a place.
- The beat comes from the frame counter, never from audio: **sound is only decoration** and is off by default. The page stamps each tap with the frame of the touch event itself (not the frame it is drawing), so a slow frame never costs a perfect. A phone with a slow speaker loses nothing.
- Pass-the-phone: each runner takes a turn on the same drum and hurdles and the scores are compared at the end. Room: everyone runs together; a countdown ends at the same instant on every phone and the standings pills show everyone's last verified score.

## Music and crowd (`band.js`, the page only)

The brass band's tune is composed from `course.beats` and the seed, so every note falls on a beat or halfway to the next, also when the drum changes tempo. The race starts with the drums alone. Every ten perfect taps bring in one more instrument: tuba, trombones, trumpet, piccolo, cymbals. A missed beat sends them all home but the drums. The stands fill up, the cheering gets louder and people line the track as the run without a miss gets longer. Notes are handed to the speaker 170 ms ahead so they sound on the beat. The settings sheet has its own Music switch. None of this touches the score.

## Theme: Autumn sports day

Warm peach sky, a row of orange and gold autumn trees, a terracotta running track with chalk lines, bunting along both sides, a sprinter seen from behind. Chunky slab lettering (Alfa Slab One), friendly body text (Mulish).

| | |
|---|---|
| Background | `#2F5D3A` |
| Text | `#FFF8E1` |
| Accent | `#F2C14E` |
| Secondary | `#E4572E` |
| Display font | Alfa Slab One (Google Fonts) |
| Body font | Mulish |

This theme belongs to this game alone. Do not reuse it in another game, and do not use the home page's white theme here. The small **Games** link (`href="../../"`) is in the top-left corner.

## Screens

- Setup (pass-the-phone): 1 to 6 players with names, race length, How to play
- "Pass the phone to <name>" gate, then a 3-2-1-Go countdown over the track
- The race: canvas view from behind the runner (sky, trees, the track running into the distance, bunting, a chalk line for every beat and a hurdle for every hurdle beat running toward a yellow target bar at the runner's feet, the sprinter jumping or stumbling), HUD with tempo (beats a minute), score and time, a time bar, "PERFECT! / good (early) / good (late) / stray tap / missed / CLIPPED!" feedback, a streak counter, and a full-width TAP button. Tapping anywhere on the track also counts. Room only: standings pills and a place.
- Between players: that player's score, metres, perfect, good, missed and clipped
- Final standings
- Room only: "Getting ready" list while phones load, "Waiting for the others" after your run ends, then the same final standings

Controls: tap anywhere on the track, on the big button, or press the space bar. Touch targets are at least 44 px.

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
  seed,                         // null in `ready`; the drum's seed once the race is running
  ready: [bool],
  runners: [{ seat, name, secs, score, dist, streak, perfect, good, miss, clip, f, done, dnf }],   // public: everyone's verified progress
  mine,                         // your own verified run state (null for the public view and before the race)
  ranking?, scores? }           // only in `over`
```

Actions: `{type:'ready'}`; `{type:'tick', from, upTo, log}` where `log` is a list of `[frame, 1]`; `{type:'end'}` only the server's race clock may send it.

Events: `started`, `progress {seat}`, `finished {seat, score, dnf}`, `over`.

Hidden information: none, except that the seed is withheld until the race is on.

## Art

`assets/games/pennant/manifest.json` lists optional sprites and backgrounds. The page draws everything with shapes so the game plays with none of them; each image that lands in `assets/games/pennant/generated/` should replace a drawn shape.
