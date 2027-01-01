# City Life & Side Stories (`experiments/world-data/city-life/`)

Everyday society, named townspeople, 24-hour schedules across five day types, unscripted street moments, and era-specific side stories for all nine simulated Chinese cities (`shang`, `chunqiu`, `qin`, `han`, `six`, `tang`, `song`, `ming`, `late`).

## Contents & Validation

- `society.md` — one page of daily life, power, food, fears, customs, five era-unique things, and five mistakes to avoid for each of the 9 eras.
- `people.json` — 108 interconnected townspeople (12 per era, aligned with main-story characters where they fit).
- `days.json` — 540 gap-free 24-hour schedules (ordinary, market/rest, feast, rainy, and trouble days for every person) with matched meetings and era-accurate curfews and meal times.
- `moments.json` — 90 unscripted street scenes (10 per era) in English and Chinese.
- `side-stories.md` — 45 era-specific side stories (5 per era), each separating physical in-era rewards (which stay in their era) from cross-era knowledge (which travels with the player).
- `web.md` — inside-city relationships and cross-century threads linking families, crafts, laws, songs, objects, and places.
- `new-places.md` & `missing.json` — proposed new places and temporary workarounds where existing city maps lacked a room or action.

Validate everything from the repository root:

```bash
node experiments/world-data/city-life/check.js --strict-all
```

## Three Best Side Stories of Each Era

### Shang, Great City Shang (`shang`, 1200 BCE)
1. **The Spindle Among the Bronzes (鼎旁紡輪, `shang-01`):** Help a veteran weaver who once mended tunics on Lady Fu Hao's western campaign earn a quiet place for her plain clay spindle beside royal bronze mirrors before the tomb is sealed.
2. **The Fox in the Mould-Pit (鑄坑狐蹤, `shang-03`):** Track the "ghost" cracking wet bronze moulds at dawn to a vixen and three cubs curled inside a warm furnace flue, and coax them out safely before the royal pour.
3. **The Feather Dancer's Debt of Bone (羽舞祈雨, `shang-05`):** Unite bone carvers, weavers, and a jade worker to buy a captured Qiang flute-carver out of royal sacrifice using three hundred ox-bone hairpins, cowrie strings, and a carved jade cicada.

### Chunqiu, Wu and Yue (`chunqiu`, 500 BCE)
1. **White Hair at the Water Gate (水關白髮客, `chunqiu-01`):** Bridge an exile-born Chu ferryman and a stiff Wu water-gate inspector over cellar sweet Chu wine as rumours of Wu Zixu's grey-haired flight stir both shores.
2. **The Third Bell on the High Terrace (高臺調鐘, `chunqiu-04`):** Help a master chime-bell player and Wu's best bronze smiths file the inner lip of a flat ritual bell so its double-strike resonance sounds true before a Yue envoy arrives.
3. **The Camphor Keel at Dawn (新舟試水, `chunqiu-05`):** Steer a proud Wu shipwright to accept kiln embers from a Yue potter and a stern-plank warning from a visiting Yue oarsman so his new war-boat survives its launch.

### A City of the First Emperor (`qin`, 215 BCE)
1. **Felt Soles for the North Wall (塞外寒衣, `qin-02`):** Help a newlywed woman stitch thick three-layer winter soles and persuade a gruff garrison quartermaster whose own son marched north to slip them into Meng Tian's supply wagons.
2. **The Hollow Measure (空斗藏詩, `qin-03`):** Decide the fate of a former Chu scribe who hid banned southern verses inside a lacquer grain *dou* whose inner volume still passes the Qin bronze auditor's exact standard.
3. **The Girth of the Plough Ox (課牛量腰, `qin-04`):** Cite the Shuihudi rain-delay statute and a herbal paste to save a south-road farmer's state plough ox from losing girth before the autumn *Niuyang ke* cattle audit.

### Han, Luoyang (`han`, 130 CE)
1. **The Rain-Dissolved Memorial (雨化紙箋, `han-02`):** Clear a Cai Lun-method paper-maker accused of selling shoddy sheets by finding the poor *Taixue* student who stretched his last ink-cake with sour rice vinegar.
2. **The Missing Bronze Tooth (失落的銅齒, `han-03`):** Win back a missing gear blank from a market cup-juggler in a fair contest and cast its twin at the Iron Office so Zhang Heng's water-driven armillary sphere turns again.
3. **Five-Day Rest at the Melon Beds (休沐瓜棚, `han-04`):** Use a surviving Qin-era *Shijing* bamboo slip and chilled sweet melons on the five-day `休沐` rest day to end a decade-old family feud over wood vs. paper.

### Six Dynasties, Jiankang (`six`, autumn 529 CE)
1. **Four Dragons and a Leaky Roof (未點之睛, `six-01`):** Patch a leaking temple corridor before autumn rain ruins Zhang Sengyou's wall dragons, while deciding whether an apprentice dares paint the fourth dragon's pupil.
2. **The Ghostwriter of Pure Talk (清談代筆, `six-03`):** Untangle a high-society farce after a hinged-clog craftsman's slip of paper exposes that rival Wang and Xie aristocrats hire the same poor calligrapher to write their witty replies.
3. **The Dough Ox on the Ancestral Altar (麵牲祭禮, `six-04`):** Help a noodle-kitchen cook and a silk weaver honour Emperor Wu's bloodless-altar edict by shaping an honourable steamed-flour ox while quietly sparing a grieving household's dignity.

