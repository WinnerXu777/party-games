# Script: Opening — The First Ten Minutes (`開篇十分鐘`)

- **Era:** `late` (1910 Jiangnan Canal Town, with optional first-touch handoff into `song` 1100 CE or `tang` 750 CE)
- **Machine-Readable Mirror:** [`script.json`](script.json) (validated by `node docs/time-story/script/check.js`)
- **Cast From `ag/city-life` (`people.json` & `days.json`):**
  - `late_shen_qiaoyun` — Shen Qiaoyun (`沈巧雲`, 58, cook, home `the noodle kitchen`, at `the landing` `09:00–11:00`)
  - `late_zhou_changgen` — Zhou Changgen (`周長根`, 66, boatman, home `a house`, at `the landing` `09:00–11:00`, at `the tea house` `13:00–16:00`)
  - `late_cai_genbao` — Cai Genbao (`蔡根寶`, 22, rickshaw, home `a house`, at `the landing` `07:00–11:30`, at `the street` `13:00–15:30`)
  - `late_wu_xunjing` — Officer Wu (`吳巡警`, 34, policeman, home `the watchtower`, at `the landing` `09:00–12:00`, at `the street` `13:30–17:00`)
  - `late_fei_jinfeng` — Fei Jinfeng (`費金鳳`, 36, storyteller, home `the tea house`, plays *pipa* `08:30–10:00`, reads newspaper `10:00–11:00`, tells stories `13:00–16:00`)
  - `late_pan_deming` — Pan Deming (`潘德明`, 53, healer, home `the medicine shop`, at `the medicine shop` `07:30–15:30`)
  - `late_jin_xiaomei` — Jin Xiaomei (`金小妹`, 19, clerk, home `the books shop`, at `the books shop` `08:00–21:30`)
