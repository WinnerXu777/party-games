# The pieces of the city: how to make the next ones

First batch, 27 December 2026: wall, door and roof, each rich and poor, at the quality of the sample house (`../sample/`) that Caleb approved. For a computer. The list, sizes and rules: `docs/manor-horror/town-pieces.md` on `round-eleven-manor-horror`. **For a new batch, read this page and the function in `pieces.py` that is nearest to your piece. Nothing else is needed.**

| File | What it holds |
| --- | --- |
| `kit.py` | the tools: `block` `beam` `tube` `boards` `sheet` `bricks`+`bond` `relief` (carving) `course` `roof` `rafters` `tuft`, and `save` (bakes the shade, adds moss and damp, writes the piece). Not to be read, only used; look at one line when an argument is unclear |
| `pieces.py` | one function for each kind of piece, with settings; the table `PIECES` at the end names every version |
| `skins.py` | the plaster sheets `clean` and `poor`, and `brick`. A new sheet is one line in `SHEETS` |
| `plan.js` | which piece stands where, in numbers: `rich()` and `poor()` put houses together, `HOUSES` is what is shown |
| `page.js`, `index.html` | the page that shows them; light and look are the sample's |

## Steps

```bash
pip install bpy scipy pillow; mkdir -p W/scans W/out W/site; K=$PWD/experiments/city-pieces      # W: a folder outside the repo
cp -r /mnt/project-files/town/pieces/page/. W/site/ && cp W/site/*.jpg W/out/                     # the finished skins, skies, props and pieces
(cd W/scans && python3 $K/sample/scans.py); python3 $K/kit/skins.py W/scans W/out                 # 30 s; the walls need the sheets' height files, which are not stored
SAMPLES=4 python3 $K/kit/pieces.py W/out my_piece                                                 # a quick look; without SAMPLES for good
(cd experiments/manor-stage-3d && npm i && npm i --no-save meshoptimizer && node $K/kit/pack.mjs W/out W/site my_piece)
$K/kit/build.sh W/site; node $K/sample/shoot.js W/site W/shot 1000 600 both:day '[[2,-3,1.6],[3,0,1.5],50,"houses"]:day'
```

One picture takes about 20 s without a graphics card. Put four into one with ffmpeg before you look at them. Then copy `W/out/*.blend` (the masters) and `W/site` to `/mnt/project-files/town/pieces/`.

## Copy each new batch to Google Drive (Caleb, 27 December 2026)

Copy the new masters (`.blend`) and pictures, not the page files, and keep the originals in the project files.

- [`partgameassets/town/pieces`](https://drive.google.com/drive/folders/1Nfoy2mqArfUIdhGTJ2Iehy4ZG0MAZ9xs): [`master`](https://drive.google.com/drive/folders/1P1B3oBqMqyf4WGHj487zjEjtW1odBsm_), [`pictures`](https://drive.google.com/drive/folders/1rpJxd6AIaUJ2IP5XLqqPhPwyDI7IVFMt)
- [`partgameassets/town/sample-house`](https://drive.google.com/drive/folders/1oFMA1G-u8ttjeB0cjSzsEStwSc3cB6gL): [`master`](https://drive.google.com/drive/folders/15SvOzxAf2wQEJD069rAtsBXNcCK-cW8K), [`pictures`](https://drive.google.com/drive/folders/1_lhKWZKZOhlOacLjTd3UAEKlBlWjvlnt)

How: files over 6.5 MB go up as parts (`split -b 6500000 --numeric-suffixes=1 -a 3 scene.blend scene.blend.`), with a `HOW_TO_JOIN.txt` beside them (join commands, sizes, SHA-256; there is one in each `master` folder to add to or replace with a newer one). Upload by file reference from a copy under `/home/user` (files in `/tmp` and the project files are refused). Set `disableConversionToGoogleType` on every file, pictures too, or a JPG becomes a Google Doc. Afterwards check each size in Drive against the original.

## A new version

1. Is it a number (width, wear, colour, which sheet cut-out)? Then it is one line in `PIECES`. Another shape? Then a branch in the function of its kind.
2. Walls: x 0 to 2, outer face at y = 0, looking to -y. Roofs: a slice of 2 m through the house, z = 0 at the head of the wall. Door leaves turn about x = 0. Everything may be mirrored and turned by quarter turns.
3. Side walls are the same walls, turned. A gable is a strip of 2 m that climbs with the roof.

## What cost time, so that it does not again

- **Bricks that cross a seam** are cut there and get the same key in both pieces, so they look whole. Do not give a wall end faces.
- **A wall round a corner** must not poke through its neighbour: the poor walls end 3 cm short under the corner post.
- **White dots from afar** were the light edges of bricks, smaller than a point of the screen. Rims are darkened in `bricks`.
- **Shade at the ends of a piece** comes out too light when it is baked alone. `pieces.py` puts plain boxes beside every wall while it bakes, and an eave over it.
- **Mirrored stains look like a face.** Large bare walls need a quiet sheet (`firm`), or two cut-outs.
- **A sagging roof** needs boards under it that sag with it (`slab`).
- `bond` rows are 0.2/3 m high so that 0.6 to 3.4 and 0 to 2.2 both come out in whole rows.

## State

| Piece | Versions | Triangles | Download |
| --- | --- | --- | --- |
| Rich wall | blank, door, window; upper floor with window; white firewall in two steps | 27,000 to 64,000; firewall 95,000 and 118,000 | 270 to 480 KB |
| Poor wall | blank (2), door, window; gable of planks in two strips; post | 39,000 to 61,000; gable 6,000 and 12,000 | 250 to 370 KB |
| Rich door, poor door | one each, can be opened | 14,000 for a leaf; 9,000 | 119 KB, 78 KB |
| Rich roof, poor roof | one; plain and patched, with an edge piece | 529,000; 495,000 and 482,000, nearly all tiles drawn from 16 shapes | 310 to 360 KB |

The skins together are 23 MB, once for all pieces. The two houses with their street are 5.9 million triangles.

**Not done:** speed on a real computer; the lighter copy for further away and the one for the phone (the masters are kept for that); the inside; older and newer versions. The firewall, the rich wall with a door and the poor wall with a window are over the aim of 60,000 triangles.
