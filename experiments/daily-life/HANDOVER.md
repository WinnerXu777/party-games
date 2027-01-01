# Handover: living people in the cities

## Taken over by Caleb's side (31 December 2026), branch `round-eleven-cities`
The branch starts from d0c69c8. Nothing of Winner's branches is changed, and no pull request is merged.

**Step 1, a living Song city: done.** Built from song-dynasty 364450f, people 4d5baf9 and moves 469fdd2, with the finished people, movements and linen from Google Drive (the three zips joined to exactly the SHA-256 in their HOW_TO_JOIN.txt). `check.mjs` says all well in all nine periods. In a browser the page opened without errors by day, in the evening and at night, also by walking with the keys. The "Street" slider and a person's card work.

New here:
- `offline.mjs SITE OUT` turns any built city into a folder that opens with a double click on `index.html`: no server, no network. Song is 75 MB that way and 53 MB as a zip; the built site is 55 MB.
- `?mood=evening` and `?mood=night` in the address now stay. Before, the town's own clock, which starts at ten in the morning, put the light back to day after a second (`panel.js`).

**Step 2, the speed: prepared, the numbers of Caleb's computer are still missing.** Nobody has seen this city on a real graphics card. The built city now has a second page, `speed-test.html` (`cities/song/speed.js`): it walks up the shop avenue by day and at night, with calm and full streets, each time with and without the savings below, then leaves out one thing at a time to show what the time goes to, and ends with a table to copy. Nothing is sent anywhere. For a check without a graphics card: `?quick=day`, `night` or `parts`.

The savings are in `cities/song/cut.js`, one switch each; `?before` in the address turns them all off. They go into the Song files at build time (`cities/song/edits.mjs`), so Winner's folder stays as it is.

| Switch | What it does |
|---|---|
| `shade` | the shadow picture has a near half (45 m) and a far half (to 170 m), and every thing was drawn into both in full detail. Now a thing goes only where its shadow can fall, and into the far half in its simple form |
| `wide` | the city wall and the houses beyond were one piece each, 390,000 triangles, always drawn in full. Now cut into squares of 45 m: only what is in view, and simple beyond 75 m like the other houses |
| `mirror` | the river is mirrored only while water is in view |
| `order` | near things first, the sky last, so that hidden points are not painted |
| `corners` | the shade in corners is worked out for a quarter of the points and laid on along the edges |

| Million triangles in one picture, 1920 x 1080, by day | Before | After |
|---|---|---|
| Shop avenue | 13.4 | 8.3 |
| River gate | 16.1 | 7.7 |

The same moment with and without the savings was compared at eight places, by day, in the evening and at night. The differences are along edges and in the pattern of shadows under far willows, and need a magnifier. The page's own work takes about 2 ms a picture for the people and 5 to 6 ms for the drawing orders here, so the processor should not be what holds it back.

Repaired:
- **Every neck beyond nine metres had a gap**: the coarse heads of the kit had lost the ring where the neck ends. `far-heads.mjs` makes them again at build time, for every dynasty.
- The monk's grey under-robe no longer comes through. Of cloth over cloth the outer one now always wins, also in the simple shapes, in every dynasty (`CLOTHES` in `kit-pack.mjs`).
- A lantern hangs from a short rod ahead of the bearer, not in the belly (`tools.js`, for every dynasty that uses this lamp).
- Nobody stands in the visitor's face at a place button: the visitor arrives a step to the side if someone is there. People used to stop 0.8 m before the visitor and stay; now they walk around, and do not start a chat there (`town.js`).
- Three upstairs rooms could not be reached by the townspeople, because a shelf stood before the foot of the stair (medicine shops and book printer). `node reach.mjs` checks all 152 places of the Song city: all reached.

Seen and left: some willow branches hang through walls into shops and upstairs rooms on the avenue; many upstairs rooms are empty at ten in the morning.

Checked: `check.mjs` all well in all nine periods; both pages from the disk without errors, without a graphics card. Not tried: a real graphics card, any browser but Chromium, and the other cities with the changed shared files (only `check.mjs`, not built).

**First numbers from Caleb's computer** (RTX 4060, 1920 x 911, 31 December):

| Pictures a second, slowest moments in brackets | Before | After |
|---|---|---|
| Day, calm | 71.6 (58.7) | 88.4 (60.0) |
| Day, full | 63.4 (50.1) | 76.1 (56.4) |
| Night, calm | 76.2 (59.7) | 88.4 (64.7) |
| Night, full | 62.1 (50.9) | 73.7 (57.2) |

