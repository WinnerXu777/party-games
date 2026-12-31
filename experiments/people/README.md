# People for every dynasty

Faces and bodies are shared by all dynasties. Clothes, hats, hair and belongings belong to one dynasty each. There are 45 faces and nine wardrobes: `shang`, `chunqiu`, `qin`, `han`, `six` (about 450), `tang`, `song`, `ming`, `qing` (1910), about 140 outfits in all.

| File | What it does |
| --- | --- |
| `skeleton.json` | 58 bones, men and women. The order must not change: the movements in `../moves` use it |
| `heads.py`, `faces.py`, `unfold.py`, `far_heads.py` | one head per sex and a table of 24 and 21 faces, then a coarse version for far away |
| `body.py` | the tailor: cuts cloth flat, sews it, lets it hang (Blender), gives it bones; `carve` cuts armour or aprons out of a piece |
| `parts.py` | the tailor's tools for any dynasty: `suit`, `sash`, `overcoat`, `plates`, `stripe`, ways to build hats and hair. No finished hat or garment is in here |
| `shang.py` … `qing.py`, `wear.py` | the wardrobe of one dynasty, one function for each outfit, saved in three levels of detail: `python wear.py tang all KIT` |
| `people.js` | `Crowd`: draws everybody. One order per outfit and level, whatever the number of people |
| `shang.js` … `qing.js`, `wardrobes.js` | who wears what, in which colours; `pattern` is the weave of that dynasty's borders |
| `page.js`, `shoot.js` | a test page (`?dynasty=qin&set=row`, `faces`, `crowd`; `move=sit_stool`) and pictures of it |

```js
const crowd = await new Crowd({ base: 'kit/', dynasty: 'tang', wardrobe: TANG, moves: clips.tex }).load(); scene.add(crowd);
const id = crowd.add({ group: 'worker', sex: 'F', age: 34, seed: 1234, family: 7 });
crowd.place(id, x, y, z, yaw); const m = clips.at('walk_f', u, 'F'); crowd.gait(id, m.a, m.b, m.k); crowd.update(camera);
```

Groups in every dynasty: worker, craft, home, old, child, rank, guard; `monk` in six, tang, song and ming, `sogdian` in tang. The same seed is always the same person. `festival` is not there yet.

Skirts and robes hang from the hips and are pushed out by the legs on the graphics card, so no movement needs cloth of its own. Whoever sits, squats or bends has the skirt carried by the legs, with a lap; kneeling uses the baked strips. `crowd.eyes(id, 1)` shuts somebody's eyes. `crowd.floor(id, 0)` lays cloth that would sink through the floor flat on it, for a kneeling person on a carriage or a platform; the number is the floor's height above the place the person was given, and `null` takes it away.

To change an outfit: edit its function, then `python wear.py qin official KIT` (a cut that was draped before comes from the cache in seconds). To change colours or who wears what: only the `.js` file, nothing to build.

450 people in one street, seen along it: 62 orders, 3.7 million triangles with shadows. Speed on a real graphics card has not been measured.

The finished kit is not in git: it is in the project files, `people/kit`. Environment for making it: `RB` (microsoft-rocketbox), `HEADS` (heads.pkl), `KIT`, `CACHE`; Python with bpy 5, scipy, pillow.

Heads, bodies and skin come from Microsoft Rocketbox (MIT, `LICENSE-Rocketbox.md`).

Dress checked against general pages: [Hanfu](https://en.wikipedia.org/wiki/Hanfu), [Yuanlingshan](https://en.wikipedia.org/wiki/Yuanlingshan), [Qixiong ruqun](https://en.wikipedia.org/wiki/Qixiong_ruqun), [Beizi](https://en.wikipedia.org/wiki/Beizi), [Kasaya](https://en.wikipedia.org/wiki/Kasaya_(clothing)), [Chinese armour](https://en.wikipedia.org/wiki/Chinese_armour), [Sogdian fashion](https://sogdians.si.edu/sidebars/sogdian-fashion/). Working clothes before the Song and the clothes of 1910 are checked one by one in [SOURCES.md](SOURCES.md), which also says what has no source. The strong colours of the Qin army are after the paint found on the clay soldiers.
