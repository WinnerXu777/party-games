# One house and its piece of street, at full quality

A sample for Caleb, 27 December 2026: is this real enough before the whole set of pieces is made? For a computer, not for a phone. It is not part of the game. The plan it belongs to: `docs/manor-horror/town-pieces.md` on `round-eleven-manor-horror`.

The shape follows picture 04 (shut house A). Every board, window bar, roof tile and paving slab is a shape of its own. The pieces are neutral: day, evening and wet night change only the light and how wet the ground is.

| File | What it does |
| --- | --- |
| `scans.py` | fetches the scans, skies and small models from Poly Haven (CC0) into the folder it is started in |
| `walls.py SCANS OUT` | old plaster over brick: one picture for each wall, so no stain comes twice on the house |
| `skins.py SCANS OUT` | timber, boards, stone, tile and mud for all pieces |
| `house.py OUT [samples]` | makes all shapes, works out once how open each point lies, writes `house.blend` (the master) and `house.bin`. Needs Blender as a Python module (`pip install bpy`), about 4 minutes on 4 cores |
| `pack.mjs OUT SITE` | the same shapes in a quarter of the bytes. Run it where `npm i meshoptimizer` was done |
| `build.sh SITE` | bundles `page.js` and copies `index.html` |

SITE then needs the pictures from OUT, `sky/{day,evening,night}.bin` (the 2K HDR skies kloofendal_48d_partly_cloudy_puresky, belfast_sunset_puresky, qwantani_moonrise_puresky) and `props/<name>.bin` (the small models as GLB). None of these files is in the repository; the finished page lies with the project's files in `town/sample-house/`.

| | |
| --- | --- |
| Triangles | 4.1 million, more than half of them roof tiles that are drawn from a few shapes |
| Download | 63 MB |
| Checked | on a machine without a graphics card, so: pictures yes, **speed on a real computer not known**. The page shows it in the top left corner and gives up mirroring, then sharpness, when it is slow |

Not done: the inside, the back wall, the lighter copy for the phone. The houses behind are plain boxes that only close the view.