### Tang, Chang'an (`tang`, 750 CE)
1. **The Whitewashed Wall Poem (白牆殘句, `tang-01`):** Copy down a fading tavern wall-verse attributed to Li Bai before a landlord's lime brush erases it, while deciding whether to hand the scroll to a collector or departing frontier troops.
2. **The Ant-Hill Governor (南柯醉客, `tang-02`):** Team up with a Samarkand wine-keeper and a pagoda monk to cure a loudly boasting cashiered cavalry officer with a gentle peach-tree ant-hill prank.
3. **Three Nights Without the Drum (三夜放燈, `tang-05`):** Follow a silk-sizing clue through Chang'an's curfew-free Upper Yuan lantern crowds to unite a deaf lantern-maker and a widowed gauze-weaver after seven years of anonymous riddles.

### Song, Bianjing (`song`, 1100 CE)
1. **The Clay Characters of Dream Brook (泥字暗報, `song-02`):** Trace a hairline nick on a single baked-clay movable type character across Bianjing to clear a book printer and uncover who secretly printed an accusation during the 1100 succession crisis.
2. **The Fan Across the Face (遮面一揖, `song-03`):** Confront a nervous Ministry official who hides behind his round silk fan whenever he meets a banished friend's daughter — only to learn he risked his post to hide her father's confiscated poems.
3. **The Ox Without a Tongue (割舌辨牛, `song-04`):** Help a retired clerk who served under Bao Zheng spring Lord Bao's fake-slaughter trap to catch a landlord who maimed a neighbour's plough ox under Song penal law.

### Ming, Nanjing (`ming`, 1430–1431 CE)
1. **The Twin's Ink-Box (雙生硯匣, `ming-03`):** Help a sharp-brushed twin sister who covered for her feverish brother's essay draft without ruining him — and watch a retired examiner hire her openly to tutor his granddaughters.
2. **The Cinnamon Jar for the Seventh Fleet (下洋桂香, `ming-04`):** Work with a retired third-voyage galley cook and a porcelain dealer to seal Nanjing pickles and loose-leaf tea for a supply junk sailing three days after the Lantern Festival to join Zheng He's seventh fleet at Changle in Fujian.
3. **Walking the Three Bridges (走百病過三橋, `ming-05`):** Heal a twelve-year Qinhuai ferry and indigo-barge feud over white alum so two young people can walk the Lantern-night Three Bridges together before the supply boat departs.

### Late Qing, Canal Town (`late`, 1910 CE)
1. **The Grass in the Exam Stalls (空貢院的草, `late-02`):** Follow an elderly classical tutor through empty exam booths five years after the 1905 abolition, and help his former student turn the stone archway into a public library gate.
2. **The Broom-Star Over the Canal (彗星留影, `late-03`):** Pair a Shanghai-trained glass-plate photographer with a steady watchtower policeman to dispel the May 1910 Halley's Comet gas-panic along the canal.
3. **The Last Steamer Before the Run (橡皮風潮, `late-04`):** Coordinate a rice merchant, Old Storyteller Zhou's *pingtan* pupil, and a fleet-footed rickshaw puller to break a false Shanghai rubber-share bank-run rumour before dusk.

## What We Were Unsure About

- **Exact dates & local city scale (`usual` / `guess`):**
  - *Chunqiu (`chunqiu`, 500 BCE):* King Helü ruled Wu (514–496 BCE) and Wu Zixu was already in Wu, whereas King Goujian's reign in Yue (496–465 BCE) and his famous bile-tasting vow lie four years ahead. We grounded `chunqiu-02` in southern marshland bitter-gall medicine rather than anachronistic Goujian folklore, and kept the Dragon Boat origins rooted in Wu–Yue river-boat rites (160 years before Qu Yuan).
  - *Six Dynasties (`six`, autumn 529 CE):* Set in Jiankang right after Emperor Wu of Liang's third self-ransoming at Tongtai Temple and during the widespread circulation of heavy Liang iron cash (introduced in 523 CE); exact day-to-day exchange rates between iron cash, bolts of silk, and Yue celadon are educated estimates (`guess`).
  - *Ming (`ming`, early 1431 CE):* Zheng He's seventh fleet left Nanjing on 19 January 1431 and wintered/waited for monsoon winds at Changle (Fujian) until late 1431/early 1432; using a post-Lantern-Festival supply junk sailing south to catch up at Changle keeps both the Lantern Festival (`ming-05`) and the seventh-voyage departure (`ming-04`) historically consistent.
  - *Shang (`shang`, 1200 BCE):* Everyday non-royal artisan family names, spoken idioms, and the exact mechanics of private ransom barter in ox-bone pins and cowrie strings are reconstructions (`guess`) built around attested Yinxu workshops (bone, bronze, jade, pottery) and Lady Fu Hao's tomb inventory.
- **Place stand-ins (`missing.json` & `new-places.md`):** Where a city map lacked a specific historic room (such as Kaifeng Prefectural Yamen in `song`, a dedicated Yue celadon ware-shed in `six`, an Imperial Academy courtyard in `han`, or a Qin weights-and-measures registry), schedules use the nearest existing place and record the gap in `missing.json` and `new-places.md`.
- **Critic fixes already applied:** Replaced folding fans, Shaoxing wine, and Yuan opera terminology in `song`; replaced Tang silver coins with Kaiyuan copper cash and silk bolts; removed horseshoes and royal seals in `shang`; aligned `ming` Lantern Festival dates with Zheng He's Changle anchorage; de-duplicated overlapping names (`Que Bin`, `Xu Fu`, `Xu Amei`) against `docs/time-story/story.md`; and tied `late`'s *pingtan* storyteller directly to `Old Storyteller Zhou`.
