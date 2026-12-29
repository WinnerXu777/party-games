# 1910 Town — Procedural Three.js Scene Craft Guide

This guide captures the visual standards, architectural rules, shader guardrails, and build/verify/deploy workflow established on **Canal Street** and **Temple of the City God (Quarter 4)** so every remaining quarter of the 1910 town (**Exam Ground**, **Market**, **Harbour**, **Court**, **Graveyard**, **Back Lanes**) matches or exceeds the same bar.

---

## 1. Architecture & Download Budget

- **Pure procedural Three.js (zero external building `.glb` files)**:
  - Reuse `../canal-street/kit.js`, `../canal-street/pieces.js`, `../canal-street/plan.js`, `../canal-street/landmarks.js`, and `../temple-quarter/temple-kit.js` (`splineTube`, `relief`, `contactAO`, `quad`, `balustrade`, `dougong`, `queti`, `sumeruBase`, `chiwen`, `ridgeBeasts`, `eaveBell`, `cypress`, `bambooClump`, `lotusPad`, `lotusBloom`).
  - Place quarter-specific hero architecture and props in `experiments/<quarter>/landmarks.js` and quarter layout/LOD parts in `quarter.js`.
- **Share CC0 Poly Haven scans (`code/`, `fine/`, `sky/`)**:
  - Publish with `<meta name="asset-base" content="../canal-street/">` so each new quarter adds only ~0.8 MB (`page.bundle.js` + `light/*.bin.txt` + cover `.jpg`).
- **Dual-LOD & Mobile/Desktop Tiers**:
  - Every part builds both `far` (`collect(false, seed, make)`) and `near` (`collect(true, seed, make)`).
  - Keep `phone` tier light (skip GTAO, Pass 1+ relief/puddle shaders, 2K scans; 2048 shadow map; max 4 point lights). Desktop (`rich`) gets the full photorealism stack.
- **360° Horizon Closure**:
  - Always surround the quarter with lightweight `back: true` far-LOD town roofs, walls, or embankments plus an earth apron so no camera angle (including aerial view) ever shows an empty void.

---

## 2. Period Cohesion & Focal Architecture

- **Shared neutral base + ONE signature accent color per quarter** (aligned with `docs/manor-horror/town.md`):
  - Base: weathered lime plaster, grey brick, aged timber, black roof tiles, dressed granite.
  - Accent (always age-muted, never neon): indigo (Canal Street), dull weathered red (Temple), straw/hemp (Harbour), white paper (Graveyard), ink-slate/cedar (Exam Ground), etc.
- **Hero focal anchors**:
  - Never leave a central facade bare. Give hero buildings framed procedural canvas signage (`匾额`, shop signs, couplets, engraved steles) via exact-UV `quad()` with `flipY = false` on the canvas texture, aged lacquer/wood patina, and subtle bevel/metallic gold contrast.
  - Break up blank eaves and clerestory bands with weathered period beam trim (`caihua`, `dougong`, `queti`, carved lintels).
- **Real architectural depth (zero flat cutouts)**:
  - Every doorway/archway must have a `>= 0.85 m` recessed vestibule with side jamb reveals, stone threshold, timber doorframe, and half-ajar or panelled wooden doors — never a flat `dark` plane flush with the wall.
  - Every lattice window must be recessed into thick masonry with a projecting sill, timber frame, and dark recessed interior backing.
- **Roof silhouettes & seated ornaments**:
  - Use curved upturned `hipped()` roofs with `chiwen` ridge finials, `ridgeBeasts`, and hanging eave bells/lanterns.
  - Always match the concave upward curve of Chinese hip roofs using the `sag` parameter in `ridgeBeasts()` and inspect close-up renders to verify zero floating gaps.

---

## 3. Surface Realism & Shader Guardrails

- **Height-gate puddles strictly to ground paving**:
  - In `surfaces.js`, gate courtyard/street puddles (`puddleMask`, `dampRing`) to ground-level flagstones (`step(-0.12, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y))`). Never apply puddles to all upward-facing stone (`N.y > 0.6`), or bridge railings, balustrades, steps, and lotus posts will look wet/plastic.
  - Keep dry elevated carved granite matte (`roughness >= 0.80`) and add subtle vertical rainwater grime below coping ledges.
  - Pool ground puddles organically in flagstone seams/depressions (`D.g` + multi-scale `spots`) with darkened wet-stone halo rings.
