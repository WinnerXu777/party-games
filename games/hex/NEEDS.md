# Hex Chain: notes from the look refresh (look/boards)

- **Doc vs code:** the doc's "Terracotta ↕ / Ivory ↔" labels assume the old upright rhombus. The board is now turned 60° so its long diagonal runs down the phone, which makes each hex as wide as the screen allows. Terracotta still joins its two row edges (now upper-right and lower-left), Ivory its two column edges (upper-left and lower-right); the edges are drawn as coloured zig-zag borders with a label on each.
- **Touch targets:** a 9 × 9 board cannot give 44 px hexes on a 360 px screen (the narrowest span is about 16 hex radii). Each tap picks the nearest empty hex within one radius, so the whole hex cell is the target (about 30 × 35 px at 360 px). The setup now offers a 7 × 7 board (about 37 × 42 px) and 11 × 11; the engine already accepts `options.size` 5 to 13. Room play keeps the room's own options.
- The fixture preview swap turns every terracotta tile ivory; the real engine mirrors the first tile. Fixture-only, unchanged.

## Round ten: computer players (Claude)

- **The swap.** `OPENINGS` in engine.js holds how often the first player wins after each first tile, measured in games of the hard computer against itself. A computer swaps a tile that wins more often than not and opens with an even one. Easy only takes over very strong tiles, and not every time.
- **Hard** measures distance as the program Queenbee did ("two-distance": the opponent blocks the best way, so the second best counts), which makes it see bridges. It is much stronger than before and also faster, because it no longer tries every cell to find candidates.
