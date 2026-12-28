# The same street twice: three.js code and Blender

A comparison Winner asked for on 28 December 2026: the two houses of `../city-pieces/kit` and three walking townspeople, once made only by code in the browser, once loaded from the Blender pieces. Both stand in one page with the same sizes, light, sky and camera.

| File | What it does |
| --- | --- |
| `kit.js` | blocks, beams, bricks, tiles, plaster sheets, and how open each point lies (rays against plain boxes; Blender bakes this in the other version) |
| `pieces.js` | the two houses, the street, the pots; placed by `../city-pieces/kit/plan.js` |
| `people.js` | three people: head, hands, clothes, steps, where they go. No scans, recordings or simulation |
| `page.js` | the page and its light, taken from `../city-pieces/kit/page.js`; plaster is worked out in the shader |
| `check.js SITE` | lets the people walk four minutes: feet, distance, street |
| `build.sh SITE NODE_MODULES` | bundles the page |

SITE holds, beside the bundle: `code/` (photo scans from Poly Haven, CC0, at 1K), `sky/{day,evening}.bin`, and `blender/` (the finished site of the city pieces, with `people/` and `ground/` of the townspeople). These are not in the repository.

|  | three.js code | Blender |
| --- | --- | --- |
| Download | 7 MB | 60 MB |
| Triangles | 1.6 million | 6.0 million |
| Weak | faces, hands, cloth | size; needs a build step |

The Blender houses are written as Python code too: Blender only works out the shade and saves the files. The people differ for real: there Blender brings photographed faces, recorded walks and simulated cloth (Microsoft Rocketbox, MIT).

Not tried on a real computer or phone. Open: weeds and moss on the poor house are simpler, and the plaster breaks off in harder patches than in the Blender version.
