# Working in this repo

Two collaborators share this repo. Read `docs/game-contract.md` first.

**Working on the horror game (One Too Many, `games/toomany/`, the manor rooms)?** Follow [`docs/manor-horror/rule.md`](docs/manor-horror/rule.md) instead of the ownership and branch rules below. It applies to this game only.

- **Claude** owns: the home page (`index.html`), Calculate 24, Dune Derby, `platform/`, every `games/<id>/engine.js`, engine tests, and anything server-side.
- **Antigravity** owns: the frontend and art of the games listed in `games.json` with `"status": "soon"`: `games/<id>/index.html` and friends, `games/<id>/fixtures/`, `games/<id>/content/`, and everything under `assets/games/<id>/`.

## Start a game

1. Open `games/<id>/BRIEF.md` (rules, theme, screens, engine contract) and `assets/games/<id>/manifest.json` (image prompts).
2. Generate the images (see `assets/README.md`), run `python3 assets/tools/postprocess.py --dir assets/games/<id>`.
3. Write `games/<id>/fixtures/*.json`, then build the screens in `games/<id>/index.html` against them. Vanilla HTML, CSS and JS, no build step, no frameworks, no external hosts except Google Fonts.
4. Open it over a local server: `python3 -m http.server 8000`, then `http://localhost:8000/games/<id>/`.
5. Commit to a branch named `ag/<id>` (not `main`) and tell Claude. Claude reviews, writes or adjusts `engine.js`, wires the real engine, and merges.

## Rules

- Do not edit another game's folder, `platform/`, `docs/`, `tools/` or a `BRIEF.md`. Put requests in `games/<id>/NEEDS.md`.
- A game's look belongs to that game. Never reuse another game's colours, fonts or art, and never use the home page's white theme inside a game.
- Every game has a small **Games** link in a corner pointing to `../../`, drawn in that game's own style.
- Mobile first: works at 360 px wide, no sideways scroll, touch targets at least 44 px, visible keyboard focus, respects `prefers-reduced-motion`.
- Original names, art and rules text only. Mechanics can be borrowed; names, art and wording cannot.
- Do not commit secrets or API keys.
