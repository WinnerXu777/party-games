# Streetpin (`streetpin`)

**Players:** 2 to 6
**Length:** 5 minutes (default 5 rounds; options: 3, 5, 7)
**Modes:** Pass the phone, Rooms (simultaneous rounds, Shape B, 60 s round clock), Computer players (easy, medium, hard)

## Pitch

Inspect two street-level views from a mystery spot on Earth, drop your pin on the world map, and see who lands closest.

## Rules

1. Each round shows **two street-level photographs** taken at or within ~100 m of the same mystery location.
2. Every player secretly drops one pin on the interactive world map before the 60-second round clock runs out.
3. Once everyone has locked in (or time runs out), the true spot is revealed with dashed lines from every player's pin.
4. Distance is measured in kilometres (Haversine). Within 1 km scores the full **5,000 points**; farther away decays smoothly (`round(5000 * exp(-km / 2000))`). Players who do not pin before time expires score 0 for the round.
5. After `rounds` rounds (default 5), the highest total score wins (ties break by lowest total distance).
6. **Computer players** are guessing blind — they cannot see photographs and never receive the answer. Easy pins random land; medium pins near a random major city; hard pins near the centroid of the spot bank.

## Engine contract

- **Shape:** B (simultaneous rounds with a 60 s server deadline).
- **Phases:** `"guess"` -> `"reveal"` -> (next `"guess"` or `"over"`).
- **Actions:**
  - In `"guess"`: `{ type: "pin", lat, lng }` per seat; `{ type: "timeUp" }` from seat `null` (clock only).
  - In `"reveal"`: seat `0` sends `{ type: "next" }` to advance to the next round or end the game.
- **Hidden info:** During `"guess"`, `view(state, seat)` includes only `photos` (URL + attribution), `myPin` for `seat`, and `answered[i]` booleans — never `lat`, `lng`, `label`, `region`, or other players' pins. `view.turn` is omitted.
- **`deadline(state)`:** `{ key: "r<round>:guess", ms: 60000, action: { type: "timeUp" } }` during `"guess"`, else `null`.
- **`autoplay(state, seat)`:** Pins the map centre `(20, 0)` in `"guess"`, or `{ type: "next" }` for seat `0` in `"reveal"`.
- **`ranking(state)`:** Sorted by total points descending, then lowest total km ascending; ties share an inner array.
- **`onlineOptions`:** `["rounds"]` (`3`, `5`, `7`).

## Look & Feel

- **Palette:** Cartographer's Field Kit — deep pine-slate `#122320`, elevated slate `#19312D`, warm atlas vellum `#F6EFE0`, brass `#C99A3B`, signal vermilion `#E85D3F`.
- **Fonts:** Fraunces (display), Plus Jakarta Sans (UI), JetBrains Mono (coordinates & distances).
- **Map & Imagery:** Vendored Leaflet 1.9.4 + OpenStreetMap tiles (`tile.openstreetmap.org`), plus a build-time bank of geotagged dual-view street photos with photographer and license attribution.
