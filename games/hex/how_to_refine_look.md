# Hex Chain: how to refine the look

Read `docs/refine-look-playbook.md` first. Keep the Moroccan Ceramic Tile theme: `#132A3E` deep blue, `#E07A5F` terracotta, ivory, Cinzel.

## What I saw (2026-12-16)

- **The board is clipped and tiny.** `buildHexBoardSVG` sets `viewBox="0 0 viewW viewH"` from the bottom-right hex only, so the top-left hexes and edge bars are cut off. On a 390 px phone each hex is about 22 px wide, below the 44 px touch target, and empty hexes are dark blue on dark blue.
- The edge bars that show which sides each player connects are thick lines that do not line up with the board edges.
- Placing a tile has no animation; the winning chain is a stroke change.

## P0: playability

1. **Fix the viewBox.** Compute the min and max x/y over every hex vertex (not only `botR`) and add padding for the edge bars, so nothing is clipped.
2. **Bigger hexes.** Rotate the rhombus so it spans the screen width (the long diagonal horizontal), or let the board scale up to `min(100vw, 70dvh)` with pinch-free tap targets. Add tap tolerance: a tap picks the nearest empty hex centre within 1 radius.
3. **Edges.** Draw the player edges as coloured tile borders that follow the zig-zag of the outer hexes, labelled with small "Terracotta ↕" and "Ivory ↔" tags.

## P1: zellige

- Empty hexes as glazed blue tiles: a gradient, a faint star pattern, and a thin grout gap between tiles (lighter lines).
- Placed tiles as glazed terracotta or ivory with a glossy highlight top-left and an 8-point star motif.
- A carved plaster frame around the board with a geometric border pattern.

## P2: motion, sound, feedback

- Placing: the tile drops in with a scale 1.2 → 1 and a ceramic "tink".
- The swap rule moment gets a clear banner with a swap animation.
- Win: light runs along the winning chain from one edge to the other, tile by tile, then a burst.

## Done when

- [ ] No hex is clipped; every hex is tappable on a 360 px phone.
- [ ] Edges are clear, tiles look glazed, the win chain lights up in order.
- [ ] Reduced motion; 360 px; `node games/hex/test-engine.js` passes.
