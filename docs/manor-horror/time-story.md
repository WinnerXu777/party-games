# Main Story Brainstorm: Nine Cities Across Time 九朝行

*Proposal by Antigravity on branch `ag/time-story` (31 December 2026). Ideas for Caleb and Winner to pick from, cut, or remix — nothing here is decided yet.*

---

## 1. The Game in One Breath

**An open world in 1910 Jiangnan that quietly opens onto eight older Chinese cities — Shang (1200 BCE), Chunqiu Wu-Yue (500 BCE), Qin (215 BCE), Han Luoyang (130), Six Dynasties Jiankang (450), Tang (750), Song Bianjing (1100), and Ming Nanjing (1430).**

- **True Zelda freedom:** You arrive in the 1910 canal town with no forced quest markers. You can live in 1910 forever — take a job, open a stall, drink morning tea, listen to *pingtan*, visit a friend's world — or wander straight into Midnight Manor on your very first night.
- **Any order, no sci-fi time machine:** Eight everyday, weathered objects scattered across the 1910 quarters each hold an unfinished human promise from their own dynasty. Performing one tactile, era-true act wakes the doorway back to that city.
- **One unified world:** The main story ties together **living daily life** (`living-world.md`), **all nine built cities and their real places, jobs, curfews, festivals, and animals** (`eras.js`, `life.js`, `cities/*/places.js`, `animals/README.md`), **Midnight Manor's mystery and its eight stories** (`setting.md`, `one-long-night.md`, `antigravity-stories.md`), and **friends visiting each other's owned worlds**.

---

## 2. Primary Pitch: *The Unpaid Ledger* (九朝簿 · 无名客)

### The Core Premise (Three Sentences)

> 1. Across three thousand years, eight ordinary people in eight Chinese cities each left **one promise half-kept**, sealed inside an everyday object that survived down to 1910.
> 2. On the night of the midnight opera in **Midnight Manor (子夜深宅)**, a quiet collector — the **Seventh Guest** — brought all eight objects together to close the town's three-thousand-year account before the old world ended, and vanished at midnight before the last line could be written.
> 3. Now midnight inside the Manor will not pass, the six suspects trade blame in an endless loop so no single name sticks, and the eight objects have scattered across the 1910 town — each one an open threshold back to the living city where its promise broke.

### Why This Solves Every Existing Lore Thread at Once

1. **Explains why Midnight Manor's killer keeps changing (`setting.md`):**
   - `setting.md` asks for an explanation of why the board game and *One Too Many* draw a new culprit, weapon, and room every night — without ever naming one fixed killer.
   - Here, **no single suspect is named as the killer**. Because the Seventh Guest's own name was never written down, the Guest Book (`名册`) is permanently **one person off balance**. Every midnight, the Manor re-deals the six living names (Lady Hongxiu, Shopkeeper Jin, Secretary Bai, Doctor Qingzhu, Captain Lan, Scholar Zishan) and the six objects across its rooms, trying and failing to balance an account whose seventh entry is blank.
2. **Matches the 8 Older Cities 1-to-1 with the 8 Manor Stories (`antigravity-stories.md`):**
   - Our game has **8 older cities** and **8 manor stories** (`mask`, `mirror`, `seal`, `letter`, `flute`, `comb`, `fan`, `shoe`).
   - Each older city holds the **bright, living human origin** of one dark echo inside Midnight Manor — turning the horror stories from isolated scares into fragments of a 3,100-year human memory.
3. **Keeps Daytime Cities Warm and Alive, Not Horror Zones:**
   - Stepping into Shang, Tang, or Song is **wonder, craft, food, festivals, and ordinary human drama** — never fighting monsters in dark dungeons. Quiet uncanny dread belongs to Midnight Manor and the edges of 1910 night; daylight across all nine cities belongs to living markets, boats, kilns, and tea houses.
4. **Gives the 1910 World a "Hyrule Castle" and a "Temple of Time":**
   - **Midnight Manor (`子夜深宅`) = Hyrule Castle.** Visible inside the 1910 walls from minute one. You can walk in on Night 1 (playing *One Too Many* solo or with friends) or wait until you have settled all eight eras.
   - **Temple of the City God (`城隍庙`) = The Quiet Compass.** Not a portal to one era, and never mandatory. Inside the Hall of Ten Judges sits the town's wooden tally-board (`城隍簿`): if a player wants a gentle nudge without Ubisoft map icons, the keeper reads a short riddle for whichever of the eight tallies remain blank.

---

## 3. How Time Travel Works (Tactile, Grounded, No Economy-Breaking)

### Threshold Objects (`渡时物`), Never Sci-Fi Portals

Each of the eight gateways is a real object resting in a natural corner of a **different 1910 quarter**. None of them teleport you on a casual click; each asks for **one small, period-grounded act** using everyday living-world verbs.

