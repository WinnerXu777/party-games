# Opera Stage (戏台) — 360° night tour

An experiment: the Midnight Manor Opera Stage courtyard as a Street-View-style tour.
**Walk anywhere you can stand.** Hold the round joystick (bottom right; `W A S D` on a keyboard) and push the way you want to go;
drag to look around. You collide with tables, pillars, railings and walls, climb the stage steps, and cross the bridges.
The chips and the mini-map glide you somewhere in one tap.

**Two looks.** `live` is what the page starts with: the courtyard, the stage and the garden as real 3D with scanned materials, drawn live (`manor.js`; how it is made is in [ROOMS.md](ROOMS.md)).
Nothing tears when you step sideways, the ponds mirror the bridges, and the trees and railings throw moon shadows. `pictures` is the older way described below; the page
uses it by itself when the 3D cannot be loaded. `?look=pictures` and `?look=live` switch, and the page remembers the choice. The first visit loads about 27 MB, and it stays on the device. On a slow phone the page first lowers the sharpness, then draws rougher shapes nearby, then stops mirroring the bridges.
Test: `node experiments/manor-stage-3d/check.js [folder for pictures]`.

How the pictures work: it is not a 3D model of the stage. There are 33 viewpoints, each a path-traced 360° Cycles render **plus a depth map of the
same view** (`panos/v2/pano_<id>.webp` and `panos/v2/depth_<id>.webp`). The viewer turns each picture into real geometry: every depth sample is a
small patch of surface at its own distance, joined to its neighbours only where they belong to the same surface (`sharedDepth` in `tour.js`
decides that when a viewpoint loads). So when you step away from where a picture was taken it parallaxes correctly and outlines stay sharp.
The three nearest viewpoints are blended (nearest on top); surfaces that a picture saw edge-on fade out once you see them much more face-on
than the camera did, and another viewpoint fills in. Under all three lies the nearest picture as one closed skin, which fills whatever is
left with the colour of the background beside it. The look stays the Cycles render.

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
| `manor.js`, `live/`, `web/` | The real 3D: what the tour loads, the tools and shaders, and the finished files. Files under `web/*/v1/` stay on the visitor's device for good, so a changed set needs a new folder (`v2`). |
| `check.js` | Plays through the page in a simulated phone browser. |
| `audio.js` | The procedural soundscape (also bundled into `tour.bundle.js`). |
| `panos/v2/pano_<id>.webp` | Equirect colour images (WebP q80, 4096 wide; phones scale them to 3072), one per viewpoint. Image centre = north, right = east. |
| `panos/v2/depth_<id>.webp` | The matching distance map: 1024×512 lossless WebP, R = high byte, G = low byte of t, distance = 0.25 · 480^t metres (t = 1 is the sky). Made by `opera_stage/build.py --depth` and `pack_depth.py`. |
| `walk.json` | Where you can stand: walkable rectangles, floor heights (stage, wings, stairs) and circle/rect colliders for props. First written by `build_stage.py`, then edited by hand for the new model. |
| `blender/opera_stage/` | The model the tour shows, for Blender 5.2 (see "The model" below). |
| `blender/build_stage.py` | The first, simpler model. Kept for reference; the tour no longer uses it. |
| Drive: `opera-stage-3d` | Heavy files of the first model, kept out of git: `stage.blend`, lossless PNG panoramas, preview stills. https://drive.google.com/drive/folders/1ouuE9q0gjz3WIMsO8HWYQhhvqzRI6F1r |

## Re-render the panoramas

```
python3 -m venv venv && venv/bin/pip install "bpy==5.2.*" numpy scipy scikit-image pillow          # Blender 5.2 as a Python module
B=blender/opera_stage/build.py
venv/bin/python $B --out /tmp/opera                                                                # builds opera_stage.blend, half a minute
venv/bin/python $B --open /tmp/opera/opera_stage.blend --out /tmp/opera/panos --pano all --width 4096 --samples 16 --resume
venv/bin/python $B --open /tmp/opera/opera_stage.blend --out /tmp/opera/depth --depth all --width 2048 --height 1024
venv/bin/python blender/pack_depth.py /tmp/opera/depth panos/v3                                    # then save the pictures there too, as WebP q80
```

About 6 to 12 minutes per panorama on 4 CPU cores (no GPU), 20 seconds per depth map. `--resume` skips pictures that are already there, and
`--pano stage,n04` renders only those. `--width 512` drafts all 33 in under three minutes.

**Put a new set in a new folder** (`panos/v3/`, then change `PICS` in `tour.js`). The site's service worker keeps these pictures on the player's
device for good, so a picture replaced under its old name would never reach anyone who has already visited.

## The model

`blender/opera_stage/` builds the stage for Blender 5.2 LTS on the floor plan of the first model: every roof tile, bracket arm, paving slab,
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
| `build.py` | The command line. It also holds the 33 tour viewpoints (`PANO`). |

If you move a prop that stands where people can walk, move its collider in `walk.json` too.

## Add a viewpoint

1. Add `name: (x, y, eye_z)` to the `PANO` dict in `opera_stage/build.py`; render its picture (`--pano name`) and depth (`--depth name`), pack the depth.
2. Add an entry to `NODES` in `tour.js` (same x, y, `cz` = the camera height; give it `of: '<named place>'` to share that place's name and sound).
   No links are needed: the viewer picks the nearest viewpoints itself. More viewpoints = fewer stretched surfaces; keep every spot you can walk to within about 3 m of one.

## Known limits

- Materials are generated procedurally (no photographic textures), so it reads as a high-quality render, not a photograph.
- The "Tilt" (gyroscope) button has not been tested on a real device.
- It is a reprojection of stills, not a model: things a viewpoint never saw (the back of a table, behind a pillar) are filled from neighbours, so some
  ghosting shows up when you walk between viewpoints, most at the middle of large gaps and around thin props. Surfaces are one layer deep (a window
  pane shows the pane, not the room behind it), and reflections in the pond are painted on the water.
- Mobile cost: four layers of up to a million small triangles, of which only the blocks in view are drawn (about a third), plus a few full-screen passes per frame.
  If a phone cannot keep up, the tour first lowers its canvas resolution, then blends two viewpoints instead of three. Not yet measured on a real phone.
- The sound has been checked by rendering it offline (levels, no clipping) but not listened to on a real phone.

## Size

About 21 MB in the repo (15 MB of pictures and 6 MB of depth maps for 33 viewpoints, 0.56 MB script). The page needs about 0.6 MB per viewpoint: it opens on the nearest one,
fetches the next four (about 3 MB together), and loads more as you walk. The first model's heavy files live in the Drive folder above.
