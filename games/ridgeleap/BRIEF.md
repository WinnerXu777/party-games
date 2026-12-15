# Ridge Leap

> Stub. A real-time race for the arcade family: read `docs/arcade-contract.md` and copy `games/glowpath/` (`sim.js`, `engine.js`, `test-engine.js`, `index.html`). This page says what is different. Not registered in `games.json` until the game has a page; Claude writes `sim.js` and `engine.js` first, then Antigravity can build or restyle the page.

**Players:** 1 to 8   **Modes:** pass the phone, own phones (room code, everyone races at the same moment)
**Owner split:** Claude writes `sim.js`, `engine.js`, the tests and a first working page; Antigravity owns art and polish. Read `docs/game-contract.md` first.

A side-scrolling hop across floating sky islands at dawn: every tap launches, and how long you hold sets how high and far.

## Controls (one line)

One thumb: tap to hop, hold to hop higher and farther. Nothing else.

## Rules (draft)

- A side view, not three lanes: your runner crosses a chain of floating islands separated by gaps of different widths. Speed rises slowly over the race.
- Hop height and distance depend on how long the finger stays down (0 to 0.25 s of hold). Landing short of an island costs one of 3 feathers and puts you back on the last island you left; with none left the run ends.
- Stars float above the gaps and over tall rocks; wide gaps need a full hold, small ones a tap. A perfect landing (centre of the island) adds a streak bonus.
- Score = metres + 5 per star + a streak bonus + 40 per feather left when time is up. Equal scores share a place. 45 or 60 seconds.

## Theme: Sky islands at dawn

| | |
|---|---|
| Background | `#3A2A5C` |
| Text | `#FFEFD6` |
| Accent | `#FF8A5B` |
| Secondary | `#7BD8C8` |
| Display font | Baloo 2 (Google Fonts) |
| Body font | Nunito |

This theme belongs to this game alone. Do not reuse another game's look, and do not use the home page's white theme here. Small **Games** link (`href="../../"`) in a corner. Original names, art and rules text only: nothing here imitates a published game.

## What is different from Glowpath

- Side view and one input with a duration: the log is `[frame, 1]` for press and `[frame, 2]` for release, so a hold is two entries. `sim.js` has a vertical axis only (no lanes) and an analogue jump; everything else (protocol, ticks, replay, clock, bots) is copied from Glowpath unchanged.
- The course is a list of islands (`x`, `width`, `height`) and gaps from the seed, with a minimum island length so a perfect player can always chain hops (test: the hard bot never dies).
- Bots decide the hold from the distance to the next gap; levels differ in how precisely they time the release.

## Same as Glowpath (do not redesign)

- Phases `ready`, `running`, `over`; actions `ready`, `tick {from, upTo, log}`, `end` (server only); the replay-verified input log; `E.arcade` descriptor; `view` with `seed` hidden until `running`, `runners`, `mine`, `ranking`, `scores`; no `turn` key.
- 60 fixed steps a second, no `Math.random`, no `Date.now`, no `Math.sin/cos/pow/exp/log` in `sim.js` or `engine.js`.
- Three computer levels (easy, medium, hard) that really differ, run headlessly from `sim.js`; pass-the-phone is a time trial on one seed, one runner after another.
- Mobile first at 390 px, touch targets of at least 44 px, no sideways scroll, `prefers-reduced-motion` respected, sound off by default with a toggle, plain canvas 2D with no libraries and no build step.
