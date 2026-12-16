# Opera Stage (戏台) — 360° night tour

An experiment: the Midnight Manor Opera Stage courtyard as a Street-View-style tour.
Six viewpoints, each a path-traced 360° panorama rendered in Blender Cycles. Drag to look
around, tap a ring on the floor (or the chips, the mini-map, or keys 1–6) to walk to the next one.

Open it over a local server (it uses ES modules): `python3 -m http.server 8000` from the repo root, then
`http://localhost:8000/experiments/manor-stage-3d/`. Deep links: `#courtyard`, `#stage`, …

## Files

| | |
|---|---|
| `index.html`, `tour.bundle.js` | The page and the one script it loads. `tour.bundle.js` is built from `tour.js` + three.js (MIT, licence kept in the file) with `npm i && npm run build`. No external hosts except Google Fonts. |
| `panos/pano_<id>.webp` | 2048×1024 equirect images (WebP q84, about 1.2 MB for all six). Image centre = north, right = east. |
| `blender/build_stage.py` | Builds the whole scene procedurally with `bpy` and renders the panoramas. |
| Drive: `opera-stage-3d` | Heavy files kept out of git: `stage.blend`, lossless PNG panoramas, preview stills. https://drive.google.com/drive/folders/1ouuE9q0gjz3WIMsO8HWYQhhvqzRI6F1r |

## Re-render the panoramas

```
python3 -m venv venv && venv/bin/pip install bpy pillow numpy   # Blender 5.x as a Python module
venv/bin/python -I blender/build_stage.py --out /tmp/stage --render panos \
    --pano gate,courtyard,stage,wing_w,wing_e,bridge --res 2048 --samples 56
```

About 8–12 minutes per panorama on 4 CPU cores (no GPU). `--res 1024 --samples 24` is a one-minute draft.

## Add a viewpoint

1. Add `name: (x, y, eye_z)` to the `PANO` dict in `build_stage.py` and render it.
2. Add an entry to `NODES` in `tour.js` (same x, y, floor z, start heading, links) and, if you like, draw it on the mini-map.

## Known limits

- Materials are generated procedurally (no photographic textures) and props are simple, so it reads as a high-quality
  render, not a photograph. Swapping in CC0 PBR textures and scanned props (Poly Haven, ambientCG) is the next step.
- The "Tilt" (gyroscope) button has not been tested on a real device.
- Panoramas are fixed viewpoints: you cannot walk freely, and hotspots are linked by hand to avoid pointing through walls.

## Size

About 2 MB in the repo (1.4 MB WebP panoramas, 0.55 MB script); everything heavier lives in the Drive folder above; the page itself loads about 1.8 MB.
