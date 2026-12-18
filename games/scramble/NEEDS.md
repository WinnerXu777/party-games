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

## Look refresh (look/social-b)

- The local 45 s sprint clock is page-side, so after a refresh mid-sprint the player is sent back to the pass gate and the clock restarts for that seat. An engine-side deadline (like room mode's `rs-clock`) would let the page resume the exact remaining time.
- how_to_refine_look.md said the tile row wraps the 7th tile at 360 px. Tiles now size from `--tw` so all seven sit in one row at 360.
