# People for every dynasty

Faces and bodies are shared by all dynasties. Clothes, hats, hair and belongings belong to one dynasty each. Tang is the first (`tang.py`, `tang.js`): 19 outfits, 45 faces.

| File | What it does |
| --- | --- |
| `skeleton.json` | 58 bones, men and women. The order must not change: the movements in `../moves` use it |
| `heads.py`, `faces.py`, `unfold.py`, `far_heads.py` | one head per sex and a table of 24 and 21 faces, then a coarse version for far away |
| `body.py` | the tailor: cuts cloth flat, sews it, lets it hang (Blender), gives it bones; `carve` cuts armour or aprons out of a piece |
| `tang.py`, `wear.py` | the wardrobe of one dynasty, saved in three levels of detail: `python wear.py tang all KIT` |
| `people.js` | `Crowd`: draws everybody. One order per outfit and level, whatever the number of people |
| `tang.js` | who wears what, in which colours |
| `page.js`, `shoot.js` | a test page (`?set=row`, `faces`, `crowd`) and pictures of it |

```js
const crowd = await new Crowd({ base: 'kit/', dynasty: 'tang', wardrobe: TANG, moves: clips.tex }).load(); scene.add(crowd);
const id = crowd.add({ group: 'worker', sex: 'F', age: 34, seed: 1234, family: 7 });
crowd.place(id, x, y, z, yaw); const m = clips.at('walk_f', u, 'F'); crowd.gait(id, m.a, m.b, m.k); crowd.update(camera);
```

Groups: worker, craft, home, old, child, rank, guard, monk, sogdian. The same seed is always the same person. `festival` is not there yet.

Skirts and robes hang from the hips and are pushed out by the legs on the graphics card, so no movement needs cloth of its own.

450 people in one street, seen along it: 62 orders, 3.7 million triangles with shadows. Speed on a real graphics card has not been measured.

The finished kit is not in git: it is in the project files, `people/kit`. Environment for making it: `RB` (microsoft-rocketbox), `HEADS` (heads.pkl), `KIT`, `CACHE`; Python with bpy 5, scipy, pillow.

Heads, bodies and skin come from Microsoft Rocketbox (MIT, `LICENSE-Rocketbox.md`).

Dress checked against: [Yuanlingshan](https://en.wikipedia.org/wiki/Yuanlingshan) (robe, leather belt, head cloth, purple, red, green and blue by rank, worn by women too), [Qixiong ruqun](https://en.wikipedia.org/wiki/Qixiong_ruqun) (skirt tied at the breast, short jacket, shawl), [Chinese armour](https://en.wikipedia.org/wiki/Chinese_armour) (shining discs, plates). Working clothes, the monk and the western trader are not checked against a source yet.
