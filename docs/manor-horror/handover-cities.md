# Handover: the cities, their people and daily life

**From Winner's side to Caleb, 31 December 2026. First version, written at 10:45 AM Toronto time; the last work on daily life and movements is added after 12:00.** Nothing here is merged. The pull requests are open, and nobody has asked for a merge.

## Start here

1. Read the README in the folder you want to work on. Each says what the files do and how to build.
2. Get the finished people and movements from Google Drive: they are too big for git (below).
3. The daily life is what joins it all: `experiments/daily-life`, pull request 10.

## What exists

Every building can be entered and is furnished, by day, in the evening and at night. The number of rooms is what an automatic walk reached.

| City | Folder in `experiments/` | Branch, commit | Pull request | Rooms | Living people (daily life) |
| --- | --- | --- | --- | --- | --- |
| Shang, about 1200 BCE | `shang-dynasty` | `claude/project-thread-z472x9`, 8a5e469 | 7 | 122 | yes |
| Chunqiu, about 500 BCE | `chunqiu` | `claude/project-thread-y13i75`, ab85663 | 12 | 76 | not yet |
| Qin, about 215 BCE | `qin-dynasty` | `claude/project-thread-mpcicx`, 86f54bb | 11 | 58 | not yet |
| Han, about 130 | `han-dynasty` | `claude/project-thread-gd43kp`, f974c3a | 9 | 69 | yes |
| Six Dynasties, about 450 | `six-dynasties` | `claude/project-thread-idm47j`, 1cc2c41 | 13 | 53 | not yet |
| Tang, about 750 | `tang-dynasty` | `claude/project-thread-m2u7ct`, ccd4467 | 5 | 92 | yes |
| Song, about 1100 | `song-dynasty` | `claude/project-thread-i6yf75`, 364450f | 6 | 103 | yes |
| Ming, about 1430 | `ming-dynasty` | `claude/project-thread-twgiop`, 66bc13d | 8 | 111 | yes |
| 1910, ten pages | `town-1910` and one folder a page | `claude/project-thread-u7g8k4`, 869f41d | 14 | 1,648 | not yet |

"Not yet" cities have simple people of their own who walk and stand; the living version replaces them.

| Shared part | Folder | Branch, commit | Pull request |
| --- | --- | --- | --- |
| People: 45 faces, nine wardrobes, 143 outfits | `people` | `claude/project-thread-fedstr`, 4d5baf9 | none |
| Movements: walks, jobs, feasts, horses and carts | `moves` | `claude/project-thread-tjvwta`, b378555 | none |
| Daily life: home, job, day, memory | `daily-life` | `claude/project-thread-5lecbg`, 3d97e90 | 10 |

Pull requests 8 and 10 go to `main`, the others to `ag-canel-example`. **`main` updates the live site**, so change the target before merging those two, or decide that you want them there.

## In Google Drive

Shared folder `partgameassets/town`. Files over about 7 MB are cut into parts; each folder's HOW_TO_JOIN.txt says how to put them together.

| Folder | What | In git too? |
| --- | --- | --- |
| [people](https://drive.google.com/drive/folders/1OQK8aNDbTOdpA1-y4tpctt-OOO_j-pLO) | `people/kit`, the finished people, and pictures of every wardrobe | **no** |
| [moves](https://drive.google.com/drive/folders/1JDs1z48twoakdSfvmiAQDR_UeASfb99S) | the finished movements and the horse | **no** |
| [town-1910](https://drive.google.com/drive/folders/1_ZKOB6zfN3YNNn8zrPyUWEic3GRTAXDe) | the ten built pages and `people-1910` (their people, and the linen pictures the living cities need) | people: **no** |
| [tang-dynasty](https://drive.google.com/drive/folders/1zRp9Iyg7s5t6ltoGeKMgjO0WRPeOemSX), [canal-street](https://drive.google.com/drive/folders/1b-DQZlRHc299v8L-_BOsMDyJF6GbQ88I) | the built pages | yes |
| [cities](https://drive.google.com/drive/folders/15HbHkkVrr7VTWTlT5g5MyODa-g3Jm-Fx) | a copy of the seven other cities as on GitHub | yes |
| [handover-to-caleb](https://drive.google.com/drive/folders/1ur-sMJFVA8svykj4P_XY7Pht_o1iKg8p) | this page | yes |

## Run a living city

Tried like this on 31 December with the Song city: it builds in about 3 seconds and opens without errors.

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

Give full paths: `NM` the folder nm, `SITE` a new folder, `MOVES` the folder `moves` from Drive, `KIT` `people/kit` from Drive, `LINEN` `town-1910/pages/people-1910/ground` from Drive. Shang, Han and Ming work the same way with their own folder. Tang needs one more folder at the end, the built Canal Street page.

A city without living people: `./build.sh SITE NM/node_modules` in Shang, Song, Ming, Tang and Chunqiu; Qin, Han and Six Dynasties build in their own folder (`npm install --no-save three@0.187.0 esbuild`, then `./build.sh`). Tang and 1910 need the built Canal Street page beside them.

## The test site

It has Canal Street, Tang (without living people), the ten 1910 pages, Antigravity's first Chunqiu, Qin and Six Dynasties, and the street trial. **Not there:** Shang, Han, Song, Ming, the new Chunqiu, Qin and Six Dynasties, and every living city. It belongs to Winner's Render account and is put up from `town-site/` on `claude/project-thread-cbwu7p`; ask Winner for the address. Downloads are limited to 5 GB a month for all its sites.

## Not finished

- Living people for Qin, Chunqiu, Six Dynasties and 1910.
- **Speed on a real computer has never been measured** for any of these cities. Everything was checked without a graphics card.
- Known faults of the daily life: see "Not there yet" in its README, and of the movements in theirs.
- Winner has not yet said yes to the look of the cities one by one.

## What to do next

1. Open one living city on a real computer and read the pictures a second. This decides how much more can go in.
2. Give the four other cities living people, the way the Tang, Han, Shang and Ming cities got theirs (`daily-life/cities/`).
3. Put the living cities on a test site.
4. Join them with the work, money and shared worlds of [living-world.md](living-world.md).

## Answers to the open questions in living-world.md

- **Is daily life finished, and when may `town.js` be changed?** Not finished: four cities are missing. Winner's threads for daily life and movements stop on 31 December at 12:00 Toronto time. After that nobody on Winner's side is working in `town.js`.
- **Is anybody on Qin, Chunqiu, Six Dynasties or 1910?** Their buildings are done (pull requests 11 to 14). Nobody has started their living people.
- **Was money, player jobs or a shared world planned?** This handover found nothing of the kind in the daily life code or its README. Ask Winner to be sure.

## Credits that must stay

- The horse is "Bay Horse" by vinish.dev, CC BY 4.0: the game has to name it.
- People: Microsoft Rocketbox, MIT, `LICENSE-Rocketbox.md`. Some movements: mocap.cs.cmu.edu.
- Surfaces and skies: Poly Haven, CC0. Fonts: see each folder.
