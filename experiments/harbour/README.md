# Quarter 7 — Harbour Basin (`河港码头`)

> Every building here can be entered. What stands where is in `quarter.js`; the engine, houses, rooms, people and animals are in [`../town-1910`](../town-1910/README.md). Where the text below says that a building is only a front or that a door is shut, it describes the first version.

Standalone procedural Three.js scene implementing canon shots `#46–#50` (`harbour_above`, `harbour_night`, `cargo_boat`, `warehouse`, `harbour_things`).

## Architectural & Atmosphere Highlights
- **Stone Basin (`28 × 38 m`) & Quays (`58 × 49 m`)**: Cut-granite quays rising `1.20 m` above dark planar-reflective basin water with tide-line algae, water-landing stone steps, granite mooring bollards, and a single-arch stone bridge spanning the north canal entrance framed by weeping willows (`#46`).
- **Moored Cargo Fleet & Walkable Gangplanks (`#47–#48`)**: Eight `11 × 2.8 m` flat-bottomed wooden cargo boats (`deck 0.8 m` above water, `1.6 m` arched woven-bamboo cabins, folded brown sails on short masts, long steering oars, coiled ropes, `1 × 1 m` open cargo hatches) linked by walkable `0.52 m` cleated gangplanks over misted water—including one uncanny boat further off lying noticeably deeper and listed in the dark water.
- **Walkable East Grain Warehouse (`官仓`, `18 × 8 m`, `5 m` ceiling, `#49`)**: Wide water-side double doors and rear door opening into a timber-truss interior with two rows of thick timber posts, `2.0 × 2.4 m` woven-bamboo grain bins overflowing with pale grain, coarse-jute sack walls forming `1.2 m` aisles, and a large hanging wooden balance scale (`大秤`).
- **West Quay Sheds & Dock Props (`#50`)**: Three low dockside storage sheds, a `4.5 m` wooden harbour crane with `1.9 m` spoked treadle wheel & hanging sack, `0.8 m` brown stoneware clay jar stacks bound with straw rope, and `2.4 m` timber fishing-net drying racks.
- **Signature Palette**: Weathered dark boat timber, woven bamboo matting, coarse jute & straw hemp, brown glazed stoneware, wet granite, and warm dockside lantern amber (zero red lacquer or gold).

## Build
```sh
chmod +x build.sh
./build.sh <OUT_DIR> <NODE_MODULES_DIR>
```
Shared CC0 scan textures and HDRIs are loaded from `../canal-street/` via `<meta name="asset-base" content="../canal-street/">`.
