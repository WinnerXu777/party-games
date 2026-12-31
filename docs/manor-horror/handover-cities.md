# Handover: the cities, their people and daily life

**From Winner's side to Caleb, 31 December 2026. Final version.** Nothing here is merged. The pull requests are open, and nobody has asked for a merge.

## State on Caleb's side

Taken over on 31 December 2026, branch `round-eleven-cities` (from d0c69c8). Four steps, each waits for Caleb's yes.

| Step | State |
| --- | --- |
| 1. A living Song city | Done. Built with the commits below and the folders from Google Drive, `check.mjs` says all well, opened in a browser without a graphics card. `offline.mjs` makes a folder that opens with a double click. Faults seen: top of `experiments/daily-life/HANDOVER.md` on the branch |
| 2. Speed on Caleb's computer, 60 pictures a second | Prepared, waits for the numbers of Caleb's computer. A test page measures by day and at night, calm and full, before and after. One picture on the shop avenue went from 13.4 to 8.3 million triangles, at the river gate from 16.1 to 7.7, without a visible difference. Also repaired: gaps in the necks of people far away, lanterns, the monk's robe, people in the visitor's face, three stairs. Details: top of `experiments/daily-life/HANDOVER.md` on the branch |
| 3. Animals, the seven other quarters of 1910, then Shang, Tang, Song and Ming again | not started |
| 4. A test site, and a plan for work, money and a shared world | not started. Not on Winner's site without Winner's yes |

## Start here

1. Read the README in the folder you want to work on. Each says what the files do and how to build.
2. Get the finished people and movements from Google Drive: they are too big for git (below).
3. The daily life is what joins it all: `experiments/daily-life`, pull request 10.

## What exists

Every building can be entered and is furnished, by day, in the evening and at night. The number of rooms is what an automatic walk reached.

| City | Folder in `experiments/` | Branch, commit | Pull request | Rooms | Living people (daily life) |
| --- | --- | --- | --- | --- | --- |
| Shang, about 1200 BCE | `shang-dynasty` | `claude/project-thread-z472x9`, 8a5e469 | 7 | 122 | yes |
| Chunqiu, about 500 BCE | `chunqiu` | `claude/project-thread-y13i75`, ab85663 | 12 | 76 | yes |
| Qin, about 215 BCE | `qin-dynasty` | `claude/project-thread-mpcicx`, 86f54bb | 11 | 58 | yes |
| Han, about 130 | `han-dynasty` | `claude/project-thread-gd43kp`, f974c3a | 9 | 69 | yes |
| Six Dynasties, about 450 | `six-dynasties` | `claude/project-thread-idm47j`, 1cc2c41 | 13 | 53 | yes |
| Tang, about 750 | `tang-dynasty` | `claude/project-thread-m2u7ct`, ccd4467 | 5 | 92 | yes |
| Song, about 1100 | `song-dynasty` | `claude/project-thread-i6yf75`, 364450f | 6 | 103 | yes |
| Ming, about 1430 | `ming-dynasty` | `claude/project-thread-twgiop`, 66bc13d | 8 | 111 | yes |
| 1910, ten pages | `town-1910` and one folder a page | `claude/project-thread-u7g8k4`, 869f41d | 14 | 1,648 | yes |

The cities' own pages have simple people who walk and stand; the living version (`daily-life/cities/`, one folder each) replaces them. For 1910, the market square, harbour and old town were opened in a browser with living people; the other seven quarters build from the same code and were only checked without one.

| Shared part | Folder | Branch, commit | Pull request |
| --- | --- | --- | --- |
| People: 45 faces, nine wardrobes, 143 outfits | `people` | `claude/project-thread-fedstr`, 4d5baf9 | none |
| Movements: 384 for people (walks, jobs, feasts, riding, ploughing), horses, twelve farm animals, carts | `moves` | `claude/project-thread-tjvwta`, 469fdd2 | none |
| Daily life: home, job, day, memory | `daily-life` | `claude/project-thread-5lecbg`, d0c69c8 | 10 |

Earlier work, also pushed: Canal Street (`claude/project-thread-t1htwq`, e9f02db), the street trial (`claude/project-thread-y6frns`, ba4d98b), both described in [town-threejs.md](town-threejs.md), and a first test of townspeople who remember (`claude/project-thread-ohk33u`, 61013d3, `experiments/townspeople-memory`). The built test pages are in `town-site/` (`claude/project-thread-cbwu7p`, db15471).

Pull requests 8 and 10 go to `main`, the others to `ag-canel-example`. **`main` updates the live site**, so change the target before merging those two, or decide that you want them there.

## In Google Drive

Shared folder `partgameassets/town`. Files over about 7 MB are cut into parts; each folder's HOW_TO_JOIN.txt says how to put them together.

