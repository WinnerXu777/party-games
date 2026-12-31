# Proposed New Places & Built-Places Audit

Most of our stories are intentionally designed to run inside the places already built in `cities/*/places.js`, `cities/song/places.json`, and `experiments/town-1910/`. Below are the **eight** new locations or interior scenes that would most noticeably elevate the player's experience — ranked **most useful first** — followed by a complete audit showing which main and side stories work **today** with zero new places.

---

## 1. Proposed New Places (Most Useful First)

### 1. The Canal Street Tea House & Writer's Loft (`評彈茶館與樓上書閣`)
- **City:** Late Qing Canal Town (`1910`, `canal-street`)
- **What it is:** A two-storey riverside Jiangnan timber tea house with a small raised *pingtan* storyteller's dais on the ground floor and the player's cramped rented writer's loft above the adjoining paper shop.
- **Which story needs it:** 1910 Frame (First Ten Minutes), Ending 1 (*The Two Hundred Dollars*), Ending 2 (*The Footnotes of the Unnamed*), Ending 3 (*Behind the Clapper*), and Side Story 9.1.
- **What it looks like:** Open carved lattice windows overlooking the canal stone steps; rows of square wooden tables with blue-and-white lidded teacups (`蓋碗`); a cloth-draped table on a low wooden step with a folding fan, wooden clapper (`板`), *pipa*, and *sanxian*; a stack of Shanghai newspapers (`讀報`) by the doorway. Upstairs: a creaking narrow stair, a low writing desk holding an unused 1904 exam basket, brush-stand, oil lamp, and the player's ledger.
- **Rough size:** Ground tea room ~10 m × 8 m; upstairs loft ~4 m × 4 m.
- **What the player does there:** Starts the game; wakes up and reviews cross-era notes; earns coppers copying *pingtan* prompt-books; listens to `早茶`, `讀報`, and afternoon `評彈`; sits with visiting friends to hear unlocked ballads; chooses the final fate of the manuscript.
- **Did it really exist, and where?** Generic historical building type, not one single monument — tea-house *pingtan* stages (`書場`) were universal along the canals of Suzhou and Jiangnan market towns in 1910.
- **Source:** `read` (Suzhou *pingtan* tea-house tradition: https://en.wikipedia.org/wiki/Suzhou_Pingtan) + `eras.js` (`morning_tea`, `pingtan`, `newspaper`).

### 2. The Guanyin Side-Altar Room (`觀音偏殿`)
- **City:** Late Qing Canal Town (`1910`, `temple-quarter`)
- **What it is:** A quiet, dim interior side-shrine inside the existing 1910 `temple-quarter` Buddhist temple, holding a carved Guanyin statue, an incense-blackened carved cedarwood Liang sutra cover-board (`經夾木板`) on the side shelf, and an aged painted beam bearing a faint Wu-Commandery painter's mark.
- **Which story needs it:** The **1910 → Six Dynasties Jiankang (529 CE)** main doorway, plus Side Story 5.1's cross-era echo.
- **What it looks like:** Tall dark nanmu pillars, worn flagstones, yellow silk votive banners hanging gently in the draft, a low wooden offering table smelling of sandalwood and lamp oil, and one cracked cedarwood sutra-board resting on a faded red cloth.
- **Rough size:** ~8 m × 6 m interior chamber off the main temple courtyard.
- **What the player does there:** Lights incense; talks with the old temple keeper about the *Mingxiang ji* "snapped shackles" miracle; touches the cracked cedarwood sutra-board to slip back to 529 CE Jiankang; later inspects the Wu-Commandery painter's mark on the upper beam.
- **Did it really exist, and where?** Generic Jiangnan monastic architecture — side halls dedicated to Guanyin (`觀音殿` / `大悲閣`) existed in virtually every Suzhou-area Buddhist temple in 1910.
- **Source:** `usual` (standard Chinese Buddhist monastery layout) + `read` (Guanyin miracle devotion in *Mingxiang ji*: https://uhpress.hawaii.edu/title/signs-from-the-unseen-realm-buddhist-miracle-tales-from-early-medieval-china/).

### 3. The Tongtai Ransom Dais & Dragon Mural Cloister (`同泰寺無遮壇與畫龍壁`)
- **City:** Six Dynasties Jiankang (`529 CE`, extending `the court of the temple` and `the walk of the monks` in `six-places.js`)
- **What it is:** A raised timber dharma-assembly platform in the temple courtyard (piled with official carts of iron cash and bronze strings during Emperor Wu's 12-day self-offering) paired with a long white-plastered gallery wall bearing four half-finished ink dragons under wooden scaffolding.
- **Which story needs it:** Six Dynasties Main Story (*The Hundred-Million Cash Miracle*) and Side Story 5.1 (*Four Dragons and a Leaky Roof*).
- **What it looks like:** Sweeping upturned southern eaves, bright vermilion columns, saffron-robed monks sweeping around mounds of heavy iron-coin strings, a whitewashed lime-plaster wall streaked with rainwater under a leaky shingle, and four breathtaking ink dragons whose eyes are still blank white plaster.
- **Rough size:** Open courtyard dais ~12 m × 10 m; mural cloister wall ~14 m long × 3.5 m high.
- **What the player does there:** Inspects swapped iron-coin chests; drops the cracked cedarwood audit board during the ransom assembly; climbs the timber trestle to check damp plaster and patch the roof leak before the muralist dots the dragons' eyes.
- **Did it really exist, and where?** **Yes — two real Liang Jiankang monuments combined at game scale:** Tongtai Temple (`同泰寺`, north of the palace in Jiankang / modern Jiming Temple hill area, Nanjing, site of Emperor Wu's 527 & 529 self-offerings) and Anle Temple (`安樂寺`, Nanjing, where Zhang Sengyou painted the four dragons).
- **Source:** `read` (Emperor Wu & Tongtai Temple: https://en.wikipedia.org/wiki/Emperor_Wu_of_Liang ; Zhang Sengyou & Anle Temple: https://en.wikipedia.org/wiki/Zhang_Sengyou).

### 4. The Oracle-Shell Ash-Pit (`甲骨灰坑`)
- **City:** Great City Shang (`1200 BCE`, tucked right behind `the hall of the oracle bones` and `the shed of the shells`)
- **What it is:** A stepped, circular rammed-earth disposal pit lined with charcoal ash and neat stacks of spent ox scapulae and cracked turtle plastrons.
- **Which story needs it:** Shang Main Story (*The Unspoken Name*).
- **What it looks like:** A sunken earthen basin shaded by an awning of reed-matting beside the shrine trees, smelling of woodsmoke and scorched bone; flat baskets of cracked plastrons wait to be covered with fine gray loess.
- **Rough size:** ~5 m diameter, ~1.5 m deep with earthen steps on one side.
- **What the player does there:** Examines discarded "unverified" royal divinations; meets Que Bin at dusk; helps cut the final dark-bird stroke and watches the plastron sealed into the loess layer that will preserve it until 1899–1910.
- **Did it really exist, and where?** **Yes.** Excavated royal oracle-bone pits at Yinxu (modern Anyang, Henan — most famously Pit YH127, which held over 17,000 inscribed shells and bones).
- **Source:** `read` (Yinxu oracle-bone pits & burial: https://en.wikipedia.org/wiki/Oracle_bone) + `usual` (YH127 pit details).

### 5. The Longjiang Treasure-Ship Fitting Quay (`龍江寶船裝泊碼頭`)
- **City:** Ming Nanjing (`1430 CE`, extending `the landing by the gate` / `the landing on the south bank` down the Qinhuai toward the Yangtze)
- **What it is:** A bustling timber slipway and provisioning wharf where the towering stern and supply barges of Zheng He's 7th treasure voyage are loading porcelain, silk bales, fresh water casks, and compass boxes for the January 1431 departure.
- **Which story needs it:** Ming Main Story (*The Hundred-and-Fortieth Lamp*) and the Qin → Ming coastal-rutter cross-city thread (`thread-map.md`).
- **What it looks like:** Massive cedar bollards, smell of tung-oil caulking and black pepper, stacks of blue-and-white export jars, red-lacquered signal lanterns, sailors checking star-boards beside towering wooden rudders and folded battened sails.
- **Rough size:** ~28 m × 14 m wharf edge + moored ship prow/deck backdrop.
- **What the player does there:** Meets navigator Chen Yin; compares coastal star-charts; spots the archaic Qin-linked reed-mark rutter among veteran pilots' notes; helps load water-casks and windproof lamps before the evening pagoda climb.
- **Did it really exist, and where?** **Yes.** The Longjiang Shipyard (`龍江船廠`) and Longwan anchorage sat along the Qinhuai River / Yangtze edge west of Nanjing's city walls, where the treasure fleet was built, garrisoned (1422–1431), and embarked on 19 January 1431.
- **Source:** `read` (Longjiang shipyard, Nanjing garrison, and 19 January 1431 embarkation: https://en.wikipedia.org/wiki/Ming_treasure_voyages).

### 6. The Sogdian Mirror-Polisher's Alcove (`胡市磨鏡坊`)
- **City:** Tang Chang'an (`750 CE`, tucked inside `the West Market` near `the lamp tree of the West Market`)
- **What it is:** A lively open-fronted bronze-casting and speculum-polishing stall run by a mixed Tang–Sogdian family, cluttered with sandstone grinding wheels, mercury-tin buffing cloth, and wax moulds of grapevines and running lions.
- **Which story needs it:** Tang Main Story (*The Yellow Millet Mirror*) and the Han → Tang celestial-brass cross-city thread (`thread-map.md`).
- **What it looks like:** Warm glowing charcoal brazier, hanging strings of shiny newly cast round and eight-lobed bronze mirrors catching market sunlight, trays of fine polishing grit, and a wooden sign painted in both Tang kaishu and Sogdian script.
- **Rough size:** ~6 m × 5 m stall-alcove.
- **What the player does there:** Polishes Pei Qing's mirror to full bright reflectivity so it can reverse and expose the patron's forged wax seal; hears the craftsman praise "old Luoyang celestial brass" (linking directly to Han 130 CE).
- **Did it really exist, and where?** Generic historical shop type — Chang'an's historic **West Market (`西市`)** really housed hundreds of Sogdian and Chinese metalworkers, jewelers, and bronze-mirror guilds in 750 CE.
- **Source:** `read` (Tang high-tin speculum bronze mirrors & grapevine-and-beast design: https://en.wikipedia.org/wiki/Bronze_mirror) + `usual` (Chang'an West Market guilds).

### 7. The Sunken Slag-Flue & Reed Cut (`鑄坊後坑與蘆葦水道`)
- **City:** Chunqiu Wu & Yue (`500 BCE`, connecting the rear of `the sword works` to the reeds below `the winch room over the water gate`)
- **What it is:** A narrow drainage ditch and smoke-vent tunnel behind the bronze-casting furnaces opening onto a reed-choked canal backwater hidden from the watch-house above.
- **Which story needs it:** Chunqiu Main Story (*The Second Pour*).
- **What it looks like:** Scorched clay brick vents, piles of greenish-black furnace slag, wet mud footprints, and dense shoulder-high river reeds hiding a narrow pole-skiff moored in black water.
- **Rough size:** ~18 m winding narrow path (2–3 m wide) to a 6 m × 6 m reed-cove.
- **What the player does there:** Helps Jiang stage the controlled slag-pit collapse; crawls or sprints down the reed cut to wedge the jammed water-gate portcullis chain, snapping off the bronze pommel-cap as Ye's skiff slips out into the dark river.
- **Did it really exist, and where?** Generic historical layout — Chunqiu Wu–Yue towns around Suzhou and Shaoxing combined walled water-gates (`水關`) with canal-edge casting workshops (`guess` grounded in `usual` Wu–Yue water-town archaeology).
- **Source:** `guess` (layout) + `read` (Wu–Yue water-city / Helü City context: https://en.wikipedia.org/wiki/Wu_Zixu).

### 8. The Rainbow Bridge Under-Arch Towing Pier (`虹橋下牽縴石階`)
- **City:** Song Bianjing (`1100 CE`, directly beneath the wooden arch of `the Rainbow Bridge` beside `the big boat`)
- **What it is:** A narrow, wet stone tow-path ledge hugging the Bian River embankment right where river-barges drop their masts to squeeze beneath the arched timber span.
- **Which story needs it:** Song Main Story (*Before the Fifth Watch*).
- **What it looks like:** Mossy flagstones lapped by lantern-lit canal ripples, thick hemp mooring bollards, coiled frayed tow-ropes, and the dramatic cantilevered timber ribs of the Rainbow Bridge arching overhead — recreating the exact vantage point of *Qingming Shanghe Tu*.
- **Rough size:** ~14 m long × 2.5 m wide riverside ledge.
- **What the player does there:** Inspects the half-sawed hemp tow-rope to prove sabotage rather than boatman clumsiness; catches a glimpse of a teenager sitting on the bridge rail above sketching the mast-lowering chaos.
- **Did it really exist, and where?** **Yes.** The famous wooden arch Rainbow Bridge (`虹橋`) spanned the Bian River east of Bianjing (Kaifeng) and was painted directly from life by Zhang Zeduan in the early 12th century.
- **Source:** `read` (Rainbow Bridge & mast-lowering scene in *Along the River During the Qingming Festival*: https://en.wikipedia.org/wiki/Along_the_River_During_the_Qingming_Festival).

---

## 2. Audit: Stories That Work With ONLY Existing Built Places

If the team ships **zero** of the eight new places above (or builds them incrementally over time), almost the entire game **still works cleanly** using only the places already present in `cities/*/places.js`, `cities/song/places.json`, and `experiments/town-1910/`:

| City | Main Story Works With Existing Places Only? | Side Stories Working With Existing Places Only? | Exact Existing Places Used |
|---|---|---|---|
| **Shang (1200 BCE)** | **Yes** *(place the ash-pit interaction at `the shed of the shells` / `the trees by the shrine`)* | **All 3 (1.1, 1.2, 1.3)** | `the hall of the oracle bones`, `the shed of the shells`, `the altar fire of the shrine`, `the great furnaces of the bronze casters`, `the casting pit`, `the shed of the mould makers`, `where the finished vessels stand`, `a weaver’s house`, `a bone carver’s house`, `a jade carver’s house`, `the bridge over the Huan`, `the old elms by the west street`, `the millet fields`, `the house of a noble` |
| **Chunqiu (500 BCE)** | **Yes** *(run the escape from `the sword works` through `the canal bank` to `the winch room over the water gate`)* | **All 3 (2.1, 2.2, 2.3)** | `The master’s casting house`, `the sword works`, `the winch room over the water gate`, `the watch house over the gate`, `the fishers’ landing`, `the landing of the village`, `the landing of the war ship`, `The house of rice wine`, `The house of herbs and signs`, `the long kiln`, `The weaver’s house`, `the canal bank`, `the bridge over the canal`, `the market by the water gate` |
| **Qin (215 BCE)** | **Yes — 100% existing places!** | **All 3 (3.1, 3.2, 3.3)** | `the office of the clerks`, `the archive of the hall`, `the school for clerks`, `the pavilion of the measures`, `the guest room of the couriers`, `the courier office`, `the ferry office`, `the quay by the ferry office`, `the storehouse`, `the room of the physician`, `the mint`, `the armoury`, `the lacquer shop`, `a widow’s house`, `the wine house`, `where the city wall is being mended`, `the drill ground of the garrison` |
| **Han (130 CE)** | **Yes — 100% existing places!** | **All 3 (4.1, 4.2, 4.3)** | `the rooms of the astronomers`, `the weaving room of the Liang house`, `the brokers’ room in the market tower`, `the Golden Market`, `the bridge over the Luo`, `the ferry pavilion`, `the landing`, `the willows by the river`, `the paper maker`, `the bookseller`, `the academy`, `the guest house`, `the iron office`, `the apothecary`, `the Flag Pavilion`, `the hall of Deyang`, `the melon beds` |
| **Six Dynasties (529 CE)** | **Yes** *(stage the ransom assembly in `the court of the temple` and `before the Buddha hall`; add coin-cart props)* | **All 3 (5.1, 5.2, 5.3)** *(hang mural prop on `the walk of the monks`)* | `the room where the sutras are written`, `the Buddha hall`, `the court of the temple`, `the abbot’s cell`, `the walk of the monks`, `the painter’s house`, `the house of reckoning`, `the river office`, `the granary on posts`, `the boatwright’s shed`, `the fisherman’s hut`, `the court before the hall of pure talk`, `the winding stream`, `the pavilion on the pond`, `the clog maker’s house`, `the calligrapher’s studio`, `the shop of books and brushes`, `the Vermilion Bird Gate`, `the ferry pavilion` |
| **Tang (750 CE)** | **Yes — 100% existing places!** *(polish mirror at `the West Market` / `a musician’s home`)* | **All 3 (6.1, 6.2, 6.3)** | `the West Market`, `the lamp tree of the West Market`, `a musician’s home`, `a house that takes in travellers`, `the wine house`, `the wine house, upstairs`, `the Great Goose Pagoda`, `high up in the pagoda`, `the lotus pond`, `the pavilion by the pond`, `the temple garden`, `the peach trees by the pond`, `the gallery of the temple`, `the silk shop`, `the three-colour pottery shop`, `the fruit and cake shop`, `the three-arched bridge`, `the town gate` |
| **Song (1100 CE)** | **Yes — 100% existing places!** *(inspect tow-rope on `the Rainbow Bridge` / `the quay` beside `the big boat`)* | **All 3 (7.1, 7.2, 7.3)** | `the Rainbow Bridge`, `the big boat`, `the book printer`, `Fan Lou`, `the square before Fan Lou`, `the Sun wine house`, `the Lotus playhouse`, `the night market`, `the pie shop`, `the thatched tea stall`, `the grain stall by the river`, `the hall over the gate`, `the river gate`, `the smithy`, `the scholar’s study`, `the temple court`, `the medicine shop` |
| **Ming (1430 CE)** | **Yes — 100% existing places!** *(meet Chen Yin at `the landing by the gate` & `the landing on the south bank`)* | **All 3 (8.1, 8.2, 8.3)** | `the Porcelain Pagoda`, `the last work on the pagoda`, `the temple court`, `the stone bridge over the Qinhuai`, `the landing by the gate`, `the landing on the south bank`, `the porcelain shop`, `the spice shop`, `the lantern shop`, `the potter’s corner`, `the bookshop`, `the hall of Confucius`, `the Great Hall`, `the north study rooms`, `the south study rooms`, `the inn by the bridge`, `the silver shop`, `the smith’s place by the east gate`, `the tea house, upstairs`, `the garden hall`, `the market by the arch` |
| **1910 Town** | **Yes with `town-1910` quarters + `late-places.js` tea/temple shops** *(New Places #1 and #2 give dedicated hero interiors)* | **All 3 (9.1, 9.2, 9.3)** | `canal-street`, `harbour`, `market`, `temple-quarter`, `courthouse`, `exam-ground`, `old-town`, `gate-tower`, `manor-approach` (plus `late-places.js` `tea`, `herbs`, `books`, `print`, `smith`) |

**Bottom line:** Every single one of the **8 main stories** and **27 side stories** can be prototyped immediately on **existing built places**, while adding New Places #1–#3 (the 1910 Tea House & Loft, the 1910 Guanyin Side-Altar Room, and the 529 CE Tongtai Ransom Dais/Mural Wall) gives the biggest atmospheric jump for the least geometry work.
