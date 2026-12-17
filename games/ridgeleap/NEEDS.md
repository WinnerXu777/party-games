# Ridge Leap: notes from the look refresh

- `how_to_refine_look.md` says there was no charge indicator and no target zone. The code already had a small bar above the head while pushing and a thin 2 px white stripe under the middle half. Both were too small to notice; they are now a ring around the hopper (plus a fill on the HOLD button) and a lighter patch between two little flags.
- The landing guide runs a copy of the run through `LeapSim.tick` each frame while the finger pushes. Nothing in the real run changes, so the server replay is unaffected.
- Save/restore added in the page: the game is saved after each finished run (`ridgeleap.v1.save`). A refresh during a run goes back to that hopper's gate, and that run starts again.
- Sound used to be a "Sound off" chip, off by default. It is now in the settings sheet (gear), on by default and remembered, with a vibration toggle. The brief still says "Sound is off until the player switches it on".
- In pass-the-phone each hopper gets its own colour from the page's `COLORS` list; in a room it is your seat's colour.
- Engine and sim: no changes needed.