- **Story-Only New Cast (Declared in `script.json` → `new_people`):**
  - `late_old_zhou` — Old Storyteller Zhou (`周老先生`, retired *pingtan* master, Fei Jinfeng's teacher, at `the tea house` `09:00–16:00`)
  - `late_hangzhou_dealer` — Hangzhou Boat-Dealer (`杭州古玩船主`, visiting curio-fair dealer at `a stall in the street` `09:00–17:00`)
  - `late_peddler_jin` — Peddler Jin (`金貨郎`, visiting curio-fair dealer at `a stall in the street` `09:00–17:00`)
  - `tang_pei_qing` — Pei Qing (`裴青`, mirror-polisher's daughter at `the West Market` in 750 CE Tang, for the mirror-first preview)

> **Open-World Rule:** Nothing locks the player on a rail. After waking up in `a house`, you may ignore the steamer, skip the tea house, take a job on the canal, inspect any local relic, or walk straight to the curio fair.

---

## Scene `open_01_loft` — Morning in the Loft (`樓上書閣 · 晨`)

- **Era:** `late`
- **Place ID:** `a house`
- **Time of Day:** `08:45–09:00` (Ordinary morning)
- **Who Is There:** `player` (+ optional `friend`)
- **What Starts the Scene:** New game begins (or player wakes on Day 1 in 1910).
- **What Ends the Scene:** Player opens the door and steps downstairs (`open_02_landing` or `open_03_teahouse` or free roam `open_04_town_hub`).

### What the Player Sees
A small wooden loft above the canal lane. Sunlight strips across a low desk holding three things: a dusty 1904 exam basket, a half-copied *pingtan* prompt-book, and an opened letter from **Publisher Shao** in Shanghai. Through the open window, a distant steam-launch whistle (`小火輪`) echoes over the water.

### What the Player Can Do
- Read Publisher Shao's letter on the desk (*"Eight legends debunked. Two hundred silver dollars. Facts, no ghosts."*).
- Touch the empty 1904 exam basket (short quiet memory of the 1905 abolition).
- Pick up the half-copied prompt-book for `the tea house`.
- Step downstairs immediately without reading anything.

### Spoken Lines
- `player` (reading letter): "Two hundred dollars. Eight lies, no ghosts." — 「兩百塊銀圓。八件假事，不許寫鬼。」
- `player` (glancing at exam basket): "Five years since the exams died." — 「科舉廢了五年了。」
- `player` (hearing whistle): "The Shanghai launch is docking." — 「上海的小火輪靠岸了。」

### Open Paths & Choices
1. **Head straight to the steamer quay** → `open_02_landing`
2. **Bring the prompt-book straight to the tea house** → `open_03_teahouse`
3. **Skip both and wander the town freely** → `open_04_town_hub`

### Walk Away / Come Back Later
- If you leave without reading the letter or taking the prompt-book, both stay on the desk in `a house`. You can read the letter anytime, or never take Publisher Shao's deal at all.

### Solo vs. With a Friend
- **Solo:** Standard wake-up; notebook opens with Page 1 blank.
- **With a Friend:** Your visiting friend stands on the narrow landing outside the door holding two paper-wrapped sesame cakes; they can inspect the exam basket too and ring the stair rail to hurry you down to the launch.

### 1910 Notebook After This Step
- **EN:** `Day 1. Publisher Shao wants "Eight Things That Lied" for 200 dollars. The Shanghai steamer is at the landing.`
- **ZH:** `初一。上海邵書局出兩百圓，要我寫《八件說謊的物事》。小火輪靠碼頭了。`

---

## Scene `open_02_landing` — The Morning Steamer & Curio Boats (`碼頭小火輪`)

- **Era:** `late`
- **Place ID:** `the landing`
- **Time of Day:** `09:00–09:30` (Matches `ag/city-life` ordinary hours: `late_shen_qiaoyun` `09:00–11:00`, `late_zhou_changgen` `09:00–11:00`, `late_cai_genbao` `07:00–11:30`, `late_wu_xunjing` `09:00–12:00`)
- **Who Is There:** `late_shen_qiaoyun`, `late_zhou_changgen`, `late_cai_genbao`, `late_wu_xunjing`, `player` (+ optional `friend`)
- **What Starts the Scene:** Player walks onto `the landing` between `09:00` and `11:00`.
- **What Ends the Scene:** Player collects the Shanghai newspaper parcel, talks or walks past, and exits toward `open_03_teahouse` or `open_04_town_hub`.

### What the Player Sees
White coal-steam drifts across wet granite steps. The Shanghai steam launch (`小火輪`) bumps against rope fenders. **Shen Qiaoyun** watches the engine-hatch for her stoker son beside old boatman **Zhou Changgen**. **Cai Genbao** whistles a steamer tune by his rickshaw shafts, cap pulled over his coiled queue. **Officer Wu** pats his leather belt-pouch by the customs post. Tied three boat-lengths south along the quay, four dark wooden cargo boats fly blue cloth banners: **Travelling Curio Fair (`古玩廟會`)**.

### What the Player Can Do
- Take your Shanghai newspaper parcel off the mail crate (front page: Luo Zhenyu tracing Anyang "dragon bones" to ancient Shang writing, plus Publisher Shao's Winter Solstice deadline slip).
- Chat with `late_shen_qiaoyun`, `late_zhou_changgen`, `late_cai_genbao`, or `late_wu_xunjing`.
- Look at the blue curio-fair banners moored alongside the quay.
- Ignore everyone and walk straight into town.

### Spoken Lines
- `late_shen_qiaoyun`: "That boy's face is black with coal again." — 「這小子，滿臉又是煤灰。」
- `late_zhou_changgen`: "Steam boats scare the fish. Fair boats brought brass junk." — 「火輪船嚇跑了魚。廟會船拉來一船舊銅爛鐵。」
- `late_cai_genbao`: "Newspaper parcel for you, Master Xu! Heavy today." — 「徐先生，上海報紙到了！今兒挺沉。」
- `late_wu_xunjing`: "Four curio boats moored since dawn. Watch your purse." — 「天沒亮來了四條古玩船。當心荷包。」
- `player`: "Four curio boats? Where are they setting up?" — 「四條古玩船？攤子擺在哪兒？」
- `late_wu_xunjing`: "Along the street stalls. Old junk and tall tales." — 「就在街邊攤子上。全是舊物和玄話。」

### Open Paths & Choices
1. **Carry the paper to the tea house** → `open_03_teahouse`
2. **Walk straight to the curio-fair stalls** → `open_05_curio_fair`
3. **Explore Pan Deming's medicine shop or the rest of town** → `open_04_town_hub`

### Walk Away / Come Back Later
- If you arrive after `11:00`, the steamer has already left; `late_cai_genbao` drops your newspaper parcel at `the tea house` counter instead so you never miss the Anyang clipping or deadline slip.
- Walking away mid-chat never locks dialogue; `late_wu_xunjing` patrols `the street` from `13:30–17:00` and repeats the curio-fair tip there.

### Solo vs. With a Friend
- **Solo:** You pick up the parcel alone and read the front-page Anyang clipping at the quay bollard.
- **With a Friend:** Your friend can lift the second freight crate with `late_zhou_changgen` for two extra coppers while you collect the paper, or hop into `late_cai_genbao`'s rickshaw for a short ride down the street.

### 1910 Notebook After This Step
- **EN:** `Shanghai paper says "dragon bones" in medicine shops are 3,000-year-old Shang script. Four antique boats just moored for the curio fair.`
- **ZH:** `上海報說藥鋪「龍骨」是三千年前商朝字。碼頭新靠了四條古玩廟會船。`

---

## Scene `open_03_teahouse` — The Tea House & the Quiet Wound (`茶館評彈與舊傷`)

- **Era:** `late`
- **Place ID:** `the tea house`
- **Time of Day:** `09:30–10:15` (Matches `ag/city-life` ordinary hours: `late_fei_jinfeng` plays *pipa* `08:30–10:00` and reads newspaper `10:00–11:00` at her home `the tea house`)
- **Who Is There:** `late_fei_jinfeng`, `late_old_zhou`, `player` (+ optional `friend`)
- **What Starts the Scene:** Player enters `the tea house` (anytime `08:30–16:00`; if after `13:00`, `late_zhou_changgen` is also listening).
- **What Ends the Scene:** Player takes their copying coppers (or refuses them) and steps back out into `open_04_town_hub` or `open_05_curio_fair`.

### What the Player Sees
Lattice windows open over the canal. Steam rises from blue-and-white lidded teacups (`蓋碗`). **Fei Jinfeng** sits on the low *pingtan* step, testing the silk pegs on her *pipa* while sipping pale jasmine tea. At the side table, her retired teacher **Old Storyteller Zhou** taps a wooden clapper (`板`) beside a slate of tonight's tales.

### What the Player Can Do
- Hand over the copied prompt-book (or admit you left it upstairs).
- Read tonight's wooden story-slate: *The Flood-Girl of the East Quay (`東碼頭水鬼姑娘`)*.
- Choose how to answer Old Zhou about your sister **Xu Mei** (speak up, stay silent, or walk out).
- Sip the warm jasmine tea Fei Jinfeng slides across.

### Spoken Lines
- `late_old_zhou`: "Good handwriting! Here's thirty coppers." — 「字寫得周正！這三十文歸你。」
- `late_old_zhou`: "Jinfeng, put 'Flood-Girl of East Quay' on tonight's board." — 「金鳳，今晚牌子上加一段《東碼頭水鬼姑娘》。」
- `late_old_zhou`: "Folks love a weeping river ghost warning greedy boatmen." — 「客官最愛聽水鬼姑娘哭著警醒黑心船主。」
- `player` *(quietly)*: "Her name was Xu Mei. She wasn't a ghost." — 「她叫徐梅。她不是水鬼。」
- `late_old_zhou` *(blinking, apologetic)*: "Ah... was she yours? A plain death won't fill seats, lad." — 「啊……是你家妹子？平平白白淹死，留不住茶客呀。」
- `late_fei_jinfeng` *(sliding a teacup to you, voice gentle)*: "Take the tea. I won't sing that piece tonight." — 「喝口茶。這段我今晚不唱。」

### Open Paths & Choices
1. **"Legends eat real people. I'm going to prove them all false."** (Hardens skeptic stance; notebook notes Shao's book) → `open_04_town_hub`
2. **"Thank you, Sister Fei. Keep her name out of it."** (Warm stance with `late_fei_jinfeng`) → `open_04_town_hub`
3. **Say nothing and walk straight out the door** → `open_04_town_hub`

### Walk Away / Come Back Later
- If you never visit `the tea house` on Day 1, the game still lets you touch any relic freely. The next time you *do* enter `the tea house`, Old Zhou still pays your copying coppers and the Xu Mei slate moment plays cleanly.
- If you walk out mid-conversation, Fei Jinfeng leaves the prompt-book pay under an inverted teacup on the front table and still pulls *Flood-Girl of East Quay* off tonight's board.

### Solo vs. With a Friend
- **Solo:** Quiet intimate beat at the tea table.
- **With a Friend:** Your friend can sit on the bench beside `late_fei_jinfeng`, pour tea from the brass kettle, and tap a soft bar on the *sanxian* to ease the silence after Old Zhou speaks.

### 1910 Notebook After This Step
- **EN:** `Old Zhou forgot Xu Mei's name and made her a river ghost. Eight old things in town, eight legends. Start anywhere.`
- **ZH:** `周老忘了徐梅的名字，把她編成水鬼。鎮上八件舊物，八段傳說。從哪件查起都行。`

---

## Scene `open_04_town_hub` — The Open Town & Local Relics (`開放小鎮與本地舊物`)

- **Era:** `late`
- **Place ID:** `the medicine shop` *(hub stop; player may also visit `the books shop`, `the temple`, `the iron shop`, `the street gate`, or `a stall in the street` in any order)*
- **Time of Day:** `10:15–11:30` (Matches `ag/city-life` ordinary hours: `late_pan_deming` `07:30–11:30` grinding medicine at `the medicine shop`; `late_jin_xiaomei` `08:00–21:30` at `the books shop`)
- **Who Is There:** `late_pan_deming` (at `the medicine shop`), `late_jin_xiaomei` (at `the books shop`), `player` (+ optional `friend`)
- **What Starts the Scene:** Player walks into town after the loft, landing, or tea house.
- **What Ends the Scene:** Player chooses ANY relic to inspect — going to `open_05_curio_fair` (Song plumb-bob or Tang mirror), inspecting Pan Deming's Shang dragon bone, or ignoring all relics to live/work in 1910.

### What the Player Sees
The whole canal town is open with no invisible walls. Inside `the medicine shop`, **Pan Deming** rattles each wooden herb-drawer handle twice for dampness; his brass *hucheng* (`虎撐`) ring and a dog-eared copy of *The Travels of Lao Can* sit beside a small paper tray holding **one unground tortoise-shell "dragon bone"** with a tiny bird-like cut on its broken corner. Next door at `the books shop`, **Jin Xiaomei** tucks a stray strand of hair behind her ear over a Shanghai book-list. Down the lane, blue curio-fair awnings flap over `a stall in the street`.

### What the Player Can Do
- Inspect **Pan Deming's** unground Anyang dragon bone at `the medicine shop` (Shang doorway preview — touch to travel to 1200 BCE Shang, or note it for later).
- Ask **Jin Xiaomei** at `the books shop` about Luo Zhenyu's Anyang news and the visiting curio boats.
- Walk over to the **travelling curio fair** at `a stall in the street` (`open_05_curio_fair`).
- Peek at the other three local relics anytime: `the temple` (cracked Liang cedarwood sutra-board), `the iron shop` (dredged Wu–Yue bronze pommel), `the street gate` (salvaged Nanjing glazed eave-tile).
- Ignore the whole main story and work, fish, or chat in 1910.

### Spoken Lines
- `late_pan_deming` *(rattling a wooden herb-drawer twice)*: "Damp air ruins licorice. Don't grind that bone." — 「天潮甘草要壞。那塊骨頭別搗。」
- `player`: "Anyang dragon bone? The Shanghai paper wrote about them." — 「安陽龍骨？上海報紙剛登了。」
- `late_pan_deming`: "Liu E wrote *Lao Can*, then printed those bone scratches. Odd." — 「劉鶚寫完《老殘》，又印這些骨頭字。奇得很。」
- `late_pan_deming`: "See the little bird-cut in the corner? Kept it out of the mortar." — 「瞧見角落那筆像小鳥的刻痕沒？我沒捨得入藥。」
- `late_jin_xiaomei` *(at `the books shop`, tucking hair behind her ear)*: "Curio dealers brought Song river-bronze and a Tang mirror. Go look!" — 「古玩船帶來了宋朝測水銅錘，還有唐鏡。快去瞧！」

### Open Paths & Choices
1. **Walk to the travelling curio-fair stalls** → `open_05_curio_fair`
2. **Touch Pan Deming's dragon bone now** → *(Hands off to Shang 1200 BCE — out of scope for this two-part script, loops back to `open_04_town_hub` in prototype)*
3. **Skip the main story and wander 1910** → *(Free roam; all 8 relics wait patiently with no timer)*

### Walk Away / Come Back Later
- `late_pan_deming` leaves `the medicine shop` for `the rice shop` at `15:30–17:30`; if you visit while he is out, the unground bone still rests safely inside the labeled tray on the counter with his handwritten note ("Do not grind — Pan").
- Leaving without touching any relic causes zero penalty.

### Solo vs. With a Friend
- **Solo:** Browse shops at your own pace; every inspected relic adds a pencil sketch to your 1910 notebook.
- **With a Friend:** You and your friend can split up — one checking `the medicine shop` while the other checks `the books shop` or `a stall in the street` — sharing notebook clues automatically when you stand within earshot.

### 1910 Notebook After This Step
- **EN:** `Pan Deming saved an Anyang dragon bone with a strange bird-cut. Jin Xiaomei says the curio fair has a Tang mirror and a Song river plumb-bob.`
- **ZH:** `潘德明留下一塊帶鳥形刻痕的安陽龍骨。金小妹說古玩攤上有唐鏡，也有宋朝測水銅錘。`

---

## Scene `open_05_curio_fair` — First Touch at the Curio Fair (`古玩攤 · 初觸舊物`)

- **Era:** `late`
- **Place ID:** `a stall in the street`
- **Time of Day:** `10:30–11:00` (Open `09:00–17:00` while curio boats are moored by `the landing` / `where the goods come in`)
- **Who Is There:** `late_hangzhou_dealer`, `late_peddler_jin`, `player` (+ optional `friend`)
- **What Starts the Scene:** Player walks up to the blue-cloth curio awnings on `a stall in the street`.
- **What Ends the Scene:** Player touches **either** the Song bronze river plumb-bob (→ `song_01_quay` in `song.md`) **or** the Tang high-tin bronze mirror (→ `open_06_tang_arrival`), or sets both down and walks away.

### What the Player Sees
Blue cotton mats cover two folding trestle tables. On the left mat, the **Hangzhou Boat-Dealer** swings a heavy, thumb-sized cast **bronze river plumb-bob (`測水銅錘`)** on faded hemp cord; your eye catches one sharp **horizontal punch-notch** cut cleanly into its bronze shoulder. On the right mat, **Peddler Jin** polishes a heavy pale **Tang high-tin bronze mirror (`瑞獸葡萄鏡`)** with grapevines and leaping lions; beside the central knob sits one crisp **crescent graver-cut**. (Two more mats nearby show a notched Qin bronze weight and a Han bronze sighting-ring.)

### What the Player Can Do
- Pick up and inspect the **Song bronze river plumb-bob** (hear the "Rainbow Bridge water-ghost" pitch; feel the punch-notch → step empty-handed into 1100 CE Song Bianjing!).
- Pick up and inspect the **Tang bronze mirror** (hear the *Record of an Ancient Mirror* pitch; feel the crescent cut → step empty-handed into 750 CE Tang Chang'an!).
- Ask a skeptical question about either legend.
- Put the objects down and walk away without travelling.

### Spoken Lines
- `late_hangzhou_dealer`: "Song river-wizard's bell! Kept barges safe under the Rainbow Bridge." — 「宋朝河神法鈴！過虹橋鎮水鬼的。」
- `player`: "That's a boatman's plumb-bob. Why is there a notch on the shoulder?" — 「這是船夫測水錘。肩上怎麼有個鑿口？」
- `late_hangzhou_dealer`: "Demon bite! Touch it — cold as spring snow-melt." — 「水鬼咬的！摸摸看，冷得像春汛冰水。」
- `late_peddler_jin` *(at the next mat)*: "Don't mind him! Look at this Tang bronze mirror — unmasks foxes!" — 「別聽他吹！看這面唐朝銅鏡，能照妖狐！」
- `player`: "Nice grapevine casting. Pity someone nicked a crescent by the knob." — 「葡萄瑞獸鑄得真好。可惜鏡鈕旁刻了道月牙。」
- `late_peddler_jin`: "Hold it up to the sun. Still bright as water." — 「舉起來迎著太陽瞧，亮得像水一樣。」

### Open Paths & Choices
1. **Run your thumb over the punch-notch on the Song bronze plumb-bob** → `song_01_quay` *(Immediate empty-handed arrival in 1100 CE Song Bianjing — continues in `song.md`!)*
2. **Run your thumb over the crescent cut on the Tang bronze mirror** → `open_06_tang_arrival` *(Immediate empty-handed arrival in 750 CE Tang Chang'an!)*
3. **Set both down and walk away** → `open_04_town_hub` *(Relics stay on the mats; no pressure.)*

### Walk Away / Come Back Later
- If you walk away after hearing the pitches, the dealers wave you off with a laugh; both objects remain on `a stall in the street` whenever you return.
- If you come after `17:00`, the awnings are folded and the dealers sit by their boat lanterns at `where the goods come in` / `the landing`, still happy to let you handle a piece.

### Solo vs. With a Friend
- **Solo:** Touching the mark dissolves the 1910 canal sounds directly into the target city's soundscape (rushing Bian River + bridge shouts for Song; 300 opening market drums for Tang).
- **With a Friend:** A short "Join your friend?" prompt appears beside the relic so both players step empty-handed into the same past city together (or the friend can stay behind in 1910 and join later via the same relic).

### 1910 Notebook After This Step
- **EN:** `The plumb-bob has a neat smithy notch, not a demon bite. The Tang mirror has a clean crescent cut. When my thumb found the groove, the canal vanished.`
- **ZH:** `銅錘肩上是整齊鑿口，不是鬼咬。唐鏡鈕旁有道利落月牙。拇指一按上去，眼前運河就散了。`

---

## Scene `open_06_tang_arrival` — Empty-Handed Arrival Preview: Tang Chang'an (`初入長安西市 · 空手而來`)

- **Era:** `tang`
- **Place ID:** `the West Market`
- **Time of Day:** `12:00–12:30` (Noon — `擊鼓開市`, 300 opening drums)
- **Who Is There:** `tang_pei_qing`, `player` (+ optional `friend`)
- **What Starts the Scene:** Player touched the Tang bronze mirror in `open_05_curio_fair`.
- **What Ends the Scene:** Player either steps back to 1910 via the copper water-basin reflection (`open_05_curio_fair`), or stays to wander Tang Chang'an (leading into the full Tang chapter in `story.md`).

### What the Player Sees
The 1910 steam whistle snaps into **three hundred deep market drums**. You stand **empty-handed** in a plain hemp tunic inside sunlit `the West Market` of **750 CE Chang'an**. Camel bells jingle past silk banners. Three paces ahead, on a felt polishing bench, sits **the exact same grapevine bronze mirror** — freshly cast, blazing bright, with **no crescent cut beside the central boss**. Young **Pei Qing** lifts a cloth dusted with dark-tin polishing abrasive (`玄錫`). Beside her bench stands a wide bronze wash-basin catching clear sky (your quiet return threshold to 1910).

### What the Player Can Do
- Check your empty hands — confirm nothing crossed from 1910.
- Inspect the unmarked mirror on the felt bench.
- Speak briefly with `tang_pei_qing`.
- Look into the still water of the wash-basin to return to 1910 anytime (and try Song or wander freely).

### Spoken Lines
- `tang_pei_qing`: "Don't block the sun, friend. Pass me the white cloth." — 「別擋住太陽，朋友。遞我那塊白布。」
- `player` *(checking empty palms)*: "Where's the crescent cut? It isn't there yet." — 「那道月牙刻痕呢？還沒刻上去。」
- `tang_pei_qing`: "Cut? Why would I scratch my own mirror before sunset?" — 「刻痕？天沒黑，我幹嘛劃壞自己的鏡子？」

### Open Paths & Choices
1. **Pause over the clear water basin and step back to 1910** → `open_05_curio_fair` *(You wake back at `a stall in the street`, thumb still resting on the crescent cut — first hint of the Time Logic Rule!)*
2. **Hand her the white cloth and stay in 750 Chang'an** → `open_05_curio_fair` *(Prototype loop-back note: full Tang chapter continues from here per `story.md` §5 City 6; for the full playable chapter script, touch the Song plumb-bob to play `song.md`!)*

### Walk Away / Come Back Later
- You can walk straight past Pei Qing into `the West Market` without helping; she waits at the bench until sunset, and returning to 1910 via any still water leaves the mirror page open for later.

### Solo vs. With a Friend
- **Solo:** You hand her the cloth or step back over the water basin.
- **With a Friend:** Both players arrive empty-handed in Tang tunics; one can inspect the camel caravan while the other checks the unmarked mirror.

### 1910 Notebook After This Step
- **EN:** `Chang'an, 750. I arrived empty-handed. The mirror on Pei Qing's bench has NO crescent cut yet — yet the cut is already on Peddler Jin's mat in 1910.`
- **ZH:** `長安，七五〇年。我空手而至。裴青案上的銅鏡還沒刻月牙——可一九一〇年金貨郎攤上早已有了。`

---

## Separate Build List — What Has To Be Built (`opening.md`)

### 1. Places
- **Already exist in `cities/late/places.js` & `cities/tang/places.js`:** `a house`, `the landing`, `the tea house`, `the medicine shop`, `the books shop`, `a stall in the street`, `the temple`, `the iron shop`, `the street gate`, `the bank of the canal`, `the West Market`.
- **Needs interior / prop dressing:**
  - Upstairs writer's loft corner inside `a house` (desk, window overlooking canal).
  - *Pingtan* low wooden step and side table inside `the tea house`.
  - Four moored curio boats + blue cotton fair awnings bridging `the landing` / `where the goods come in` to `a stall in the street`.

### 2. Objects
- 1904 exam basket (dusty bamboo hamper), half-copied *pingtan* prompt-book, Publisher Shao's Shanghai letter & newspaper clipping.
- Tonight's wooden tea-house story-slate (*Flood-Girl of East Quay*).
- Pan Deming's brass *hucheng* (`虎撐`) ring, copy of *The Travels of Lao Can*, and unground Shang turtle plastron with corner bird-cut.
- Song cast bronze river plumb-bob (`測水銅錘`) with horizontal shoulder punch-notch + faded hemp cord.
- Tang high-tin bronze grapevine mirror (`瑞獸葡萄鏡`) in two visual states: **1910 state** (crescent cut beside boss) and **750 state** (fresh, unmarked, gleaming).
- Brass wash-basin with reflective water surface (1910 return threshold).

### 3. Movements
- `pan_rattle_drawer`: Pan Deming rattling a wooden herb-drawer handle twice to test for dampness.
- `fei_tune_pipa` & `fei_slide_cup`: Fei Jinfeng twisting silk pegs and sliding a lidded teacup across the table.
- `relic_thumb_inspect`: Close-up hand inspection rotating an antique so the player's thumb rests on the puzzle mark, triggering the cross-era fade.
- `empty_hands_check`: Quick glance down at empty palms & era-changed sleeves upon arriving in a past city.
- `water_reflection_return`: Pausing and leaning over a basin/canal ripple to return to 1910.

### 4. Sounds
- 1910 canal morning ambience: steam launch (`小火輪`) brass whistle, chugging paddlewater, distant rickshaw bell, wood-clapper (`板`) tap, soft *pipa* string pluck, wooden herb-drawer double-rattle.
- Era-transition crossfade: 1910 steamer whistle dissolving into **Bian River rush & boatman shouts** (Song) or **300 deep opening drums & camel bells** (Tang).
- Quiet water-ripple chime when using any water reflection to return to 1910.
