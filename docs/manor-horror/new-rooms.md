# New rooms, free to model

For a friend with their own Claude (Caleb, 25 December 2026). Read [rule.md](rule.md) first, claim one room in [under_implementation.md](under_implementation.md), push the claim, then start.

**One room, one branch, one folder:** branch `round-eleven-<room>` from `round-eleven-manor-horror`, folder `experiments/manor-stage-3d/blender/<room>/`. Do not change other folders. Joining the room to the game stays with Caleb's own threads.

## The family house 内宅

A living room, bedrooms for the old master, his wife and the children, and the servants' room (Caleb, 25 December). It has its own page with maps, measures and the order of work: **[living-quarters.md](living-quarters.md)**. It comes in parts, and the empty house is the first one. The Grand Hall 大堂 is its living room now, so it is no longer in the list below.

## Single rooms

The suggestions and the best thing in each come from Antigravity's list. More of it in [review-of-antigravity-tasks.md](review-of-antigravity-tasks.md). If you do not build the family house, take the first one.

| | Room | What it is | What must be in it | Where it joins |
| --- | --- | --- | --- | --- |
| 1 | **Cellar and well** 台下地窖、古井 | A low, damp cellar under the opera stage, and a small yard with a well. You see the lanterns of your friends through the gaps in the boards above you | gaps in the ceiling, beams, prop boxes with old puppets, a well with a winch and a bucket, a valve for the pond, a place to hide | A trapdoor in the stage, under the carpet at (0, 7.2). The boards are at a height of 1.02 m, so the cellar floor lies at about -1.4 m. The second way out goes up into the back yard of the family house, beside its well, so that nobody is trapped. Whoever builds the family house makes that yard and the well's rim |
| 2 | **Apothecary** 药房 | Bitter herbs, a hundred small drawers, a pot that still steams | the drawer cabinet (at least 24 drawers open), a bronze figure with needles, a mortar, a stove, cups, a linen curtain | The tunnel behind the slab with the gourd in the Rockery Grotto, and a door to the side lane |
| 3 | **Sutra Pavilion** 藏经阁 | High shelves, hanging banners, a floor that cries out under the wrong step | the turning octagonal bookcase, loose floor boards, scroll boxes, a printing table | The north gate of the grotto, and the gate of the Counting House yard. The passage from the grotto to the family house runs past it |
| 4 | **Tea Room** 茶室 | Quiet, over the pond. Somebody's shadow stands behind the paper screen | folding screens that let light through, a stove with a kettle, a round moon window to the pond, a table with a zither | Between the courtyard and the hall, at the pond |
| 5 | **Star Tower** 观星楼 | Cold wind, a narrow stair, the whole manor below | roof shutters, a bronze sphere of rings, a telescope, a bell rope | Ask first: from up here the phone would have to draw every other room |

Places are in the courtyard's axes: metres, x east, y north, z up. Exact neighbours: `walk.json` and the README of each room.

## What your Claude needs

All of it is on `round-eleven-manor-horror`:

| For | Read |
| --- | --- |
| How a room is made to look real, step by step, with the sizes that phones can take | `experiments/manor-stage-3d/ROOMS.md` |
| The scanned materials and how large one repeat is | `experiments/manor-stage-3d/MATERIALS.md` |
| The shared tools (mesh, light, packing, the viewer) | `experiments/manor-stage-3d/live/` |
| What can be touched, and the list a room must give | [objects.md](objects.md) |
| How the rooms become one manor. Every room needs two ways out | [connected-manor.md](connected-manor.md) |
| Story, tone, what is not allowed | [setting.md](setting.md) and the content rules in [rule.md](rule.md) |
| A finished room to learn from | `blender/counting_house/` on `ag/round-eleven-counting-house`, `blender/ancestral_hall/` on `ag/round-eleven-ancestral-hall`, `blender/rockery_grotto/` on `ag/round-eleven-rockery-grotto` |

It is done when the room has a README, its `objects.json`, a list of the floor people can walk on, the finished live files, and pictures by lantern light. Say what has not been tried.

**The full Blender file and the pictures** go to Caleb's Google Drive if you have access, not to the repo: `partgameassets/family-house/<part>/` for the family house, as described in [living-quarters.md](living-quarters.md#where-the-finished-files-go). For a single room, ask Caleb for the folder. Put the link into the room's README, leave everything else in the shared folder alone, and do not change who can see it.

## Materials: no Drive needed

The links to Google Drive and `/mnt/project-files` in MATERIALS.md may not open for you, also if you can save models in Caleb's Drive. You do not need them: all 34 materials are free (CC0) on Poly Haven, and all 34 were checked there on 25 December 2026. This fetches them into the folders that `live/materials.py --scans` expects:

```python
# python fetch_scans.py scans fine_grained_wood rough_wood ...      names as in MATERIALS.md
import json, os, sys, urllib.request
get = lambda url: urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "scan-fetch"}), timeout=120).read()
out, names = sys.argv[1], sys.argv[2:]
for name in names:
    os.makedirs(f"{out}/{name}", exist_ok=True)
    for kind, sizes in json.loads(get(f"https://api.polyhaven.com/files/{name}")).items():
        url = sizes.get("2k", {}).get("jpg", {}).get("url") if isinstance(sizes, dict) else None
        if url and any(k in url for k in ("_diff_2k", "_col_2k", "_nor_gl_2k", "_disp_2k", "_arm_2k")):
            open(f"{out}/{name}/{url.rsplit('/', 1)[1]}", "wb").write(get(url)); print(name, kind)
```

Rocks, ferns, weeds and grass are models. Get those from their page on Poly Haven. The finished shared textures for the viewer are in the repo: `experiments/manor-stage-3d/web/tex/v1/`.

A new material must be free, with its licence written down, and costs every phone about 0.5 MB. Look through the 34 first.
