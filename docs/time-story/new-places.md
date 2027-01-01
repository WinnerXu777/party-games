# Proposed New Places & Built-Places Audit (Version 3)

Most of our stories are designed to run inside the places already built in `cities/*/places.js`, `cities/song/places.json`, and `experiments/town-1910/`. Below are the **nine** new locations or interior scenes that most elevate the open world — ranked **most useful first** — followed by an audit confirming that all 8 main stories and 27 side stories can be prototyped **today** with zero new places.

---

## 1. Proposed New Places (Most Useful First)

### 1. The Canal Street Tea House & Writer's Loft (`評彈茶館與樓上書閣`)
- **City:** Late Qing Canal Town (`1910`, `canal-street`)
- **What it is:** A two-storey riverside Jiangnan timber tea house with a small raised *pingtan* storyteller's dais on the ground floor and the player's cramped rented writer's loft above the adjoining paper shop.
- **Which story needs it:** 1910 Frame (First Ten Minutes), Ending 1 (*The Two Hundred Dollars*), Ending 2 (*The Footnotes of the Unnamed*), Ending 3 (*Behind the Clapper*), and Side Story 9.1.
- **What it looks like:** Open carved lattice windows overlooking the canal stone steps; rows of square wooden tables with blue-and-white lidded teacups (`蓋碗`); a cloth-draped table on a low wooden step with a folding fan, wooden clapper (`板`), *pipa*, and *sanxian*; a stack of Shanghai newspapers (`讀報`) by the doorway. Upstairs: a creaking narrow stair, a low writing desk holding an unused 1904 exam basket, brush-stand, oil lamp, and the player's ledger.
- **Rough size:** Ground tea room ~10 m × 8 m; upstairs loft ~4 m × 4 m.
- **What the player does there:** Starts the game; wakes up and reviews cross-era notes; earns coppers copying *pingtan* prompt-books; listens to `早茶`, `讀報`, and afternoon `評彈`; sits with visiting friends to hear unlocked ballads; chooses the final fate of the manuscript.
- **Did it really exist, and where?** Generic historical building type — tea-house *pingtan* stages (`書場`) were universal along the canals of Suzhou and Jiangnan market towns in 1910.
- **Source:** `read` (Suzhou *pingtan* tea-house tradition: https://en.wikipedia.org/wiki/Suzhou_Pingtan) + `eras.js` (`morning_tea`, `pingtan`, `newspaper`).

### 2. The Travelling Curio-Boat Fair Wharf (`古玩廟會碼頭`)
- **City:** Late Qing Canal Town (`1910`, linking `harbour` and `market`)
- **What it is:** A lively seasonal cluster of visiting Jiangnan antique boats moored along the `harbour` stone quay with blue-cloth merchant awnings pitched onto the edge of `market` — explaining naturally why four distant northern/capital relics sit alongside four local town relics within one day's walk.
- **Which story needs it:** 1910 Frame (First Ten Minutes) and four of the eight main doorways: **Qin** (northern epigraphy dealer's notched cast bronze weight), **Han** (Henan scholar-collector's bronze star-sighting ring), **Tang** (Peddler Jin's high-tin bronze mirror), and **Song** (Hangzhou boat-antique dealer's bronze river plumb-bob).
- **What it looks like:** Four dark-painted wooden cargo boats tied side by side under fluttering vertical cloth shop-banners, low folding tables spread with blue cotton mats, porcelain saucers, epigraphy rubbings, cast bronzes, weighing scales, and hanging oil-paper lanterns swinging beside the morning steam launch (`小火輪`).
- **Rough size:** ~22 m along the quay edge × 8 m deep into the market apron.
- **What the player does there:** Browses stalls, chats with travelling dealers about northern and Jiangnan folklore, touches any of the four visiting relics to step **empty-handed** into its past city, and hands out printed copies of *What the Stories Kept* in Ending 2.
- **Did it really exist, and where?** Generic historical market pattern — seasonal temple-and-canal curio fairs (`廟會` / `古玩船`) routinely rotated between Suzhou, Hangzhou, Yangzhou, and surrounding Jiangnan canal towns in late Qing.
- **Source:** `usual` (Jiangnan canal-town temple and boat fairs) + `eras.js` (`steamer`, `market`).

### 3. The Guanyin Side-Altar Room (`觀音偏殿`)
- **City:** Late Qing Canal Town (`1910`, `temple-quarter`)
- **What it is:** A quiet, dim interior side-shrine inside the existing 1910 `temple-quarter` Buddhist temple, holding a carved Guanyin statue, an incense-blackened carved **cedarwood Liang sutra cover-board (`經夾木板`)** on the side shelf, and an aged painted beam bearing a faint Wu-Commandery painter's mark.
- **Which story needs it:** The **1910 → Six Dynasties Jiankang (529 CE)** main doorway, plus Side Story 5.1's cross-era echo.
- **What it looks like:** Tall dark nanmu pillars, worn flagstones, yellow silk votive banners hanging gently in the draft, a low wooden offering table smelling of sandalwood and lamp oil, and one cracked cedarwood sutra-board resting on a faded red cloth.
- **Rough size:** ~8 m × 6 m interior chamber off the main temple courtyard.
- **What the player does there:** Lights incense; talks with the old temple keeper about the *Mingxiang ji* "snapped shackles" miracle; touches the cracked cedarwood sutra-board to slip **empty-handed** back to autumn 529 CE Jiankang; later inspects the Wu-Commandery painter's mark on the upper beam.
- **Did it really exist, and where?** Generic Jiangnan monastic architecture — side halls dedicated to Guanyin (`觀音殿` / `大悲閣`) existed in virtually every Suzhou-area Buddhist temple in 1910.
- **Source:** `usual` (standard Chinese Buddhist monastery layout) + `read` (Guanyin miracle devotion in *Mingxiang ji*: https://uhpress.hawaii.edu/title/signs-from-the-unseen-realm-buddhist-miracle-tales-from-early-medieval-china/).

### 4. The Tongtai Ransom Dais & Dragon Mural Cloister (`同泰寺無遮壇與畫龍壁`)
- **City:** Six Dynasties Jiankang (`529 CE`, extending `the court of the temple` and `the walk of the monks` in `six-places.js`)
- **What it is:** A raised timber dharma-assembly platform in the temple courtyard (piled with official ox-carts of heavy iron cash `鐵錢` and vegetarian feast trays during Emperor Wu's 12-day self-offering) paired with a long white-plastered gallery wall bearing four half-finished ink dragons under wooden scaffolding.
- **Which story needs it:** Six Dynasties Main Story (*The Hundred-Million Cash Miracle*) and Side Story 5.1 (*Four Dragons and a Leaky Roof*).
- **What it looks like:** Sweeping upturned southern eaves, bright vermilion columns, saffron-robed monks sweeping around mounds of heavy iron-coin strings, a raised wooden tea-alcove gallery above the courtyard, and a whitewashed lime-plaster wall streaked with rainwater beneath a leaky shingle where four ink dragons wait without pupils.
- **Rough size:** Open courtyard dais ~12 m × 10 m; mural cloister wall ~14 m long × 3.5 m high.
- **What the player does there:** Balances stacked vegetarian feast-bowls and sutra boxes through the surging ransom crowd without alerting the senior proctor, sprints up the cloister stairs to lay the split cedarwood cover-board on the imperial tea-alcove rail (while a visiting friend helps heave iron-coin carts at the gate); climbs timber scaffolding to patch the roof leak in Side Story 5.1.
- **Did it really exist, and where?** **Yes — two real Liang Jiankang monuments combined at game scale:** Tongtai Temple (`同泰寺`, north of the palace in Jiankang / modern Jiming Temple hill area, Nanjing, site of Emperor Wu's 527 & autumn 529 self-offerings) and Anle Temple (`安樂寺`, Nanjing, where Zhang Sengyou painted the four dragons).
- **Source:** `read` (Emperor Wu & autumn 529 Tongtai Temple self-offering: https://www1.ihp.sinica.edu.tw/storage/w2_file/1090FnjVNkk.pdf ; iron-coin bulkiness: https://www.cambridge.org/core/books/cambridge-economic-history-of-china/monetary-system/1AD0E307C8CA9F31329E1203AF52D5BC ; Zhang Sengyou & Anle Temple: https://en.wikipedia.org/wiki/Zhang_Sengyou).

### 5. The Oracle-Shell Ash-Pit (`甲骨灰坑`)
- **City:** Great City Shang (`1200 BCE`, tucked right behind `the hall of the oracle bones` and `the shed of the shells`)
- **What it is:** A stepped, circular rammed-earth disposal pit lined with charcoal ash, gray loess, and neat baskets of spent ox scapulae and cracked turtle plastrons.
- **Which story needs it:** Shang Main Story (*The Unspoken Name*).
- **What it looks like:** A sunken earthen basin shaded by a reed-matting awning beside the shrine trees, smelling of woodsmoke and scorched bone; flat wicker trays of cracked plastrons wait to be sealed under fine loess.
- **Rough size:** ~4–5 m wide (game-walkable scale inspired by real Yinxu Pit YH127, ~2 m diameter × 4.8 m deep), ~1.5 m stepped descent.
- **What the player does there:** Carries the freshly cracked, bronze-knife-carved plastron down the earthen steps while shielding a resin torch from dawn gusts, watches Que Bin rub cinnabar into his sister's hidden dark-bird stroke, and seals it into the loess layer that preserves it until 1899–1910.
- **Did it really exist, and where?** **Yes.** Excavated royal oracle-bone pits at Yinxu / Xiaotun (modern Anyang, Henan), most famously Pit **YH127** excavated in 1936.
- **Source:** `read` (Pit YH127 dimensions, brush ink, carved cracks, and cinnabar/ink fill: https://museum.sinica.edu.tw/exhibitions/13/ ; Yinxu shrines & pits: https://whc.unesco.org/en/list/1114/ ; https://www.cambridge.org/core/journals/early-china/article/recently-excavated-inscriptions-and-manuscripts-20082018/59B81CF1C7A38EC1765E300AE2BA4663).

### 6. The Longjiang Treasure-Ship Fitting Quay (`龍江寶船裝泊碼頭`)
- **City:** Ming Nanjing (`1430 CE`, extending `the landing by the gate` / `the landing on the south bank` down the Qinhuai toward the Yangtze)
- **What it is:** A wintry, bustling timber slipway and provisioning wharf where supply barges and the stern of Zheng He's 7th treasure fleet load export porcelain, silk bales, fresh water casks, and magnetic water-compass boxes during **Laba (`臘八`, ~22–23 December 1430, Julian)** ahead of the **19 January 1431 (Julian)** embarkation.
- **Which story needs it:** Ming Main Story (*The Hundred-and-Fortieth Lamp*) and the Qin → Ming coastal-rutter cross-city thread (`thread-map.md`).
- **What it looks like:** Massive cedar bollards white with December frost, smell of tung-oil caulking, Laba bean-porridge steam, and black pepper, stacks of blue-and-white export jars, red-lacquered signal lanterns, and sailors checking paper sea-charts beside towering wooden rudders and folded battened sails.
- **Rough size:** ~28 m × 14 m wharf edge + moored ship prow/deck backdrop.
- **What the player does there:** Meets navigator Chen Yin; compares coastal star-charts; spots the archaic Qin-linked reed-mark rutter among veteran pilots' notes; shares Laba porridge and loads rape-seed lamp oil before the 184-step Porcelain Pagoda climb.
- **Did it really exist, and where?** **Yes.** The Longjiang Shipyard (`龍江船廠`) and Longwan anchorage sat along the Qinhuai River / Yangtze edge west of Nanjing's city walls, where the treasure fleet was built, garrisoned (1422–1431), and embarked on 19 January 1431.
- **Source:** `read` (Nanjing shipyards, 7th voyage 1431–1433, magnetic compasses & paper charts: https://www.worldhistory.org/article/1334/the-seven-voyages-of-zheng-he/ ; https://exploration.marinersmuseum.org/subject/zheng-he/ ; https://en.wikipedia.org/wiki/Ming_treasure_voyages).

### 7. The Sogdian Mirror-Polisher's Alcove (`胡市磨鏡坊`)
- **City:** Tang Chang'an (`750 CE`, tucked inside `the West Market` near `the lamp tree of the West Market`)
- **What it is:** A lively open-fronted bronze-casting and speculum-polishing stall run by Pei Qing's mixed Tang–Sogdian family, cluttered with sandstone grinding wheels, dark-tin polishing abrasive (`玄錫`), white buffing cloths, steel gravers (`鋼鏨`), and clay moulds of grapevines and leaping lions.
- **Which story needs it:** Tang Main Story (*The Yellow Millet Mirror*) and the Han → Tang celestial-bronze cross-city thread (`thread-map.md`).
- **What it looks like:** Warm glowing charcoal brazier, hanging strings of newly cast high-tin bronze mirrors catching autumn market sunlight, felt workbench with steel gravers and `玄錫` polishing bowls, and a wooden sign painted in both Tang *kaishu* and Sogdian script.
- **Rough size:** ~6 m × 5 m stall-alcove.
- **What the player does there:** Arrives empty-handed right beside Pei Qing's unmarked mirror; polishes the mirror face with `玄錫` and white cloth; steadies the hard high-tin bronze while Pei Qing cuts her crescent mark with a **steel graver (`鋼鏨`)**; hears her father praise "old Luoyang celestial bronze" (linking directly to Han 130 CE).
- **Did it really exist, and where?** Generic historical shop type — Chang'an's historic **West Market (`西市`)** housed hundreds of Sogdian and Chinese metalworkers, jewelers, and bronze-mirror workshops in 750 CE.
- **Source:** `read` (High-tin bronze mirror alloy hardness, whiteness, and `玄錫` + white-cloth polishing: https://scholarworks.smith.edu/context/art_facpubs/article/1025/viewcontent/jameroriesoci.141.1.0093.pdf) + `usual` (Chang'an West Market guilds).

### 8. The Sunken Slag-Flue & Reed Cut (`鑄坊後坑與蘆葦水道`)
- **City:** Chunqiu Wu & Yue (`500 BCE`, connecting the rear of `the sword works` to the reeds below `the winch room over the water gate`)
- **What it is:** A narrow drainage ditch and smoke-vent tunnel behind the bronze-casting furnaces opening onto a reed-choked canal backwater hidden from the watch-house above.
- **Which story needs it:** Chunqiu Main Story (*The Second Pour*).
- **What it looks like:** Rain-slicked clay brick vents, piles of greenish-black furnace slag, wet mud footprints, and dense shoulder-high river reeds hiding Ye's narrow pole-skiff moored in black water.
- **Rough size:** ~18 m winding narrow path (2–3 m wide) to a 6 m × 6 m reed-cove.
- **What the player does there:** Helps Jiang clear the collapsing slag-flue after the storm-struck double-cast bronze pour, then poles Ye's skiff silently down the reed cut and jams the sword-hilt into the water-gate portcullis gear (while a visiting friend cranks the winch above), snapping off the bronze pommel-cap into the silt.
- **Did it really exist, and where?** Generic historical layout — Chunqiu Wu–Yue towns around Suzhou and Shaoxing combined walled water-gates (`水關`) with canal-edge casting workshops (`guess` grounded in `read` Wu–Yue metallurgy and Helü City water-town history).
- **Source:** `read` (Wu–Yue double-cast bronze sword craft: https://www.stdaily.com/web/English/2026-04/28/content_509439.html ; Helü City context: https://en.wikipedia.org/wiki/Wu_Zixu) + `guess` (specific tunnel layout).

### 9. The Rainbow Bridge Under-Arch Sounding Steps (`虹橋下測水石階`)
- **City:** Song Bianjing (`1100 CE`, directly beneath the pierless wooden arch of `the Rainbow Bridge` beside `the big boat`)
- **What it is:** Narrow, flood-lapped stone river steps hugging the Bian River embankment right where barges lower their masts beneath the **pierless** cantilevered wooden Rainbow Bridge — with three carved flood-depth steps whose third stone marks the dangerous Qingming surge.
- **Which story needs it:** Song Main Story (*The Arch Above the Current*, starring `ag/city-life`'s `song_meng_hu`, `song_wang_er`, `song_brother_fu`, and `song_zhou_sao`).
- **What it looks like:** Mossy flagstones lapped by fast spring brown current, thick hemp mooring bollards, Wang Er's charcoal-marked flat river stones stacked in a dry niche, floating red paper bowl-lanterns from Zhou Sao's stall, and the dramatic interlocking **pierless** cantilevered timber ribs of the Rainbow Bridge curving overhead.
- **Rough size:** ~14 m long × 2.5 m wide riverside stepped ledge.
- **What the player does there:** Checks the third flood-step waterline with Meng Hu and Wang Er, tosses wood chips to time current speed, launches a sounding skiff to drop the **bronze river plumb-bob (`測水銅錘`)** and locate the washed-down submerged weir-block beneath the pierless arch, and launches into the mast-pin rescue aboard `the big boat`.
- **Did it really exist, and where?** **Yes.** The famous pierless cantilevered wooden arch Rainbow Bridge (`虹橋`) spanned the Bian River at Bianjing (Kaifeng) and was painted from life by Zhang Zeduan in *Along the River During the Qingming Festival*.
- **Source:** `read` (Pierless cantilevered timber construction of the Song Rainbow Bridge: https://afe.easia.columbia.edu/songdynasty-module/cities-bridge.html ; *Qingming Shanghe Tu* Bian River scene: https://ealc.fas.harvard.edu/qingming-scroll).

---

## 2. Audit: Stories That Work With ONLY Existing Built Places

If the team ships **zero** of the nine new places above (or builds them incrementally), **every single main story and side story still works cleanly** using only places already built in `cities/*/places.js`, `cities/song/places.json`, and `experiments/town-1910/`:

| City | Main Story Works With Existing Places Only? | Side Stories Working With Existing Places Only? | Exact Existing Places Used |
|---|---|---|---|
| **Shang (1200 BCE)** | **Yes** *(run ash-pit burial at `the shed of the shells` / `the trees by the shrine`)* | **All 3 (1.1, 1.2, 1.3)** | `the hall of the oracle bones`, `the shed of the shells`, `the altar fire of the shrine`, `the great furnaces of the bronze casters`, `the casting pit`, `the shed of the mould makers`, `where the finished vessels stand`, `a weaver’s house`, `a bone carver’s house`, `a jade carver’s house`, `where things are bartered, inside the gate`, `the bridge over the Huan`, `the old elms by the west street`, `the millet fields`, `the house of a noble` |
| **Chunqiu (500 BCE)** | **Yes** *(run bellows & skiff escape from `the sword works` along `the canal bank` to `the winch room over the water gate`)* | **All 3 (2.1, 2.2, 2.3)** | `The master’s casting house`, `the sword works`, `the winch room over the water gate`, `the watch house over the gate`, `the fishers’ landing`, `the landing of the village`, `the landing of the war ship`, `The house of rice wine`, `The house of herbs and signs`, `the long kiln`, `The weaver’s house`, `the canal bank`, `the bridge over the canal`, `the market by the water gate` |
| **Qin (215 BCE)** | **Yes — 100% existing places!** | **All 3 (3.1, 3.2, 3.3)** | `the office of the clerks`, `the archive of the hall`, `the school for clerks`, `the pavilion of the measures`, `the guest room of the couriers`, `the courier office`, `the ferry office`, `the quay by the ferry office`, `the storehouse`, `the room of the physician`, `the mint`, `the armoury`, `the lacquer shop`, `a widow’s house`, `the wine house`, `where the city wall is being mended`, `the drill ground of the garrison` |
| **Han (130 CE)** | **Yes — 100% existing places!** | **All 3 (4.1, 4.2, 4.3)** | `the rooms of the astronomers`, `the weaving room of the Liang house`, `the Golden Market`, `the bridge over the Luo`, `the ferry pavilion`, `the landing`, `the willows by the river`, `the paper maker`, `the bookseller`, `the academy`, `the guest house`, `the iron office`, `the apothecary`, `the Flag Pavilion`, `the hall of Deyang`, `the melon beds` |
| **Six Dynasties (529 CE)** | **Yes** *(stage the ransom assembly in `the court of the temple` and `before the Buddha hall`; add iron-coin cart props)* | **All 3 (5.1, 5.2, 5.3)** *(hang mural prop on `the walk of the monks`)* | `the room where the sutras are written`, `the Buddha hall`, `the court of the temple`, `the abbot’s cell`, `the walk of the monks`, `the painter’s house`, `the house of reckoning`, `the river office`, `the granary on posts`, `the boatwright’s shed`, `the fisherman’s hut`, `the court before the hall of pure talk`, `the winding stream`, `the pavilion on the pond`, `the clog maker’s house`, `the calligrapher’s studio`, `the shop of books and brushes`, `the Vermilion Bird Gate`, `the ferry pavilion` |
| **Tang (750 CE)** | **Yes — 100% existing places!** *(polish & engrave mirror at `the West Market` / `a musician’s home`)* | **All 3 (6.1, 6.2, 6.3)** | `the West Market`, `the lamp tree of the West Market`, `a musician’s home`, `a house that takes in travellers`, `the wine house`, `the wine house, upstairs`, `the Great Goose Pagoda`, `high up in the pagoda`, `the lotus pond`, `the pavilion by the pond`, `the temple garden`, `the peach trees by the pond`, `the gallery of the temple`, `the silk shop`, `the three-colour pottery shop`, `the fruit and cake shop`, `the three-arched bridge`, `the town gate` |
| **Song (1100 CE)** | **Yes — 100% existing places!** *(sound current from `the big boat` / `the quay`, climb `the pagoda` with `song_brother_fu`, rescue on `the Rainbow Bridge`)* | **All 3 (7.1, 7.2, 7.3)** | `the Rainbow Bridge`, `the big boat`, `the quay`, `the pagoda`, `the smithy`, `the night market`, `Fan Lou`, `the Lotus playhouse`, `the book printer`, `the Sun wine house`, `the pie shop`, `the thatched tea stall`, `the grain stall by the river`, `the hall over the gate`, `the river gate`, `the scholar’s study`, `the temple court`, `the medicine shop` |
| **Ming (1430 CE)** | **Yes — 100% existing places!** *(meet Chen Yin at `the landing by the gate` & `the landing on the south bank`; press wet tile at `the potter’s corner`)* | **All 3 (8.1, 8.2, 8.3)** | `the Porcelain Pagoda`, `the last work on the pagoda`, `the temple court`, `the stone bridge over the Qinhuai`, `the landing by the gate`, `the landing on the south bank`, `the porcelain shop`, `the spice shop`, `the lantern shop`, `the potter’s corner`, `the bookshop`, `the hall of Confucius`, `the Great Hall`, `the north study rooms`, `the south study rooms`, `the inn by the bridge`, `the silver shop`, `the smith’s place by the east gate`, `the tea house, upstairs`, `the garden hall`, `the market by the arch` |
| **1910 Town** | **Yes with `town-1910` quarters + `late-places.js` shops & `harbour`/`market` fair props** *(New Places #1–#3 give hero interiors & wharf stalls)* | **All 3 (9.1, 9.2, 9.3)** | `canal-street`, `harbour`, `market`, `temple-quarter`, `courthouse`, `exam-ground`, `old-town`, `gate-tower`, `manor-approach` (plus `late-places.js` `tea`, `herbs`, `books`, `print`, `smith`) |

**Bottom line:** Every single one of the **8 main stories** and **27 side stories** can be prototyped immediately on **existing built places**, while adding New Places #1–#4 (the 1910 Tea House & Loft, the 1910 Travelling Curio-Boat Fair Wharf, the 1910 Guanyin Side-Altar Room, and the 529 CE Tongtai Ransom Dais/Mural Wall) delivers the highest atmospheric payoff for the least geometry work.
