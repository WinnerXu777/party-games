# Assets for Dune Derby (and future party games)

This folder is the hand-off point for art. The game already runs with built-in vector camels and CSS effects. **Any file that appears in `generated/` automatically replaces the built-in version**, so art can be added one asset at a time with no code changes.

```
assets/
  manifest.json        <- the shopping list: every asset, its size, and a ready-to-use prompt
  README.md            <- this file
  tools/postprocess.py <- cleans raw AI images into game-ready PNGs
  raw/                 <- DROP RAW MODEL OUTPUT HERE (same relative path as in the manifest)
  generated/           <- game-ready files + available.json (written by the script)
```

## For Antigravity: kickoff prompt

> Read `assets/README.md` and `assets/manifest.json`. Using Nano Banana Pro, generate every **tier 1** image asset (then tier 2 if time allows). For each asset build the prompt as `manifest.style + " " + asset.prompt` and use `manifest.negative` as the negative prompt. If an asset has `reference`, attach that already-approved image so the character stays identical. Save each raw result to `assets/raw/<asset.path>` (keep the same folder and file name). Then run `python3 assets/tools/postprocess.py`, open `games/dune-derby/index.html` through a local web server (`python3 -m http.server` from the repo root), and check the result against the quality checklist below. Regenerate any asset that fails. Do not change `manifest.json` prompts without telling me why.

## Workflow

1. **Camels first, one at a time.** For each of the 5 camels generate `camels/<id>.png` (the ready pose). Look at it, fix it, and only then generate that camel's `_cheer` and `_run` images using it as the `reference`. This is how the five characters stay consistent.
2. **Backgrounds and tiles** (`backgrounds/`, `tiles/`) are independent: generate them in any order.
3. **Put the raw image at `assets/raw/<path>`**, e.g. `assets/raw/camels/poppy.png`. JPG or WebP is fine too; the script finds it.
4. **Run `python3 assets/tools/postprocess.py`.** It removes the flat background, crops, fits to the target size, aligns animation frames, and writes `generated/` plus `generated/available.json`. Useful options:
   - `--check` shows what is done and what is missing.
   - `--only camels/poppy.png` processes one file.
   - `--tol 80` raises the background tolerance if a green fringe is left (try 40 if it eats into the subject).
5. **Look at it in the game** (see "Check it in the game"). Commit `generated/` and `available.json`. `raw/` can be committed too if the files are small, or left out.

## Why a flat green (or magenta) background?

Image models rarely output true transparency. So every sprite is requested on a flat single-color background (`chroma` in the manifest) and the script cuts it out. The script only removes background that touches the image border, so green *inside* the subject (e.g. Jade's blanket) is safe. Jade, the oasis and the coin use **magenta** instead because they contain green. If a tool can output a real transparent PNG, use that instead; the script leaves it alone.

## What "animation" means here

Image models make pictures, not motion. Animation in the game comes from three layers:

| Layer | Made by | Status |
|---|---|---|
| Hop arcs, squash and stretch, dust puffs, dice pop, coin floaties, confetti, camera follow | game code | done, works with any art |
| Gallop loop while a camel hops | a 4-frame **run strip** per camel (`camels/<id>_run.png`, tier 2) | wired in |
| Victory pose | one **cheer** image per camel (`camels/<id>_cheer.png`) | wired in |

So the minimum for great-looking animation is just the 5 ready poses (the code animates them). The run strips make the gallop richer. The script re-centres and baseline-aligns the frames, so slight wobble from the model is fine, but each frame must be a separate non-touching figure.

## Camel roster (keep these identities fixed)

| # | id | name | blanket color | personality |
|---|---|---|---|---|
| 1 | `poppy`  | Poppy  | red `#E63946`    | fiery, competitive |
| 2 | `indigo` | Indigo | blue `#2F6FED`   | cool, calm |
| 3 | `jade`   | Jade   | green `#1FA971`  | cheerful, bubbly |
| 4 | `plum`   | Plum   | purple `#8E44AD` | sassy |
| 5 | `sunny`  | Sunny  | yellow `#F2B705` | goofy |

The blanket color and the white number badge are how players tell camels apart, even when small or colorblind. They must be exact.

## Quality checklist (an asset passes only if all are true)

- Right subject, right pose, **facing right**, whole body in frame (nothing cropped).
- Matches the style in `manifest.style`: chunky, rounded, dark-brown outline, warm palette.
- Camels: correct blanket color, number badge present and the right digit, same face and proportions as that camel's ready pose.
- No text, letters or numbers except the badge digits and the logo.
- Still readable at **64 px tall** (shrink it and look).
- Clean cutout: no green or magenta fringe, no halo, no leftover floor shadow.
- Strips: all frames the same size and style, not touching.
- Backgrounds: calm in the lower third (camels run in front); dune strips have no objects in the upper half.
- **Original work only.** Do not imitate any published board game's characters, art or logo.

## Check it in the game

From the repo root run `python3 -m http.server 8000`, then open `http://localhost:8000/games/dune-derby/`. Use **Watch a demo race** to see every camel hop and the win pose. (Opening `index.html` directly from disk works too, but the browser then blocks loading `available.json`, so generated art will not show; use the local server.)

## Status of the manifest

`wired: true` means the game already uses that file. `wired: false` assets are planned for later (logo, coin, pyramid icon, finish gate and so on). They are still worth generating so the next update can drop them in.

## Audio (not for Nano Banana Pro)

`manifest.json` also lists 11 sound effects and music loops under `audio`. Those need a different tool (an audio generator or a licensed sound library). Save them to `generated/audio/` as MP3. They are not wired up yet; the game is silent for now.
