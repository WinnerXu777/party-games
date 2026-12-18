# Hot Potato Prompts: notes from the look refresh

## Doc vs code
- The engine's `spark` value rises only in the final 6 seconds, and the old page used it to pick the bomb's wobble level, which gave the timer away. The page now ignores `spark` for anything on screen. The bomb jolts, the spark flares and the tick tempo drifts at random. The help text no longer promises "faster sparks right before the blast". (The bots still read `spark`, which is fine.)
- During a burn, the fuse time is only saved when someone acts (pass), so a refresh mid-burn resumes from the last pass. That's fine, because the fuse is hidden anyway.

## Engine requests
- None.
