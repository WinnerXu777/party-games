# Quarter 5 — Exam Ground (`贡院 / 考棚`)

> Every building here can be entered. What stands where is in `quarter.js`; the engine, houses, rooms, people and animals are in [`../town-1910`](../town-1910/README.md). Where the text below says that a building is only a front or that a door is shut, it describes the first version.

Standalone procedural Three.js scene implementing canon shots `#36–#40` (`exam_above`, `exam_row`, `exam_cell`, `exam_tower`, `exam_store`).

## Architectural & Atmosphere Highlights
- **Compound (`54 × 48 m`)**: High `3.8 m` whitewashed and grey-brick perimeter wall entered through the South **Dragon Gate (`龙门`)** with partially swung-open oiled-wood doors, leading up a rain-dappled central stone lane (`甬道`) sprouted with joint weeds.
- **224 Imperial Examination Cells (`号舍`)**: 8 parallel rows × 14 cells on each side (east and west) separated by `1.4 m` walkable passages and marked with Thousand-Character-Classic lane plaques (`天 地 玄 黄 宇 宙 洪 荒 字号`). Every cell has removable seat (`0.45 m`) and writing (`0.75 m`) boards and a side brick lamp niche; Row 3 West holds the lone lit cell (`#37`) with a hanging white exam sheet, inkstone, brush, and flickering oil lamp.
- **Mingyuan Lookout Tower (`明远楼`, `11.05 m`)**: Three-storey open-arched watchtower at the compound center with steep interior ladders, upturned pyramid tiled roof with bronze corner bells, and a limp blank canvas watch flag (`#39`).
- **Walkable Clerks' Hall & Paper Store (`至公堂 / 卷房`, `#40`)**: Open double doors lead inside to `2.26 m` tall pigeonhole racks stuffed with rolled exam scrolls, a long clerks' desk with stacked exam papers and inkstones, a pulled-back chair, and a smouldering paper-ash brazier with rising smoke.
- **Signature Palette**: Weathered grey brick, aged whitewash, oiled dark cedar, ink-slate trim, and pale exam-paper ivory (zero red lacquer or gold).

## Build
```sh
chmod +x build.sh
./build.sh <OUT_DIR> <NODE_MODULES_DIR>
```
Shared CC0 scan textures and HDRIs are loaded from `../canal-street/` via `<meta name="asset-base" content="../canal-street/">`.
