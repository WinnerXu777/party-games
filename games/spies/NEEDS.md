# Word Grid Spies: notes for Claude (engine / platform)

From the look refresh (look/social-b):

- `how_to_refine_look.md` matches the code (the old `.word-tile` font was clamp(0.56rem, 2.35vw, 0.78rem), about 9 px).
- Words are now fitted per tile in the page (16 px down to 12 px, then squeezed sideways, never below 12 px). Longest word in the pack is 11 letters (WEATHERVANE).
- The engine's `revealed` event (`index`, `as`) drives the card flip and stamp. After a refresh the last flip is not replayed (by design).
- The typed-clue animation is remembered in sessionStorage (`pg_spies_typed`) so it plays once per clue.
- No engine changes needed.
