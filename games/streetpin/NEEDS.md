# Streetpin — Needs for Claude

## 1. Registry entry (`games.json`)
Please add `streetpin` to `games.json` once `engine.js` is wired:
- `id`: `"streetpin"`
- `name`: `"Streetpin"`
- `nameZh`: `"街景落针"`
- `min`: `2`, `max`: `6`
- `modes`: `["pass", "room"]`
- `pitch`: `"Inspect two street-level views from a mystery spot on Earth, drop your pin on the world map, and see who lands closest."`
- `theme`: `{ "name": "Cartographer's Field Kit", "bg": "#122320", "ink": "#F6EFE0", "accent": "#E85D3F" }`
- `roomOptions`: `rounds` (`3`, `5`, `7`)

## 2. External-hosts note
This game uses Option 2 (zero-cost, no-billing stack):
- **Leaflet 1.9.4** (unpkg CDN) + **OpenStreetMap** map tiles (`tile.openstreetmap.org`) for the interactive pin-drop map.
- **Mapillary API v4** (`graph.mapillary.com/images`) when the user supplies their own free `MLY|...` Client Token in `localStorage` (never committed).
- **Wikimedia Commons GeoSearch API** (`commons.wikimedia.org/w/api.php` with `origin=*`) as a zero-token instant-play street photo source, plus an offline SVG field-sketch fallback.

If we want zero external CDN script dependencies in production, Leaflet 1.9.4 JS/CSS can be vendored under `games/streetpin/vendor/`.

## 3. Engine contract (`games/streetpin/engine.js`)
Fixtures in `games/streetpin/fixtures/` (`guess.json`, `reveal.json`, `over.json`) define the exact `view(state, p)` shapes:
- **Config:** `{ players, names, options: { rounds: 3 | 5 | 7 } }`
- **Phases:** `"guess"` -> `"reveal"` -> `"over"`
- **Actions:**
  - `{ type: "pin", lat, lng }` (during `"guess"` — in room mode all players can submit simultaneously without seeing each other's pins until `"reveal"`!)
  - `{ type: "nextRound" }` (during `"reveal"`, advances to next round or `"over"`)
- **Scoring:** Haversine distance in km; `points = km <= 1 ? 5000 : Math.round(5000 * Math.exp(-km / 2000))`.
- **Ranking:** Sort by total `score` descending (tie-break by lowest total `km`), returning `number[][]` for series mode.
- **Mapillary / photo fetching:** In room mode, the host/server (or deterministic zone seed from `content/spots.json`) picks the zone/image IDs so every player in the room sees the exact same two Street Views.
