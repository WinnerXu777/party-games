# Canal Street, made from pieces

One street of the 1910 town (`docs/manor-horror/town.md` on `round-eleven-manor-horror`), built only by three.js code. It answers one question: does the piece-by-piece way of building still hold in three.js? It does. No model files are loaded; only photographs of surfaces and two skies.

- `kit.js` tools: walls with holes, beams, stones, tiled roofs, cloth, and how open each point lies to the sky.
- `pieces.js` wall pieces for one bay of 2 m (door, window, shop, lattice doors, hatch...), roofs, gables, and `house(spec, seed)`.
- `landmarks.js` what has its own shape: bridge, watchtower, gate, inn hall, dye yard, quay, boats, willows, stalls.
- `plan.js` the street in numbers. A house is one list of words; `draw` makes a sensible house by chance.
- `rich.js` the richer picture for computers only: bounced light, sun rays in the air.
- `street.js` builds each part twice, fine and light, and picks one by distance.
- `look.js` materials, light, water, picture. `page.js` walking, buttons, and the simpler picture for slow devices.

Build: `./build.sh SITE NODE_MODULES`, with `three` 0.187 and `esbuild` in NODE_MODULES. SITE also needs `code/*.jpg` and `sky/*.bin.txt`, the same files as `../street-trial`.
Test: open with `?still`; the page then draws only when asked, through `window.trial` (see `../street-trial/shoot.js`).

Measured on a simulated iPhone 15: 0.2 to 0.8 million triangles and 55 to 620 draw calls per picture, about 9 MB to download. The town plan aims at 0.3 million for a phone, so this is above the aim in most views. Speed on a real phone is not measured.

## The picture on a computer

A computer (a device with a mouse) gets more; a phone runs and downloads the same as before. `?plain` shows a computer the plain version.

- Bounced light: 1,212 points in three grids (street, inn hall, dye yard) that know what light arrives from every side, worked out once with two bounces and kept in `light/` (copy it into SITE). To redo it after a change of houses or light: open `?still&bake`, set the mood, hide the fine versions with `trial.setReach(-99)`, and save the `text` of `trial.work()`. It took 9 minutes per mood here without a graphics card. "Another street" keeps the light of the first street.
- Sun rays in the air, lamps with shadows (3 of 7), an eye that gets used to the dark in the inn, and a darker evening.
- `fine/*.webp`: 2K versions of the Poly Haven scans (CC0): white_rough_plaster, worn_brick_wall (wall), rough_wood (timber), wood_trunk_wall (board), rock_08 (stone), brown_mud_rocks_01 (mud), with colours matched to the 1K ones. Fine house versions reach 40 m, not 24.
- `surfaces.js`: pass 1 of the realism roadmap. Three canvas pictures (stone, wood, plaster), each with tone, roughness and height, laid over the scans: wet and mossy stone at the waterline, damp flagstones, grain and sheen on wood, seams between floorboards, stains and cracks in plaster. The button "Pass 1" switches it off to compare.
- A computer below 27 pictures a second loses the rays first, then the fine corner shade, then sharpness.

Not done: people, sounds, doors that open, rooms other than the inn hall. A house takes about 0.1 s to build, so more streets need building ahead or off the main thread.
