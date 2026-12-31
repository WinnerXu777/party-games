# Gate Tower (望江门城楼) — Three.js City Gate Quarter

> Every building here can be entered. What stands where is in `quarter.js`; the engine, houses, rooms, people and animals are in [`../town-1910`](../town-1910/README.md). Where the text below says that a building is only a front or that a door is shut, it describes the first version.

Monumental 1910 Jiangnan City Gate & Two-Storey Gate Tower built from canon spec `#10 city_gate` (`docs/manor-horror/antigravity-task-list-seven.md`).

## Features
- **Exact Canon Proportions (`#10 city_gate`)**:
  - **7.0 m high × 6.0 m thick** battered grey-brick city wall with cut-granite plinth, crenellated battlements (`城垛`), firing embrasures, rainwater spouts, and a walkable stone-flagged rampart deck.
  - **4.0 m wide × 4.6 m high** radial-voussoir semicircular stone-and-brick barrel-vaulted gate tunnel with carved **`望江门`** plaques on both faces and twin massive iron-plated studded city gate doors (one leaf ajar for walking through).
  - **12 m wide two-storey timber Gate Tower (`望江楼`)** peaking cleanly at **16.0 m** with wrap-around dark-cedar colonnade, aged slate-blue civic frieze trim (zero manor red lacquer or gold), multi-tier `dougong` & `queti` brackets, hide watch-drum & bronze alarm bell inside the upper open gallery, double upturned black-tile eaves, dragon-tail `chiwen` finials, bronze corner `eaveBell`s, and seated corner `ridgeBeasts`.
- **Multi-Level Walkable World**:
  - Walk from the **Inner Gate Plaza** (guardhouse `门房` with halberd rack, `禁夜告示` notice pavilion, ancient scholar tree, and 2-storey town houses) straight through the echoing vaulted gate tunnel onto the **Three-Arch Cut-Granite Moat Bridge** spanning reflective living moat water (`tMirror` planar reflections, moored canal boat, weeping willows & foothills), OR climb the **32-step West Rampart Staircase** up onto the **7.0 m high battlements** past the watchman's sentry box and smoking cast-iron signal braziers!
- **Atmosphere**: Day / Evening / Night moods under AgX + GTAO (alpha-hidden) + Air volumetric rays + Bloom + Filmic Grade, Pass 1+ procedural skins with strictly height-gated ground puddles, and procedural Web Audio ambience (rampart breeze, moat water lap, eave bells, and distant watch drum).

## Build
```sh
./build.sh <OUT_DIR> <NODE_MODULES_DIR>
```
Requires `three@0.187.0` and `esbuild` in `<NODE_MODULES_DIR>`, and shared scan/sky assets (`code/`, `fine/`, `sky/`) via `<meta name="asset-base" content="../canal-street/">`.
