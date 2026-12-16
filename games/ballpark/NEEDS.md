# Needs: Ballpark (`ballpark`)

## Registry entry (`games.json`)

- **id:** `ballpark`
- **title:** `Ballpark`
- **players:** 2–8
- **modes:** pass-the-phone, room (uses server `deadline`), bots (`easy`, `medium`, `hard`)
- **onlineOptions:** `["rounds"]` (values: 5, 8, 12; default 5)
- **pitch:** Guess a real-world number before the 20-second clock runs out — closest to the bullseye wins the round.

## `tools/room-play.js` MOVES entry

- In `"guess"` phase: `{ type: "guess", value: Math.round((view.question.min + view.question.max) / 2) }`.
- In `"reveal"` phase (seat 0): `{ type: "next" }`.

## Art (deferred until image quota resets)

Three tier-1 images listed in `assets/games/ballpark/manifest.json` (`cover.png`, `logo.png`, `bg.png`). Page renders with pure CSS scoreboard and number-line reveal today.
