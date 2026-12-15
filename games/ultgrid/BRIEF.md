# Ultimate Grid

> Wave 2 brief. If something is missing or wrong, write it in `games/ultgrid/NEEDS.md` and Claude will update the brief and the engine.

**Players:** 2   **Modes:** pass the phone, own phones (room code, later)
**Owner split:** Antigravity builds `games/ultgrid/index.html`, art, fixtures and content. Claude writes `games/ultgrid/engine.js` and its tests. Read `docs/game-contract.md` first.

Nine nested Tic-Tac-Toe boards in a 3x3 grid. Where you play sends your opponent to the matching mini-board. Win three mini-boards in a row to claim the blueprint.

## Rules (what the engine implements)

- The board is a 3x3 macro-grid of 3x3 mini-boards (81 cells total). Player 0 plays X (drafting red) and Player 1 plays O (navy ink).
- On the first move, Player 0 may play in any cell of any mini-board.
- Every move in cell `c` (0..8) of a mini-board sends the opponent to mini-board `c` on their next turn.
- If the target mini-board is already won or completely full (drawn), the next player gets a **free choice** and may play in any open cell of any unresolved mini-board.
- Winning 3 in a row inside a mini-board claims that mini-board on the macro-grid. A full mini-board with no 3-in-a-row is marked drawn.
- First player to win 3 mini-boards in a row (horizontal, vertical, or diagonal) on the macro-grid wins the game. If no open mini-boards remain and nobody has 3 in a row, the game ends in a draw (or optional tie-breaker by most mini-boards won).

## Theme: Architectural Drafting

Crisp architectural drafting vellum: warm off-white paper with faint millimeter gridlines, deep navy ink linework, drafting-red X stamps, subtle beige framing, and technical Oswald headings.

| | |
|---|---|
| Background | `#F4F1EA` |
| Text | `#1B263B` |
| Accent | `#D94E3B` |
| Secondary | `#E2DCD0` |
| Display font | Oswald (Google Fonts; swap for a close equivalent if it is unavailable) |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Lobby / player names & rule options
- Active drafting board: 3x3 macro-grid containing nine 3x3 mini-boards, active-board highlight ring, last-move indicator, won mini-board overlays (big X / O stamp), turn banner
- Game over banner with winning macro line highlight, mini-board tally, and rematch button
- How to play

Also: a how-to-play sheet, a settings sheet (sound on/off, reduced motion respected), and a clear way to restart.

## Engine contract

Config passed to `newGame`:

```
{ players: 2, names, options: { freeChoiceOnWonBoard: true } }
```

Phases: playing → over

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{ phase, turn, me, boards: [9 arrays of 9 cells (null|0|1)], macroBoard: [9 values: null|0|1|'draw'], activeBoard: int|null, lastMove: { board, cell }|null, moveCount, winner?: 0|1|'draw', winLine?: [int, int, int] }
```

Actions accepted by `act(state, p, action)`:

- { type:'play', board, cell } place current player's mark in mini-board `board` (0..8) at cell `cell` (0..8)

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `move {player, board, cell}`
- `subBoardWon {player, board}`
- `subBoardDraw {board}`
- `gameOver {winner, winLine}`

Hidden information: None.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/ultgrid/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

None.

## Art

Image prompts: `assets/games/ultgrid/manifest.json`. Generate, drop raw files in `assets/games/ultgrid/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/ultgrid`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, a different tool): `pencil_mark`, `board_claim_stamp`, `free_choice_chime`, `victory_chord`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Pass-the-phone gate shown before any private screen (not needed here as there is no hidden info; turn banner clearly announces whose turn it is).
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
9. Committed on branch `ag/ultgrid`, with a short note listing anything the engine needs.

When the game is ready, Claude flips its entry in `games.json` to `playable`.
