# Tang city 大唐州城 (~750 CE)

A walkable Tang town in three.js. Everything stands on its own in this folder: no part is shared with the other dynasties.

![Six views of the town](preview.jpg)

**Rule of the build: small parts → buildings → streets → city.** Each part is made once and varied when it is reused.

| File | What it holds |
| --- | --- |
| `kit.js` | the tools: boxes, tubes, skins, tiled roofs, stamps (a part made once, set down many times), baked sky light, and the notes for walking (`floor`, `bar`, `slope`, `room`) |
| `parts.js` | roofs, brackets (斗拱), columns, walls, doors, steps, railings, lanterns, furniture, and `ROOMS`: twelve ways to furnish a bay |
| `plants.js` | willow, peach, pine, broad trees, peony, lotus, reeds, grass, garden rocks |
| `buildings.js` | hall, great hall, gate, town wall, tower, pagoda, shop, stall, pavilion, house, bridge |
| `city.js` | the plan: where everything stands, the places of the menu, boats |
| `surfaces.js`, `look.js` | materials and weather; sky, sun, haze, lanterns, water, and the finish of the picture |
| `quarter.js` | builds each piece in a far version, and in a fine one when the visitor comes near |
| `walk.js`, `page.js`, `audio.js` | walking and stairs; the page; sound made on the spot |

## Interiors
Every building can be entered: the parts write down their own floors and obstacles while they are made, so a door that looks open is open. The great hall, wine house, gate, towers and town wall have upper floors, and the pagoda can be climbed to its seventh storey.

## Build
`./build.sh SITE_DIR NODE_MODULES` (needs `three` and `esbuild`). Put the result beside the built `canal-street` page: some scans are read from there (`asset-base` in `index.html`).

`?still` draws only when asked, for pictures: `trial.go(i)`, `trial.pose(x, y, z, yaw, pitch)`, `await trial.mood('night')`. `?plain` shows the light version that phones get.

**Made for computers:** 2K surfaces (`assets/fine/`), twelve lantern lights of which three throw shadows, contact shadows, and fine detail up to 52 m away. If a computer runs slowly the page lowers this step by step; `?full` keeps everything on. Phones get lighter pictures and fewer lights through a separate switch (`phone` in `surfaces.js`) that costs the computer version nothing.

## Credits
Surfaces and skies in `assets/` are from [Poly Haven](https://polyhaven.com), CC0: pine_bark, dry_mud_field_001, leafy_grass, large_grey_tiles, red_plaster_weathered, old_sandstone_02, rock_face_03, rock_tile_floor; kloofendal_48d_partly_cloudy, kloppenheim_02 and kloppenheim_06 (pure skies).
