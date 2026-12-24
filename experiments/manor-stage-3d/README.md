# Opera Stage (戏台) — 360° night tour

An experiment: the Midnight Manor Opera Stage courtyard as a Street-View-style tour.
**Walk anywhere you can stand.** Hold the round joystick (bottom right; `W A S D` on a keyboard) and push the way you want to go;
drag to look around. You collide with tables, pillars, railings and walls, climb the stage steps, and cross the bridges.
The chips and the mini-map glide you somewhere in one tap.

How it works: it is not a 3D model of the stage. There are 32 viewpoints, each a path-traced 360° Cycles render **plus a depth map of the
same view** (`panos/pano_<id>.webp` and `panos/depth_<id>.webp`). The viewer turns each picture into real geometry (a sphere whose radius is
the distance to the surface, read from the depth map in the vertex shader), so when you step away from where a picture was taken it
parallaxes correctly. The three nearest viewpoints are blended (nearest on top); surfaces that the picture saw edge-on ("rubber sheets")
are dropped once you see them much more face-on than the camera did, and another viewpoint fills in. The look stays the Cycles render.

What a still image cannot do is added live in the viewer (`tour.js` shader): halation round the lamps, flickering flames, twinkling stars,
drifting mist, a few dozen fireflies outdoors, lens vignette, film grain, and a little head-bob while walking.

**Sound** (`audio.js`) is synthesised with Web Audio, no audio files: a plucked-string zither (Karplus-Strong) playing generative phrases
in the pentatonic scale D E F# A B, plus an erhu-like bowed line, drums, a gong and a distant bell, wind, crickets, running water on the
bridges, and footsteps (stone or wood). Each place has its own mix (the drum wing is all drums and gong, the bridges are watery, the
string wing is busy with strings). Browsers only allow audio after a tap, so it starts on your first touch or key press. On iPhone, the
ring/silent switch mutes web audio.

Open it over a local server (it uses ES modules): `python3 -m http.server 8000` from the repo root, then
`http://localhost:8000/experiments/manor-stage-3d/`. Deep links: `#courtyard`, `#stage`, …

## Files

| | |
|---|---|
| `index.html`, `tour.bundle.js` | The page and the one script it loads. `tour.bundle.js` is built from `tour.js` + three.js (MIT, licence kept in the file) with `npm i && npm run build`. No external hosts except Google Fonts. |
| `audio.js` | The procedural soundscape (also bundled into `tour.bundle.js`). |
| `panos/pano_<id>.webp` | Equirect colour images (WebP q84, 1536 or 2048 wide), one per viewpoint. Image centre = north, right = east. |
| `panos/depth_<id>.webp` | The matching distance map: 1024×512 lossless WebP, R = high byte, G = low byte of t, distance = 0.25 · 480^t metres (t = 1 is the sky). Made by `build_stage.py --depth` and `blender/pack_depth.py`. |
| `walk.json` | Where you can stand: walkable rectangles, floor heights (stage, wings, stairs) and circle/rect colliders for props. Written by `build_stage.py` (`meta.json`). |
| `blender/build_stage.py` | The first model: builds the whole scene procedurally with `bpy` and rendered the panoramas now in `panos/`. |
| `blender/opera_stage/` | The realistic remake of the same stage for Blender 5.2 (see "The realistic model" below). The tour does not use it yet. |
| Drive: `opera-stage-3d` | Heavy files kept out of git: `stage.blend`, lossless PNG panoramas, preview stills. https://drive.google.com/drive/folders/1ouuE9q0gjz3WIMsO8HWYQhhvqzRI6F1r |

## Re-render the panoramas

```
python3 -m venv venv && venv/bin/pip install bpy pillow numpy   # Blender 5.x as a Python module
venv/bin/python -I blender/build_stage.py --out /tmp/stage --render panos \
    --pano gate,path,courtyard,court_w,court_e,front,front_w,front_e,stage,wing_w,wing_e,bridge,bridge_w,n01,n02 --res 2048 --samples 56   # all names are in the PANO dict
venv/bin/python -I blender/build_stage.py --out /tmp/stage --render depth --depth all --res 2048 --samples 1     # seconds per view
venv/bin/python blender/pack_depth.py depth panos
```

