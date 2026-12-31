# Quarter 8 — Back Lanes (`陋巷`)

> Every building here can be entered. What stands where is in `quarter.js`; the engine, houses, rooms, people and animals are in [`../town-1910`](../town-1910/README.md). Where the text below says that a building is only a front or that a door is shut, it describes the first version.

Standalone procedural Three.js scene implementing canon shots `#51–#55` (`lanes_above`, `lanes_night`, `poor_house`, `poor_room`, `well_square`).

## Architectural & Atmosphere Highlights
- **Dense Labyrinth (`56 × 48 m`, `#51`, `#53`)**: 26 crooked one- and two-storey poor-quarter houses of mismatched old bricks, crooked planks with pale repair boards, patched plaster, sagging bark-and-stone-mended tiled roofs, timber leaning props, and lean-to sheds separated by narrow `1.4–1.6 m` looping alleys.
- **Crooked Wet Alley at Night (`#52`)**: Narrow `1.5 m` lane pressed closely by damp walls, spanned overhead by bamboo drying poles hung with wet white sheets and faded indigo cloth, bending right where warm amber lantern light spills around the corner onto wet brick and cobblestones.
- **Central Shared Well Square (`6 × 6 m`, `#55`)**: Rope-worn stone well (`0.84 m` wide) topped with a heavy round wooden lid weighted down by three river stones, a `2.0 m` timber pulley frame and wooden bucket, and a `1.6 m` stone washing trough.
- **Walkable Poor Family Room (`#54`, `3.4 × 4.8 m`, `2.48 m` ceiling)**: Open front and rear plank doors connecting the Well Square to the east loop alley; inside stands a wide shared family bed with five rolled quilts, a clay cooking stove with iron wok and glowing embers, a low table with ceramic bowls and burning oil lamp, a tall brown water jar, and a wooden hand-loom with half-finished indigo cloth.

## Build
```sh
chmod +x build.sh
./build.sh <OUT_DIR> <NODE_MODULES_DIR>
```
Shared CC0 scan textures and HDRIs are loaded from `../canal-street/` via `<meta name="asset-base" content="../canal-street/">`.
