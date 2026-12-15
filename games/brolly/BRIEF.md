# Brolly Dash

> Stub. A real-time race for the arcade family: read `docs/arcade-contract.md` and copy `games/glowpath/` (`sim.js`, `engine.js`, `test-engine.js`, `index.html`). This page says what is different. Not registered in `games.json` until the game has a page; Claude writes `sim.js` and `engine.js` first, then Antigravity can build or restyle the page.

**Players:** 1 to 8   **Modes:** pass the phone, own phones (room code, everyone races at the same moment)
**Owner split:** Claude writes `sim.js`, `engine.js`, the tests and a first working page; Antigravity owns art and polish. Read `docs/game-contract.md` first.

Rain, hail and falling flowerpots: slide your umbrella along a ledge and dodge what drops from the clouds.

## Controls (one line)

One thumb: drag anywhere to slide left and right (the umbrella follows the finger). Tap to open the umbrella for a one-second shield.

## Rules (draft)

- Top-down-ish view of a rooftop ledge with 7 columns. Objects fall from above in waves made from the seed: hail (small, fast), flowerpots (big, slow, 2 columns wide) and coins.
- You move continuously sideways; there is no jumping. The umbrella can be opened for 1 second (a shield) with a cooldown of 5 seconds. A hit costs one of 3 raincoats.
- Coins add 3 points. Surviving is worth 1 point per second. The wave pattern speeds up over time.
- Score = seconds survived + 3 per coin + 40 per raincoat left at the end. Equal scores share a place. 45 or 60 seconds.

## Theme: Rainy rooftops

| | |
|---|---|
| Background | `#CFE8F5` |
| Text | `#1D3557` |
| Accent | `#F4A261` |
| Secondary | `#E76F51` |
| Display font | Fredoka (Google Fonts) |
| Body font | Nunito |

This theme belongs to this game alone. Do not reuse another game's look, and do not use the home page's white theme here. Small **Games** link (`href="../../"`) in a corner. Original names, art and rules text only: nothing here imitates a published game.

## What is different from Glowpath

- A falling-blocks dodger: the run is time-driven rather than distance-driven (the camera does not move), so `sim.js` has no `z`; the course is a schedule of `{t, column, kind}` spawns. The shared protocol is unchanged.
- Inputs are analogue: the log holds `[frame, column*4+1]` target positions (7 columns, 3 sub-steps each) sampled at most every 3 frames, and `[frame, 2]` for the umbrella. Keep entries per tick under the engine's 1500 limit (about 20 a second at most).
- Bots track the lowest-risk column from the next two waves; levels differ in how far ahead they look and how often they overshoot.

## Same as Glowpath (do not redesign)

- Phases `ready`, `running`, `over`; actions `ready`, `tick {from, upTo, log}`, `end` (server only); the replay-verified input log; `E.arcade` descriptor; `view` with `seed` hidden until `running`, `runners`, `mine`, `ranking`, `scores`; no `turn` key.
- 60 fixed steps a second, no `Math.random`, no `Date.now`, no `Math.sin/cos/pow/exp/log` in `sim.js` or `engine.js`.
- Three computer levels (easy, medium, hard) that really differ, run headlessly from `sim.js`; pass-the-phone is a time trial on one seed, one runner after another.
- Mobile first at 390 px, touch targets of at least 44 px, no sideways scroll, `prefers-reduced-motion` respected, sound off by default with a toggle, plain canvas 2D with no libraries and no build step.