*(Per the owner's guidance, neither example — "1910 temple -> ~500 AD" nor "mirror bought in a 1910 shop -> Tang" — is reused.)*

### What Travels Across Time — and What Stays Behind

To protect both historical accuracy (`animals/README.md`, `eras.js`) and the living-world economy (`living-world.md`):

- **Modern 1910 gear and coins stay in your 1910 lodging chest.** You cannot take a rickshaw to Shang or spend 1910 silver dollars in Qin. Each era uses its own currency (`coins: false` barter in Shang; bronze cash in Qin/Han/Tang/Song; silver and cash in Ming).
- **What travels with you:**
  1. **Your Threshold Object** (your quiet anchor home — use it at any time at a quiet threshold, dock, or inn room to return to 1910).
  2. **Your Chronicle / Memory** (recipes, craft techniques, melodies, passwords, and character ink-marks).
  3. **One small pocket pouch of era-neutral keepsakes** (seeds, inksticks, silk thread, spice packets, rubbings, dried herbs) — small enough never to crash a local market, rich enough to spark cross-era trade and side stories!
- **Your clothes adapt automatically on crossing** (swapping into a humble traveller's outfit from that era's wardrobe in `experiments/people`), so townspeople treat you as an out-of-town drifter rather than a space alien — though your accent and questions still make them curious.

### Leaving a Trace

- **Going back to 1910 is always safe and quick.** You never get trapped in an older era.
- **Unfinished eras pause cleanly** when you return to 1910 (or advance gently on the same 3-day catch-up rule as `living-world.md`), so you can dip into Song for twenty minutes, return to 1910 to tend your stall, and go back to Song later.

---

## 4. The Eight Eras: Entryways, Stories, Living-World Gameplay & Ties

Every era below can be played in **any order**, solved through **at least two playstyles** (work/trade/craft vs. social/festival/observation), uses **only real places from `cities/*/places.js`**, obeys **every animal and curfew rule in `eras.js` and `animals/README.md`**, and ties into **one Midnight Manor story** and **one 1910 ripple**.

### Quick Map of the Nine Cities

| Era & City | 1910 Quarter & Threshold Object | Awakening Act | Central Human Thread | Manor Story Echo | Blank Stone Character |
| --- | --- | --- | --- | --- | --- |
| **1. Shang (1200 BCE)** Great City Shang | **Medicine Shop** (`market` / `old-town`) — Carved "dragon bone" (`刻字龙骨`) | Save it from the pestle; warm it over a brazier until it cracks | *The Uncarved Answer*: hidden omen & cracked bronze cauldron mould | **`mask`** (ritual ancestor dance) | **问** (*Ask*) |
| **2. Chunqiu (500 BCE)** Wu & Yue river town | **Harbour Quay** (`harbour`) — Silt-green bronze disc-shard (`青铜砥片`) | Polish verdigris on wet quay sandstone until water reflects your face | *The Two-Bank Reflection*: sword-alloy signal mirror across rival banks | **`mirror`** (glass & dark water) | **照** (*Reflect*) |
| **3. Qin (215 BCE)** City of the First Emperor | **Courthouse** (`courthouse`) — Seal-script bronze weight (`半两权`) | Stamp vermilion paste from its base onto a wooden tally slip | *The Unreturned Pass*: rigged granary measure & five-household convict debt | **`seal`** (red stamp & stopped hour) | **平** (*Balance*) |
| **4. Han (130)** Luoyang | **Exam Ground** (`exam-ground`, shut since 1905) — Rag-hemp draft (`麻纸残笺`) | Grind pine-soot ink in an empty cell and complete the star-line | *The Tremor Before Dawn*: intercepted paper warning from the astronomers | **`letter`** (unsent warning) | **传** (*Pass on*) |
| **5. Six Dynasties (450)** Jiankang | **Back Lanes** (`back-lanes`) — Mud-buried celadon ear-cup (`青瓷羽觞`) | Rinse at the shared well, pour tea, float it down the stone channel | *The Unfinished Move*: parted scholars, half-played Go board & broken duet | **`flute`** (cave Go board & chimes) | **续** (*Continue*) |
| **6. Tang (750)** Chang'an | **Photo Shop** (`market` / `old-town`) — Fogged glass negative (`暗房玻璃片`) | Dip in the darkroom tray under red light until lantern trees emerge | *The Comb Before the Storm*: missed Lantern Festival tryst in West Market | **`comb`** (boxwood comb & longing) | **念** (*Remember*) |
| **7. Song (1100)** Bianjing | **Tea House / Bookshop** (`canal-street` / `market`) — Inlaid waking-block (`残本醒木`) | Ink its carved underside after dusk and rap three crisp strokes | *The Last Page of the Prompt-Book*: missing finale at the Lotus playhouse | **`fan`** (storyteller's dark lamps) | **说** (*Tell*) |
| **8. Ming (1430)** Nanjing | **East-Gate Graveyard** (`graveyard`) — Glazed pagoda brick (`琉璃残砖`) | Wash grave-mud off the emerald glaze and set a lit paper lantern on it | *The Missing Tile & the Lost Shoe*: child lost on Qinhuai bridge during Lanterns | **`shoe`** (lost embroidered shoe) | **归** (*Return*) |
| **9. Late Qing (1910)** Jiangnan Town | **City God Temple** (compass) & **Midnight Manor** (heart / climax) | Walk freely, work, trade, or step through the Manor gate at night | *The Seventh Guest's Account*: why midnight repeats & how dawn breaks | **All 8 stories** + *One Too Many* | **问照平传，续念说归** |

---

### Era-by-Era Details

#### 1. Shang — Great City Shang (1200 BCE · 商)

- **1910 Discovery:** In the **1910 Medicine Shop**, boxes of "dragon bones" (`龙骨`) are ground into fever powder — historically true to 1899–1910, the exact decade Shang oracle bones were recognized in apothecary drawers! One bone bears neat archaic strokes instead of random cracks. Saving it from the mortar and holding it over a brazier wakes the crack (`heat_bone`) and drops you outside `the shed of the shells`.
- **Living City Texture:** No coinage (`coins: false`) — all trade is barter on `a mat with furs`, `a mat with grain`, and `a mat with pots`. Two-horse bronze `chariot`s roll out `the city gate` with hunting `dog`s (`royal_hunt`); yoked yellow `ox`en haul ore in `oxcart`s (no donkeys, no camels, no riding, no water buffalo); feathered `dancer`s perform `rain_dance` (`舞雨`) at `the altar fire of the shrine`.
- **The Story (*The Uncarved Answer*):** Apprentice carver **Fu Qing (婦青)** at `a bone carver's house` hid a bad crack from the ten-day divination (`crack_making` `貞旬`) fearing it doomed her brother marching out from `the place of the chariots`. Rumour of an unrecorded omen halts work at `the casting pit`, where casters blame angry ancestors for cracked cauldron moulds (`pour` `鑄鼎`).
- **Ways to Solve:**
  - *Craft & Work:* Haul ore with an `oxcart` or work at `the shed of the mould makers` and `the great furnaces of the bronze casters` to discover the real flaw — damp clay dug too close to `the bank of the Huan` — and fetch dry upland clay.
  - *Ritual & Trust:* Attend `crack_making` (07:00–09:00) or `rain_dance` at `the hall of the oracle bones`, earn Fu Qing's trust through barter/chores, and bring the hidden shell before `the back hall of the ancestors` for an honest reading.
- **Climax:** Stand beside `the casting pit` during `pour` (`鑄鼎`) as bronze fills the sound mould and drums welcome the scout chariot back across `the bridge over the Huan`.
- **Ties:** Origin of Midnight Manor's **`mask`** (ritual dancers answering the three drum strokes). Reveals **「问」** on the Blank Stone. In 1910, the apothecary sets carved bones aside for a tea-house scholar, opening a 1910 side story.

#### 2. Chunqiu — A River Town of Wu and Yue (500 BCE · 春秋 · 吳越)

- **1910 Discovery:** Working a load or chatting with boatmen at the **1910 Harbour**, you uncover a silt-caked disc of tin-rich bronze dragged up from beneath the landing pilings. Polishing the green crust on a wet quay whetstone until your face clears in the metal turns the harbour basin into timber pilings and marsh reeds at `the landing of the war ship`.
- **Living City Texture:** Stilt boardwalks (`the boardwalk of the village`), canal bridges (`the bridge of logs`), flooded rice paddies (`the rice fields in the west`) with rare `water buffalo` and flocks of `duck`s and `goose`s (no donkeys, camels, or horseback riding). Chime bells ring from `the crown of the high terrace` (`bells` `鐘鳴`), blades are tested at `the sword works` (`sword_test` `試劍`), and crews race on `boat_race` (`競舟`).
- **The Story (*The Two-Bank Reflection*):** Swordsmith **Ou Ning (歐寧)** at `the sword works` (`The master's casting house`) cast a polished bronze signal-disc from the leftover alloy of a royal war-blade (`镜剑同炉`) to flash a warning to his kin on `the village road on the south bank` before a border raid — but guards in `the winch room over the water gate` locked the crossings and impounded the ferries.
- **Ways to Solve:**
  - *Craft & Work:* Work bellows and whetstone (`polish_blade`) at `the sword works` or plane hull planks at `the new boat` in `the yard of the boat builders` to earn free passage over the canal.
  - *Music & Festival:* Assist the `bell_player`s at `the hall on the terrace` during `bells`, or slip across during the crowds of `boat_race` (`競舟`) / `year_end_zha` (`蜡`).
- **Climax:** At dusk by `the willows by the river`, catch the last sunlight off the bronze disc so the south bank flashes back — turning a midnight raid into an open barter of rice wine (`the house of rice wine`) and salt.
- **Ties:** Origin of Midnight Manor's **`mirror`** (a reflection leaping from black river water to bronze glass). Reveals **「照」** on the Blank Stone. In 1910, rival east-bank and west-bank boatmen agree on a shared ferry landing at the Harbour.

#### 3. Qin — A City of the First Emperor (215 BCE · 秦)

- **1910 Discovery:** On a dusty shelf of the **1910 Courthouse (`县衙`)**, a squat bronze weight stamped in seal script (`平斗甬`) holds down an unpaid tax register. Pressing its red-inked base onto a wooden tally cracks the air with a watchman's clapper — placing you straight before `the pavilion of the measures` on `the highway` of 215 BCE Qin.
- **Living City Texture:** Strict law and strict curfew (`19:00–05:30`). Four-horse `chariot4`s with umbrellas and cavalry riders on stuffed `pad`s (no stirrups!) patrol `the city gate`; yellow `ox`en pull heavy `oxcart`s; couriers change horses daily (`courier` `傳`) at `the courier office`; clerks read labour rolls at dawn (`corvee` `徭`); `convict`s haul stone (`haul_stone`) at `where the city wall is being mended`.
- **The Story (*The Unreturned Pass*):** A conscientious clerk at `the office of the clerks` found that a tampered grain-measure at `the granary` shorted a farming family in `the millet fields in the east`, condemning their five-household group (`什伍`) to convict labour. He hid the true standard weight and drafted a correction in `the archive of the hall`, but collapsed before `measure_check` (`平斗甬`) and could not cross the curfew gate.
- **Ways to Solve:**
  - *Law & Scholarship:* Study slips at `the school for clerks`, earn a valid wooden pass (`check_pass`), and audit the tallies inside `the archive of the hall` and `the tax office`.
  - *Labour & Courier:* Work alongside `convict`s at the wall or haul supply carts between `the mint`, `the courier office`, and `the granary` to catch the tampered wooden bushel in action.
- **Climax:** Present the true bronze weight publicly at `the pavilion of the measures` during `measure_check` (or at dawn's `corvee` roll-call before `the steps of the great hall`), cancelling the false sentence so the farmer's son walks home across `the bridge`.
- **Ties:** Origin of Midnight Manor's **`seal`** (a red-stamped order and an unforgiving watch-clock). Reveals **「平」** on the Blank Stone. In 1910, honest standard weights are hung outside the market grain shop, settling a lingering Back Lanes rent dispute.

#### 4. Han — Luoyang (130 CE · 漢 · 洛陽)

- **1910 Discovery:** Inside the deserted **1910 Exam Ground (`考棚`)** — silent since imperial examinations ended in 1905 — a loose brick in the paper store conceals a brittle sheet of rough early hemp-rag paper marked with half a star chart and the opening line of a warning. Grinding ink in an empty exam cell and drawing the missing star-line wakes the buzz of `the street of the academy` in 130 CE Luoyang.
- **Living City Texture:** Scholars, markets, and early invention. Light one-horse `carriage`s with umbrellas glide down `the avenue`; riders sit on `pad`s (still no stirrups); `donkey`s in straw `baskets` clip toward `the Golden Market`; rare Silk Road `camel` trains enter `the Pingcheng gate`; the market drum booms at `07:00` on `the market tower`; `baixi` (`百戲` — jugglers, wrestlers, dancers) fills `the open ground of the market`.
- **The Story (*The Tremor Before Dawn*):** An apprentice at `the rooms of the astronomers` calculated a western tremor and flood surge threatening boats on the Luo River, and brushed an urgent warning on precious new paper from `the paper maker` to send to `the hall of Deyang` and `the ferry pavilion`. A grain broker upstairs in `the brokers' room in the market tower` intercepted the messenger to buy up cheap grain at `the granary` before word spread.
- **Ways to Solve:**
  - *Craft & Academy:* Work at `the paper maker` (`make_paper`) and `the bookseller` to copy fresh warning sheets and rally `student`s after `school` (`太學講經`) at `the academy`.
  - *Market & Rumour:* Drink and listen on `the balcony of the Flag Pavilion` (`旗亭`) or among the crowds of `baixi`, expose the broker's ledger, and race down to `the landing` by `the bridge over the Luo`.
- **Climax:** Beat the warning drum on `the market tower` (or fly the signal flag from `the Flag Pavilion`) so barges and south-bank families move clear before the river swells.
- **Ties:** Origin of Midnight Manor's **`letter`** (an unsent warning trying to save people who didn't hear it in time). Reveals **「传」** on the Blank Stone. In 1910, a local teacher reopens the abandoned Exam Ground paper store as a bright evening reading room.

#### 5. Six Dynasties — Jiankang (450 CE · 六朝 · 建康)

- **1910 Discovery:** *(Intentionally NOT in the 1910 temple.)* Beside the mossy shared well and stone water-channel of the **1910 Back Lanes (`陋巷`)**, you pry free a mud-packed grey-green celadon ear-cup (`青瓷羽觞`) beside a smooth black river pebble. Rinsing it at the well, pouring clear tea, and floating it along the rainwater channel (`float_cups`) dissolves the cramped alley into bamboo groves beside `the winding stream` in 450 CE Jiankang.
- **Living City Texture:** Southern poetry, refuge, and green-glazed craft. Aristocratic bowed-roof `oxcarriage`s pulled by sleek yellow `ox`en pass riders on stirruped `saddle` horses; farm children lead `water buffalo` through muddy rice paddies; `goose` and `duck` flocks crowd the riverbanks; monks chant at `the Pagoda of Bright Views` and copy texts in `the room where the sutras are written`; scholars trade wit during `pure_talk` (`清談`).
- **The Story (*The Unfinished Move*):** A northern refugee flutist in `the old scholar's cottage` and a southern painter at `the painter's house` vowed to preserve the names and songs of lost northern villages in a shared scroll and duet, playing one Go move (`board_game`) daily at `the pavilion on the pond`. A bitter `pure_talk` quarrel — retreating to `the alchemist's furnace` versus staying to teach refugee children at `the school` — broke their friendship mid-game and mid-melody.
- **Ways to Solve:**
  - *Art & Craft:* Grind mineral pigments at `the painter's house`, buy ink at `the shop of books and brushes`, or help monks bind refugee village rolls in `the room where the sutras are written`.
  - *Festival & Social:* Join `shangsi` (`祓禊`, floating wine cups on `the winding stream`) or `ghosts` (`中元`, temple bowls and river lights) to coax both friends back to `the pavilion on the pond`.
- **Climax:** Set the uniting stone on the Go board as flute and zither join over `the pond of the villa`, completing the remembered village scroll.
- **Ties:** Origin of Midnight Manor's **`flute`** (the unfinished cave Go board, bamboo flute, and answering stone chimes). Reveals **「续」** on the Blank Stone. In 1910, clearing the Back Lanes channel restores clean well-flow and brings back a forgotten local street melody.

#### 6. Tang — Chang'an (750 CE · 唐)

- **1910 Discovery:** *(Intentionally NOT a mirror bought in a shop.)* In the red-lit darkroom of the **1910 Photo Shop (`照相馆`)**, a cracked glass negative supposed to show the 1910 street is blank — until you help the photographer mix fresh bath salts and slip the plate into the water tray. Under the red lamp, a towering lantern tree, Bactrian camels, and a carved wooden comb sharpen on the glass; 300 booming drum beats sweep you into `the West Market` of 750 CE Chang'an.
- **Living City Texture:** Golden-age splendour five years before the An Lushan rebellion. Strict noon-to-dusk market (`12:00` 300 drums open it; `17:20` 300 gongs close it) and strict night curfew (`19:30–04:30`) — **lifted for three magical nights during `lanterns` (`上元`)**. Bactrian `camel` caravans (`caravan` `胡商入市`) enter `the West Market`; Sogdian `whirler`s spin at `the wine house` (`胡旋`); men and women ride stirruped `saddle` horses; blindfolded `donkey`s turn stone roller mills; `the three-colour pottery shop` and `the Great Goose Pagoda` anchor the skyline.
- **The Story (*The Comb Before the Storm*):** A Sogdian musician-dancer at `the wine house, upstairs` and a Tang silk-weaver's son (`a weaver's home`) promised to meet beneath `the lamp tree of the West Market` before his frontier posting and her caravan's departure west. A ward-curfew delay and a forged silk receipt at `the silk shop` tore them apart; she left her **carved boxwood comb** knotted with braided thread beside `the peach trees by the pond`, thinking he had broken faith.
- **Ways to Solve:**
  - *Trade & Market Race:* Help unload a `camel` caravan, trade vessels at `the three-colour pottery shop`, and clear the forged receipt between `the great hall` and `the silk shop` before the 300 closing gong strokes (`17:20`).
  - *Lanterns & Heights:* Climb `high up in the pagoda` (Great Goose Pagoda) to spot the departing caravan on `the west road`, and bring both lovers together during the curfew-free `lanterns` (`上元`) night (or `moon` `玩月` on `the three-arched bridge`).
- **Climax:** Return the boxwood comb and cleared receipt beneath the blazing `lamp tree of the West Market` as *huxuan* dancers spin through the curfew-free night.
- **Ties:** Origin of Midnight Manor's **`comb`** (a boxwood comb coiled with hair and a longing to be seen in the glass). Reveals **「念」** on the Blank Stone. In 1910, the Photo Shop's cracked glass plate prints a clear sepia portrait of two smiling travellers, drawing families for New Year portraits.

#### 7. Song — Bianjing / Kaifeng (1100 CE · 宋 · 汴京)

- **1910 Discovery:** At the **1910 Tea House** (or **Bookshop**), the afternoon *pingtan* storyteller laments that his 800-year-old Bianjing prompt-book breaks off right before the final page — and his worn jujube-wood waking-block (`醒木`) has a miniature carved woodblock inlaid on its base. After dusk, brushing ink over the base and rapping three crisp strokes explodes the quiet tea room into an ocean of glowing lanterns before `Fan Lou` (`樊樓`) in 1100 CE Bianjing.
- **Living City Texture:** **No curfew!** Markets and food stalls run past midnight (`04:30–25:00`), `the Lotus playhouse` (`瓦舍`) packs out every evening (`19:00–23:00`), monks strike iron plates at 04:00 (`報曉`), herds of black `pig`s are driven in to butchers at dusk (`驅豬入城`), `morning news sheet`s (`朝報`) are hawked on `the Rainbow Bridge` at 06:00, `tea_whisker`s whip frothy tea (`whisk_tea`), and `food_porter`s sprint trays from `Fan Lou` and `the Sun wine house`.
- **The Story (*The Last Page of the Prompt-Book*):** The beloved storyteller of `the Lotus playhouse` slipped a coded warning into `the morning news sheet` (`朝報`) exposing a rice-hoarding ring ahead of `the Golden Pool` (`金明池`) festival — then vanished to escape arrest, leaving his final woodblock uncarved at `the book printer` and his painted folding fan pawned at `the Sun wine house`. His young apprentice (`puppeteer` / `storyteller`) will lose the playhouse before the temple fair (`萬姓交易`) unless the last chapter is printed and told.
- **Ways to Solve:**
  - *Stall & Trade (uses `living-world.md` directly!):* Run a night stall (`night_seller`) in `the night market` or deliver orders (`food_porter`) between `Fan Lou`, `the pie shop`, and `the Lotus playhouse` to redeem the folding fan and pay `the book printer`'s ink bill.
  - *Night Investigation:* Buy dawn's `morning news sheet` on `the Rainbow Bridge`, follow tips from `the fortune teller's table` to find the hiding storyteller aboard `the big boat` at `the quay` (or `high up in the pagoda`), and print the final sheet (`print`).
- **Climax:** Under blazing lanterns in `the Lotus playhouse` (`washi`), the apprentice unfolds the redeemed fan and delivers the full ending to a roaring crowd!
- **Ties:** Origin of Midnight Manor's **`fan`** (the storyteller's folding fan whose unfinished tale dims the yard's lamps). Reveals **「说」** on the Blank Stone. In 1910, the Tea House storyteller finally performs the full ending, sparking a joyous one-night market revival.

#### 8. Ming — Nanjing (1430 CE · 明 · 南京)

- **1910 Discovery:** Outside the east gate in the **1910 Graveyard (`坟地`)**, a five-colour glazed porcelain brick (`琉璃残砖`) props open the keeper's hut beside the **Nameless Grave** — a real survivor of Nanjing's Porcelain Pagoda (destroyed in 1856). Washing the mud from its emerald-and-gold glaze and setting a lit paper lantern in its mortar groove fills the dark with 150 swaying bronze wind-bells, raising you `before the pagoda` in 1430 Ming Nanjing.
- **Living City Texture:** River-city bustle under the nine-tier glazed tower. Vast flocks of `duck`s and `goose`s crowd the Qinhuai; `water buffalo` plough wet paddies; `oxcart`s haul bricks to `the landing by the gate`; scholars await posted exam results (`exam` `放榜`) outside `the hall of Confucius` and `the north/south study rooms`; `the City God procession` (`城隍出巡`) parades past `the silver shop`, `the lantern shop`, and `the porcelain shop`; during the Yongle Ten-Day `lanterns` (`上元`), crowds cross `the stone bridge over the Qinhuai` to walk off illness (`走百病`).
- **The Story (*The Missing Tile & the Lost Shoe*):** Master kiln-glazer **Shen Bao (沈寶)** — ancestor of 1910 Midnight Manor's Shen household! — is finishing `the last work on the pagoda`. During the crush of the Ten-Day Lantern Festival on `the stone bridge over the Qinhuai`, his young daughter dropped one embroidered shoe and followed a street opera troupe (`opera` `社戲`) toward `the gallery of the garden` and `the hill of lake stones`, while an unscrupulous clerk at `the silver shop` froze the kiln-workers' wages, stalling the final firing.
- **Ways to Solve:**
  - *Search & Crowd:* Follow the shoe's trail past `the lantern shop`, `the tea house, upstairs`, `the pavilion in the pond`, and `the path by the cranes` during `opera` or `city_god` to bring the child safely back with her shoe.
  - *Craft & Silver:* Work at `the potter's corner` (`kiln`) or `the porcelain shop`, audit the wage tally at `the silver shop`, and haul the final five-colour brick to `the last work on the pagoda`.
- **Climax:** The final glazed brick clicks into the eaves as all nine tiers of `the Porcelain Pagoda` ignite over the Qinhuai River — and Shen Bao scratches a quiet family blessing on the spare brick that will travel 480 years to 1910!
- **Ties:** Origin of Midnight Manor's **`shoe`** (a lost child's embroidered shoe and quiet footsteps in the Shen family house). Reveals **「归」** on the Blank Stone. In 1910, white chrysanthemums bloom beside the Nameless Grave, and the keeper recalls the Seventh Guest's final words.

---

## 5. How the Climax & Endings Work (Open World, Never Forced)

Like *Breath of the Wild*, **Midnight Manor (`子夜深宅`)** is playable whenever you choose to walk through its gate at night, and your progress across the eight eras organically reshapes what happens inside:

| Progress when entering Midnight Manor at night | What Plays | Outcome & World State |
| --- | --- | --- |
| **0 eras settled (Night 1 rush)** | Full classic **`One Too Many` (多一个人)** horror night — solo or with 2–8 friends, full dread, Stand-In, gate choice. | **Ending 1 — *The Repeating Midnight*:** You survive (or stay), the Blank Stone stays unreadable, the six suspects still trade blame. Nothing is spoiled; you can leave and explore the 8 eras later. |
| **1–7 eras settled** | Classic horror night, **visibly transformed by what you solved**: each settled era calms its paired story/prop (e.g., Song settled -> the yard lamps hold steadier; Ming settled -> the child's rocking horse stills with a warm chime) and carves its character onto the Blank Stone. | **Ending 2 — *The Half-Lit Dawn*:** You read half of the Seventh Guest's ledger and step out into a brightening grey dawn, knowing which eras still call for you. |
| **All 8 eras settled (`问照平传，续念说归`)** | **The Dawn Vigil (黎明九响):** Solo or with visiting friends, you walk the Manor together lighting the eight answered keepsakes and stand before the completed Blank Stone in the Rockery Grotto. | **Ending 3 — *The Ninth Stroke*:** The stopped mahogany clock in the Grand Hall strikes **one** — past midnight. A quiet cloaked silhouette bows once by the moon gate and passes into the mist, leaving the town's Chronicle in your hands. Midnight Manor opens in sunlit daylight as a restored opera garden — **while ringing the midnight opera gong still lets you replay classic `One Too Many` horror nights anytime!** |
| **Never enter the Manor** | Pure living-world sandbox (`living-world.md`) across 1910 and whichever eras you enjoy. | **The Citizen's Life:** Your stall thrives, townspeople remember your name, festivals turn, friends drop by. The game respects your choice completely. |

---

## 6. Tying All Side Stories Together Into One Whole

To make every side quest feel woven into the same living tapestry rather than isolated fetch errands:

1. **The Six Suspects Have Warm Daytime Lives in 1910 (Never Naming a Killer!):**
   - Each of Midnight Manor's six suspects (`setting.md`) has a daytime presence and side story in the 1910 town — **Doctor Qingzhu** at the Medicine Shop, **Shopkeeper Jin** around the Canal Street pawnshop/silver trade, **Secretary Bai** in the Courthouse archive, **Captain Lan** escorting freight at the Harbour, **Scholar Zishan** mourning the closed Exam Ground, and **Lady Hongxiu** commissioning silk at the Dye House.
   - Helping them by day builds genuine fondness and reveals why each had a reason to be at the manor that night — making *One Too Many* far richer without ever fixing a single culprit!
2. **Three Long Threads Running Across All 3,100 Years:**
   - **The Craft Lineage (Clay & Bronze -> Glaze -> Paper -> Print):** Doing craft jobs/side errands across eras lets players physically watch Chinese craft evolve — Shang bronze & grey pottery -> Chunqiu bronze & long kilns -> Qin mint & lacquer -> Han paper -> Six Dynasties green ware -> Tang *sancai* -> Song woodblock printing & porcelain -> Ming glazed pagoda tiles -> 1910 everyday market ware. Learning a craft in an older era unlocks an authentic **heirloom recipe** for your 1910 stall!
   - **The River & Canal Lineage:** Boatmen, bridges, flood gauges, and river-lantern customs link the Huan (Shang), Wu-Yue canals (Chunqiu), Luo (Han), Qinhuai (Six Dynasties & Ming — **the exact same river, 980 years apart!**), Bian Canal (Song), and the 1910 Jiangnan canal. Small physical details planted in 450 CE Jiankang can echo in 1430 CE Ming Nanjing!
   - **The Shen (沈) Family Thread:** Using the real surname `沈` already present in `eras.js` (`six`, `song`, `ming`, `late`) and Midnight Manor (`Old Master Shen`), side stories quietly trace how an ordinary artisan family became the keepers of Midnight Manor.
3. **Organic Discovery Through Spoken Rumours, Not Map Icons:**
   - Townspeople already speak (`ag/world-lines`) and remember (`memory.js`). Rumours heard during `morning_tea`, `pingtan`, `newspaper` (1910) or `朝報` (Song) gently point toward Threshold Objects and side stories without cluttering the screen with markers.

---

## 7. Friends Visiting Each Other's Worlds (`living-world.md`)

Using the owned-world invite model already built in `living-world.md` (host owns a world, up to 8 invited friends keep their own character, purse, and job):

- **Shared Era Visits & Co-op Solutions:** Every era quest is **100% soloable**, yet richer with a friend — one flashes the bronze mirror from the north quay in Chunqiu while the other answers from the south bank; one runs the Bianjing night stall while the other tracks the storyteller on `the big boat`; up to 8 friends walk the Manor's Dawn Vigil or *One Too Many* together.
- **Different World Clocks = Festival Tourism:** Because each owner's world runs on its own calendar, your friend's Tang Chang'an might currently be celebrating curfew-free **Lantern Festival (`上元`)** while yours is in ordinary autumn — giving friends a wonderful reason to visit each other's cities!
- **Living Guest Book & Town Memory:** Every friend who visits your 1910 world has their character's name inked into Midnight Manor's **Guest Book (`名册`)**, and townspeople in your world remember their deeds (`memory.js`).
- **Stall Craft Exchange:** Friends who have solved different eras unlock different heirloom craft goods on their 1910 stalls; visiting lets you trade for their era-inspired wares and hear their townsfolk's rumours without skipping your own world's quests.

---

## 8. Two Alternative Main Story Frames (If Caleb / Winner Want a Different Tone)

In case the owner prefers less Midnight Manor centrality or an even cozier sandbox focus, here are two distinct alternative frames that use the exact same nine cities and organic Threshold Objects:

### Alternative B — *The Nine Water-Marks* (九朝水碑 · Pure Historical Adventure)
- **Hook:** In 1910, the town's lifeline canal is mysteriously silting dry, threatening the harbour, tea houses, and paddies. Beneath the central stone bridge stands a half-submerged water-gauge stele bearing flood-marks from eight dynasties. You travel to the eight older cities to recover **eight lost water-pacts / sluice secrets** (Shang rain-dance & Huan banks, Chunqiu water-gate winch, Qin granary canal, Han Luo ferry, Six Dynasties winding stream, Tang grain barges, Song Bian Canal & Rainbow Bridge, Ming Qinhuai bridges) to reopen the old underground springs in 1910.
- **Pros:** Sunny, Studio-Ghibli-like, deeply tied to geography and `animals/README.md` (north dry rivers vs. south wetland canals).
- **Cons:** Leaves Midnight Manor and its eight horror stories as a separate side-attraction rather than the climax of the whole world.

### Alternative C — *The Nine-Craft Guild* (九朝百工图 · Cozy Economy & Craft RPG)
- **Hook:** In 1910, cheap imported goods off the morning steam launch are driving the town's old craft guilds out of business. An elderly guild-keeper bequeaths you a shuttered workshop and **eight heirloom tools**. Travelling back to each tool's golden age, you apprentice under ordinary masters (`living-world.md` jobs!), master one signature craft per dynasty, and revive the 1910 town's guilds, markets, and festivals so the town enters the modern century with its soul intact.
- **Pros:** Tightest possible fit with `living-world.md` (jobs, wages, stalls, goods, commissions).
- **Cons:** Lighter on overarching mystery and dramatic climax — though **its craft-unlock loop fits straight inside Primary Pitch A!**

---

## 9. How to Prototype This Incrementally (Starting With What Already Works)

Because **Song Bianjing** (`round-eleven-cities` + `round-eleven-living-world`) and **1910 + Midnight Manor** are furthest along, the whole main story does **not** need all nine cities wired on Day 1:

1. **Vertical Slice (1910 + Song Bianjing + Manor):**
   - Put the inlaid waking-block (`残本醒木`) in the 1910 Tea House -> opens **Song Bianjing (1100)** -> play *The Last Page of the Prompt-Book* using the existing `living-world` stall/job/spoken-line loop -> return to 1910 to hear the finished *pingtan* ending and see **「说」** appear on Midnight Manor's Blank Stone!
   - This tests the entire cross-time loop (trigger -> wardrobe swap -> era economy -> quest completion -> 1910 ripple -> Manor change -> friend visit) with **one** older city!
2. **Data-Driven Expansion (7 Remaining Eras):**
   - Each remaining era adds only: 1 Threshold Object in 1910, 1 era-story state block (`3–4` milestones, multiple completion triggers), ~20–30 era-specific spoken lines, 1 Blank Stone character, and 1 1910 ripple flag.
3. **Minimal World-Save Footprint:**
   - Fits directly inside `living-world.md`'s existing world save (~a few kilobytes of JSON: `eras[id].stage`, `discoveredThresholds`, `blankStoneChars`, `guestBookVisitors`, `recipesUnlocked`).

---

## 10. Open Questions for Caleb & Winner

1. **Tone balance:** Does **Primary Pitch A** (*The Unpaid Ledger*, tying Midnight Manor and its 8 stories directly into the 8 older cities) feel like the right blend of warm daytime living-world + uncanny night mystery — or do you lean more toward **Alternative B** (pure water/canal adventure) or **Alternative C** (pure craft-guild revival)?
2. **Manor integration:** Should settling all 8 eras unlock a sunlit daytime Midnight Manor (with horror nights still replayable via the midnight gong), or should the Manor always remain nocturnal?
3. **Cross-time inventory:** Do you like the strict rule ("modern coins/gear stay in your 1910 chest; only your Threshold Object, craft recipes, and a small pouch of natural keepsakes cross time"), or should players be able to carry a few physical goods across eras to arbitrage?
4. **First playable slice:** Is **1910 Tea House <-> Song Bianjing (1100)** the right first story slice to build once `round-eleven-living-world` joins the 3D Song city?
5. **No-content-rule check confirmed:** No killer is ever named, no paper bride or ghost wedding appears anywhere, and neither of the owner's two feeling-examples is reused. Are there any other motifs or historical moments you especially want included or kept out?
