# Street trial: things to use, hitting, falling

Code-made houses (`../threejs-compare`) with the Blender people of `../city-people` walking between them. First person, or seen from the side. Doors open, pots, bucket, basket and jar can be carried and thrown, pots break, and the porter with the straw hat can be punched: he flinches, falls at the third hit or when something is thrown at him, lies, and gets up. Nobody dies.

| File | What it does |
| --- | --- |
| `bones.py`, `bvh.py` | give a finished person bones again (which bones each point follows, found from the simulated walk) and bring recorded moves onto them. Writes `NAME.bones.json`, 0.35 MB, under half a minute a person |
| `skeleton.js` | poses, recorded moves, hands and feet that go where they are told |
| `fighter.js` | flinch, fall, lie, get up, stand |
| `ragdoll.js` | the fall by physics (Rapier): eleven pieces with joints |
| `room.js` | walls for walking, falling and physics |
| `boned.js` | draws a person from the stored moments and the bones together |
| `town.js` | the street, taken from `../threejs-compare/page.js`; doors and loose things are shapes of their own |
| `page.js`, `index.html` | the trial |
| `test.js` | lets people fall hundreds of times and measures what goes wrong |
| `shoot.js` | pictures without a graphics card |

## Where the moves come from

Rocketbox, which gave us walking and standing, has **no** fighting, falling or getting up. These come from the CMU motion capture library (mocap.cs.cmu.edu, free for commercial use): 143_23 punching, 90_18 falling on the back, 140_09 getting up from the back, 140_01 from the front. The flinch is worked out in code. In first person the arms are placed in code too, at the times of the recording. *The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.*

## Results of `test.js`, 28 December 2026 (300 falls each)

| | recorded, open street | recorded, at a wall | physics, open street | physics, at a wall |
| --- | --- | --- | --- | --- |
| got up again | 300 | 300 | 300 | 300 |
| time until he lies still | 1.6 s | 1.6 s | 1.3 to 2.0 s | 1.2 to 3.6 s |
| lands on his back | 300 | 300 | 300 | 80 |
| deepest any limb went into a wall | 0 | 1 cm | 0 | 2 cm |
| deepest any limb went into the ground | 0 | 8 cm | 0 | 12 cm |
| joints bent past their limit, worst | none | none | 7 degrees | 74 degrees |
| fastest movement of any limb (a sudden jerk) | 4 m/s | 4 m/s | 6 m/s | 23 m/s |

- A recorded fall knows nothing of walls. `fighter.js` turns it to where there is room; that is why it works beside a wall too.
- Physics is good while falling. The difficult part is afterwards: he can lie in any way, and has to come over to one of two recorded ways of getting up. That is where the jerks come from.
- Clothes: walking uses the simulated cloth. While someone fights or falls, the cloth only follows the bones and does not swing.

## Making it

```bash
RB=... CMU=... python bones.py porter SITE/people      # after finish.py; needs bpy and scipy
./build.sh SITE NODE_MODULES                             # three 0.187.0, esbuild, @dimforge/rapier3d-compat
```

`SITE` also holds `code/`, `sky/`, `ground/` and `people/` as in `../threejs-compare`. CMU recordings: https://github.com/una-dinosauria/cmu-mocap
