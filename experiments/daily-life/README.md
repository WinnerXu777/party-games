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
| `cities/tang/` | the Tang city: `places.js` turns what the buildings note into homes, shops, seats, beds, stoves and looms; the people wear the clothes and faces of `experiments/people` |
| `cities/han/` | the Han city, in its own renderer: `light.js` puts the people in the city's own baked light, shadow and haze; `crowd.js` keeps court, guards and boats at their posts; `traffic.js` holds the carriages, ox carts, donkey and camel lines, riders, droves and the animals of the yards; `streets.json` lists the 26 streets for `lab/streets.mjs` |
| `cities/qin/` | the Qin city: `city.mjs` lets the houses note their things; `crowd.js` keeps the clay-army guards, the court, the prisoners and the rounds of the soldiers at their posts |
| `cities/floorlight.js` | the light of the Han and Qin cities on living people, for every city drawn the same way |
| `cities/chunqiu/` | the Chunqiu river town, enlarged to 236 rooms: 860 people, ox carts, buffaloes, pigs and ducks (`traffic.js`); doors open for whoever walks through. How to add a street: `../chunqiu/STREETS.md` |
| `cities/six/` | Jiankang in 529: the palace street, Tongtai Temple, mint, canal, envoys and the villages; the landing, the Vermilion Bird Gate, temple, villa with its party of clever talk, market, lanes of the scholars |
| `cities/late/` | The town of 1910, any of its ten quarters from one build: market square, harbour and old town seen in a browser; the other seven only checked without one |
| `cities/late/whole/` | all ten quarters of 1910 as one town to walk through: `plan.js` where everything stands, `store.js` which houses are there just now, `lampmap.js` the light of all street lamps |
| `cities/song/more.js` | the thirteen new places of the Song city, and what sets its old lanes apart |
| `herds.js`, `teams.js`, `herds-build.mjs` | animals, riders, droves and carts for any city; each city says in its `traffic.js` what goes where |
| `speed-walk.js` | a speed test for any city with `window.trial`; 1910 uses it |
| `cities/rounds.js` | soldiers who march to and fro |
| `cities/shang/` | the Shang city: homes and workshops from what the houses note, the bronze casters, the shrine of the oracle bones, and the court as posts; the working places that the districts write down, each with people who live by that work; ox carts, chariots and herds (`traffic.js`); `streets.json` for the comparison of the streets |
| `cities/ming/` | the Ming city: `city.mjs` lets the houses note their chairs, beds, desks and looms; the people sit on chairs, take the lantern light and haze of the city, and throw shadows |
| `kit-pack.mjs` | what the builds share: reading a city's folder with small changes, and packing the clothes of one dynasty |
| `mend.mjs` | mends every outfit while it is packed: no skin under cloth, forearms where a sleeve ends early, no shirt through a skirt, folds in a fixed order |
| `cities/plain.js` | a plain town for tests, with every kind of place |
| `offline.mjs` | a built city as a folder that opens with a double click: `node offline.mjs SITE OUT` |
| `speed-city.js`, `speed-page.mjs` | the speed test for any built city: `node speed-page.mjs SITE cities/CITY/streets.json` |
| `cities/all.mjs` | several cities in one folder: a page to choose one, and one speed test for all |
| `far-heads.mjs` | the coarse heads of people far away, made again at build time with whole necks |
| `reach.mjs` | can the townspeople walk to every room of a city: `node reach.mjs song` |
| `cities/song/cut.js`, `edits.mjs`, `speed.js` | what the Song city leaves out because nobody sees it, the changes to its files, and the speed test page |
| `panel.js` | clock, feast days, the Street sliders, and a card for the person one clicks on |
| `feel.js` | **the feel of the street in one place**: how full, how fast the day goes, talk, going out, feasts, lanterns. Also `?feel=people:0.6,talk:2` |
| `times.js` | which recorded movement belongs to which dynasty, and which games need two |
| `moves.js`, `moves-pack.mjs` | the recorded movements of `experiments/moves` in the page, and which one a person makes |
| `dressed.js` | draws the people of any city that has a wardrobe in `experiments/people`; guards and leaders of animals join with `post()` |
| `pose.js` | works out the bodies of the people near the visitor: feet stay where they stand, one movement flows into the next, hands keep clear of the clothes |
| `lab/` | looks at the people up close without a graphics card: `build.mjs` (page `lab.html` in a built city), `shots.mjs` (pictures from several sides), `film.mjs` (strips of a movement), `measure.mjs` (sliding feet, jumps, jerks) |
| `tools.js` | what people hold and what stands before them, for any city |
| `rig.js` | puts simple figures on the shared skeleton, so that they can use the recordings |

**How a person chooses.** Everything one could do now is one row of numbers: how hungry, how tired, how far, how full, is it time to work, is there a feast. Four more numbers come from the memory tensor `M[me][other]`: warm, grudge, owed, known. `score = X·W + (X·U)·(P·V) + b`; the best row wins, and the person’s own character `P` changes the weights. Memories fade in days, are passed on in talk, and what was done to oneself stays.

**A city needs** walls and floors (or its own `free` and `ground`), a start, a box, and a list of places `{ kind, name, x, y, z, slots }`. `read-city.sh` makes that list for the Song city.

```
node cities/song/build.mjs ../song-dynasty NODE_MODULES SITE MOVES ../people KIT LINEN   # MOVES: folder with clips.json of experiments/moves (MOVES_CODE: its code, until it is beside this one); NODE_MODULES: three@0.187.0 and esbuild; song-dynasty is pull request 6
node cities/tang/build.mjs ../tang-dynasty NODE_MODULES SITE MOVES ../people KIT LINEN CANAL   # see the head of the file
node cities/han/build.mjs ../han-dynasty NODE_MODULES SITE MOVES ../people KIT LINEN
node cities/qin/build.mjs ../qin-dynasty NODE_MODULES SITE MOVES ../people KIT LINEN
node cities/chunqiu/build.mjs ../chunqiu NODE_MODULES SITE MOVES ../people KIT LINEN
node cities/six/build.mjs ../six-dynasties NODE_MODULES SITE MOVES ../people KIT LINEN
node cities/late/build.mjs EXPERIMENTS QUARTER NODE_MODULES SITE MOVES ../people KIT LINEN CANAL_STREET
node cities/late/whole/build.mjs EXPERIMENTS NODE_MODULES SITE MOVES PEOPLE KIT LINEN CANAL_STREET   # the whole town of 1910
node cities/shang/build.mjs ../shang-dynasty NODE_MODULES SITE MOVES ../people KIT LINEN
node cities/ming/build.mjs ../ming-dynasty NODE_MODULES SITE MOVES ../people KIT LINEN
node check.mjs                                                 # an ordinary day and a feast in all nine dynasties; or: node check.mjs tang song
node lab/build.mjs SITE NODE_MODULES PEOPLE song && node lab/measure.mjs SITE 12   # how well people move, in a built city
node check.mjs memory                                          # does memory change what people do?
```

**Not there yet.** The single pages of the ten quarters of 1910 still exist beside the joined town. In 450 the watch over the gate and the pullers on the high looms only keep their places. In the Chunqiu town nobody of the town finds the way up to the three rooms over the old gates (`city.lost()` names them); a visitor can climb there. During the draw of a bow its string stays straight. In the Ming city nobody of the town climbs the pagoda. A town minute takes three seconds, but people walk at their real pace, so ways take longer than in life. Sources: `SOURCES.md`.
