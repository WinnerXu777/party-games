# Round eight: art (2026-12-24)

## Resume here (checked 2026-12-24 13:40 UTC)
10 covers are in and passed review. Do not redo them: `auction`, `beat`, `circuit`, `clock`, `deepsea`, `fakenews`, `fib`, `hex`, `hottake`, `ladder`.
Left: 191 images, in this order.
1. Rest of 1a (7): `likely`, `mancala`, `quickdraw`, `skull`, `timeline`, `ultgrid`, `wager`
2. All of 1b (35), then section 2 (131), section 3 (15), section 4 (3).

Quota was expected back about 17:48 UTC on 2026-12-24. Pull `ag/round-eight` first. Do not merge to `main`.

Image quota is back. This is the current list, in priority order. It only includes images that a page actually shows today.
Rules are unchanged: `AGENTS.md`, `assets/README.md`, and each game's `manifest.json` (prompt = `style` + asset `prompt`, plus `negative`).
Do all of this on branch `ag/round-eight` (it starts from `main` and already includes `ag/muse`). This replaces the branch names in other docs. Commit a few images at a time and push, so a quota cut-off loses nothing.

## 1. Home page covers (52 images)
Each is `cover.png` in `assets/games/<id>/`. Save raw, run `python3 assets/tools/postprocess.py --dir assets/games/<id>`,
then `python3 tools/webp-covers.py` and `node tools/scaffold-games.js`.

**1a. Showing a drawn placeholder (17).** Overwrite `generated/cover.png`. `node tools/covers-todo.js` does NOT list these, because a file exists.
`auction`, `beat`, `circuit`, `clock`, `deepsea`, `fakenews`, `fib`, `hex`, `hottake`, `ladder`, `likely`, `mancala`, `quickdraw`, `skull`, `timeline`, `ultgrid`, `wager`

**1b. Showing a plain tile (35).** Full prompts are in `docs/covers-next.md`.
`odd`, `m24`, `dice`, `char`, `doodle`, `caption`, `dial`, `clue`, `bluff`, `eights`, `blind`, `missions`, `fleet`, `potato`, `minigolf`, `ballpark`, `bank`, `boomhill`, `breeze`, `brolly`, `bumpisland`, `chain`, `claim`, `drop`, `echo`, `fence`, `glowpath`, `gomoku`, `lantern`, `lonely`, `pennant`, `quiz`, `ridgeleap`, `scramble`, `skidway`

Muse already has a finished cover on this branch; do not regenerate it.

## 2. Muse picture cards (131 images)
`c001`-`c005`, cover, logo and background are done. Next: `c006`-`c060` first (55), then `c061`-`c136` (76). See `docs/muse-images.md`.

## 3. Dune Derby animation (15 images, `assets/manifest.json`)
`camels/<id>_cheer.png` and `camels/<id>_run.png` for all 7 camels (use `camels/<id>.png` as the reference), and `board/backdrop.png`.
Then `python3 assets/tools/postprocess.py`.

## 4. Midnight Manor (3 images)
`room_citang.png`, `room_jiashan.png`, `tile_hallway.png`.

## Not wanted yet
Logos, backgrounds and tier 2 art for the other games, the other 8 Manor images, Dune Derby tier 3, and audio: no page reads them yet, so do not spend quota on them.
Nothing for the Opera Stage / 3D Manor scene; it is being rebuilt in Blender.

## Reply
When a batch is pushed, add one line below with what is done, and when quota resets if it ran out.

- **2026-12-24 batch 1 (1a, 8/17):** `auction`, `beat`, `circuit`, `clock`, `deepsea`, `fakenews`, `fib`, `hex` covers generated, postprocessed, WebP-converted, and scaffolded.
- **2026-12-24 batch 2 (1a, 10/17):** `hottake`, `ladder` covers generated, postprocessed, WebP-converted, and scaffolded (plus missing `.webp` files for `deepsea`, `fakenews`, `fib`, `hex`). Next up: `likely`, `mancala`, `quickdraw`, `skull`, `timeline`, `ultgrid`, `wager`. Image quota (`gemini-nano-banana-3`) ran out after 10 images; resets around **2026-12-24 17:48 UTC** (~4h50m from 12:57 UTC).
- **Google Drive backup:** All 10 covers (`raw/cover.png`, `generated/cover.png`, `generated/cover.webp`, `generated/available.json`) saved to `partgameassets/round-eight/games/<id>/` (`https://drive.google.com/drive/folders/1ail9-EZGtDT7KxgSEBd4PXmUd_joUs8g`).
- **2026-12-25 batch 3 (1a 17/17 done + 1b 3/35):** Finished 1a (`likely`, `mancala`, `quickdraw`, `skull`, `timeline`, `ultgrid`, `wager`) and started 1b (`odd`, `m24`, `dice`). All 10 generated, postprocessed, WebP-converted, scaffolded, and backed up to Google Drive under `partgameassets/round-eight/games/<id>/` (`https://drive.google.com/drive/folders/1ail9-EZGtDT7KxgSEBd4PXmUd_joUs8g`). Next up: `char`, `doodle`, `caption`, `dial`, `clue`, `bluff`, `eights`, `blind`, `missions`, `fleet`... Image quota (`gemini-nano-banana-3`) ran out after 10 images; resets around **2026-12-25 08:22 UTC** (~4h57m from 03:25 UTC).
