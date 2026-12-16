# Claimstake (`claim`)

**Players:** 2 to 6
**Length:** 8 minutes
**Modes:** Pass the phone, Rooms (turn-based, Shape A), Computer players (easy, medium, hard)

## Pitch

Claim tiles, wall off pockets of territory, and out-grow your neighbours.

## Rules

1. **Board size:** Determined by player count (`5x5` for 2 players, `6x6` for 3–4 players, `7x7` for 5–6 players). Option `size` may override to `"small"` (`5x5`) or `"large"` (`7x7`).
2. **Claiming:** On your first turn, claim any empty tile on the board. On every later turn, claim one empty tile orthogonally adjacent (up, down, left, right) to any tile you already own.
3. **Enclosing rule:** Immediately after you claim a tile, every orthogonally connected region of empty tiles is checked. If an empty region touches at least one of your tiles, touches **zero** opponent tiles (only your tiles and/or the board edge), and is smaller than half the board (`size < floor(totalTiles / 2)`), you immediately claim every empty tile in that region as your enclosed territory.
4. **End of game:** If a player has no legal adjacent empty tiles, their turn is skipped. When the board is full or no player can move, the game ends. Most tiles owned (including enclosed tiles) wins. Ties stay tied.

## Engine contract

- **Shape:** A (turn-based).
- **Actions:** `{ type: "claim", r, c }`.
- **`ranking(state)`:** Sorted by tiles owned (including enclosed) descending, ties grouped, every seat once, no mutation.
- **`onlineOptions`:** `["size"]` (`"auto"`, `"small"`, `"large"`).
- **Bots:** `easy` (random legal), `medium` (greedy by tiles gained), `hard` (1-move enclosure lookahead + blocks leader, < 200 ms per move).

## Look & Feel

- **Palette:** Cartographer's Survey Map — parchment `#F5EFE0`, dark loam `#231F1A`, muted sepia `#6B6052`, and 6 high-contrast player banner inks (terracotta `#C84B31`, forest `#2D6A4F`, cobalt `#2B59C3`, plum `#7B2CBF`, ochre `#C98A1B`, teal `#0E7C7B`).
- **Fonts:** Bitter (display/headings), Plus Jakarta Sans (UI), JetBrains Mono (scores).
- **Art:** Zero images required — CSS-drawn survey grid with staked corner pegs and hatched enclosed territory.
