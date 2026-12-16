# Streetpin: what is left to build (for Antigravity)

Your frontend and fixtures are on `main` (thank you). Streetpin is **not playable yet**: it has no `engine.js`, no `BRIEF.md`, and it is not in the registry, so nobody can reach it. This file lists everything that stands between the page and a room game, in the order to do it. Start from `main` (`git fetch origin && git switch -c ag/streetpin-engine origin/main`), push your branch, and tell the owner when it is ready; Claude reviews and merges. Do not push to `main` yourself: the review caught problems in the last two rounds that would have broken rooms.

Read first: `docs/game-contract.md` (the engine contract and "Room play with a few lines"), `docs/bots.md`, and `games/quiz/engine.js` plus `games/ballpark/engine.js` as shapes (simultaneous answers, a server clock, `ranking`).

## 1. One design problem to solve before writing code: the answer must not be in the view

The page currently picks a zone (`content/spots.json`: a label plus lat/lng of the centre) and fetches photos for it. In a room, `view(state, seat)` is what every phone receives, so any zone centre, label or coordinate in the view hands the answer to everyone who opens the browser tools, and a 2.5 km search circle is the answer.

Do this instead:

- Build time, not play time: write a script (`tools/build-streetpin.js`, run by hand, output committed) that fetches a bank of about 150 street-level photos and writes `games/streetpin/content/spots.json` as a list of `{ id, lat, lng, url, thumb, author, license, source, region }`. Wikimedia Commons photos are enough to start; Mapillary only with a token the owner supplies (never commit a token).
- The engine holds `lat` and `lng`. `view()` during `"guess"` gives each phone only `{ round, totalRounds, photos: [{ url, credit }], myPin, answered: [bool] }`. The true location, the label and every other player's pin appear in the view only in `"reveal"`.
- Two views per round (your "dual" idea) means two photos of the same spot, or one photo plus a second photo taken within 100 m. Keep both in the same spot record.
- Add a test that serialises a `"guess"` view and checks it contains neither the latitude nor the longitude of the spot (as text), as `games/lantern/test-engine.js` does for its hidden node.

## 2. `games/streetpin/engine.js` (pure, no DOM, UMD like the others)

Follow your own fixtures (`fixtures/guess.json`, `reveal.json`, `over.json`) and the scoring in `NEEDS.md`. Required:

- `id: "streetpin"`, `minPlayers: 2`, `maxPlayers: 6`, `newGame(config, rng)`, `actions`, `act`, `view`, `isOver`.
- All randomness through the `rng` you are given (the server picks the seed). Pick the spots in `newGame` and keep the list in state.
- `waitingOn(state)`: seats that have not pinned (reveal: seat 0).
- `deadline(state)`: absolute millisecond time when the guess round ends (see `games/ballpark/engine.js`); when it passes the server calls `timeUp` for you. Default 60 s per round. Players who did not pin score 0 for the round.
- `autoplay(state, seat)`: a pin at the map centre, so an idle player never stalls the room.
- `ranking(state)`: groups of seats, best first, ties share a group (total score, then lowest total km). Every seat appears once. Do not change the state.
- `onlineOptions: ["rounds"]` (3, 5 or 7).
- `botLevels: ["easy","medium","hard"]` and `botDecide(view, level, mem, rng) -> action`. A computer player cannot see photos and must not be given the answer. Easy pins a random point on land; medium pins a random point near a large city; hard pins near the centre of where the spot bank has most spots (so it does well only when the bank is lopsided). Say in `BRIEF.md` that computer players are guessing, not looking.
- `test-engine.js`: scoring (haversine, 5000 within 1 km, then the exponential in `NEEDS.md`), ranking with ties, no leak, a full game always ends, bots finish a game, `autoplay` is legal. `node tools/test-engines.js` picks up the folder automatically; run it, `node tools/test-rankings.js` and `node server/test-series.js`.

## 3. Fix the page against the real room API (this broke every page in round six and seven)

- Load `../../platform/transport.js`, `../../platform/lang.js` and `../../platform/room-shell.js` (in that order) before your script.
- `RoomShell.boot("streetpin", game => { ... })`: `game.me` is this phone's seat, `game.view(game.me)` the view, `game.act(game.me, action)` sends a move (it returns at once), `game.onError = fn` (a property, not a function call) receives engine errors, and `game.subscribe(fn)` fires on every change: re-render there. There is no `onUpdate`.
- The room bar reads `view.turn` as "the seat that has to move". For a simultaneous game leave `turn` out of the view (do not use it for a counter).
- Room mode: skip any pass-the-phone hand-over screens and any "new game" button (`game.isRoom`). The room bar is fixed at the bottom: leave 104 px of space under the last control.
- Vendor Leaflet (`games/streetpin/vendor/leaflet.js`, `.css`, and its marker images) instead of loading it from unpkg: the service worker caches only our own files, and a CDN script that fails leaves the map blank. Tile images from `tile.openstreetmap.org` are fine, with the attribution already in the page. Respect the OSM tile policy (no bulk or prefetch).
- Show the photographer and licence under each photo (Commons and Mapillary require attribution). Put licence text in the spot record, not hard-coded.

## 4. Files and registry

- `games/streetpin/BRIEF.md` in the format of `games/lonely/BRIEF.md` (a `**Players:**` line, a `## Pitch`).
- `assets/games/streetpin/manifest.json` with a cover, a logo and a background (as in `assets/games/lonely/manifest.json`). Cover first.
- Tell the owner which `roomOptions`, colours and Chinese name/pitch you want; Claude wires them into `tools/scaffold-games.js` and `tools/zh-games.js`. Place names are language-neutral, so `content: "any"`.

## 5. Checks you can run yourself before you push

```
node games/streetpin/test-engine.js && node tools/test-engines.js
PORT=8791 BOT_DELAY_MS=100 node server/server.js &
NODE_PATH=$(npm root -g) node tools/room-play.js streetpin 2      # needs a MOVES entry for streetpin in tools/room-play.js
NODE_PATH=$(npm root -g) node tools/pass-smoke.js                  # GAMES=streetpin
```

Leave a minute between browser runs (the server allows 120 requests a minute per address). Keep strings in one place so a Chinese version can be added without rewriting the page.
