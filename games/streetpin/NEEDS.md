# Streetpin — Registry & Integration Notes for Claude

Everything in `docs/streetpin-next.md` is implemented on `ag/streetpin-engine`:
- Build-time photo bank (`tools/build-streetpin.js` -> `games/streetpin/content/spots.json` + `spots.js`, 126 dual-view spots / 252 geotagged Wikimedia Commons photos with photographer and license attribution).
- Pure UMD engine (`games/streetpin/engine.js`) with simultaneous pins, 60 s server deadline (`timeUp`), `waitingOn`, `autoplay`, `ranking`, `onlineOptions: ["rounds"]`, blind 3-level bots, and no-leak `"guess"` views (no `lat`/`lng`/`label`/`turn`).
- Tests (`games/streetpin/test-engine.js`) passing along with `tools/test-engines.js` (60/60), `tools/test-rankings.js` (9/9), and `server/test-series.js` (17/17).
- Vendored Leaflet 1.9.4 (`games/streetpin/vendor/`) + `RoomShell.boot("streetpin", ...)` + 104+ px bottom room-bar clearance + photo credits under every image.
- `games/streetpin/BRIEF.md` and `assets/games/streetpin/manifest.json` (image generation quota was temporarily exhausted, so `raw/` and `generated/` have `.gitkeep` ready for cover/logo/bg generation later).

## Suggested registry values (`tools/scaffold-games.js` & `tools/zh-games.js`)
- `id`: `"streetpin"`
- `name`: `"Streetpin"`
- `nameZh`: `"街景落针"`
- `pitch`: `"Inspect two street-level views from a mystery spot on Earth, drop your pin on the world map, and see who lands closest."`
- `pitchZh`: `"查看地球上同一神秘地点的两张街景照片，在世界地图上落针，看谁离真实位置最近。"`
- `content`: `"any"`
- `theme`: `{ "name": "Cartographer's Field Kit", "bg": "#122320", "ink": "#F6EFE0", "accent": "#E85D3F" }`
- `roomOptions`:
  ```json
  [
    {
      "key": "rounds",
      "label": "Rounds",
      "choices": [
        { "v": 3, "label": "3 rounds (quick)" },
        { "v": 5, "label": "5 rounds" },
        { "v": 7, "label": "7 rounds (long)" }
      ]
    }
  ]
  ```
