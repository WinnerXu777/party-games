# Rename proposal: skull

- **Proposed name:** Thorn & Bloom
- **Reason:** Original botanical-bluffing title that fits the Gilded Botanical theme while staying clearly distinct from the published game *Skull & Roses*.
- Page `<title>` and `<h1>` in `games/skull/index.html` have been updated to **Thorn & Bloom**; please update `games.json` / registry on your side.

## Look refresh (look/tables)

What the page does now, and where the doc and code differ:

- **Doc vs code:** the doc's accent is `#E05263`. Buttons keep the darker `#c34756` so the ivory label stays readable (`#E05263` with ivory is about 3.6:1); `#E05263` is used for the rose art, titles and the "Pricked!" text.
- **BRIEF vs engine:** BRIEF says a challenger who hits their own skull chooses which coaster to discard. The engine always removes one at random (`resolve()` in `engine.js`). The page just says "loses a coaster". If the choice is wanted, the engine needs a `discard` step in `result`; the page would add a picker of the challenger's own coasters.
- **Coaster placed:** `coasterPlaced` has no card (correct: it is secret). The placing page adds the card locally for the slide animation only; other phones see a face-down coaster drop in.
- **Refresh:** a refresh in `seed` or `place` returns to the pass-the-phone gate for whoever is up, so nobody's hand is shown to the wrong person.
- **Settings:** sound, vibration and reduce motion are saved under `partygames.skull.prefs.v1`.
- **Optional engine request:** `outcome.lost` ("rose"/"skull") is public in `view()`. In the table game the lost coaster stays secret; consider sending it only to the challenger. The page does not show it.

## Done (Claude)

- `view().outcome.lost` is now sent only to the challenger.
