# Needs: Scramble Sprint (`scramble`)

## Registry entry (`games.json`)

- **id:** `scramble`
- **title:** `Scramble Sprint`
- **players:** 2–8
- **modes:** pass-the-phone, room (uses server `deadline`), bots (`easy`, `medium`, `hard`)
- **onlineOptions:** `["rounds"]` (values: 3, 5; default 3)
- **pitch:** Same 7 letters for 45 seconds — only words nobody else found score!

## `tools/room-play.js` MOVES entry

- In `"sprint"` phase: `{ type: "done" }` (or `{ type: "submit", words: [] }`).
- In `"reveal"` phase (seat 0): `{ type: "next" }`.

## Art (deferred until image quota resets)

Three tier-1 images listed in `assets/games/scramble/manifest.json` (`cover.png`, `logo.png`, `bg.png`). Page renders with CSS letterpress tiles today.
