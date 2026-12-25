# Drafts of the character work, 25 December 2026

Unfinished, and with paths of the machine they ran on (`/home/user/w/...`). Nothing in the game loads them.

| File | What it is | State |
|---|---|---|
| `../../../src/gait.js` | New walk: feet stay where they are put down, small steps to turn and to stop, robe and lantern meant to follow | Runs on its own (`gait-check.mjs`). Not yet called by `people.js`. At fast walking a planted foot still slips up to 13 mm in one frame |
| `../gait.mjs`, `../gait.json`, `../rig.json` | The same steps written down for the cloth simulation. `rig.py` writes `rig.json` | Works |
| `../walk.py`, `../moves.py`, `../robe.py`, `../build_player.py` | Take the legs from `gait.json` | The first simulation of the robe over the new steps does not repeat cleanly (154 mm off after one round), so its result must not be used. The friend in the game is still built from the older `r3.npz` |
| `ghosts.py` | The three ghosts shown to Caleb: A no face, B drowned, C smile | Works, pictures shown |
| `noface.py` | The ghost without a face, made again: cold skin over a skull, no painted features, skin that tears over an open jaw | Builds without an error. Nobody has looked at it in the game yet |
| `patch.py`, `game.mjs`, `g.sh`, `a.js`, `f.js` | Put a draft ghost into a copy of the game and take pictures | Works for `ghosts.py`. The new shapes `wail` and `torn` are not yet driven |
| `through.js`, `through2.js` | Counts how often the ghost and the friends stand inside furniture | Works |
