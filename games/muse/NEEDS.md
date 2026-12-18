# Muse: notes and requests (look refresh, look/social-b)

- **Card art.** Still missing (`assets/games/muse/generated/` holds only `.gitkeep`). The page now reads
  `generated/available.json` (written by `assets/tools/postprocess.py`) and uses a painting for every card listed there
  (`cards/cNNN.webp` or `.png`), card by card. Until the first art run that file does not exist, so the page logs **one
  expected 404** for `available.json` (before: two 404s, for `c001.webp` and `c001.png`). Committing an empty
  `{"files":[]}` there would silence it; that is an assets change, so it is left to Antigravity.
- **Fallback pictures** now live in `games/muse/art.js`: each card gets one clear subject from its title (moon, door,
  boat, lighthouse, clock, kite …), a small second subject from its title or tags, and a backdrop (night sky, sea, dunes,
  hills, snow) from its tags. Everything is chosen from the card id, so every phone shows the same picture.
- **Doc vs code:** the doc says "the page probes c001.webp and .png (both 404)". That was true; it now probes `available.json`.
- **Save/restore** was missing: a refresh in pass-the-phone mode used to drop the game. The page now saves the engine state
  (`pg_muse_save_v1`) after every action and restores it, with the pass-the-phone gate.
- Engine request (optional): `view.result` could carry the order votes were cast in, so the reveal could drop tokens in that order.
