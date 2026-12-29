# 1910 Town — Procedural Three.js Scene Design & Build Guide

This document captures **how we designed, built, and polished Quarter 4: Temple of the City God (城隍庙)** to desktop photorealism in pure procedural Three.js, and codifies the repeatable rules for every remaining quarter of the 1910 town (**Exam Ground**, **Market**, **Harbour**, **Court**, **Graveyard**, **Back Lanes**).

---

## Part 1: Case Study — How the Temple of the City God Was Designed & Built

### 1.1 Spatial Composition & Sightline Planning
Before writing geometry, design the quarter around **one unmistakable axial hero composition** and **360° skyline closure**:
- **Foreground → Midground → Hero → Skyline layering**:
  1. **Foreground (0–8 m from spawn)**: Carved granite balustrade, low-arch stone bridge, reflective Ritual Basin (`放生池`) with cupped lotus pads, pink Nelumbo blooms, shoreline reeds, and animated swimming koi (`锦鲤`), plus twin merit steles (`功德碑`).
  2. **Midground (8–25 m)**: Ceremonial Spirit Path (`御道`), three-tiered bronze incense burner (`香炉`) with ash mound, glowing embers, curling smoke, and wooden kneeling pad (`拜垫`), framed symmetrically by ancient gnarled cypresses (`古柏`) with red silk prayer ribbons (`祈福红绸`), stone lanterns, and cast-bronze fire-water cauldrons (`太平缸`).
  3. **Hero Anchor (25–38 m)**: Wide Main Hall (`城隍大殿`, `20 × 12 m`) on a raised Sumeru terrace (`须弥座`) with 3 staircases, a 3D height-mapped dragon/cloud Spirit Ramp (`丹陛`), wide-open studded doors revealing the seated City God & ten judges inside, topped by the gilded horizontal plaque (`城隍大殿`), vertical couplets (`楹联`), Suzhou `彩画` painted beams, double-eave upturned roofs, `Chiwen` finials (`鸱吻`), and walking hip ridge beasts (`脊兽`).
  4. **Flanks & Skyline (360° closure)**: Bell & Drum Pavilions (`钟楼` / `鼓楼`) with recessed timber doorways, East & West covered galleries (`东西廊庑`) with shrines, bamboo side gardens, East City Wall + two-storey East Gate Tower (`城楼`), and far-LOD surrounding town houses + earth apron so no angle (even aerial) ever exposes an empty void.

### 1.2 Modular File Architecture (`experiments/temple-quarter/`)
Every quarter follows the same 8-file modular split and reuses shared town kits (`../canal-street/kit.js`, `pieces.js`, `plan.js`, `landmarks.js`) + CC0 scans (`../canal-street/code/`, `fine/`, `sky/`):

| File | Responsibility |
| --- | --- |
| `temple-kit.js` | Reusable civic/organic primitives: `splineTube()` (Catmull-Rom + Bishop frame), `relief()` (3D height-mapped carving), `quad()` (exact-UV plaques/friezes), `contactAO()`, `balustrade()`, `sumeruBase()`, `dougong()`, `queti()`, `chiwen()`, `ridgeBeasts()`, `eaveBell()`, `cypress()`, `bambooClump()`, `lotusPad()`, `lotusBloom()`, `stele()`, `cauldron()`, `kneelingPad()`. |
| `landmarks.js` | Quarter-specific hero structures (`mainHall`, `mountainGate`, `bellPavilion`, `drumPavilion`, `sideGallery`, `courtyardBasin`, `incenseBurner`, `cityWallAndGate`) plus walkable height helpers (`courtyardBridgeAt`, `hallStairAt`). |
| `quarter.js` | Assembles named dual-LOD parts (`near` / `far`) via two-pass `collect()` (Pass 1 registers `solid()` sky-occlusion blockers; Pass 2 builds near & far meshes), plus distance-based LOD switching (`choose()`) and perimeter backdrop houses (`back: true`). |
| `surfaces.js` | Desktop Pass 1+ procedural surface shaders (`SKINS`): height-gated courtyard puddles & wet halos, granite waterline moss, vertical coping grime, peeling temple plaster with rising damp, weathered redwood, verdigris bronze, and 1024×1024 procedural cypress bark PBR maps. |
| `look.js` | WebGLRenderer (AgX tone mapping, 4096 PCF shadows on desktop), procedural canvas PBR art textures (`plaqueHall`, `plaqueGate`, `coupletL/R`, `caihua`, `steleFace`, `lotusFlower`, `cypressTex`, `bambooTex`), foliage SSS + world-space hue variation shader, planar reflection water + animated koi, curl-noise smoke plumes, dust motes, GTAO + volumetric rays + bloom + filmic grade, and **Day / Evening / Night** `MOODS`. |
| `rich.js` | Three 3D `LightProbeGridWebGL` bounced-GI volumes (Forecourt, Main Hall Interior, South Plaza), interior eye adaptation (`dim()`), and `bake()` utility for exporting base64 `.bin.txt` probe grids. |
| `audio.js` | Zero-download Web Audio API ambience (pink-noise breeze/bamboo rustle, proximity-aware basin water murmur, occasional distant bronze temple bell & eave wind-bells), strictly muted by default. |
| `page.js` & `index.html` | First-person WASD/drag/mobile virtual stick, walkable bounds (`WAYS` / `THINGS`), curated viewpoints (`PLACES`), mood/Pass 1+/Sound toggles, adaptive FPS scaler, and deterministic `?still` + `window.trial` API. |

