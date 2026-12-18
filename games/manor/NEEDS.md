# Midnight Manor: needs

## Look refresh (look/social-b)

- how_to_refine_look.md says the game "already uses real art (30 files)"; `ART_TASK.md` still says "Nothing has been generated". The generated folder has 30 files and `available.json` lists them, so ART_TASK.md is out of date.
- `logo.png` has a magenta chroma-key fringe inside the brush strokes, so the page does not use it; the setup shows `manor_exterior.png` as a hero with the title in Ma Shan Zheng instead. Rerunning postprocess with a higher `--tol` on `logo.png` should clean it.
- Newly wired from the existing art: `bg.png` (dimmed fixed backdrop), `manor_exterior.png` (setup hero), `portrait_*` (round tokens in setup, topbar, gate and pick chips; pawns stay on the board).
- `fixtures/` is empty. With `engine.js` blocked the page used to throw and stay blank; it now shows a short "rules engine did not load" notice instead.
- `/api/health` 404 on a static server comes from `platform/` server detection and is harmless; the online choice then says the server is not connected.
- Engine idea: a `tunnelled` event (separate from `moved`) would let the page play a different sound and show the tunnel route.
