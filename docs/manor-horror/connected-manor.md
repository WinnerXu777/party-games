# One connected manor

Caleb's wish (25 December 2026): players walk through the whole manor, and an errand may lead to any part of it. On `claude/project-thread-hbl56k` the garden, the Ancestral Hall, the family house and the grotto are joined (25 December), and the Counting House, the Apothecary and the cellar under the stage (26 December); the way round is not. This page settles how the other regions are added.

## How the regions join

```
                 passage behind the Counting House (to be built)
        ┌──────────────────────────────────────────────┐
        │                         Counting House       │ north gate, barred at first
   Courtyard and                  │ front door        │
   Opera Stage ── east bridge ── side lane ── double door ── Rockery Grotto
                                  │
                                  Ancestral Hall
```

The three rooms in the east are built side by side: the hall and the Counting House face each other across the lane, and the grotto lies at its end. One passage from the grotto's north gate back to the courtyard makes the whole manor a ring. That matters more than anything else here: with a ring nobody is trapped in a dead end when something follows them, and a haunted player can turn up from the wrong side.

## Settled

**Changed on 25 December:** Caleb wants one long night instead of three. The rows on length and open regions below will follow [one-long-night.md](one-long-night.md): the stage first, a second place drawn for the second watch, all that is open in the third.

| Question | Answer |
| --- | --- |
| How do friends find each other without talking? | The names at the top show a small picture of the region each friend is in. From another region you see the glow of their lantern over the wall, as high as they hold it. Holding your lantern up means "come here" |
| How does the ghost get from one region to another? | Only when nobody looks at it, never faster than somebody could run, and at least 6 seconds after it was last seen. A gate creaks on the side where it comes in, so you can hear it coming |
| Does it only follow whoever is alone? | It goes for the loneliest, as now. A region with a single player in it counts as lonely. Two together are safer, but then the errands take longer. That is the choice of the whole game |
| How long is a night? | About 4 to 5 minutes with one region, 6 with two, 7 at most. A longer night only gives time to stop being afraid |
| Which regions are open? | First night: the courtyard and the stage. Second night: one more, drawn at random. Third night: all of them, joined by the ring. So the three nights differ in place, errands and length |
| How far apart are errands? | Never more than 25 seconds of walking from one to the next for the same player |
| What does a phone keep in memory? | The region you stand in, and the next one behind the gate you walk towards. The gate opens slowly while it loads. The others are thrown away |
| Where does the night end? | Always at the main gate, with the head count. When enough signs are done, bells show the way |

## What is borrowed from Two Houses, and what is not

Borrowed as light puzzles, each solved in under a minute: a thing hidden in a closet, striking things in the right order, two halves that belong together, the name behind a tablet.

Not borrowed: anything that belongs to the story or the ending of Two Houses. Whoever plays it later must not have seen its surprise here.

## In which order it gets built

1. **Now:** Opera Stage alone, played by real people. What they find dull or unfair is changed before anything is added. The courtyard is switched to live 3D first, as every later room will be (Caleb, 25 December).
2. **The Ancestral Hall as the second region.** It is the scariest room and its list of 222 things is ready. This step builds everything a second region needs: gates, loading, the ghost's way through, names with places.
3. **The Counting House,** across the lane from the hall.
4. **The grotto,** which closes the ring, with its passage to the courtyard.

The small map is ready for this: it draws any region from its floor, and shows a call for help from another region at the door that leads there. A region needs `box`, `areas` and `doors` in `tasks.js`.

Before step 2 can start, the hall needs its finished light version for phones, and the shared table of states from [objects.md](objects.md) goes into the rules.