### 1.3 What Took It From "Good Prototype" to Photorealistic Polish
Comparing our initial Temple Quarter build (`be8f27a`) against the final polished build (`32f3219`), **six targeted craft passes** produced the biggest leap:
1. **Added authentic focal signage & beam color**: Replaced bare center plaster and dark brown friezes with aged lacquer + antique-gold `城隍大殿` / `城隍庙` plaques, vertical couplets (`做个好人心正身安魂梦稳` / `行些善事天知地鉴鬼神钦`), weathered mineral-blue/malachite/gold `彩画` painted beams, and engraved granite stele calligraphy (`重修城隍庙碑记`).
2. **Eliminated every flat cutout**: Replaced the Bell/Drum Pavilion flat grey doorway rectangles with `0.95 m` deep brick vestibules, stone thresholds, timber frames, and ajar wooden double doors; recessed the Main Hall's outer lattice windows with stone sills, timber jambs, and dark shadow depth.
3. **Fixed the wet-stone shader leak**: Discovered `surfaces.js` was applying courtyard rain puddles to *every* upward stone surface (`W.y > -0.15`), causing a glossy white plastic highlight on dry bridge railings. Restricting puddles strictly to ground-level flagstones (`-0.12 <= W.y <= 0.14`) while keeping elevated granite rough (`>= 0.80`) immediately made the foreground bridge feel heavy and real.
4. **Upgraded foliage from stylized clusters to ancient cypresses**: Refined `cypressTex` into finer feathered scale-needle fronds (with `dilateAlphaRGB` to stop dark mipmap halos), added radial + vertical canopy-depth AO in vertex tints (cool dark inner core → warm sunlit outer tips), added 3D world-space hue jitter + stronger backlit SSS, grounded planters with root-flare contact AO + fallen leaf litter, and tied fluttering red prayer ribbons (`祈福红绸`) to lower boughs.
5. **Brought foreground water & stonework to life**: Added shallow-to-deep jade/mossy depth absorption and sun sparkles to the planar water shader, sculpted pink/ivory Nelumbo lotus blooms, animated 6 swimming koi fish (`锦鲤`), smoothed the bridge arch (`17` voussoirs / `28` barrel segments with warmer bounced underside), and sculpted lotus-petal collars on balustrade posts.
6. **Caught & fixed geometry float during visual QA**: Headless close-up inspection of the Bell Pavilion revealed hip-roof `ridgeBeasts` hovering slightly above the *concave* upturned hip curve. Adding a `-sag * Math.sin(t * Math.PI)` curve term seated every finial flush on the roof tiles.

---

## Part 2: Rules & Standards for All Future City Quarters

### 1. Asset & Performance Discipline
- **Zero external building `.glb` models** — build procedurally on `canal-street` + `temple-quarter` kits.
- **Share scan assets** via `<meta name="asset-base" content="../canal-street/">` so each new quarter adds only ~0.8 MB to `town-site/`.
- **Dual-LOD (`near` / `far`) + Phone Tier**: Phones skip GTAO, Pass 1+ shaders, and 2K scans; desktop (`rich`) gets full Pass 1+ surfaces, 4096 shadows, GTAO, rays, and GI probes.
- **360° horizon closure**: Always surround the quarter with far-LOD perimeter buildings/walls (`back: true`) and an earth apron.

### 2. Period Cohesion (1910 Town)
- **Neutral shared base**: weathered lime plaster, grey brick, aged timber, black roof tiles, dressed granite.
- **One signature accent color per quarter** (aligned with `docs/manor-horror/town.md`, always age-muted — never neon):
  - Canal Street → indigo
  - Temple of the City God → dull weathered temple red
  - Harbour → straw / hemp
  - Graveyard → white paper
  - Exam Ground / Market / Court / Back Lanes → pick one restrained period accent (e.g., ink-slate & weathered cedar for Exam Ground; faded ochre & canvas awnings for Market; dark slate & austere crimson seal-trim for Court).
