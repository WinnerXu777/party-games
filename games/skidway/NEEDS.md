# Skidway: notes from the look refresh

- `how_to_refine_look.md` says the car is about 12 × 24 px. At 390 px wide the code already drew it at about 28 × 53 px (K = W / 62), so the scale was kept. The anchor moved from 72% to 78% of the height and the steering pad is shorter (112 px in slide mode), so about 1.7 s of track shows ahead at full speed.
- New default steering mode, "slide": drag left or right on the strip or anywhere on the lower half of the track. It lives in the page. `platform/wheel.js` still provides the dial ("dir") and wheel modes, reached with the Steer button. The choice is stored under a new key (`skidway.v1.steer2`), so everyone starts on slide once. Request: if other games want slide steering, it could become a third mode of `platform/wheel.js`.
- Lap times are recorded by the page (frames between lap changes) and kept in the save. The engine view has no per-lap splits, so in a room only your own laps show. Request (optional): `runners[i].laps` in the engine view would let the results show everyone's splits.
- Save/restore added: the game is saved after each finished race (`skidway.v1.save`). A refresh during a race goes back to that driver's gate, and that race starts again.
- Sound used to be a "Sound off" chip, off by default. It is now in the settings sheet (gear), on by default and remembered, with a vibration toggle. The brief still says sound is off by default. The engine hum and tyre hiss run only while a race is on screen.
- Engine and sim: no changes needed.
