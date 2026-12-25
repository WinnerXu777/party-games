# Drafts of the character work, 25 December 2026

Unfinished, and with paths of the machine they ran on (`/home/user/w/...`). Nothing in the game loads them.

| File | What it is | State |
|---|---|---|
| `slip-check.mjs` | Walks the bones without a body at seven speeds and measures how far a planted foot slides. Run it in `games/toomany` with `esbuild` and `three` installed | Works. 25 December: 0.0 mm at 0.6 to 3.4 m/s |
| `gait-check.mjs`, `rig.py` | First check of the walk; `rig.py` writes `../rig.json` | Works |
| `ghosts.py` | The three ghosts shown to Caleb: A no face, B drowned, C smile | Works, pictures shown. The one in the game is made by `../skull.py` and `../build_blank.py` |
| `patch.py`, `game.mjs`, `g.sh`, `a.js`, `f.js` | Put a draft ghost into a copy of the game and take pictures | Works for `ghosts.py` |
| `through.js`, `through2.js` | Counts how often the ghost and the friends stand inside furniture | Works |