- **Contact grounding & masonry age**:
  - Darken the bottom 0.5–0.7 m of plaster, brick, and columns (`exp(-max(0, y) / 0.6)`) for rising damp and street grime.
  - Put `contactAO()` decals under every plinth, planter, cauldron, stall, stele, bench, and altar.
  - Scatter sparse `tuft()` moss/grass blades and fallen leaf litter along wall bases, stair cheeks, and flagstone joints.
- **GTAO halo fix**:
  - Always override `ao._overrideVisibility` in `look.js` to hide `transparent` and `alphaTest > 0` meshes during the GTAO depth/normal pass so foliage, smoke, and contact decals never cast dark halos.

---

## 4. Botanical, Water & Living Motion Standards

- **Watertight organic trees & foliage**:
  - Use `splineTube()` (Catmull-Rom + parallel-transport Bishop frame) with flaring buttress roots anchored into mounded soil + contact AO — never disconnected cylinders.
  - Run `dilateAlphaRGB(ctx, N, N, 5)` on every alpha-cutout botanical canvas texture to eliminate dark mipmap borders.
  - Break up uniform green canopies via: (1) radial + vertical **canopy-depth AO** in vertex tints (cool dark interior -> warm sunlit tips), (2) 3D world-space hue variation (`spots`), (3) backlit subsurface scattering (SSS), and (4) gentle wind sway.
- **Living water & ambient motion**:
  - Use planar reflections (`tMirror`) with shallow-to-deep edge absorption, multi-octave animated ripples, and subtle sun specular glints. Hide water, fish, and smoke during `reflect()` and `eye.update()` IBL captures.
  - Layer cheap storytelling motion: fluttering cloth/banners/ribbons, submerged animated koi/boats, curl-noise smoke with strict zero-border & grazing-angle fades, and drifting dust motes.

---

## 5. Lighting Moods, Audio & Navigation UX

- **Three full moods (`Day`, `Evening`, `Night`) under AgX tone mapping**:
  - Day: warm sunlight (`~0xffe8c2`) against cool shadow fill + gentle `FogExp2` aerial haze to separate foreground, midground, and skyline planes.
  - Evening/Night: flickering practical lanterns/candles, glowing embers, cool moonlight, smooth interior eye adaptation (`dim()`), and 3D `LightProbeGridWebGL` GI probes (`light/*.bin.txt`).
- **Optional Web Audio ambience (`audio.js`)**:
  - Zero external audio files; strictly muted by default (`Sound: off` button in `#top`), spatially mixed by visitor position, and suspended when `document.hidden`.
- **Exploration & test hooks**:
  - Provide `WAYS` / `THINGS` collision bounds, smooth bridge/stair height lookup, curated `PLACES` viewpoints, WASD + drag + mobile virtual stick, and `window.trial` (`ready`, `go`, `mood`, `step`, `draw`, `info`, `work`) for deterministic headless captures.

---

## 6. Build, Visual Verification & Publish Checklist

1. **Bundle**: Build with `esbuild` + `three@0.187.0` from an external scratch `node_modules` directory (`./experiments/<quarter>/build.sh`). Inject `<meta name="robots" content="noindex,nofollow">` and `<meta name="asset-base" content="../canal-street/">`.
2. **Visual audit in headless Chromium (`?still`)**:
   - Capture frames via `window.trial.three.domElement.toDataURL('image/png')` across at least 5–6 angles (wide Day/Evening/Night, hero facade close-up, foreground ground/water close-up, side architecture close-up).
   - Verify **0 console/WebGL errors**, **0 floating finials/props**, **0 flat doorways**, **0 glossy dry stone rails**, and crisp readable procedural signage before publishing.
3. **Publish & deploy**:
   - Commit source files on your working branch (`ag-canel-example` or `ag/round-eleven-<quarter>`).
   - Copy built `index.html`, `page.bundle.js`, `light/*.bin.txt`, and cover `<quarter>.jpg` to `town-site/<quarter>/` (and add a card to `town-site/index.html`) on `claude/project-thread-cbwu7p`, push, and deploy to Vercel project `town-site` (`production`), verifying HTTP 200 and exact byte sizes on the live URL.
