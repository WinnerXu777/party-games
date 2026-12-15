# Sprinkle Sprint

> Stub. A real-time race for the arcade family: read `docs/arcade-contract.md` and copy `games/glowpath/` (`sim.js`, `engine.js`, `test-engine.js`, `index.html`). This page says what is different. Not registered in `games.json` until the game has a page; Claude writes `sim.js` and `engine.js` first, then Antigravity can build or restyle the page.

**Players:** 1 to 8   **Modes:** pass the phone, own phones (room code, everyone races at the same moment)
**Owner split:** Claude writes `sim.js`, `engine.js`, the tests and a first working page; Antigravity owns art and polish. Read `docs/game-contract.md` first.

Ride the conveyor belts of a candy factory and scoop up as many sprinkles as you can before the shift whistle.

## Controls (one line)

One thumb: swipe or tap left and right to change belt (5 belts). The belts carry you; tap the middle to grab (a short magnet pulse).

## Rules (draft)

- Five conveyor belts run toward you. Sprinkles come in lines, zigzags and fat clusters; gummy bears (bad) hide in some of them. Collecting several of one colour in a row builds a combo multiplier, a bear or a missed sprinkle breaks it.
- There are no lives and no way to be knocked out: the game is about the route you choose. A grab pulse pulls sprinkles from the neighbouring belts for 0.4 s (cooldown 3 s).
- Score = sprinkles x current multiplier (up to x5). Equal scores share a place. 45 or 60 seconds.

## Theme: Candy factory

| | |
|---|---|
| Background | `#FFE3EC` |
| Text | `#5A1E3C` |
| Accent | `#FF4F9A` |
| Secondary | `#44C2B3` |
| Display font | Chewy (Google Fonts) |
| Body font | Quicksand |

This theme belongs to this game alone. Do not reuse another game's look, and do not use the home page's white theme here. Small **Games** link (`href="../../"`) in a corner. Original names, art and rules text only: nothing here imitates a published game.

## What is different from Glowpath

- A collect game: no obstacles to die on, so the interesting difference from Glowpath is the **score function** (combos) and the **belt layout** from the seed; `sim.js` has `lane` (5 of them), a combo counter and a magnet cooldown. Protocol, ticks, replay and clock are unchanged.
- Because nobody can be knocked out, every runner is `done` only at the end of the clock: the engine never ends a run early, and the server's early-finish rule (nobody left to wait for) is what ends a game with computers.
- Bots score belts by value ahead (the same lane-cost idea as Glowpath's `laneCost`); levels differ in lookahead and in whether they use the grab pulse.

## Same as Glowpath (do not redesign)

- Phases `ready`, `running`, `over`; actions `ready`, `tick {from, upTo, log}`, `end` (server only); the replay-verified input log; `E.arcade` descriptor; `view` with `seed` hidden until `running`, `runners`, `mine`, `ranking`, `scores`; no `turn` key.
- 60 fixed steps a second, no `Math.random`, no `Date.now`, no `Math.sin/cos/pow/exp/log` in `sim.js` or `engine.js`.
- Three computer levels (easy, medium, hard) that really differ, run headlessly from `sim.js`; pass-the-phone is a time trial on one seed, one runner after another.
- Mobile first at 390 px, touch targets of at least 44 px, no sideways scroll, `prefers-reduced-motion` respected, sound off by default with a toggle, plain canvas 2D with no libraries and no build step.