- **No bare hero facades or flat cutouts**: Every hero building gets a clear focal anchor (framed procedural signage/plaque via `quad()` with `flipY = false`), recessed doors (`>= 0.85 m` deep with frames & ajar/panelled leaves), recessed framed windows, and seated roof ornaments (`chiwen`, concave-matched `ridgeBeasts`, eave details).

### 3. Surface & Shader Guardrails
- **Height-gate ground puddles strictly** (`step(-0.12, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y))`) so elevated stone rails, steps, and balustrades stay rough dry granite (`roughness >= 0.80`).
- **Organic weathering & contact grounding**: Rising damp on bottom 0.5–0.7 m of walls/posts, vertical coping grime on stone faces, `contactAO()` decals under every plinth/stall/planter/prop, and sparse `tuft()` grass/moss in masonry corners and flagstone cracks.
- **GTAO halo fix**: Always hide `transparent` and `alphaTest > 0` meshes in `ao._overrideVisibility`.
- **Alpha-cutout foliage hygiene**: Always run `dilateAlphaRGB(ctx, N, N, 5)` on procedural foliage canvases, combine canopy-depth vertex AO + 3D `spots` hue variation + backlit SSS, and sweep trunks/branches via watertight `splineTube()`.

### 4. Lighting, Water, Audio & UX
- **Three full moods (`Day`, `Evening`, `Night`) under AgX**: Warm sun vs. cool shadow separation + `FogExp2` aerial perspective in Day; flickering lanterns/embers + interior eye adaptation (`dim()`) + 3D `LightProbeGridWebGL` GI volumes (`light/*.bin.txt`) across moods.
- **Water**: Planar reflection (`tMirror`) with shallow-to-deep absorption, multi-scale scrolling ripples, sun specular glints, and clean hiding of water/fish/smoke during `reflect()` and `eye.update()`.
- **Optional Web Audio (`audio.js`)**: Zero external audio files, muted by default (`Sound: off`), spatially mixed by visitor position, paused when `document.hidden`.
- **Deterministic test hooks**: Always expose `window.trial` (`ready`, `go`, `mood`, `step`, `draw`, `info`, `work`) and `?still` (`preserveDrawingBuffer: still`).

---

## Part 3: Repeatable Build, Visual QA & Vercel Deploy Workflow

1. **Bundle locally (never commit `node_modules`)**:
   - Install `three@0.187.0` and `esbuild` into an external scratch folder.
   - Run `./experiments/<quarter>/build.sh <stage>/<quarter> <scratch>/node_modules`.
   - Inject `<meta name="robots" content="noindex,nofollow">` and `<meta name="asset-base" content="../canal-street/">` into `<stage>/<quarter>/index.html`.
2. **Mandatory Headless Visual Audit (Chromium + Playwright)**:
   - Serve `<stage>` locally and open `/<quarter>/?still` in headless Chromium (SwiftShader WebGL).
   - Capture frames directly via `window.trial.three.domElement.toDataURL('image/png')` (fast and avoids SwiftShader compositor timeouts).
   - Visually inspect **at least 5–6 renders** before publishing:
     - Hero wide shot in **Day**, **Evening**, and **Night**
     - Hero facade / signage close-up
     - Foreground ground / stonework / water close-up
     - Side architecture / roofline close-up
   - **Ship gate**: 0 console/WebGL errors, 0 floating finials/props, 0 flat dark doorways, 0 glossy dry stone railings, crisp readable procedural signage, and believable canopy/ground depth.
3. **Two-Branch Git + Free Vercel Deploy**:
   - Commit source files (`experiments/<quarter>/`) to your working branch (e.g. `ag-canel-example` or `ag/round-eleven-<quarter>` per `docs/manor-horror/rule.md`) and push.
   - Copy built `index.html`, `page.bundle.js`, `light/*.bin.txt`, and fresh cover `<quarter>.jpg` into `town-site/<quarter>/` on branch `claude/project-thread-cbwu7p`, add a card to `town-site/index.html`, commit, and push.
   - Deploy `claude/project-thread-cbwu7p` to production on the free Vercel Hobby project `town-site` (`previewDeploymentsDisabled: true` so source branches never trigger failed previews), and verify HTTP 200 + exact byte lengths on `https://town-site-six.vercel.app/<quarter>/`.
