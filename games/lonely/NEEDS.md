# Needs: Lonely Number (`lonely`)

## Registry entry (`games.json`)

- **id:** `lonely`
- **title:** `Lonely Number`
- **players:** 3–8
- **modes:** pass-the-phone, room, bots (`easy`, `medium`, `hard`)
- **onlineOptions:** `["rounds"]` (values: 5, 8, 12; default 8)
- **pitch:** Pick a secret number from 1 to N. The lowest number nobody else picked wins the round.

## `tools/room-play.js` MOVES entry

- In `"pick"` phase: `{ type: "lock", n: 1 }` (or any `1..view.maxNum`).
- In `"reveal"` phase (seat 0): `{ type: "next" }`.

## Art (deferred until image quota resets)

Three tier-1 images listed in `assets/games/lonely/manifest.json`:
1. `cover.png` (640x640) — home-page card cover
2. `logo.png` (768x256) — title lettering
3. `bg.png` (1080x1920) — midnight slate vault background

Page is fully playable and styled with pure CSS today.

## Look refresh (look/social-b)

- **Save/restore** was missing in pass-the-phone mode: the page now saves engine state, seats and bot memory
  (`pg_lonely_save_v1`) and restores it after a refresh, with the pass-the-phone gate.
- The scoreboard chips already show this round's +3 while the reveal plays, because the view's scores include it. A
  `scoresBefore` field in `lastReveal` would let the page count the score up when the winner's coin lights.
- Coins drop in seat order (the view has no pick order); that is fine for a secret pick.
