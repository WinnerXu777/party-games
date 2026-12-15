# Hex Chain

> Wave 2 brief. If something is missing or wrong, write it in `games/hex/NEEDS.md` and Claude will update the brief and the engine.

**Players:** 2   **Modes:** pass the phone, own phones (room code, later)
**Owner split:** Antigravity builds `games/hex/index.html`, art, fixtures and content. Claude writes `games/hex/engine.js` and its tests. Read `docs/game-contract.md` first.

Place glazed ceramic hex tiles on a 9x9 diamond board to forge an unbroken bridge between your two opposite edges. Draws are mathematically impossible.

## Rules (what the engine implements)

- The board is a 9x9 parallelogram of hexagonal cells `(r, c)` where `0 <= r < 9` and `0 <= c < 9`. Each interior hex has 6 neighbors: `(-1,0), (-1,1), (0,-1), (0,1), (1,-1), (1,0)`.
- Player 0 (Terracotta) connects the **Top** edge (`r = 0`) to the **Bottom** edge (`r = 8`).
- Player 1 (Cream Gold) connects the **Left** edge (`c = 0`) to the **Right** edge (`c = 8`).
- **Pie Rule (Turn-1 Swap):** After Player 0 places the very first tile (entering `opening` phase for Player 1), Player 1 may either place their own tile normally OR invoke **Swap** (`{ type: 'swap' }`), claiming Player 0's first tile as their own (reflected or kept as Player 1's color) and passing the turn back to Player 0.
- Thereafter in `playing`, players alternate placing one tile of their color on any empty hex.
- The first player to form an unbroken chain of their tiles touching both of their assigned opposite edges wins immediately.

## Theme: Moroccan Ceramic Tile

Glazed midnight-cobalt zellige courtyard: deep indigo-teal tilework, warm sunlit cream inscriptions, hand-fired terracotta clay hexes, and ornate Cinzel serif titles.

| | |
|---|---|
| Background | `#132A3E` |
| Text | `#FDF6E3` |
| Accent | `#E07A5F` |
| Secondary | `#1F4361` |
| Display font | Cinzel (Google Fonts; swap for a close equivalent if it is unavailable) |
| Body font | Nunito |

This theme belongs to this game alone. The home page is white; do not use its look here, and do not reuse another game's look. Add a small **Games** link (`href="../../"`) in a corner, drawn in this game's style.

## Screens to build

- Lobby / player names & Pie Rule toggle
- Opening turn with prominent Turn-1 Swap ("Pie Rule") option banner
- SVG 9x9 hexagonal diamond board with colored opposite edge bars (Terracotta Top/Bottom, Cream Gold Left/Right), tap-to-place hex tiles, last-move medallion highlight
- Game over screen with glowing winning chain path highlighted across the SVG board and rematch button
- How to play

Also: a how-to-play sheet, a settings sheet (sound on/off, reduced motion respected), and a clear way to restart.

## Engine contract

Config passed to `newGame`:

```
{ players: 2, names, options: { size: 9, pieRule: true } }
```

Phases: opening → playing → over

`view(state, p)` returns (fields marked private are only present for the player who may see them):

```
{ phase, size, turn, me, board: [[null|0|1, ...], ...], canSwap: bool, swapped: bool, lastMove: { r, c }|null, moveCount, winner?: 0|1, winPath?: [[r, c], ...] }
```

Actions accepted by `act(state, p, action)`:

- { type:'place', r, c } place current player's tile at row `r`, col `c`
- { type:'swap' } (only valid when `canSwap` is true in `opening`) swap first move under the Pie Rule

Events returned from `act` (for animation; the UI must also render correctly from `view()` alone):

- `placed {player, r, c}`
- `swapped {player}`
- `gameOver {winner, winPath}`

Hidden information: None.

The shapes above are the contract. Claude implements the engine to match. Build the frontend against fixtures in `games/hex/fixtures/` (one JSON file per phase containing a sample `view`), then switch to the real engine once `engine.js` exists. Use `PartyGames.createLocal(GameEngine, config)` from `platform/transport.js`.

## Content to write

None.

## Art

Image prompts: `assets/games/hex/manifest.json`. Generate, drop raw files in `assets/games/hex/raw/`, run `python3 assets/tools/postprocess.py --dir assets/games/hex`. Where an image is missing, render the element with CSS or inline SVG instead; the game must work with no generated art. A `cover.png` (1:1) is used on the home page shelf.

Sound ideas (optional, a different tool): `ceramic_clink`, `tile_swap`, `chain_complete_chime`.

## Definition of done

1. Works at 360 px wide and up, no sideways scroll, tap targets at least 44 px, visible keyboard focus, respects reduced motion.
2. Every screen listed above exists and matches this theme. Nothing from any other game or the home page's white look appears.
3. Rules are not re-implemented in the frontend. Everything the player may see comes from `game.view(p)`; hidden information is never in the DOM before it should be.
4. Pass-the-phone gate shown before any private screen (not needed here as there is no hidden info; turn banner clearly announces whose turn it is).
5. Illegal actions show the engine's error message in plain words.
6. A refresh does not lose the game (use `game.save()` and localStorage in try/catch).
7. Fixtures exist for every phase and match the view shapes above.
8. No external requests except Google Fonts. No secrets in the repo.
9. Committed on branch `ag/hex`, with a short note listing anything the engine needs.

When the game is ready, Claude flips its entry in `games.json` to `playable`.
