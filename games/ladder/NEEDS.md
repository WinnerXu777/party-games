# Word Ladder: needs

## Look refresh (look/social-b)

- how_to_refine_look.md names the rust as `#B5542D`; the page has always used `#a14b28` (darker, so white text on it passes contrast). Kept `#a14b28`.
- The doc says the input is a text field that "does not respond to typing" on the tiles. Fixed: the dashed "wet" rung takes taps, the on-screen letter keys and the hardware keyboard (letters, arrows, Backspace, Enter). The text field stays for typing a whole word.
- Engine idea: the view could carry `last` change position or a list of valid neighbours when a hint is used, so the page could mark the letter keys that lead somewhere. The page currently only marks the target's letter for the selected block after a hint.
