# Party Games

A platform of mobile-friendly party games: card, board, word, drawing and social games for groups, played on the phones people already have.

The home page is white and quiet. Every game wears its own theme: Dune Derby is a desert sunset, Calculate 24 is a school notebook, and each game on the way has its own look planned.

## Run it

```bash
python3 -m http.server 8000      # then open http://localhost:8000/
node games/dune-derby/test-engine.js   # Dune Derby rules tests (24 tests incl. 4,000 random full games)
```

A server is needed (not `file://`) because the home page reads `games.json` and games read generated art.

## Games

| Game | Status | Theme |
|---|---|---|
| **Dune Derby** | playable, [`games/dune-derby/`](games/dune-derby/) | desert sunset, top-down looping track, two rogue camels |
| **Calculate 24** | playable, [`games/calculate-24/`](games/calculate-24/) | school notebook |
| **Midnight Manor 子夜深宅** | playable (pass the phone), [`games/manor/`](games/manor/); Chinese garden-mansion theme, art polish next | lacquer black, vermilion and lantern gold |
| Odd One Out, Werewolf Night, Make 24 Race, Liar's Dice, Word Grid Spies, Pass the Charades, Telephone Doodle, Caption Clash, Spectrum Dial, One Word Clue, Bluff Cards, Crazy Eights Plus, Blind Hand, Secret Missions, Hidden Fleet, Hot Potato Prompts | workspace ready, frontend and art in progress | one theme each, see each `BRIEF.md` |

## How the repo is organised

```
index.html            the home page (reads games.json)
games.json            registry: which games exist, which are playable, covers
games/<id>/           one folder per game: BRIEF.md, index.html, engine.js, fixtures/, content/
platform/             shared code every game uses (transport.js)
assets/               art pipeline: manifest.json + tools; assets/games/<id>/ for each game's own art
docs/                 game-contract.md (how frontend and rules engine fit together), planning docs
tools/                scaffold-games.js (regenerates the per-game briefs, manifests and registry)
AGENTS.md             who owns what and how to hand work over
```

Two collaborators build the games: Antigravity makes the art and the frontend of each game, Claude writes the rules engines and the backend, reviews the work and wires it together. [`AGENTS.md`](AGENTS.md) and [`docs/game-contract.md`](docs/game-contract.md) explain the split.

## Art pipeline

[`assets/`](assets/) is the hand-off folder for generated art (Nano Banana Pro via Antigravity or any image tool). Each manifest lists every image with a ready prompt; `assets/tools/postprocess.py` turns raw model output into game-ready sprites. Drop art in and the game picks it up automatically.

## Planning

- [`docs/game-candidates.md`](docs/game-candidates.md): seventeen game candidates, a suggested launch order and platform options.
- [`docs/brainstorm.html`](docs/brainstorm.html): the same list as an interactive page.

## Direction

- Each game is a pure rules engine `(state, player, action) -> new state + events`, so it runs in the browser for pass-the-phone play and on a server for room-code play.
- Ship pass-the-phone games first (no server), then add live rooms.

## Online rooms (friends on separate phones)

`server/server.js` is a small Node server (no dependencies) that keeps each room's real game state and sends every phone only its own view. Rooms live at the platform level: friends open the shared lobby (`/lobby/`), one makes a room, the rest type the 4-letter code or tap the invite link, and the host picks which game to play. After a game the room goes back to the lobby with the same people, so the group can pick another. The host can also add computer players (easy, medium or hard) to fill empty seats; see `docs/bots.md`.

```
node server/server.js          # http://localhost:8787 serves the site and the rooms (PORT=... to change)
node server/test-server.js     # server tests
```

It needs a host that keeps one Node process running (Fly, Render, Railway; the `Dockerfile` works on all of them). Vercel hosts the static pages only. To use a separate room server, set `window.PARTY_SERVER = "https://your-server"` in `platform/config.js` (and `ALLOWED_ORIGIN` on the server). Without a reachable server the game shows "online rooms are not connected yet" and pass-the-phone still works. Rooms live in memory, so a server restart ends running games. Playable online today: Midnight Manor (with computer players). Dune Derby has its rules engine and computer players, but no room screen yet. Other games join once they have a rules engine (`games/<id>/engine.js`); see `docs/game-contract.md`.
- Every game gets its own name, art and content; only classic mechanics are reused.
