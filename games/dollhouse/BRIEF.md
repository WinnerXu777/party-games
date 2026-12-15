# Dollhouse Dash

> Stub. A real-time race for the arcade family: read `docs/arcade-contract.md` and copy `games/glowpath/` (`sim.js`, `engine.js`, `test-engine.js`, `index.html`). This page says what is different. Not registered in `games.json` until the game has a page; Claude writes `sim.js` and `engine.js` first, then Antigravity can build or restyle the page.

**Players:** 1 to 8   **Modes:** pass the phone, own phones (room code, everyone races at the same moment)
**Owner split:** Claude writes `sim.js`, `engine.js`, the tests and a first working page; Antigravity owns art and polish. Read `docs/game-contract.md` first.

Run through a giant dollhouse: at every doorway pick the right door before the music box runs down.

## Controls (one line)

One thumb: tap the left, middle or right door. A wrong door is a closet: you lose a second.

## Rules (draft)

- A corridor of 40 doorways, each with three doors. Exactly one door per doorway leads forward; the other two are closets (a one second delay) or a trapdoor (a three second delay, rarer later on).
- The correct door is a **hint pattern from the seed** that a sharp player can read: a small clue on the wall (a painting, a rug colour) points to it, and the clue rule changes every 10 doorways (the game announces the new rule).
- Every phone sees the same house, so the right way is the same for everyone; speed and reading skill decide. Score = doorways passed in the time (60 s) with a bonus per streak of first-try doors.

## Theme: Dollhouse

| | |
|---|---|
| Background | `#F6E7D8` |
| Text | `#4A2C2A` |
| Accent | `#C8553D` |
| Secondary | `#6C8EAD` |
| Display font | Lilita One (Google Fonts) |
| Body font | Quicksand |

This theme belongs to this game alone. Do not reuse another game's look, and do not use the home page's white theme here. Small **Games** link (`href="../../"`) in a corner. Original names, art and rules text only: nothing here imitates a published game.

## What is different from Glowpath

- A reading/decision game rather than reflexes: inputs are rare (one per doorway, `[frame, door]`), and the course is a list of `{door, clue, penalty}` records. Delays are frames of enforced waiting inside the sim.
- Because the answer is the same for everyone, the engine must keep the seed secret until `running` (already the Glowpath rule) and `view` must never hold the list of correct doors, only the clue pictures for doorways already reached.
- Bots read the clue with a probability by level (easy 55%, medium 80%, hard 96%) and pick at random otherwise.

## Same as Glowpath (do not redesign)

- Phases `ready`, `running`, `over`; actions `ready`, `tick {from, upTo, log}`, `end` (server only); the replay-verified input log; `E.arcade` descriptor; `view` with `seed` hidden until `running`, `runners`, `mine`, `ranking`, `scores`; no `turn` key.
- 60 fixed steps a second, no `Math.random`, no `Date.now`, no `Math.sin/cos/pow/exp/log` in `sim.js` or `engine.js`.
- Three computer levels (easy, medium, hard) that really differ, run headlessly from `sim.js`; pass-the-phone is a time trial on one seed, one runner after another.
- Mobile first at 390 px, touch targets of at least 44 px, no sideways scroll, `prefers-reduced-motion` respected, sound off by default with a toggle, plain canvas 2D with no libraries and no build step.
