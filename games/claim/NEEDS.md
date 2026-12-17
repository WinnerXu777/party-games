# Needs: Claimstake (`claim`)

## Registry entry (`games.json`)

- **id:** `claim`
- **title:** `Claimstake`
- **players:** 2–6
- **modes:** pass-the-phone, room, bots (`easy`, `medium`, `hard`)
- **onlineOptions:** `["size"]` (values: `"auto"`, `"small"`, `"large"`; default `"auto"`)
- **pitch:** Claim adjacent tiles and wall off pockets of empty land to capture them. Most tiles owned wins.

## `tools/room-play.js` MOVES entry

- Pick the first legal move from `view.legal`: `{ type: "claim", r: view.legal[0][0], c: view.legal[0][1] }`.

## Art (deferred until image quota resets)

Three tier-1 images listed in `assets/games/claim/manifest.json`:
1. `cover.png` (640x640) — home-page card cover
2. `logo.png` (768x256) — title lettering
3. `bg.png` (1080x1920) — survey parchment background

Page is fully playable and styled with pure CSS today.

## Look refresh notes (2026-12-17)

- The doc says the board was "about 140 px wide"; the code drew fixed 46 px tiles (230–322 px). The board now fills the width (`min(100%, 60dvh, 520px)`).
- The page had no save; it now keeps pass-and-play games in localStorage (`pg_claim_save_v1`). An engine `serialize`/`restore` pair would let the room shell and the page share one format.
- A player with no legal move is skipped by the engine without an event; a `skipped` event would let the page say so.
