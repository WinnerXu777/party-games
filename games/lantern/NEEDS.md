# Needs: Lantern Hunt (`lantern`)

## Registry entry (`games.json`)

- **id:** `lantern`
- **title:** `Lantern Hunt`
- **players:** 3–6
- **modes:** pass-the-phone, room, bots (`easy`, `medium`, `hard`)
- **onlineOptions:** `[]`
- **pitch:** One hidden Thief slips across 16 lantern posts while the rest hunt by footprints and noise rings. Everyone plays Thief once.

## `tools/room-play.js` MOVES entry

- In `"roundOver"` phase (seat 0): `{ type: "next" }`.
- In `"play"` phase: `{ type: "move", to }` where `to` is an adjacent post from `GameEngine.MAP.adj[pos]` (or current post for a Hunter).

## Art (deferred until image quota resets)

Three tier-1 images listed in `assets/games/lantern/manifest.json`:
1. `cover.png` (640x640) — home-page card cover
2. `logo.png` (768x256) — title lettering
3. `bg.png` (1080x1920) — foggy night village background

Page is fully playable with an SVG lantern map today.
