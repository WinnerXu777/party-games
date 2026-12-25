# Build calls and tests of the hall's live version

Saved as they ran on the machine that built the hall, for whoever carries on. The paths start with `/home/user/work`: change them first. `T` there is a copy of the shared tools (`experiments/manor-stage-3d/live/` on `ag/round-eleven-manor-look`), `liveout` holds the live blend and what is made from it, `set` is the game set, `site` the walk page.

| File | What it does |
| --- | --- |
| `exp.sh`, `mesh.sh`, `bake.sh`, `site.sh` | The walk page, in this order, after `build.py --live --out liveout` |
| `game.sh` | The game set in the manor's shared axes, after `exp.sh` |
| `basisu.sh` | Calls basisu without a switch that version 1.15 no longer knows |
| `manor.html` | Shows the game set alone. Serve it beside `set/`, `tex/` (the texture folder) and the shared tools' `trial.bundle.js` |
| `test_parts.js`, `at.js` | Puts every thing into every state and looks at its parts; compares positions and hinges with `objects.json` |
| `ptest.js` | Which places can be reached with doors open and shut, and every action of the page |
| `two.js` | Same views of the walk page's room and of the game set, to compare. It also sets the point the sky was photographed from |
| `inside.py` | Lists closed pieces whose faces point inward |
