# The town made with three.js code

**Status, 31 December 2026.** Winner's decision: houses, streets and scenes are made by three.js code in the browser, people are still made in Blender. This changes how the pieces of [town.md](https://github.com/WinnerXu777/party-games/blob/round-eleven-manor-horror/docs/manor-horror/town.md) are made, not which quarters there are.

## Why

The same two houses and street were made both ways (`experiments/threejs-compare`, `claude/project-thread-y6frns`):

| | three.js code | Blender |
| --- | --- | --- |
| Download | 7 MB | 60 MB |
| Triangles | 1.6 million | 6.0 million |
| Weak | faces, hands, cloth | size, and a build step |

The piece-by-piece way stays: a wall, roof, door or window is a small piece of code with settings, and a house is a list of pieces. Only landmarks, curved ground and one special object a street have a shape of their own.

## What is made

| | Canal Street | Street trial |
| --- | --- | --- |
| What | the whole street with canal, bridge, watchtower, inn hall and dye yard, by day and in the evening | two houses, Blender people walking, doors, pots to throw, a porter to punch |
| Code | `experiments/canal-street`, `claude/project-thread-t1htwq`, e9f02db (first version: da969b6) | `experiments/street-trial`, `claude/project-thread-y6frns`, bd905cb |
| Download | about 8 MB on a phone, 12 MB on a computer | about 35 MB |
| Drive, in `partgameassets/town` | [canal-street](https://drive.google.com/drive/folders/1b-DQZlRHc299v8L-_BOsMDyJF6GbQ88I) | [street-trial](https://drive.google.com/drive/folders/1NLDU12lyHtgxvTxGulyBlikS6vNg3R4y) |
| Not there yet | people, sounds, doors that open, rooms other than the inn hall | going inside, hitting anybody but the porter |

- **Falls:** recorded ones are the normal ones. Physics (Rapier) is for special moments, such as falling off a roof.
- **Speed:** Winner's phone showed 50 to 54 pictures a second on 28 December. Which of the two pages it was is still open.

### Canal Street for computers (d79e8ff, 28 December)

A computer gets a richer picture of the same street. A phone still gets the version above.

- **Light:** it bounces off walls and ground. This is worked out ahead and stored in `light/`. There are sun rays in the air, three lamps that cast shadows, a darker evening, and eyes that adjust inside the inn.
- **Surfaces:** photo scans at 2K (Poly Haven, CC0), in `fine/`. Houses keep their full detail up to 40 m away instead of 24.
- `?plain` at the end of the address shows a computer the plain version.
- **Open:** the speed on a real computer is not measured. "Another street" keeps the bounced light of the first street. That a phone leaves out `fine/` and `light/` is read from the code, not tried on this version.

**Realism, pass by pass.** Winner's roadmap has four passes and Winner reviews each one before the next.

- **Pass 1, surfaces (522db6d, now e9f02db, 28 December): on the test site, waiting for Winner's review.** Layers drawn in code (tone, roughness, height) lie over the photo scans, in `surfaces.js`: wet and mossy stone at the waterline, damp flagstones, grain and sheen on wood, seams between floorboards, stains and fine cracks in plaster, cleaner brick joints. Nothing was moved or reshaped. The button "Pass 1" switches it off to compare. On computers only: a phone has no such button, and since e9f02db the page says so. A simulated iPhone shows that note and loads none of the computer files; a real phone and a laptop with a touch screen are not tried.
- **Passes 2 to 4:** not started.

## Cities of other times

### Tang, about 750 (ccd4467, 31 December; first version 7f741b2)

- **What:** river and stone bridge, town gate and wall, great hall, a seven-storey pagoda to climb, West Market and rows of furnished houses, by day, in the evening and at night. Every building can be entered; a walking test reached all 92 rooms.
- **Code:** `experiments/tang-dynasty`, `claude/project-thread-m2u7ct`. It has its own small parts: Winner decided that dynasties do not share them.
- **People and animals:** ladies, traders, monks, guards, porters and children, with horses, camel caravans, oxen, dogs, cats and birds, made by code like the houses. Who stands where is kept apart from how they look, so better figures can replace them later (`folk.js`, `figures.js`, `animals.js`). There are street sounds, off until the button is pressed, and daylight comes in through the real doors and windows.
- **Made for computers:** Winner decided on computer quality, not phone level. A computer gets 2K surfaces (`assets/fine/`), twelve lantern lights, three of them with shadows, and fine detail up to 52 m away. If it runs slowly the page lowers this step by step; `?full` keeps everything on. A phone gets lighter pictures and fewer lights.
- **Download:** about 14 MB on a computer, 5 MB on a phone, plus scans of Canal Street. It reads some scans of the Canal Street page, so the two must stand side by side.
- **Drive:** [tang-dynasty](https://drive.google.com/drive/folders/1zRp9Iyg7s5t6ltoGeKMgjO0WRPeOemSX).
- **Open:** speed on a real computer or phone is not measured. Winner has not judged the people yet.

### The town of 1910, ten pages (2b91012, 31 December)

- **What:** market, courthouse, back lanes, exam ground, harbour, old town, gate tower, graveyard, the way to the manor and the temple. The layout is Antigravity's. New: every building is open and furnished (an automatic walk reached all 1,648 rooms), people walk, talk and sell, and there are dogs, cats, poultry and sparrows.
- **Code:** one folder a page and the shared `experiments/town-1910`, `claude/project-thread-u7g8k4`, pull request 14. Its README tells how to put other people in.
- **Download:** about 60 MB on a computer for the first page, then about 1 MB a page. Most of it is the people, in `people-1910/`. They are based on Microsoft Rocketbox (MIT); the licence file must stay with them.
- **Drive:** [town-1910](https://drive.google.com/drive/folders/1_ZKOB6zfN3YNNn8zrPyUWEic3GRTAXDe).
- **Open:** the people cannot sit or work yet, so seats and desks are empty. Speed on a real computer is not measured. Winner has not judged it yet.

### Made by Antigravity

Code on `ag-canel-example`, folders under `experiments/`. On the test site since 30 December: Chunqiu (about 500 BCE), Qin (about 215 BCE) and Six Dynasties (about 450). Its ten pages of 1910 were replaced on 31 December by the ones above. Here it was only checked that each page starts without errors.

## The test site

A free site at Render, apart from the one of the party games. It serves the folder `town-site/` of `claude/project-thread-cbwu7p`, which holds the finished pages; how to put up a new version is in its README. The address is not written here, because this repository is public.

All free sites of the account share 5 GB of downloads a month (December 2026). When that is used up they stop until the next month.