About 8–12 minutes per panorama on 4 CPU cores (no GPU). `--res 1024 --samples 24` is a one-minute draft.

## The realistic model

`blender/opera_stage/` rebuilds the stage from scratch for Blender 5.2 LTS on the same floor plan: every roof tile, bracket arm, paving slab,
lantern rib and tassel thread is real geometry (about 2.5 million unique faces, 39.6 million as rendered). All materials are procedural, and
all artwork (beam paintings, landscape screen, brocades, porcelain, calligraphy) is painted by `textures.py`. The only outside asset is the
Ma Shan Zheng font (SIL Open Font License, in `fonts/`).

```
python3 -m venv venv && venv/bin/pip install "bpy==5.2.*" numpy scipy scikit-image pillow
venv/bin/python blender/opera_stage/build.py --out /tmp/opera                                  # half a minute: opera_stage.blend, textures packed
venv/bin/python blender/opera_stage/build.py --open /tmp/opera/opera_stage.blend --out /tmp/opera --render hero,gate --samples 112
venv/bin/python blender/opera_stage/build.py --out /tmp/opera_day --light day --render overview       # same model in morning light
```

| | |
|---|---|
| `kit.py` | Mesh tools: rounded boxes, turned and swept shapes, carving, instancing. |
| `textures.py`, `materials.py` | The painted artwork and the procedural materials. |
| `architecture.py`, `props.py`, `garden.py` | The buildings and paving, everything on and around the stage, and the planting. |
| `lighting.py` | Night and day light, the nine named cameras, and the bloom and haze in the compositor. |
| `build.py` | The command line. It keeps the 32 tour viewpoints of `build_stage.py`. |

To move the tour to this model, render `--pano all` and `--depth all` with `--width 2048 --height 1024`, then pack the depth with `pack_depth.py` as above.
The walkable areas and floor heights in `walk.json` match. A few props reach past their old colliders (potted pines, robe racks, table ends,
stools in the wings), so widen those by up to 0.4 m at the same time.

## Add a viewpoint

1. Add `name: (x, y, eye_z)` to the `PANO` dict in `build_stage.py`; render its picture (`--pano name`) and depth (`--depth name`), pack the depth.
2. Add an entry to `NODES` in `tour.js` (same x, y, `cz` = the camera height; give it `of: '<named place>'` to share that place's name and sound).
   No links are needed: the viewer picks the nearest viewpoints itself. More viewpoints = fewer stretched surfaces; keep every spot you can walk to within about 3 m of one.

## Known limits

- Materials are generated procedurally (no photographic textures) and props are simple, so it reads as a high-quality
  render, not a photograph. Swapping in CC0 PBR textures and scanned props (Poly Haven, ambientCG) is the next step.
- The "Tilt" (gyroscope) button has not been tested on a real device.
- It is a reprojection of stills, not a model: things a viewpoint never saw (the back of a table, behind a pillar) are filled from neighbours, so some
  tearing and ghosting shows up when you walk between viewpoints, most at the middle of large gaps and around thin props. Surfaces are one layer deep (a window
  pane shows the pane, not the room behind it), and reflections in the pond are painted on the water.
- Mobile cost: three layers of 262k triangles plus four full-screen passes per frame. Fine on a recent phone; reduce `GW`/`GH` in `tour.js` for older ones.
- The sound has been checked by rendering it offline (levels, no clipping) but not listened to on a real phone.

## Size

About 8 MB in the repo (pictures and depth maps for 32 viewpoints, 0.56 MB script); everything heavier lives in the Drive folder above; the page loads about 1.9 MB at first (script plus the three nearest viewpoints); more load as you walk.
