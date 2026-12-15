# Circuit Out

> Wave 2 brief. If something is missing or wrong, write it in `games/circuit/NEEDS.md` and Claude will update the brief and the engine.

**Players:** 1   **Modes:** solo, speedrun
**Owner split:** Antigravity builds `games/circuit/index.html`, art, fixtures and content. Claude writes `games/circuit/engine.js` and its tests. Read `docs/game-contract.md` first.

A 5x5 glowing printed-circuit board where every node you tap toggles itself and its four orthogonal neighbors. Power down every active node in the fewest moves.

## Rules (what the engine implements)

- The board is a 5x5 grid of circuit nodes (`0` = powered off, `1` = powered on).
- Every generated puzzle is guaranteed solvable (constructed by applying `par` distinct toggle operations from an all-off board).
- Tapping node `(r, c)` toggles `(r, c)` and its orthogonal neighbors `(r-1, c)`, `(r+1, c)`, `(r, c-1)`, `(r, c+1)` (clamped to board bounds).
- Each tap increments `moves` by 1. Players may **Reset** the current circuit back to its `initialGrid` (`moves = 0`) at any time.
- When `litCount === 0` (all 25 nodes powered off), the level completes (`over` phase) with a star rating: 3 stars if `moves <= par`, 2 stars if `moves <= par + 3`, 1 star otherwise.
- Speedrun mode tracks elapsed time across consecutive levels; Standard & Hard modes scale `par` (3–5 for Standard, 6–10 for Hard).

## Theme: Glowing PCB Board

Deep solder-mask emerald circuit board: dark pine PCB substrate, etched copper-green bus traces, crisp mint silkscreen text, bright neon-green powered LED nodes, and chunky Bungee arcade lettering.

| | |
|---|---|
| Background | `#0B1F17` |
| Text | `#D8F3DC` |
| Accent | `#52FF9A` |
| Secondary | `#143628` |
| Display font | Bungee (Google Fonts; swap for a close equivalent if it is unavailable) |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Mode / difficulty lobby (Standard, Hard, Speedrun)
- Active 5x5 PCB grid: glowing LED circuit nodes with etched trace connectors, live Moves / Par / Lit Nodes HUD, optional speedrun timer, Reset button
- Circuit Cleared (`over`) screen with 1–3 star efficiency rating, Moves vs Par, Elapsed Time, and Next Circuit button
- How to play

Also: a how-to-play sheet, a settings sheet (sound on/off, reduced motion respected), and a clear way to restart.

## Engine contract

Config passed to `newGame`:

```
{ players: 1, names, options: { difficulty: 'standard'|'hard'|'speedrun', level: 1 } }
```

Phases: playing → over

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{ phase, level, difficulty, size: 5, grid: [[0|1, ...], ...], initialGrid: [[0|1, ...], ...], moves, par, litCount, elapsedMs, solved?: bool, stars?: int, bestMoves?: int }
```

Actions accepted by `act(state, p, action)`:

- { type:'toggle', r, c } toggle node `(r, c)` and its orthogonal neighbors
- { type:'reset' } reset the grid to `initialGrid` and `moves` to 0
- { type:'next' } advance to the next circuit level

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `toggled {r, c, affected, litCount}`
- `reset`
- `solved {moves, par, stars, elapsedMs}`

Hidden information: None.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/circuit/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

None (levels are procedurally generated from known toggle sequences so every board is guaranteed solvable with exact `par`).

## Art

Image prompts: `assets/games/circuit/manifest.json`. Generate, drop raw files in `assets/games/circuit/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/circuit`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, a different tool): `relay_click`, `power_down_sweep`, `reset_blip`, `circuit_clear_chord`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Solo game (no pass-the-phone gate needed).
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
9. Committed on branch `ag/circuit`, with a short note listing anything the engine needs.

When the game is ready, Claude flips its entry in `games.json` to `playable`.
