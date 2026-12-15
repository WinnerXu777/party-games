# Word Ladder

> Wave 2 brief. If something is missing or wrong, write it in `games/ladder/NEEDS.md` and Claude will update the brief and the engine.

**Players:** 1   **Modes:** solo, daily
**Owner split:** Antigravity builds `games/ladder/index.html`, art, fixtures and content. Claude writes `games/ladder/engine.js` and its tests. Read `docs/game-contract.md` first.

Morph a 4-letter start word into the target word by changing exactly one letter per rung, using only valid English words, in as few steps as possible.

## Rules (what the engine implements)

- Each puzzle gives a 4-letter `start` word, a 4-letter `target` word, a `par` step count (shortest path length), and an optional `hint` clue.
- On each step, the player submits a 4-letter English word that differs from the current last word in the chain by **exactly one letter** (same length, 1 character substitution, no repeats).
- The engine validates that the word is in its 4-letter dictionary and differs by 1 letter; illegal words throw a plain-language error.
- Players may **Undo** their last rung, reveal the **Hint** clue, or **Give Up** to see an optimal solution path.
- Reaching the `target` word completes the puzzle in `over` phase with a star rating: 3 stars if `steps <= par`, 2 stars if `steps <= par + 2`, 1 star otherwise.
- Daily mode selects a deterministic puzzle from `content/puzzles.json` based on the date; Practice mode steps through all 40 curated puzzles.

## Theme: Wooden Letterpress

Vintage printmaker's workbench: warm rag-paper cream, dark walnut printer's ink, hand-stamped rust-vermilion accents, wooden type-block tiles, and typewriter Special Elite headings.

| | |
|---|---|
| Background | `#F5EFE2` |
| Text | `#2B1D12` |
| Accent | `#B5542D` |
| Secondary | `#E5D8BF` |
| Display font | Special Elite (Google Fonts; swap for a close equivalent if it is unavailable) |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Mode picker / Lobby (Daily Ladder vs Practice 40-puzzle set)
- Active letterpress ladder: Start word → stamped rung tiles showing which letter changed on each rung → live 4-letter slot editor (tap a letter position to swap it or type directly) → Target word goal block, Par counter, Undo, Hint, Give Up
- Solved / Game over stamp card with star rating (1–3 stars), steps vs Par, full rung trail (or optimal path if given up), and Next Puzzle button
- How to play

Also: a how-to-play sheet, a settings sheet (sound on/off, reduced motion respected), and a clear way to restart.

## Engine contract

Config passed to `newGame`:

```
{ players: 1, names, options: { mode: 'daily'|'practice', puzzleIndex: 0 } }
```

Phases: playing → over

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{ phase, mode, puzzleIndex, start, target, par, hint (only when hintUsed or over), hintUsed: bool, chain: [string], steps, maxSteps, solved?: bool, stars?: int, optimalPath?: [string] (only in over) }
```

Actions accepted by `act(state, p, action)`:

- { type:'step', word } submit the next 4-letter word in the ladder
- { type:'undo' } remove the most recent rung (if `chain.length > 1`)
- { type:'hint' } reveal the puzzle hint clue
- { type:'giveUp' } end the puzzle and reveal the optimal path
- { type:'next' } start the next puzzle

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `stepped {word, steps}`
- `undone {word}`
- `hintShown {hint}`
- `solved {steps, par, stars}`
- `gaveUp {optimalPath}`

Hidden information: `hint` until requested; `optimalPath` until `over`.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/ladder/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

- `content/puzzles.json`: 40 curated, verified solvable 4-letter word-ladder puzzles `{ start, target, par, hint }` spanning par 2 to par 7.

## Art

Image prompts: `assets/games/ladder/manifest.json`. Generate, drop raw files in `assets/games/ladder/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/ladder`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, a different tool): `typewriter_clack`, `ink_stamp`, `paper_undo`, `bell_solved`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Solo game (no pass-the-phone gate needed).
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
9. Committed on branch `ag/ladder`, with a short note listing anything the engine needs.

When the game is ready, Claude flips its entry in `games.json` to `playable`.
