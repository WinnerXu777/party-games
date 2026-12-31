# Graveyard (坟地) — Three.js Quarter 9

> Every building here can be entered. What stands where is in `quarter.js`; the engine, houses, rooms, people and animals are in [`../town-1910`](../town-1910/README.md). Where the text below says that a building is only a front or that a door is shut, it describes the first version.

Quarter 9 of the 1910 town: a quiet sloping hillside graveyard (`32 × 36 m`) outside the East Gate, bounded by a low broken perimeter wall, overlooked on the western skyline by the monumental East City Wall & Gate Tower.

## Features
- **Continuous sculpted hillside terrain** (`hillZ`) with a winding `1.4 m` mossy flagstone ring path climbing from the South Stone Gateway (`义冢`) to the crumbled north gap.
- **Canon landmarks** (`docs/manor-horror/town.md` & `antigravity-task-list-seven.md` #56–#60):
  - **South Stone Gateway** with carved `义冢` plaque, black tile cap, fluttering white mourning paper strips, and pale white paper mourning lanterns.
  - **Swept Nameless Grave** in the center with a clean stone apron, fresh dark earth mound, completely blank granite headstone (`无字碑`), burning clay oil lamp, smoking incense sticks, white candle, and leaning bamboo broom.
  - **Rich Family's Horseshoe Tomb** (NE, `6 × 5 m`) with curved granite retaining arms, drum finials, engraved classical epitaph slab, offering table with bronze censer & cups, and grass tumulus behind.
  - **Keeper's Rammed-Earth Hut** (NW, `4.4 × 3.6 m`, unlit at night) with thatched roof patched with salvaged black roof tiles, deep recessed plank doorway with ajar door, torn-paper lattice window, and side lean-to sheltering digging spades, coiled hemp rope, coffin planks, and stacked firewood.
  - **33 uneven hillside grave mounds** across three poor-grave variants (standard, sunken overgrown, weathered wood stake) with white mourning paper (`白纸`) accents and charred joss-paper ash rings.
  - **Two wind-bent mountain pines** with watertight spline trunks, canopy-depth AO pine sprays, and fluttering white mourning paper strips, plus surrounding wooded hills and the East City Wall backdrop.
- **Atmosphere**: 3-layer contoured drifting volumetric ground mist, curling incense smoke, AgX + GTAO (alpha-hidden) + Air rays + Bloom + Filmic Grade, Day / Evening / Night moods, Pass 1+ procedural material skins, and procedural Web Audio ambience (pine wind, dry grass whisper, distant night-watch wooden clapper & owl).

## Build
```sh
./build.sh <OUT_DIR> <NODE_MODULES_DIR>
```
Requires `three@0.187.0` and `esbuild` in `<NODE_MODULES_DIR>`, and shared scan/sky assets (`code/`, `fine/`, `sky/`) via `<meta name="asset-base" content="../canal-street/">`.
