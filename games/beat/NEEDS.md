# Beat Echo: notes from the look refresh

## Doc vs code
- The doc says progress is "small dots". It was a row of LEDs under the LCD. They are replaced by a segmented step bar inside the LCD ("STEP 3/7"), with a dashed gold slot for the new beat.
- The listen phase doesn't play the beat on its own. The player taps "Play the beat". Left as it was, because playing automatically could leak sound to the next player in pass-the-phone.

## Engine requests
- None. The miss flash uses `padMissed.expected` and `.actual`, and the gold glow uses `beatExtended.pad`.
