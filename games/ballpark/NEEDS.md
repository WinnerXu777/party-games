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

## Look refresh (look/social-b)

- **Doc vs code:** the doc says "a red Enter a number banner at the top that stays". Validation is now inline under the field.
- **Clock in pass-the-phone mode.** The engine's 20 s clock is a server `deadline`, so locally there was no clock. The page now
  runs a 20 s clock per player, starting when they tap past the gate; at zero it locks in the current slider value (the slider
  always holds a valid number). After a refresh mid-guess that player's clock starts again from 20.
- **Clock in rooms.** The page mirrors the room shell's clock (`#rs-bar .rs-clock`, `data-left` / `data-at`) into the scoreboard
  digits. A documented way to read the room's deadline (for example `g.clock()`) would be cleaner than reading the bar.
- **Save/restore** was missing in pass-the-phone mode: the page now saves engine state plus the seat setup (`pg_ballpark_save_v1`).
