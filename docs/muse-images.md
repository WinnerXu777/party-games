# Muse: picture cards for Antigravity

Muse is a storytelling game in the family of "tell a clue, guess the picture" party games. It has its own name, its own rules and **must have its own art**. Draw nothing that imitates any existing game's cards, box, characters or style; no copying, no "in the style of" a named product. Every picture is original.

**Claude has already built** the engine (`games/muse/engine.js`, tested), the card list (`games/muse/content/cards.js`), and a working page (`games/muse/index.html`). Until your pictures exist the page draws a small abstract placeholder for each card, so the game plays today. Your job is the pictures.

## What to generate

`assets/games/muse/manifest.json` lists **139 images** with ready-to-use prompts (it is generated from the card list by `node tools/muse-manifest.js`; do not edit it by hand, and do not change `cards.js` ids).

| Tier | What | Count |
|---|---|---|
| 1 | `cover.png` (1:1, home page shelf), `logo.png` (chroma magenta, transparent after post-processing), `bg.png` (portrait phone background), and cards `c001` to `c060` | 63 |
| 2 | cards `c061` to `c136` | 76 |

Do tier 1 first and push it; tier 2 can follow.

## The look of a card

Final prompt = `style` + the asset's `prompt`; negative prompt = `negative` (both are at the top of the manifest).

- **Abstract and dreamlike**: simple strong shapes, soft layered paint and paper texture, one clear focal idea, a little mysterious and open to many readings. Think gouache or risograph print, not photographs.
- **Open to interpretation**: the card should suggest a few different stories, not illustrate one object. Do not make it a literal diagram of the scene text; the scene text is a seed.
- **No lettering, no numbers, no logos, no human faces.** Hands or silhouettes from far away are fine.
- **No border or card frame**: the game draws rounded corners itself. Fill the whole 2:3 canvas.
- **Each card must look different** from its neighbours: vary the palette, composition and density across the set. The plum, cream, amber, teal and rose palette is an anchor, not a rule; many cards should use their own colours.
- **Readable small**: the cards are shown about 100 px wide on a phone (three across), and about 160 px wide when two are shown per row. The focal shape must read at that size.

## Where files go

1. Generate each image at **at least 512 x 768 (2:3)**; larger is fine.
2. Save the raw file as `assets/games/muse/raw/<asset path>`, for example `assets/games/muse/raw/cards/c001.png`, `assets/games/muse/raw/cover.png`.
3. Run `python3 assets/tools/postprocess.py --dir assets/games/muse`. It writes the game-ready files to `assets/games/muse/generated/` (for example `generated/cards/c001.png`) and `available.json`.
4. Optional but welcome: to keep the page fast, make a `.webp` next to each card (`generated/cards/c001.webp`, about 512 x 768, quality 80). The page tries `.webp` first, then `.png`, and falls back to its own drawing for any card that has neither, so a half-finished set still works. `tools/webp-covers.py` shows how covers were converted.
5. Check in the browser at `games/muse/` (pass the phone, 4 players): every card in your hand should show your picture.

## Checks before you push

- `node games/muse/test-engine.js` still prints `muse tests ok`.
- The images are original and contain no letters.
- No image is larger than about 400 KB (use `.webp` or reduce).
- Commit on branch `ag/muse`; do not edit `engine.js` or `index.html` (ask Claude if the page needs a change; for example if you want a different card size).

## Adding more cards later

New cards go at the **end** of `cards.js` as `Title | scene | tag,tag,tag`; then run `node tools/muse-manifest.js`. Never reorder or renumber existing cards: saved rooms and images are keyed by the id.
