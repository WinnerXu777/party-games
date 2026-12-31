# Quarter 4: Temple of the City God (城隍庙) — Three.js Prototype

> Every building here can be entered. What stands where is in `quarter.js`; the engine, houses, rooms, people and animals are in [`../town-1910`](../town-1910/README.md). Where the text below says that a building is only a front or that a door is shut, it describes the first version.

Built on branch `ag-canel-example` to test generating the next planned quarter of the 1910 town (`docs/manor-horror/town.md`, Quarter 4, `57 × 56 m`) purely from modular Three.js code and compare its visual and technical quality side-by-side against `../canal-street`.

## Architecture

Reuses `../canal-street/kit.js`, `../canal-street/pieces.js`, `../canal-street/plan.js`, and the CC0 Poly Haven scans (`code/`, `fine/`, `sky/`) — zero 3D model files loaded.

- `temple-kit.js` — Reusable civic & temple architectural primitives: carved drum column plinths (`plinth`), tapered weathered-red pillars (`column`), multi-tier `dougong` eave brackets, Sumeru moulded stone terraces (`sumeruBase`), lotus-post stone balustrades (`balustrade`), true 3D height-mapped `relief()` stone carvings, ancient gnarled Chinese cypresses (`cypress`), merit steles (`stele`), and stone lanterns (`stoneLantern`).
- `landmarks.js` — Hero landmarks matching `docs/manor-horror/antigravity-task-list-seven.md` (#31–35) & `city-map.py`:
  - **Mountain Gate (山门)** with guardian stone drums, studded ajar doors, and an inner overhanging **Offering/Opera Stage (门楼戏台)**.
  - **Reflective Ritual Basin (放生池)** with planar mirror reflections, floating lotus pads, and a low-arch granite bridge.
  - **Three-Tiered Cast-Iron Incense Burner (香炉)** with glowing ember bed, burning incense sticks, and animated volumetric rising smoke.
  - **Bell Pavilion (钟楼)** (1.15 m cast-bronze temple bell + suspended striking log) & **Drum Pavilion (鼓楼)** (1.25 m ceremonial temple drum on carved red trestle).
  - **East & West Side Galleries (东西廊庑)** with colonnades, lean-back benches, hanging lanterns, and open wooden shrine cabinets.
  - **Wide Main Hall (城隍大殿, `20 × 12 m`)** on a raised Sumeru terrace with 3 staircases, a **3D sculpted Dragon & Cloud Spirit Ramp (丹陛)**, double-eave upturned tiled roof, exposed interior `tailiang` timber roof truss, **Giant Hanging Wooden Abacus (大算盘)** over the entrance, high central altar with the seated **City God statue**, **Ten Seated Temple Judge statues** holding blank ledgers & raised brushes, offering table with candles & **one single lit red incense stick**, and kneeling cushions.
  - **East City Wall & Two-Storey East Gate Tower (`10_city_gate`)** plus surrounding modular town houses closing the 360° horizon.
- `surfaces.js` — Pass 1+ procedural surface shaders: rain-slicked courtyard puddles on flagstones, peeling weathered temple red paint on columns & walls, and verdigris oxidation on cast bronze.
- `rich.js` — 3D `LightProbeGridWebGL` bounced-light volumes (forecourt, Main Hall interior, south plaza), eye adaptation, and volumetric sun/moon rays (`Air`).
- `look.js` — Three complete lighting moods (**Day**, **Evening**, **Night**), volumetric curl-noise incense smoke ribbons, floating atmospheric dust motes, subtle candle/lantern flicker, planar basin mirror, and AgX post-processing.
- `quarter.js`, `page.js`, `index.html`, `build.sh` — Dual-LOD quarter builder, walking + bridge/stair elevation, 11 curated viewpoints, and `?still` deterministic screenshot/bake API (`window.trial`).

## Build & Test

```sh
./build.sh SITE NODE_MODULES
```

`NODE_MODULES` holds `three@0.187.0` and `esbuild`. `SITE` needs `code/`, `fine/`, `sky/` (the same shared scan assets as `../canal-street`) and `light/` (baked 2-bounce SH probes).
