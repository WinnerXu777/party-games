# Daily life

A town in which every person has a family, a home, a job and a day of their own. The rules are the same for all nine dynasties; only the table of an era is different. Tried first in the Song city.

| File | What it holds |
| --- | --- |
| `life.js` | shared: 110 activities, 72 jobs, 15 feasts, 7 small street events |
| `eras.js` | what is different in each dynasty: jobs, market hours, curfew, feasts, daily events, names |
| `town.js` | the people and how they choose what to do next |
| `memory.js` | the memory tensor: what everybody remembers about everybody |
| `nav.js` | where one can walk |
| `cities/song/` | the Song city’s places, its living crowd and a build that reads the city’s folder and changes nothing in it |
| `cities/plain.js` | a plain town for tests, with every kind of place |
| `panel.js` | clock, feast days, and a card for the person one clicks on |

**How a person chooses.** Everything one could do now is one row of numbers: how hungry, how tired, how far, how full, is it time to work, is there a feast. Four more numbers come from the memory tensor `M[me][other]`: warm, grudge, owed, known. `score = X·W + (X·U)·(P·V) + b`; the best row wins, and the person’s own character `P` changes the weights. Memories fade in days, are passed on in talk, and what was done to oneself stays.

**A city needs** walls and floors (or its own `free` and `ground`), a start, a box, and a list of places `{ kind, name, x, y, z, slots }`. `read-city.sh` makes that list for the Song city.

```
node cities/song/build.mjs ../song-dynasty NODE_MODULES SITE   # NODE_MODULES: three@0.187.0 and esbuild; song-dynasty is pull request 6
node check.mjs                                                 # an ordinary day and a feast in all nine dynasties; or: node check.mjs tang song
node check.mjs memory                                          # does memory change what people do?
```

**Not there yet.** Figures and tools are stand-ins until the new people and movements are ready; `figure()` in `cities/song/crowd.js` is the one place to change. Two upstairs rooms cannot be reached on foot. A town minute takes three seconds, but people walk at their real pace, so ways take longer than in life. Sources: `SOURCES.md`.
