# Handover: living people in the cities (31 December 2026)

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
