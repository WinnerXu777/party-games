# Needs: Spectrum Dial (`dial`)

## Look refresh (2026-12-17)

- **Doc vs code.** The doc says the needle is dragged only on the needle. The old page already took a drag anywhere on the dial, with pointer capture and a percentage readout under it. The page now takes the press anywhere in the dial window (glass included), shows the percentage at the needle tip while you drag, and turns the tuning knob with it.
- **Fixed in the page.** The Reduce Motion setting was saved but never applied; it now is. After a refresh in the psychic's peek phase, the old page went straight to the dial (shutter closed). It now puts the pass-the-radio gate back up first.
- **Room scoring count-up.** The plates count up from the scores the page last saw before the reveal. A phone that joins during a reveal shows the totals without a count-up. A `scoresBefore` (or the team that scored) in `view().reveal` would make that exact.
