# Assets for Dune Derby (and future party games)

This folder is the hand-off point for art. The game is a **top-down (bird's-eye) view of a looping track** and already runs with built-in vector camels and CSS effects. **Any file that appears in `generated/` automatically replaces the built-in version**, so art can be added one asset at a time with no code changes.

```
assets/
  manifest.json        <- the shopping list: every asset, its size, and a ready-to-use prompt (GENERATED, see below)
  README.md            <- this file
  tools/postprocess.py <- cleans raw AI images into game-ready PNGs
  tools/build_manifest.js <- the source of manifest.json: edit prompts there, then `node assets/tools/build_manifest.js`
  raw/                 <- DROP RAW MODEL OUTPUT HERE (same relative path as in the manifest)
  generated/           <- game-ready files + available.json (written by the script)
```

## For Antigravity: kickoff prompt

> Read `assets/README.md` and `assets/manifest.json`. Using Nano Banana Pro, generate every **tier 1** image asset (then tier 2 if time allows). For each asset build the prompt as `manifest.style + " " + asset.prompt` and use `manifest.negative` as the negative prompt. If an asset has `reference`, attach that already-approved image so the character stays identical. Save each raw result to `assets/raw/<asset.path>` (keep the same folder and file name). Then run `python3 assets/tools/postprocess.py`, open `games/dune-derby/index.html` through a local web server (`python3 -m http.server` from the repo root), and check the result against the quality checklist below. Regenerate any asset that fails. Do not change `manifest.json` prompts without telling me why.
>
> **Polish pass (only after tier 1 and 2 work in the game):** then do tier 3, which is a richer 2.5D look. For those assets use `manifest.style_polish` and `manifest.negative_polish` instead of `style` and `negative`. Generate the `camels25/<id>_e.png` east-facing sprite first for each camel, approve it, then generate its `_s`, `_w`, `_n`, `_cheer` and `_run_e` images with it as the `reference`. Keep ONE camera angle and ONE light direction across everything (it is written into each prompt). Then do the UI kit (`ui25/`), board (`board25/`, `tiles25/`), props and scenes. The `models` list is for a separate 3D tool and is optional.

## Workflow

1. **Camels first, one at a time.** For each of the 7 camels (5 racers + the black and white rogues) generate `camels/<id>.png` (the ready pose). Look at it, fix it, and only then generate that camel's `_cheer` and `_run` images using it as the `reference`. This is how the five characters stay consistent.
2. **Board and tiles** (`board/`, `tiles/`) are independent: generate them in any order.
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
| Hop arcs along the loop, turning at the corners, squash on landing, dust puffs, dice pop, coin floaties, confetti | game code | done, works with any art |
| Trot loop while a camel hops | a 4-frame **run strip** per camel (`camels/<id>_run.png`, tier 2) | wired in |
| Victory pose on the island podium | one **cheer** image per camel (`camels/<id>_cheer.png`) | wired in |

So the minimum for great-looking animation is just the 7 ready poses (the code animates and **rotates** them to follow the track). The run strips make the trot richer. The script re-centres the frames, so slight wobble from the model is fine, but each frame must be a separate non-touching figure.

**Orientation matters:** every camel is drawn seen from directly above, facing exactly **right**. The game rotates it to face along each side of the loop (and turns the rogues round, because they run the other way), so a camel drawn at an angle will look crooked.

## Camel roster (keep these identities fixed)

Racers (you bet on these; they run **clockwise**):

| # | id | name | blanket color | personality |
|---|---|---|---|---|
| 1 | `poppy`  | Poppy  | red `#E63946`    | fiery, competitive |
| 2 | `indigo` | Indigo | blue `#2F6FED`   | cool, calm |
| 3 | `jade`   | Jade   | green `#1FA971`  | cheerful, bubbly |
| 4 | `plum`   | Plum   | purple `#8E44AD` | sassy |
| 5 | `sunny`  | Sunny  | yellow `#F2B705` | goofy |

Rogues (nobody owns them; the **grey die** moves them **counter-clockwise** and they carry anyone on their back):

| id | name | look |
|---|---|---|
| `dusk` | Dusk | charcoal-black fur, dark blanket, silver badge with a crescent moon |
| `dawn` | Dawn | creamy-white fur, pale-gold blanket, gold badge with a sun |

The blanket color and the badge (digit, moon or sun) are how players tell camels apart, even when small or colorblind. They must be exact. Dusk and Dawn must stand out clearly as black and white next to the colored racers.

## Polish pass: richer UI, 2.5D art and 3D (tier 3)

Tier 1 and 2 are a clean flat top-down look that works today. Tier 3 asks for a **premium, toy-like 2.5D / soft-3D look** and a full UI kit. It is a separate set of files, so it can be built and judged without touching what already works.

**One camera, one light.** Every 2.5D prompt shares the same camera (high three-quarter view, about 50 degrees, orthographic) and light (key from the upper left, cool fill, soft rim). Mixing angles or light directions is the fastest way to make the set look amateur. If a result breaks this, regenerate it.

**Why the camels come in four directions.** A flat top-down sprite can simply be rotated to follow the loop. A 3D-looking camel cannot: rotate it and the lighting, the hump and the feet look wrong. So each camel gets four views (`_e` right, `_s` down, `_w` left, `_n` up). On the board a racer uses the view it is heading in on that side of the loop; a rogue uses the **opposite** one, because it runs backwards. Generate `_e` first and use it as the reference for the other three so the character stays identical.

| Group | Folder | What | Count |
|---|---|---|---|
| Camels (7, incl. Dusk and Dawn) | `camels25/` | 4 directions + cheer + east trot strip | 42 |
| Board | `board25/`, `tiles25/` | raised track tiles A/B, island, track frame, finish gate, podium, oasis and quicksand tokens | 8 |
| Props and scenes | `props/`, `scenes/` | palm, cactus, rocks, tent, grandstand; phone backdrop, splash art, share card | 8 |
| UI kit | `ui25/`, `fx25/` | primary/secondary buttons (+pressed), dialog panel, player cards, leg plaque, race card, pyramid, 6 dice, coin, trophy, 7 icons, 6 player tokens, logo, app icon, confetti, sparkle, dust | 36 |
| 3D models | `models/` | 7 camels, pyramid, die, tile, palm, podium, trophy as `.glb` | 13 |

**Rules for the UI kit**
- Buttons, panels and cards are drawn **without text**; the game adds the text. Items with `nine_slice` in the manifest (left, top, right, bottom in px) are meant to stretch, so keep their corners generous and their middle plain.
- Icons must read at 28 px, player tokens must be told apart by **symbol as well as colour** (colour-blind players), and the die faces are blank because the game draws the number.
- The logo is the only image allowed to contain text: check "Dune Derby" is spelled exactly.

**No baked shadows.** The game draws its own soft shadow under each camel and token. Do not paint a ground shadow or floor under any sprite.

### 3D models (optional, different tool)

The `models` list in the manifest is for an image-to-3D or 3D generator, not Nano Banana Pro. Use the approved `camels25/<id>_e.png` as the image reference so the 3D camel matches the 2D one. Every model has a triangle budget (`tris_max`) so it stays light on phones. There are two ways to use them:

1. **Pre-rendered (recommended first):** render each model from the four directions and save the renders over the matching `camels25/` files. You get true 3D lighting and perfect consistency with no change to the game engine.
2. **Live 3D (later):** swap the DOM board for a three.js scene that loads the `.glb` files. This is a bigger project (new renderer, camera, performance work on low-end phones) and only worth it once the game itself is proven fun.

### Status of tier 3

Everything in tier 3 is `wired: false`: **the game does not read these files yet.** The post-processing script already handles them (it cuts out backgrounds, fits and aligns them and lists them in `available.json`), so they can be generated and checked now. The next code step is to hook them up: pick the camel view by heading, use the UI kit sprites, nine-slice the buttons and panels, and add the props and scenes. That hookup is best done once the first approved sprites exist, so it can be tested against real art.

## Quality checklist (an asset passes only if all are true)

- Right subject, right pose, **seen from directly above, facing right**, whole body in frame (nothing cropped).
- Matches the style in `manifest.style`: chunky, rounded, dark-brown outline, warm palette.
- Camels: correct blanket color, number badge present and the right digit, same face and proportions as that camel's ready pose.
- No text, letters or numbers except the badge digits and the logo.
- Still readable at **64 px tall** (shrink it and look).
- Clean cutout: no green or magenta fringe, no halo, no leftover floor shadow.
- Strips: all frames the same size and style, not touching.
- Board art (`board/`): calm in the middle of each tile and in the centre of the island, because camels and the pyramid are drawn on top. Tiles A and B must look like the same family.
- Tokens (`tiles/`): round, bold, readable at about 40 px across.
- 2.5D set: same camera angle and light direction in every image; four direction views of one camel have identical size, proportions and colors; no baked shadow.
- **Original work only.** Do not imitate any published board game's characters, art or logo.

## Check it in the game

From the repo root run `python3 -m http.server 8000`, then open `http://localhost:8000/games/dune-derby/`. Use **Watch a demo race** to see every camel hop, the rogues run backwards, and the win pose. (Opening `index.html` directly from disk works too, but the browser then blocks loading `available.json`, so generated art will not show; use the local server.)

## Status of the manifest

`wired: true` means the game already uses that file. `wired: false` assets are planned for later (logo, coin, pyramid icon, dust and sparkle effects and so on). They are still worth generating so the next update can drop them in.

## Per-game asset folders

Each upcoming game has its own folder: `assets/games/<id>/` with a `manifest.json` (prompts in that game's own theme), `raw/` and `generated/`. Same workflow as above, one game at a time:

```bash
python3 assets/tools/postprocess.py --dir assets/games/odd --check   # what is done / missing
python3 assets/tools/postprocess.py --dir assets/games/odd           # process raw -> generated
```

Every game starts with three images: **`cover.png`** (the home-page shelf cover, which must contain the exact title), **`logo.png`** and **`bg.png`**. Do those first for each game, because the cover is what players see before anything else. Then the game-specific art listed in its manifest. If an image is missing the frontend should draw that element with CSS or SVG instead.

Kickoff prompt for one game:

> Read `AGENTS.md`, `docs/game-contract.md`, `games/<id>/BRIEF.md` and `assets/games/<id>/manifest.json`. Generate the tier 1 images with Nano Banana Pro using `manifest.style` plus each asset prompt (attach `reference` images where listed), save raw files to `assets/games/<id>/raw/<path>`, run postprocess with `--dir assets/games/<id>`, then build the game frontend in `games/<id>/index.html` against fixtures you write in `games/<id>/fixtures/`. Work on branch `ag/<id>`. Do not edit any other game, `platform/`, `docs/`, or the BRIEF; put requests in `games/<id>/NEEDS.md`.

## Audio (not for Nano Banana Pro)

`manifest.json` also lists 11 sound effects and music loops under `audio`. Those need a different tool (an audio generator or a licensed sound library). Save them to `generated/audio/` as MP3. They are not wired up yet; the game is silent for now.
