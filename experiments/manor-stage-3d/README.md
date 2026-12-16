# Opera Stage (戏台) — 360° night tour

An experiment: the Midnight Manor Opera Stage courtyard as a Street-View-style tour.
Thirteen viewpoints, each a path-traced 360° panorama rendered in Blender Cycles. Drag to look around.
**Walk** by holding the round joystick (bottom right; `W A S D` on a keyboard) and pushing the way you want to go: you step to the
neighbouring viewpoint in that direction, and keep walking while you hold it. If nothing lies that way the stick turns you instead.
You can also tap a ring on the floor, a chip, the mini-map, or keys 1–7. The ♪ button mutes the sound.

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
| `panos/pano_<id>.webp` | 2048×1024 equirect images (WebP q84, about 230 KB each, thirteen of them). Image centre = north, right = east. |
| `blender/build_stage.py` | Builds the whole scene procedurally with `bpy` and renders the panoramas. |
| Drive: `opera-stage-3d` | Heavy files kept out of git: `stage.blend`, lossless PNG panoramas, preview stills. https://drive.google.com/drive/folders/1ouuE9q0gjz3WIMsO8HWYQhhvqzRI6F1r |

## Re-render the panoramas

```
python3 -m venv venv && venv/bin/pip install bpy pillow numpy   # Blender 5.x as a Python module
venv/bin/python -I blender/build_stage.py --out /tmp/stage --render panos \
    --pano gate,path,courtyard,court_w,court_e,front,front_w,front_e,stage,wing_w,wing_e,bridge,bridge_w --res 2048 --samples 56
```

About 8–12 minutes per panorama on 4 CPU cores (no GPU). `--res 1024 --samples 24` is a one-minute draft.

## Add a viewpoint

1. Add `name: (x, y, eye_z)` to the `PANO` dict in `build_stage.py` and render it.
2. Add an entry to `NODES` in `tour.js` (same x, y, floor z, start heading, `snd` mix name, `links` to the neighbours you can walk to without going through a wall). Links must be listed on both sides. `main: 1` puts it in the chip row.

## Known limits

- Materials are generated procedurally (no photographic textures) and props are simple, so it reads as a high-quality
  render, not a photograph. Swapping in CC0 PBR textures and scanned props (Poly Haven, ambientCG) is the next step.
- The "Tilt" (gyroscope) button has not been tested on a real device.
- Panoramas are fixed viewpoints, so "walking" is stepping between 13 stills with a dolly-zoom and crossfade, not free movement; there is no depth, so nothing parallaxes. Links are hand-listed to avoid pointing through walls. Free movement would need a real-time 3D scene (lower fidelity) or many more panoramas.
- The sound has been checked by rendering it offline (levels, no clipping) but not listened to on a real phone.

## Size

About 3.7 MB in the repo (about 3 MB WebP panoramas, 0.55 MB script); everything heavier lives in the Drive folder above; the page itself loads about 0.8 MB at first (script plus the first panorama); neighbouring panoramas load as you walk.