**Second test, with the animals** (same computer and window, screen 179 Hz; the window was hidden for a while during the run):

| | Pictures a second | Slowest twentieth | ms for one, flat out | Million triangles | Calls | People drawn |
|---|---|---|---|---|---|---|
| Day, calm | 104.0 | 72.3 | 14.2 | 4.90 | 664 | 45 |
| Day, full | 80.5 | 59.8 | 16.9 | 5.42 | 470 | 189 |
| Night, calm | 107.4 | 80.6 | 13.0 | 3.87 | 365 | 34 |
| Night, full | 91.0 | 60.0 | 15.1 | 4.56 | 399 | 166 |

Of the 17.5 ms of a full day street, people cost 4.1, shadows 3.3, animals and carts 0.8, half of the points 1.8. Of the savings only `hold` shows clearly there (1.8 ms), `corners` gives 0.7.

**The yardstick for every city:** about 5.4 million triangles in one picture (all passes together), 500 calls and 190 people in view is where a full street on this computer just holds 60 in its slowest moments. A view that needs more has to become lighter. This is measured for the Song city; another renderer may spend more on each point.

**Cheap savings, shared:** `corners.js`. The shade in corners (three's `GTAOPass`) by itself draws the whole city a second time for every picture, about a third of all triangles. With `depthFor` and `ownDepth` it takes the depth of the picture just drawn. The normals come from that depth in one small pass of their own; without it the pass works them out again for every sample, and the picture gets slower instead of faster. In 1910 this took 2.7 to 3.7 million triangles away from every view and the pictures look the same by day and night. Ming and Tang use the same pass and can take it over; Shang has its own version in `shang-dynasty/look.js`. 1910 also draws no mirror where houses hide the water (`inner.seen` in `cities/late/whole/page.js`) and leaves out people farther than 24 metres in the mirror. Per picture at 1910 now, in millions: Mat Alley 5.2 (was 10.8), North Canal Bridge 6.8 (was 10.2), Water Lane 5.9 (was 9.1).


In the first test full streets passed 60, their slowest moments did not quite. Since then `hold` (the shadows of what stands still are kept for a few pictures), `spread` (the choice of forms is spread over some pictures) and `plain` (see below) have come in.

## Step 3: animals, 1910, larger cities (1 January 2027, still going on)
Who has which city: this branch has Song, 1910 and the shared files, and takes in the others when they are finished. `round-eleven-cities-bigger`: Chunqiu (in, d28a387; at most 5.4 million, 357 calls), Six Dynasties, set in 529 (in, 7d6e288; heaviest view 4.9 million triangles, 560 calls at the east end of the palace road), Qin (in, 39f59760; heaviest view 4.5 million triangles, 456 calls). `round-eleven-cities-han-shang`: Han and Shang (both in, 5b56995; heaviest views about 5.0 million triangles, 572 to 633 calls, not timed on a graphics card). `round-eleven-cities-tang-ming`: Ming and Tang (both in, 995ed7b; Tang's south gate 5.3 million and about 560 calls, single pictures that renew a shadow up to 7.4 million; Ming's start 5.0 million and about 420). Whoever has a city also puts its animals in. How a street is judged: "No two streets alike" in `experiments/chunqiu/STREETS.md`, with `lab/streets.mjs`.

**State on 1 January 2027, 09:00 UTC: all nine larger cities are in this branch, with their animals.** Caleb gets them in two folders, Shang to Han and Six Dynasties to 1910, which open with a double click (the Library takes no file over 500 MB). The streets of Shang, Chunqiu, Qin, Han, Six Dynasties, Tang, Song and Ming were compared side by side without names, 1910's while it was built. Only Song has been timed on a real graphics card; next are Caleb's look and the numbers of the speed test of all nine. Step 4 waits for Caleb's word.

**One speed test for all.** `node speed-page.mjs SITE STREETS.json` writes `SITE/speed-test.html` for any built city: `speed-city.js` looks down every street by day, counts triangles and calls at the graphics card's own door (all passes, so the calls come out higher than what the cities say of themselves), then walks the three heaviest by day and at night. `node cities/all.mjs OUT FOLDER=NAME ...` writes the page to choose a city and `speed-test-all.html`, which runs one city after another with a single click. Song keeps its longer test of its own (`cities/song/speed.js`), 1910 too (`speed-walk.js`).

**Animals.** `herds.js` (animals, riders, teams, droves), `teams.js` (carts) and `herds-build.mjs` are shared; each city says in its own `traffic.js` which animals go where. The horse is "Bay Horse" by vinish.dev, CC BY 4.0, and its line has to stand on every page that shows it.

**Song, about twice as wide** (`cities/song/more.js`, one sentence for every new place at its head). West: the night market, Sweet Water Lane on its canal, the physicians' street, the golden pool with its dragon boat, the willow road with farms. East: the dyers, the Xiangguo temple with market and stupas, Exchange Street, the granaries, the boat builders. 377 places, all reached on foot (`reach.mjs song`), 840 people, 76,000 parts, 699 lamps. Shop names are from Dongjing menghua lu (`signs.py`). 23 streets were looked at without their names (`streets.json`). Five old ones looked too alike and have got something of their own: umbrella makers, noodle makers, a bamboo lane, donkeys for hire, fishing nets. These five trades are guesses for the place, not for the time.
- Winner's folder is still not changed: `edits.mjs` changes the files while building. After any change of `more.js` run `read-city.sh` first, or the people do not know the new places.
- `plain`: the water mirrors simple forms, without small things and without people farther than 28 m, and only from where it can be seen. Quarters wider than 40 m are drawn in squares. Million triangles in one picture, with people: Southern lane 9.1, now 4.2; physicians' street 5.4, now 3.3; the pool from the north 7.6, now 6.1; the pool from the west 8.3, now 5.6.
- The speed test now also walks by the pool, along Sweet Water Lane and through the night market.

**1910, one town** (`cities/late/whole/`). All ten quarters stand in one plan (`plan.js`), with new streets between them (`streets.js`), a wall and gates: 749 houses, 2097 rooms, 840 people. Every room can be reached. Houses are made by a worker while one walks and let go again when one is far away (`store.js`, `pool.js`), so the whole town never lies in memory. 22 streets were compared without their names.
- Build: `node cities/late/whole/build.mjs EXPERIMENTS NODE_MODULES SITE MOVES PEOPLE KIT LINEN CANAL_STREET`; `ONLY_CODE=1` when only code has changed, `DATA=1` when a house has moved.
- Light at night: the engine has eight real lamps, so `lampmap.js` works out the light of all street lamps once, as a map from above, and every stuff takes it from there.
- Canals: the eye of the mirror lay under the bed, so every reflection was black. Now what lies below the water is cut away (`looks.mjs`).
- `speed-test.html` (`speed-walk.js`, for any city with `window.trial`) walks four streets by day and at night. Not yet tried on a real graphics card.
- `offline.mjs` now also handles a page with a worker.

Seen and left in 1910: a person who steps to the edge of a bridge can stand a little inside its stone.

---

## Walks, gestures and clothes, branch `round-eleven-cities-people` (31 December 2026)
Asked for by Caleb: some walks and gestures were not good yet, with slight clipping. All of it is in the shared files, so every city gets it with its next build.

**Movement** (`pose.js`, `dressed.js`). Within 36 m of the visitor, and in front of them, a body is worked out for every picture instead of being mixed from two recorded moments: a foot on the ground stays there, a new movement starts from where the body is, and arms are held as far out as the coat is wide (each outfit is measured once). People speed up, slow down and turn at a human rate, get up before they walk and stop before they sit. Whoever just does what the recording says costs nothing extra (`plain`), and the far ones follow the town directly.

| 75 people, a busy street at ten | Before | After |
|---|---|---|
| Feet on the ground slide | 5.5 cm/s | 2.9 cm/s |
| Spins, for each person in a minute | 4.5 | 0 |
| Jumps, for each person in a minute | 2.4 | 0 |
| Processor, people only, on the build machine | 0.8 ms | 1.1 ms |

The jerks that `measure.mjs` still counts are the blows of the axe. Children who run round in a small circle still slide (26 cm/s).

**Clothes** (`mend.mjs`, `CLOTHES` in `kit-pack.mjs`), at build time, so the packed kit is not changed: skin that lies under cloth is taken away; where a sleeve ends early, there is a forearm instead of a gap; shirts no longer come through skirts; a skirt or robe hangs from the lifted knee; folds that lie on one another no longer flicker. Outfits have 1 to 5 percent fewer triangles than before. Drawing steps in the Song city are the same as before.

Checked: `check.mjs` (nine dynasties), `check.mjs memory` and `reach.mjs song` all well; the whole Song page opens and draws without errors, together with the kept shadows of c04e1d1; every outfit of the nine dynasties was looked at while walking. Not tried: a real graphics card, and whole builds of the other eight cities (only their clothes and people).

Known and left: when somebody eats, the wide sleeve of a scholar hangs open; the sleeve hem of a short work shirt is a little ragged close up.

**Chunqiu enlarged** (branch round-eleven-cities-bigger, 31 December): 236 rooms instead of 76, laid out in districts. How it is done, costs and sources: `experiments/chunqiu/STREETS.md`. Shared files changed: `nav.js` (`field` is four times faster and gives the same numbers, compared on all 152 places of Song), `herds-build.mjs` (an optional horse), and `light.cpp` of Chunqiu no longer crawls when a ray runs along an axis. All stalls now have a way; nobody of the town reaches the three rooms over the old gates (`city.lost()`). Open: no real graphics card has shown the town yet; herons and cranes are still the old simple figures.

---

# From Winner's side, 31 December 2026

## Which cities have living people
Shang, Chunqiu, Qin, Han, 450 (Six Dynasties), Tang, Song, Ming, and 1910. For 1910 the market square, the harbour and the old town were seen in a browser. The other seven quarters build from the same code and passed only a check without a browser (`cities/late/`).

## New since 3d97e90
- Living cities for Qin, Chunqiu, 450 and 1910, each in its own folder under `cities/`.
- Pupils in the Qin school, readers who kneel where there are no chairs, sleepers on mats where a home has no bed. The people of Han who fish now face the water.

## What a build needs that is not in git
- `/mnt/project-files/moves`: the packed movements. Their code is `experiments/moves` on `claude/project-thread-tjvwta`; pass its folder as `MOVES_CODE`.
- `/mnt/project-files/people/kit`: faces, bodies, clothes. Their code is `experiments/people` on `claude/project-thread-fedstr`.
- Linen: `/mnt/project-files/town-site/people-1910/ground`.
- For 1910 also `/mnt/project-files/town-site/canal-street` (`code`, `fine`, `sky`).
- three@0.187.0 and esbuild from npm.
- The city folders, read only, never changed: Han is pull request 9, Qin 11, Chunqiu 12, 450 13, 1910 14. For the others see the build commands in `README.md`.

## Unfinished, or known to be wrong
- Never measured on a real phone or graphics card. People and animals cost 0.8 to 2.1 ms a picture on the processor of the build machine; drawing them was not measured.
- Shang, Tang, Song and Ming were not built again with the newest movements and people.
- Nobody has judged the look yet. How busy a street is can be set with the "Street" button.
- 1910: each quarter is a page of its own; nobody walks from one to the next. In the iron shop the smith hammers behind the counter. A few upstairs rooms, the opera stage and the star tower cannot be reached on foot. The links between the three quarters on the private page were added by hand to its HTML, not by `build.mjs`.
- 450: the watch over the gate, the pullers on the high looms and the party in the villa hall only keep their places. Rooms are very dark at night. In the city's own page (not here) `someone()` lets `more.z` overwrite the placed height, so guests sink into couches and boat crews hover.
- Chunqiu: two stalls east of the canal and two rooms on top of the gate have no way on foot.
- Song: two upstairs rooms unreachable. Ming: nobody climbs the pagoda. Shang: a tree stands inside a hut, from the city itself.
- A bow's string stays straight during the draw.
- Goods and money are not simulated here.

## Checks
`node check.mjs` runs an ordinary day and a feast in all nine dynasties: all well on 31 December 2026, after the last change to the code.

## Next, not started
1. The finished animals of `experiments/moves` (`beasts.js`, `rides.js`: ox, camel, donkey, goat, sheep, pig, dog, hen, duck, goose, ox cart) into the towns. The cities still show their own older animals. A way in: a herd has to go into the same scene as the people of `dressed.js`, get the same `paint` or `shade`, and be drawn in each city's shadow pass the way `meshes()` is in each `crowd.js`. Not tried yet.
2. The other seven quarters of 1910: build each with `cities/late/build.mjs` and look at it in a browser.