| Folder | What | In git too? |
| --- | --- | --- |
| [people](https://drive.google.com/drive/folders/1OQK8aNDbTOdpA1-y4tpctt-OOO_j-pLO) | `people/kit`, the finished people, and pictures of every wardrobe | **no** |
| [moves](https://drive.google.com/drive/folders/1JDs1z48twoakdSfvmiAQDR_UeASfb99S) | the finished movements, the horse and the animals, and six small films of them | **no** |
| [town-1910](https://drive.google.com/drive/folders/1_ZKOB6zfN3YNNn8zrPyUWEic3GRTAXDe) | the ten built pages and `people-1910` (their people, and the linen pictures the living cities need) | people: **no** |
| [tang-dynasty](https://drive.google.com/drive/folders/1zRp9Iyg7s5t6ltoGeKMgjO0WRPeOemSX), [canal-street](https://drive.google.com/drive/folders/1b-DQZlRHc299v8L-_BOsMDyJF6GbQ88I) | the built pages | yes |
| [cities](https://drive.google.com/drive/folders/15HbHkkVrr7VTWTlT5g5MyODa-g3Jm-Fx) | a copy of the seven other cities as on GitHub | yes |
| [handover-to-caleb](https://drive.google.com/drive/folders/1ur-sMJFVA8svykj4P_XY7Pht_o1iKg8p) | this page | yes |

## Run a living city

Tried like this on 31 December with the Song and Qin cities and the commits above: both build and open without errors, and `check.mjs` says all well.

```sh
mkdir try nm; (cd nm && npm init -y && npm i three@0.187.0 esbuild)
git fetch origin
for x in 5lecbg:daily-life i6yf75:song-dynasty fedstr:people tjvwta:moves; do
  git archive origin/claude/project-thread-${x%%:*} experiments/${x##*:} | tar x -C try; done
cd try/experiments/daily-life
node cities/song/build.mjs ../song-dynasty NM/node_modules SITE MOVES ../people KIT LINEN
cd SITE && python3 -m http.server 8000        # then open http://localhost:8000
node check.mjs                                # in daily-life: an ordinary day and a feast in all nine dynasties
```

Give full paths: `NM` the folder nm, `SITE` a new folder, `MOVES` the folder `moves` from Drive, `KIT` `people/kit` from Drive, `LINEN` `town-1910/pages/people-1910/ground` from Drive. Shang, Chunqiu, Qin, Han, Six Dynasties (`cities/six`) and Ming work the same way with their own folder. For 1910 use `cities/late/build.mjs EXPERIMENTS QUARTER NM/node_modules SITE MOVES ../people KIT LINEN CANAL_STREET`, where `EXPERIMENTS` is the `experiments` folder of pull request 14 and `CANAL_STREET` is `town-site/canal-street` on `claude/project-thread-cbwu7p`. Tang needs one more folder at the end, the built Canal Street page.

A city without living people: `./build.sh SITE NM/node_modules` in Shang, Song, Ming, Tang and Chunqiu; Qin, Han and Six Dynasties build in their own folder (`npm install --no-save three@0.187.0 esbuild`, then `./build.sh`). Tang and 1910 need the built Canal Street page beside them.

## The test site

It has Canal Street, Tang (without living people), the ten 1910 pages, Antigravity's first Chunqiu, Qin and Six Dynasties, and the street trial. **Not there:** Shang, Han, Song, Ming, the new Chunqiu, Qin and Six Dynasties, and every living city. It belongs to Winner's Render account and is put up from `town-site/` on `claude/project-thread-cbwu7p`; ask Winner for the address. Downloads are limited to 5 GB a month for all its sites.

## Not finished

- 1910: each quarter is a page of its own, and nobody walks from one to the next.
- The animals are finished, but no city uses the twelve new ones yet.
- Shang, Tang and Ming were not built again with the newest movements and people.
- **Speed on a real computer has never been measured** for any of these cities. Everything was checked without a graphics card. For the Song city a test page is ready (`speed-test.html` in the built city).
- Known faults of the daily life: see `daily-life/HANDOVER.md` (city by city) and "Not there yet" in its README; of the movements, in theirs.
- Winner has not yet said yes to the look of the cities, the living people or the films of the movements.
- Movements still missing: a plough with two oxen for Han, getting on a donkey or a kneeling camel, a running dog. Which animal suits which period is general knowledge and was not looked up.
- If your own branch starts from 3d97e90, compare `town.js`, `places.js` and `rounds.js` with d0c69c8 before you change them.
- Not in Google Drive: the full-size films and the old cloth test data (195 MB, `town-people/simulations`, not needed to build). They are only in Winner's project files.

## What to do next

1. Open one living city on a real computer and read the pictures a second. This decides how much more can go in.
2. Put the new animals into the cities, starting with ox and donkey carts. `daily-life/HANDOVER.md` ends with a way in, not tried yet. Then build and look at the other seven quarters of 1910.
3. Put the living cities on a test site.
4. Join them with the work, money and shared worlds of [living-world.md](living-world.md).

## Answers to the open questions in living-world.md

- **Is daily life finished, and when may `town.js` be changed?** All nine periods have living people, and the work stopped on 31 December with d0c69c8 (the last code change is 83ee5e6; after it only its handover note grew). Nobody on Winner's side is working in `town.js` now, so it can be changed.
- **Is anybody on Qin, Chunqiu, Six Dynasties or 1910?** Their buildings are done (pull requests 11 to 14). Their living people are done too (pull request 10).
- **Was money, player jobs or a shared world planned?** This handover found nothing of the kind in the daily life code, and its handover says goods and money are not simulated. Ask Winner to be sure.

## Credits that must stay

- The horse is "Bay Horse" by vinish.dev, CC BY 4.0: the game has to name it.
- People: Microsoft Rocketbox, MIT, `LICENSE-Rocketbox.md`. Some movements: mocap.cs.cmu.edu.
- Surfaces and skies: Poly Haven, CC0. Fonts: see each folder.
