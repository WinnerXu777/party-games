# Needs: Lantern Hunt (`lantern`)

## Registry entry (`games.json`)

- **id:** `lantern`
- **title:** `Lantern Hunt`
- **players:** 3–6
- **modes:** pass-the-phone, room, bots (`easy`, `medium`, `hard`)
- **onlineOptions:** `["map"]` (`"surprise"`, `"village"`, `"harbour"`, `"hill"`, `"market"`)
- **pitch:** One hidden Thief slips across 16 lantern posts while the rest hunt by footprints and noise rings. Everyone plays Thief once.

## `tools/room-play.js` MOVES entry

- In `"roundOver"` phase (seat 0): `{ type: "next" }`.
- In `"play"` phase: `{ type: "move", to }` where `to` is an adjacent post from `GameEngine.movesFrom(view.map, pos, view.turnNo)` (or current post for a Hunter).

## Art (deferred until image quota resets)

Three tier-1 images listed in `assets/games/lantern/manifest.json`:
1. `cover.png` (640x640) — home-page card cover
2. `logo.png` (768x256) — title lettering
3. `bg.png` (1080x1920) — foggy night village background

Page is fully playable with an SVG lantern map today.

## Look refresh notes (2026-12-17)

- **Save:** the engine has no `save()` / `restore()`. The page saves `{state, cfgSeats, cfgCount, cfgMap}` to `localStorage` under `pg_lantern_save_v2` and resumes after a refresh. When more than one human is playing, the thief's turn returns to the handover screen. A platform-level save (as other games use with `PartyGames.restoreLocal`) would be better.
- **Walk animation:** the view has no record of where a token came from, so the page remembers the positions it last showed and walks tokens from there. A `from` field on the `hunterMoved` event (and `thiefMoved` in the thief's own view) would make this exact in room mode after a reconnect.
- **Map coordinates:** posts sit at x 12–88 and y 10–89 in a 0–100 box. The page draws them in a `0 -4 100 108` viewBox, leaving room for skylines at the top and bottom edges. Each post's tap target has a 7-unit radius, which is 48 px at 390 wide and 44 px at 360.
