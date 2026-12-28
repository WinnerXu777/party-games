# Canal Street, made from pieces

One street of the 1910 town (`docs/manor-horror/town.md` on `round-eleven-manor-horror`), built only by three.js code. It answers one question: does the piece-by-piece way of building still hold in three.js? It does. No model files are loaded; only photographs of surfaces and two skies.

- `kit.js` tools: walls with holes, beams, stones, tiled roofs, cloth, and how open each point lies to the sky.
- `pieces.js` wall pieces for one bay of 2 m (door, window, shop, lattice doors, hatch...), roofs, gables, and `house(spec, seed)`.
- `landmarks.js` what has its own shape: bridge, watchtower, gate, inn hall, dye yard, quay, boats, willows, stalls.
- `plan.js` the street in numbers. A house is one list of words; `draw` makes a sensible house by chance.
- `street.js` builds each part twice, fine and light, and picks one by distance.
- `look.js` materials, light, water, picture. `page.js` walking, buttons, and the simpler picture for slow devices.

Build: `./build.sh SITE NODE_MODULES`, with `three` 0.187 and `esbuild` in NODE_MODULES. SITE also needs `code/*.jpg` and `sky/*.bin.txt`, the same files as `../street-trial`.
Test: open with `?still`; the page then draws only when asked, through `window.trial` (see `../street-trial/shoot.js`).

Measured on a simulated iPhone 15: 0.2 to 0.8 million triangles and 55 to 620 draw calls per picture, about 9 MB to download. The town plan aims at 0.3 million for a phone, so this is above the aim in most views. Speed on a real phone is not measured.

Not done: people, sounds, doors that open, rooms other than the inn hall. A house takes about 0.1 s to build, so more streets need building ahead or off the main thread.
