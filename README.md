# Party Games

A platform of mobile-friendly party games: card, board, word, drawing and social games for groups, played on the phones people already have.

Starting point: [Calculate 24](https://github.com/WinnerXu777/calculate-24), a single-file game that proved small games can ship fast on free hosting.

## Games

| Game | Status | Where |
|---|---|---|
| **Dune Derby** | playable prototype | [`games/dune-derby/`](games/dune-derby/) |

**Dune Derby** is a camel-racing betting game for 2–6 players sharing one phone. It is drawn **top-down on a looping track**: five camels run clockwise and stack on each other, while a black camel (Dusk) and a white camel (Dawn) run **backwards** and carry whoever is on their back. You bet on legs and on the overall winner and loser, and you drop Oasis and Quicksand traps. It animates every hop, dice roll and payout. The rules engine is a pure function `(state, action) -> new state`, so the same code can later run on a server for room-code play.

To play locally, serve the repo root and open the page (a server is needed for generated art to load):

```bash
python3 -m http.server 8000      # then open http://localhost:8000/games/dune-derby/
node games/dune-derby/test-engine.js   # rules tests (15 tests incl. 4,000 random full games)
```

## Art pipeline

[`assets/`](assets/) is the hand-off folder for generated art (Nano Banana Pro via Antigravity or any image tool). `assets/manifest.json` lists every image with a ready prompt; `assets/README.md` explains the workflow; `assets/tools/postprocess.py` turns raw model output into game-ready sprites. Drop art in and the game picks it up automatically, no code changes.

## Planning

- [`docs/game-candidates.md`](docs/game-candidates.md): seventeen game candidates, a suggested launch order and platform options.
- [`docs/brainstorm.html`](docs/brainstorm.html): the same list as an interactive page (filter, star favourites, copy a shortlist).

## Direction (draft)

- Each game is a plain function `(state, action) -> new state`, so it runs in the browser for pass-the-phone play and on a server for room-code play.
- Ship pass-the-phone games first (no server), then add live rooms.
- Every game gets its own name, art and content; only classic mechanics are reused.
