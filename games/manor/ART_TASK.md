# Art task: Midnight Manor (子夜深宅)

**Nothing has been generated for this game yet.** `assets/games/manor/raw/` and `generated/` are empty. The page and the engine are finished and the page already picks up art by itself: for every image it checks `assets/games/manor/generated/available.json` and falls back to drawn shapes where a file is missing. So you can add art in any order and the game keeps working.

## What to do

1. Open `assets/games/manor/manifest.json`. It lists 40 images, each with a ready prompt, size, background (chroma-key colour or opaque) and `path`. Use the manifest's `style` and `negative` text with every prompt. Do not change the prompts' Chinese text: the characters in them must be spelled exactly as written.
2. Generate the images with Nano Banana Pro (or your usual tool) and save each raw file at `assets/games/manor/raw/<path from the manifest>` (`.png`, `.jpg` or `.webp`). For sprite sheets and strips follow the `frames` and `reference` fields (several images list another image to use as a style reference: generate that one first).
3. Process them: `python3 assets/tools/postprocess.py --dir assets/games/manor` (needs Pillow). `--check` lists what is done and missing. Look at the results; if a chroma-key edge is dirty, rerun with `--only <path> --tol 80`.
4. Commit the raw files and `generated/` (including `available.json`).

## Order

- **Tier 1 first** (3 images): `cover.png`, `logo.png`, `bg.png`. The cover also appears on the home-page shelf (set the game's `cover` shows once `assets/games/manor/generated/cover.png` exists; `node tools/scaffold-games.js` picks it up).
- **Then tier 2** (37 images), in this order of visible impact: the six portraits (`portrait_*`), the six pawns (`pawn_*`), the six weapons (`weapon_*`), the nine rooms (`room_*`), `manor_exterior`, then tiles, tunnel badge, card back, notebook paper, dice faces and the two stamps.

## Rules for the art

- Original artwork only; nothing that imitates another game's board, characters or cards (this game is Clue-like in structure only).
- Mysterious and cosy, not horror: no blood, no weapons being used on people, no dead bodies. The 'victim' is never shown.
- Every name shown inside an image is in Chinese characters exactly as in the prompt; no English text except where the prompt says so.
- Moonless Jiangnan night: lacquer black, deep red, lantern gold, rice-paper cream, jade green.
- The game must still work with any single image missing.

## When you finish

Tell Claude in your commit message which images are done. Claude will check them in the page, wire any extra ones (`"wired": false` in the manifest means the page does not use that image yet), and set the cover on the home page.
