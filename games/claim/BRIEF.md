# Claimstake (`claim`)

**Players:** 2 to 6
**Length:** 8 minutes
**Modes:** Pass the phone, Rooms (turn-based, Shape A), Computer players (easy, medium, hard)

## Pitch

Claim tiles, wall off pockets of territory, and out-grow your neighbours.

## Rules

1. **Land:** Option `land`: `"surprise"` (default, picks one), `"open"` (a square), `"island"`, `"river"` (valley with bridges), `"crescent"` or `"twins"` (two islands with bridges). Each shape has a small (2 players), medium (3–4) and large (5–6) version; option `size` may override to `"small"` or `"large"`. Open country is `5x5`, `6x6` or `7x7`.
2. **Ground:** Option `ground`: `"mixed"` (default) scatters special tiles, `"plain"` leaves them out.
   - **Gold** counts 2 points.
   - **Forest** takes two turns: the first clears the trees, and then anyone beside the tile can claim it.
   - **Mountains and water** cannot be claimed and count as walls. Mountains never cut the land in two.
   - **Bridges** are ordinary tiles worth 1 point.
3. **Claiming:** Your first stake goes on open ground (not gold, forest or a bridge). On every later turn, pick one empty tile orthogonally adjacent to any tile you already own.
4. **Enclosing rule:** Immediately after you claim a tile, every orthogonally connected region of empty tiles is checked. If an empty region touches at least one of your tiles, touches **zero** opponent tiles, and is smaller than half the claimable land, you immediately claim every tile in it, trees and gold included.
5. **End of game:** If a player has no legal adjacent empty tiles, their turn is skipped. When the board is full or no player can move, the game ends. Most points wins. Ties stay tied.

## Engine contract

- **Shape:** A (turn-based).
- **Actions:** `{ type: "claim", r, c }`.
- **`ranking(state)`:** Sorted by `scores` descending, ties grouped, every seat once, no mutation.
- **`onlineOptions`:** `["size", "land", "ground"]`.
- **View:** `land`, `rows`, `cols`, `terrain` (one `TERRAIN` value per tile), `board` (-2 water or mountain, -1 empty, else the seat), `enclosed`, `counts` (tiles), `scores` (points), `lastMove { player, r, c, cleared, points, enclosedCells }`, `legal`.
- **Events:** `claimed { player, r, c, enclosed, points }`, `cleared { player, r, c }`, `over { winners }`.
- **Bots:** `easy` (random legal), `medium` (greedy by tiles gained), `hard` (1-move enclosure lookahead + blocks leader, < 200 ms per move).

## Look & Feel

- **Palette:** Cartographer's Survey Map — parchment `#F5EFE0`, dark loam `#231F1A`, muted sepia `#6B6052`, and 6 high-contrast player banner inks (terracotta `#C84B31`, forest `#2D6A4F`, cobalt `#2B59C3`, plum `#7B2CBF`, ochre `#C98A1B`, teal `#0E7C7B`).
- **Fonts:** Bitter (display/headings), Plus Jakarta Sans (UI), JetBrains Mono (scores).
- **Art:** Zero images required — CSS-drawn survey grid with staked corner pegs and hatched enclosed territory.
