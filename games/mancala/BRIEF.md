# Pebble Pit

> Wave 2 brief. If something is missing or wrong, write it in `games/mancala/NEEDS.md` and Claude will update the brief and the engine.

**Players:** 2   **Modes:** pass the phone, own phones (room code, later)
**Owner split:** Antigravity builds `games/mancala/index.html`, art, fixtures and content. Claude writes `games/mancala/engine.js` and its tests. Read `docs/game-contract.md` first.

Classic 6-pit Mancala carved in walnut wood with smooth river stones. Sow counter-clockwise, chain extra turns in your store, and capture across the board.

## Rules (what the engine implements)

- The board has 14 hollows indexed `0..13`:
  - `0..5`: Player 0's six pits (bottom row, left to right).
  - `6`: Player 0's end store (right end).
  - `7..12`: Player 1's six pits (top row, right to left).
  - `13`: Player 1's end store (left end).
- Each of the 12 small pits starts with 4 river stones (`options.stonesPerPit`, default 4; 48 stones total). Both stores start at 0.
- On your turn, pick one of your own non-empty pits. All stones from that pit are lifted and sown one-by-one counter-clockwise (`pit + 1`, wrapping `13 -> 0`), **skipping your opponent's store**.
- **Extra Turn:** If your last stone lands in your own store (`6` for Player 0, `13` for Player 1), you immediately take another turn.
- **Opposite-Pit Capture:** If your last stone lands in an empty pit on your own side AND the directly opposite pit (`12 - idx`) contains one or more stones, you capture both your last stone and all stones in the opposite pit into your store.
- **Game End:** When all six pits on either side become empty, the other player sweeps all remaining stones on their side into their own store. Whoever has more stones in their store wins (or draw if tied).

## Theme: Carved Walnut & River Stones

Warm hand-carved walnut board: deep espresso woodgrain, satin parchment typography, polished jade river pebbles, and warm amber highlights with refined Lora headings.

| | |
|---|---|
| Background | `#2D1E17` |
| Text | `#F6EBD8` |
| Accent | `#52B788` |
| Secondary | `#4A3225` |
| Display font | Lora (Google Fonts; swap for a close equivalent if it is unavailable) |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Lobby / player names & stones-per-pit option (4 or 5)
- Carved walnut Mancala board: 6 top pits (Player 1, right-to-left), 6 bottom pits (Player 0, left-to-right), two tall end stores, rendered river-stone clusters + crisp stone counts, active-side glow, extra-turn / capture callout banner
- Game over screen with final stone count comparison, winner announcement, and rematch button
- How to play

Also: a how-to-play sheet, a settings sheet (sound on/off, reduced motion respected), and a clear way to restart.

## Engine contract

Config passed to `newGame`:

```
{ players: 2, names, options: { stonesPerPit: 4 } }
```

Phases: playing → over

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{ phase, turn, me, pits: [14 ints], extraTurn: bool, lastMove?: { player, pit, landed, captured }, scores: [p0Store, p1Store], winner?: 0|1|'draw' }
```

Actions accepted by `act(state, p, action)`:

- { type:'sow', pit } sow all stones from pit index (`0..5` for Player 0, `7..12` for Player 1)

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `sowed {player, pit, path, landed}`
- `extraTurn {player}`
- `captured {player, fromPit, oppositePit, count}`
- `swept {player, count}`
- `gameOver {winner, scores}`

Hidden information: None.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/mancala/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

None.

## Art

Image prompts: `assets/games/mancala/manifest.json`. Generate, drop raw files in `assets/games/mancala/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/mancala`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, a different tool): `stone_clack`, `extra_turn_chime`, `capture_scoop`, `wood_victory`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Pass-the-phone gate shown before any private screen (not needed here as there is no hidden info; turn banner clearly announces whose turn it is).
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
9. Committed on branch `ag/mancala`, with a short note listing anything the engine needs.

When the game is ready, Claude flips its entry in `games.json` to `playable`.
