# Stop the Clock: notes from the look refresh

## Doc vs code
- `how_to_refine_look.md` asks for a tick "every 100 ms". The old page ticked once a second. The page now plays a soft tick every 100 ms and a louder one on each whole second, until the fade.
- The fade length is a setting (`fadeAfterMs`, 1.0–2.0 s), not a fixed 2 s. The fog uses that setting.

## Engine requests
- None needed. The results screen reads `attempts[].elapsedMs` and `deltaMs` (which is unsigned). The page works out early or late from `elapsedMs - targetMs`.
