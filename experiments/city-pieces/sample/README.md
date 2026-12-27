# One house and its piece of street, at full quality

**Approved by Caleb on 27 December 2026: the set of pieces is made at this quality.** It was made to ask whether it is real enough before the whole set. For a computer, not for a phone. It is not part of the game. The plan it belongs to: `docs/manor-horror/town-pieces.md` on `round-eleven-manor-horror`.

The shape follows picture 04 (shut house A). Every board, window bar, roof tile and paving slab is a shape of its own. The pieces are neutral: day, evening and wet night change only the light and how wet the ground is.

| File | What it does |
| --- | --- |
| `scans.py` | fetches the scans, skies and small models from Poly Haven (CC0) into the folder it is started in |
| `walls.py SCANS OUT` | old plaster over brick: one picture for each wall, so no stain comes twice on the house |
| `skins.py SCANS OUT` | timber, boards, stone, tile and mud for all pieces |
| `house.py OUT [samples]` | makes all shapes, works out once how open each point lies, writes `house.blend` (the master) and `house.bin`. Needs Blender as a Python module (`pip install bpy`), about 4 minutes on 4 cores |
| `pack.mjs OUT SITE` | the same shapes in a quarter of the bytes. Run it where `npm i meshoptimizer` was done |
| `props.py SCANS/models SITE/props` | the six small models as single files |
| `shoot.js SITE OUT W H view:mood ...` | takes pictures from the page |
| `build.sh SITE` | bundles `page.js` and copies `index.html` |

SITE then needs the pictures from OUT, `sky/{day,evening,night}.bin` (the 2K HDR skies kloofendal_48d_partly_cloudy_puresky, belfast_sunset_puresky, qwantani_moonrise_puresky) and `props/<name>.bin` (the small models as GLB). None of these files is in the repository; the finished page lies with the project's files in `town/sample-house/`.

| | |
| --- | --- |
| Triangles | 4.1 million, more than half of them roof tiles that are drawn from a few shapes |
| Download | 63 MB |
| Checked | on a machine without a graphics card, so: pictures yes, **speed on a real computer not known**. The page shows it in the top left corner and gives up mirroring, then sharpness, when it is slow |

Not done: the inside, the back wall, the lighter copy for the phone. The houses behind are plain boxes that only close the view.

## For whoever makes the set of pieces

- `house.py` is one script for one house. Its tools are what to keep: `block` (a box with worn edges), `beam`, `tube`, `sheet` (a plaster wall from its own picture), `boards`, `roof`, `rafters`, `window`, `course`, `street`, `tuft`. The numbers of this house stand between them.
- **What made it look real:** each board from one board of the scan and each a little crooked; plaster that is mostly whole, with the holes in groups near the ground and under the eaves; roof tiles with very different tones; skins turned towards grey; the street lighting the house back (`probe` in `page.js`); shade in corners from the shape itself.
- **What looked fake and is gone:** plaster damaged evenly all over, scans that repeat in rows, tiles of one tone, strong green moss.
- The scans' relief pictures have green pointing up. With the pictures laid the way `page.js` lays them, the relief needs its second number negative, or bricks look sunk in.
- Working out the shade takes most of the time, 2 to 6 minutes for the whole street. Look at shapes with few samples first (`house.py OUT 4`). One piece alone is much quicker.
- `sheet` pictures cost the most to download. For the set, walls should share a few sheets, with other cut-outs, instead of one for each wall.
- Finished skins, the packed shapes, the pictures and the Blender master are in the project's files, `town/sample-house/`. The scans are fetched again with `scans.py` (127 MB).
