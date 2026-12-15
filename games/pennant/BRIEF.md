# Pennant Dash

> Stub. A real-time race for the arcade family: read `docs/arcade-contract.md` and copy `games/glowpath/` (`sim.js`, `engine.js`, `test-engine.js`, `index.html`). This page says what is different. Not registered in `games.json` until the game has a page; Claude writes `sim.js` and `engine.js` first, then Antigravity can build or restyle the page.

**Players:** 1 to 8   **Modes:** pass the phone, own phones (room code, everyone races at the same moment)
**Owner split:** Claude writes `sim.js`, `engine.js`, the tests and a first working page; Antigravity owns art and polish. Read `docs/game-contract.md` first.

Sports day: sprint a track of hurdles by tapping in rhythm; the better your timing, the faster you go.

## Controls (one line)

One thumb: tap anywhere. A tap near a hurdle jumps it; a tap on the beat of the footstep drum speeds you up.

## Rules (draft)

- A flat running track seen from behind. A drum beat (the footsteps) sets a tempo, 100 to 140 beats per minute, from the seed. Hurdles come on the beat at varying distances.
- Tapping within 80 ms of a beat is a **perfect** (speed up), within 160 ms is **good** (keep speed), otherwise you stumble (slow down). A tap close before a hurdle jumps it; a tap too late or too early clips it.
- Distance after 45 or 60 seconds decides, plus a small bonus per perfect streak. Equal distances share a place.

## Theme: Autumn sports day

| | |
|---|---|
| Background | `#2F5D3A` |
| Text | `#FFF8E1` |
| Accent | `#F2C14E` |
| Secondary | `#E4572E` |
| Display font | Bungee (Google Fonts) |
| Body font | Nunito |

This theme belongs to this game alone. Do not reuse another game's look, and do not use the home page's white theme here. Small **Games** link (`href="../../"`) in a corner. Original names, art and rules text only: nothing here imitates a published game.

## What is different from Glowpath

- Rhythm timing rather than spatial dodging: there are no lanes. The input is a single code (`[frame, 1]`), so logs are tiny, but timing matters to the frame, which is exactly why the shared 60 steps a second and replay exist.
- The beat comes from the seed and is derived from the frame counter, never from audio: **audio is decoration only** (sound is off by default), and the visual metronome is the real cue. A phone with audio latency must not lose.
- Bots tap at the beat plus a level-dependent error (easy +-90 ms, hard +-25 ms).

## Same as Glowpath (do not redesign)

- Phases `ready`, `running`, `over`; actions `ready`, `tick {from, upTo, log}`, `end` (server only); the replay-verified input log; `E.arcade` descriptor; `view` with `seed` hidden until `running`, `runners`, `mine`, `ranking`, `scores`; no `turn` key.
- 60 fixed steps a second, no `Math.random`, no `Date.now`, no `Math.sin/cos/pow/exp/log` in `sim.js` or `engine.js`.
- Three computer levels (easy, medium, hard) that really differ, run headlessly from `sim.js`; pass-the-phone is a time trial on one seed, one runner after another.
- Mobile first at 390 px, touch targets of at least 44 px, no sideways scroll, `prefers-reduced-motion` respected, sound off by default with a toggle, plain canvas 2D with no libraries and no build step.
