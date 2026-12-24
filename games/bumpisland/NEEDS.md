# Bump Island: notes from the look refresh

- **Blob size vs. the doc.** The doc asks for blobs at least 36 px across at 390 px wide. With the floe at radius 100 and blobs at radius 8 (sim.js), the physics radius at full width is only about 30 px. The page draws blobs 1.25× their physics radius (`VIS` in look.js), so they are about 37 px across. Touching blobs overlap by a few pixels, which the contact squash hides. The camera also zooms in as the floe shrinks, so blobs grow in later rounds. If the engine ever wants blobs that touch exactly, `BLOB_R` would need to be about 10.
- **Collisions** now come from the engine (`last.hits`), with the exact step, speed and place. Done.
- **Save/restore** was missing. It is now in the page (`bumpisland.v2.save`, holds `{ game, queue, qi }`).
