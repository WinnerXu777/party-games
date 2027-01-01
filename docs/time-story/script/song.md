# Script: Song Bianjing (1100 CE) — *The Arch Above the Current* (`虹橋聽水`)

- **Era:** `song` (1100 CE Northern Song Bianjing, spring Qingming high-water surge, right before `The Golden Pool is open` `金明池`, `3/20`)
- **Places Rule:** **100% existing places from the newest `experiments/daily-life/cities/song/places.json`** (commit `4dcaa71` on `origin/round-eleven-cities*`) — plus one final return scene in 1910 (`late`: `a stall in the street`). Zero invented Song place IDs!
- **Machine-Readable Mirror:** [`script.json`](script.json) (validated by `node docs/time-story/script/check.js`)
- **Cast From `ag/city-life` (`people.json` & `days.json` — ALL speaking Song NPCs are real `ag/city-life` characters at their real daily hours!):**
  - `song_meng_hu` — Meng Hu (`孟虎`, 36, boatman, home `the big boat`; ordinary: `08:00–12:00` `the quay`, `13:30–17:00` `the big boat`, `17:00–19:30` `the river bank`, `21:30–23:00` `the night market` with `song_zhou_sao`; `market_or_rest`: `15:00–18:30` `the smithy`; `trouble`: `16:00–17:30` `the Rainbow Bridge` with `song_zhou_sao` & `song_brother_fu`, `17:30–18:30` `the quay` with all four)
  - `song_wang_er` — Wang Er (`王二`, 13, pupil, home `a home`; ordinary: `04:30–05:30` `the gate square` with `song_brother_fu` & `song_zhou_sao`, `05:30–06:00` `the Rainbow Bridge`, `15:30–18:00` `the market by the playhouse`; `trouble`: `12:00–15:00` `the river bank`, `15:00–17:30` `the quay`, `17:30–18:30` `the quay` with all four)
  - `song_brother_fu` — Brother Fu (`釋福`, 56, monk, home `the pagoda`; ordinary: `04:30–05:30` `the gate square` with `song_zhou_sao` & `song_wang_er`, `13:00–16:30` `the pagoda`; `trouble`: `13:00–16:00` `the river bank`, `16:00–17:30` `the Rainbow Bridge` with `song_meng_hu` & `song_zhou_sao`, `17:30–18:30` `the quay` with all four)
  - `song_zhou_sao` — Zhou Sao (`周嫂`, 44, night_seller, home `a home`; ordinary: `04:30–05:30` `the gate square` with `song_brother_fu` & `song_wang_er`, `16:30–24:00` `the night market` with `song_meng_hu` at `21:30–23:00`; `trouble`: `16:00–17:30` `the Rainbow Bridge` with `song_meng_hu` & `song_brother_fu`, `17:30–18:30` `the quay` with all four)
  - `song_wu_xiaoyi` — Wu Xiaoyi (`吳小乙`, 22, player, home `an upstairs room`; ordinary: `13:00–17:00` `the stage of the Lotus playhouse`, `19:30–21:30` `the Lotus playhouse`) — optional Tang → Song cross-city cameo!
- **Return Anchor (1910 `late`):** `late_hangzhou_dealer` at `a stall in the street`.

> **Open Structure:** After arriving empty-handed on `the quay` (`song_01_quay`), the three investigation threads — **Fifth-Watch & Pagoda Sightline** (`song_02_dawn_gate` → `song_03_pagoda`), **River Sounding** (`song_04_big_boat`), and **Charcoal Stones & Red Lanterns** (`song_05_night_market`, plus optional `song_05b_playhouse`) — can be played in **ANY order**, or skipped (you can even try the bridge rescue blind with only 1–2 clues, making it tougher!). At any moment you may walk away to enjoy Bianjing or pause at `the river bank` (`song_00_return_bank`) to step home to 1910.

---

## Scene `song_00_return_bank` — Quiet Water Threshold (`汴河水畔 · 歸途`)

- **Era:** `song`
- **Place ID:** `the river bank`
- **Time of Day:** Any hour (`00:00–24:00`, curfew-free Song Bianjing)
- **Who Is There:** `player` (+ optional `friend`; `song_meng_hu` sculls nearby `17:00–19:30` on ordinary days)
- **What Starts the Scene:** Player walks to the quiet willow eddy along `the river bank` and chooses to pause over the water reflection (accessible from ANY Song scene!).
- **What Ends the Scene:** Player either steps back to 1910 (`open_05_curio_fair` or `song_09_return_1910` if the rescue is complete) or stands up and stays in Bianjing (`song_01_quay`).

### What the Player Sees
Brown spring floodwater eddies smooth beneath a willow root along `the river bank`. Looking down, the reflected sky flickers with a faint hint of 1910 canal steam and blue curio-fair canvas.

### What the Player Can Do
- Step back to 1910 right now (keeps all learned knowledge and notebook notes; nothing physical comes back).
- Stand back up and keep exploring Song Bianjing.

### Spoken Lines
- `player` *(softly, looking into the eddy)*: "Home is right under the water. Not yet — or now." — 「家就在水面下。再等等——或者現在回去。」

### Open Paths & Choices
1. **Return to 1910 (mid-story — keep progress for later)** → `open_05_curio_fair`
2. **Return to 1910 (after punching the plumb-bob at `the smithy`)** → `song_09_return_1910`
3. **Stay in 1100 Bianjing** → `song_01_quay`

### Walk Away / Come Back Later
- Walking back to 1910 mid-story pauses nothing destructively: your clues remain in your 1910 notebook, and touching the plumb-bob on `a stall in the street` brings you right back empty-handed to `the quay`.

### Solo vs. With a Friend
- **Solo:** Instant calm fade back to `a stall in the street` in 1910.
- **With a Friend:** Either player can return independently without pulling the other out of Bianjing, or both can step back together.

### 1910 Notebook After This Step
- **EN:** `Stepped back from Bianjing. The bronze plumb-bob waits on the mat whenever I'm ready to go back.`
- **ZH:** `先從汴京回來了。那枚測水銅錘還在攤上，隨時能回去。`

---

## Scene `song_01_quay` — Empty-Handed Arrival on the Bian (`初抵汴河碼頭`)

- **Era:** `song`
- **Place ID:** `the quay`
- **Time of Day:** `08:30–11:30` (Matches `song_meng_hu`'s ordinary `08:00–12:00` shift at `the quay`)
- **Who Is There:** `song_meng_hu`, `player` (+ optional `friend`)
- **What Starts the Scene:** Player touches the Song bronze river plumb-bob in 1910 (`open_05_curio_fair`), arriving empty-handed right before the Qingming high-water surge.
- **What Ends the Scene:** Player finishes speaking with Meng Hu (or walks away freely) to pursue any of the three open investigation threads, visit `the Lotus playhouse`, or explore Bianjing.

### What the Player Sees
The 1910 canal noise bursts into rushing spring river-roar, creaking hemp hawsers, and porters shouting along stone steps. You stand **empty-handed** in a plain Song hemp tunic and straw sandals on `the quay`. Spring floodwater laps hard against the **third quay step**. Beside `the big boat`, broad-shouldered boatman **Meng Hu** spits into his palms, tosses a wood chip off the bow to time the drift, and hangs a heavy, **unnotched** bronze river plumb-bob (`測水銅錘`) on a wooden peg. Downstream, the soaring wooden arch of `the Rainbow Bridge` curves cleanly across the river — **with no piers in the water**.

### What the Player Can Do
- Check your empty hands and look at the **unnotched** bronze plumb-bob hanging on the bow peg.
- Help Meng Hu steady a hemp hawser as the flood surge tugs at the hull.
- Talk with `song_meng_hu` about the bridge, Wang Er's father, and the third flood step.
- Walk straight away into Bianjing without agreeing to help.

### Spoken Lines
- `song_meng_hu` *(spitting into palms, tossing a wood chip)*: "Fast water. Third quay step is under." — 「水急了。第三級石階淹了。」
- `player` *(spotting the plumb-bob on the peg)*: "Your bronze weight has no notch on its shoulder." — 「你這測水銅錘，肩上還沒鑿口。」
- `song_meng_hu` *(eying you)*: "Why would I nick good bronze? Give me a hand with this rope." — 「好銅鑿它幹嘛？搭把手拉住纜繩。」
- `song_meng_hu`: "My cargo goes under Rainbow Bridge tomorrow afternoon." — 「我這船貨，明兒下午得過虹橋。」
- `song_meng_hu`: "Three springs back, Wang Er's father sank right under that arch." — 「三年前春汛，王二他爹就翻在橋洞下。」
- `player`: "People in my time blame a water-ghost." — 「後來人說是水鬼作祟。」
- `song_meng_hu` *(snorting)*: "No ghost. And no piers in the river either. Something grabbed his keel." — 「哪來的鬼。河裡又沒橋墩。是水底下有東西掛了船底。」
- `song_meng_hu`: "I swore to the boy I'd find what took him. Help me read this river?" — 「我答應過那孩子，查清他爹怎麼沒的。幫我看看這河？」

### Open Paths & Choices
1. **Meet Brother Fu, Zhou Sao & Wang Er at fifth watch** → `song_02_dawn_gate`
2. **Meet Meng Hu aboard `the big boat` this afternoon to sound the current** → `song_04_big_boat`
3. **Find Wang Er after school (`the market by the playhouse`) or Zhou Sao at `the night market`** → `song_05_night_market`
4. **Drop by `the Lotus playhouse` tonight (optional Tang → Song cross-city thread)** → `song_05b_playhouse`
5. **Step home to 1910 via `the river bank`** → `song_00_return_bank`

### Walk Away / Come Back Later
- If you walk away without answering Meng Hu, he calls *"Watch your footing on the wet stone!"* and keeps loading grain sacks. You can wander Bianjing for days — eat at `Fan Lou`, browse `the book printer`, or return to `the quay` (`08:00–12:00`) or `the big boat` (`13:30–17:00`) whenever you wish.

### Solo vs. With a Friend
- **Solo:** You brace the bow rope with Meng Hu; he points out `the pagoda`, `the Rainbow Bridge`, and `the night market`.
- **With a Friend:** Both players arrive empty-handed on `the quay`; your friend can toss a second wood chip from the stern while you hold the bow line, unlocking an early drift-speed comparison right on the quay.

### 1910 Notebook After This Step
- **EN:** `Bianjing, 1100. Meng Hu's bronze plumb-bob has NO notch yet. Three years ago, Wang Er's father sank under pierless Rainbow Bridge at the third flood step.`
- **ZH:** `汴京，一一〇〇年。孟虎的測水銅錘還沒有鑿口。三年前春汛漲到第三級石階，王二父親在無墩虹橋下翻了船。`

---

## Scene `song_02_dawn_gate` — Fifth Watch Iron Plate (`五更鐵牌與河石`)

- **Era:** `song`
- **Place ID:** `the gate square`
- **Time of Day:** `04:30–05:30` (Exact `ag/city-life` ordinary match: `song_brother_fu`, `song_zhou_sao`, and `song_wang_er` ALL meet at `the gate square` `04:30–05:30`!)
- **Who Is There:** `song_brother_fu`, `song_zhou_sao`, `song_wang_er`, `player` (+ optional `friend`)
- **What Starts the Scene:** Player walks into `the gate square` before dawn (or waits at `the market by the playhouse` `15:30–18:00` to catch `song_wang_er` after school).
- **What Ends the Scene:** Player gets Wang Er's charcoal river stone and Brother Fu's invitation to climb `high up in the pagoda`, then leaves for `song_03_pagoda`, `song_04_big_boat`, or `song_05_night_market`.

### What the Player Sees
Blue fifth-watch mist hangs over `the gate square`. *Clang — clang — clang!* **Brother Fu** walks past striking his iron dawn plate in a steady three-beat rhythm and calling weather for the sleeping street. At the steam-wreathed soup cauldron, **Zhou Sao** taps her iron ladle three times on the pot rim in answer and quietly slips an extra pork rib into thirteen-year-old **Wang Er's** clay bowl. Wang Er sits on a stone curb with a stub of charcoal tucked in his sleeve, tracing neat characters and river lines onto a flat grey river stone.

### What the Player Can Do
- Listen to Brother Fu's fifth-watch river-wind call.
- Buy a bowl of hot broth from `song_zhou_sao` (or ask about Wang Er's father).
- Inspect the flat river stones `song_wang_er` copied from his father's old deck-notes (showing a safe right-hand line under the arch and the words *"third step — hold east"*).
- Agree to meet Brother Fu at `the pagoda` (`13:00–16:30`) to read the river from above.

### Spoken Lines
- `song_brother_fu` *(striking iron plate: clang, clang, clang)*: "Fifth watch! East wind rising! High water on the Bian!" — 「五更了！東風起！汴河漲大水！」
- `song_zhou_sao` *(tapping pot rim three times, slipping Wang Er a rib)*: "Eat up, Wang Er. School starts soon." — 「快吃，王二。學堂快點卯了。」
- `song_wang_er` *(holding up a charcoal-marked river stone)*: "My dad wasn't drunk. Look what he drew on the plank." — 「我爹沒喝醉。你看他在船板上畫的。」
- `player` *(reading the stone)*: "'Third step under — keep east of the white seam.'" — 「『三階沒水，靠白浪東側行』。」
- `song_wang_er`: "Nobody listens to a kid. Uncle Meng tries, though." — 「沒人聽小孩的。只有孟叔信。」
- `song_brother_fu`: "I see a white seam from the pagoda top every high spring." — 「每逢春漲，我在塔頂總看見一道白浪線。」
- `song_brother_fu`: "Come to the pagoda after noon. Look with your own eyes." — 「午後來塔上。你自己瞧瞧。」
- `song_zhou_sao`: "And come to the night market tonight. I'll save red bowl-lanterns." — 「晚上來夜市。我留幾盞紅紙河燈給你們。」

### Open Paths & Choices
1. **Meet Brother Fu at `the pagoda` after noon** → `song_03_pagoda`
2. **Take Wang Er's stone note straight to Meng Hu on `the big boat`** → `song_04_big_boat`
3. **Visit Zhou Sao at `the night market` tonight** → `song_05_night_market`
4. **Pause at `the river bank` to step back to 1910** → `song_00_return_bank`

### Walk Away / Come Back Later
- Missed the `04:30–05:30` dawn window? No dead end! Every afternoon `15:30–18:00`, `song_wang_er` sits at `the market by the playhouse` copying signs onto stones and shows you the exact same charcoal river stone there. Meanwhile `song_brother_fu` is at `the pagoda` every afternoon `13:00–16:30`.

### Solo vs. With a Friend
- **Solo:** You eat a hot bowl, inspect the stone, and get both afternoon/night leads.
- **With a Friend:** Your friend can match Brother Fu's three-beat cadence on a spare soup-bowl spoon (earning a chuckle from Zhou Sao and a second free pork rib!) while you trace Wang Er's charcoal stone into your notebook.

### 1910 Notebook After This Step
- **EN:** `Wang Er copied his father's note onto river stone: "Third step under — keep east of the white seam." Brother Fu sees that seam from the pagoda.`
- **ZH:** `王二把父親遺言抄在河石上：「三階沒水，靠白浪東側行。」釋福師父說塔頂能望見那道白浪。`

---

## Scene `song_03_pagoda` — Reading the Standing V-Ripple (`高塔望水紋`)

- **Era:** `song`
- **Place ID:** `high up in the pagoda` *(entered from `the pagoda`)*
- **Time of Day:** `13:30–16:00` (Matches `song_brother_fu`'s exact `ag/city-life` ordinary schedule: `13:00–16:30` at `the pagoda`)
- **Who Is There:** `song_brother_fu`, `player` (+ optional `friend`)
- **What Starts the Scene:** Player climbs from `the pagoda` to `high up in the pagoda` while `song_brother_fu` is there (can be done BEFORE or AFTER `song_02_dawn_gate` and `song_04_big_boat`!).
- **What Ends the Scene:** Player spots and aligns the standing V-ripple beneath `the Rainbow Bridge` (Clue #1 recorded) and descends to `song_04_big_boat`, `song_05_night_market`, or `song_06_bridge_rescue`.

### What the Player Sees
Wind snaps red prayer ribbons along the timber balcony `high up in the pagoda`. All of Bianjing spreads below — tiled roofs, `Fan Lou`, and the brown ribbon of the Bian River. Looking down at `the Rainbow Bridge`, its arched timber deck spans cleanly from bank to bank with zero piers — **yet just left of center beneath the shadow of the arch, the muddy water splits in a sharp, motionless white V-ripple** that never moves downstream.

### What the Player Can Do
- **Hands & Feet mini-beat:** Walk around the upper gallery rail in the breeze to line up the bridge arch with two rooftop landmarks (the quay shed and the south willow) so you can judge *how far left of center* the V-ripple sits.
- Talk with `song_brother_fu`.
- Climb back down whenever you want.

### Spoken Lines
- `song_brother_fu`: "Wind's stiff up here. Hold the rail." — 「高處風硬。扶穩欄杆。」
- `song_brother_fu` *(pointing down at the bridge)*: "Look left of center. The water splits, then stays still." — 「看橋洞偏左。水裂開了，白浪卻不動。」
- `player`: "No bridge pier sits there. That ripple only forms over submerged rock or timber." — 「那裡沒橋墩。只有水底藏了石頭或大木，才起定浪。」
- `song_brother_fu`: "Only shows when the third quay step goes under." — 「只有水漫過第三級石階才顯出來。」
- `song_brother_fu`: "Tell Meng Hu. Two boat-lengths east of that white V is clear." — 「去告訴孟虎。白浪往東兩船寬，水路是清的。」

### Open Paths & Choices
1. **Go straight to Meng Hu on `the big boat` to measure the depth** → `song_04_big_boat`
2. **Wait for dusk and meet Zhou Sao at `the night market`** → `song_05_night_market`
3. **If you already have depth + lanterns (or want to try early), head to `the Rainbow Bridge` on high-water afternoon** → `song_06_bridge_rescue`
4. **Return to 1910 via `the river bank`** → `song_00_return_bank`

### Walk Away / Come Back Later
- If you walk downstairs before lining up the sightline, Brother Fu says *"The river will wait till dusk"* and the V-ripple remains visible anytime you climb back up during daylight.

### Solo vs. With a Friend
- **Solo:** You walk the rail, mark the left-of-center bearing in your notebook, and descend.
- **With a Friend:** One player stays `high up in the pagoda` waving a cloth scarf while the other walks down onto `the river bank` to pace off the exact alignment by eye — giving an even tighter bearing for the bridge rescue!

### 1910 Notebook After This Step
- **EN:** `From high up in the pagoda, a fixed white V-ripple sits left of center under Rainbow Bridge. No pier — something solid is hidden underwater.`
- **ZH:** `從塔頂望見虹橋偏左有一道不動的白浪。河裡沒橋墩——水底下藏了硬物。`

---

## Scene `song_04_big_boat` — Sounding the Hidden Snag (`大船測水深`)

- **Era:** `song`
- **Place ID:** `the big boat`
- **Time of Day:** `14:00–16:30` (Matches `song_meng_hu`'s exact `ag/city-life` ordinary schedule: `13:30–17:00` at `the big boat`; if visiting `17:00–19:30`, he is right beside it on `the river bank`)
- **Who Is There:** `song_meng_hu`, `player` (+ optional `friend`)
- **What Starts the Scene:** Player boards `the big boat` (or hails Meng Hu from `the river bank`) to test the channel depth with his bronze plumb-bob.
- **What Ends the Scene:** Player drops the knotted sounding-line off the bow skiff, strikes the sunken weir-block at **four *chi***, and logs Clue #2 — opening `song_05_night_market`, `song_03_pagoda`, or `song_06_bridge_rescue`.

### What the Player Sees
Timber ribs creak beneath your feet on `the big boat`. Coiled hemp lines smell of river mud and pine tar. Meng Hu unties his small side skiff and hands you the **knotted hemp sounding-line** weighted with his **bronze river plumb-bob (`測水銅錘`)** — one knot every *chi* (`尺`). Drifting near the upper lip of `the Rainbow Bridge` shadow, the muddy current pulls hard at the oar.

### What the Player Can Do
- **Hands & Feet mini-beat:** Toss a wood chip to judge drift, then pay out the knotted sounding-line in three casts (right channel, center, left-of-center) and count the knots when the bronze weight hits bottom:
  - Right/east channel: **10 *chi* (`十尺`)** — soft mud, clear!
  - Center channel: **9 *chi* (`九尺`)** — clear!
  - Left-of-center channel: **CLANK! 4 *chi* (`四尺`)** — hard dressed stone and splintered oak timber!
- Pull up the bronze plumb-bob and inspect the fresh scrape of pale river-moss and oak splinter stuck to its base.

### Spoken Lines
- `song_meng_hu`: "Drop it slow. Count the knots as they slip." — 「慢點放。數著繩結走。」
- `player` *(east cast)*: "Ten knots. Soft mud." — 「十個結。軟泥底。」
- `player` *(left-of-center cast — line jerks hard!)*: "Four knots! It hit solid stone!" — 「才四個結！砸到硬石頭了！」
- `song_meng_hu` *(hauling the bronze weight up, scraping a splinter off its base)*: "Dressed weir-stone and old sluice oak. Washed down from upriver!" — 「條石配舊水閘木。從上游沖下來的！」
- `song_meng_hu`: "At low water boats pass beside it. At the third step, the fast current shoves keels straight onto its lip!" — 「水淺時船繞得開。漲到第三階，急流直接把船底推上去！」
- `player`: "Wang Er's father wasn't careless. Nobody could see it under brown water." — 「王二他爹沒大意。渾水底下誰也瞧不見。」
- `song_meng_hu` *(quiet, gripping the oar)*: "Now we know. Tomorrow's surge, we need something bright on the water to mark that edge." — 「這下明白了。明兒過橋，水面上得有亮東西標出那道邊。」

### Open Paths & Choices
1. **Go to `the night market` (`21:30–23:00`) to get Zhou Sao's red oil-paper bowl-lanterns** → `song_05_night_market`
2. **Climb `high up in the pagoda` with Brother Fu (if not done yet)** → `song_03_pagoda`
3. **Visit `the Lotus playhouse` tonight (optional Tang → Song link)** → `song_05b_playhouse`
4. **Attempt the afternoon bridge run right away (`trouble` high water)** → `song_06_bridge_rescue`
5. **Step back to 1910 via `the river bank`** → `song_00_return_bank`

### Walk Away / Come Back Later
- If you drop only one cast and hop back ashore, Meng Hu coils the line and says *"Come back before high water."* Your completed casts stay recorded.

### Solo vs. With a Friend
- **Solo:** Meng Hu holds the steering oar against the current while you cast and count the sounding knots.
- **With a Friend:** Your friend works the bow oar to hold the skiff steady inside the eddy (simple rhythm balance) while you drop the plumb-bob, letting you pull up an extra sliver of iron sluice-bolt as proof!

### 1910 Notebook After This Step
- **EN:** `Found it. Four chi deep, left of center under Rainbow Bridge: a washed-down stone-and-oak weir-block. Not a ghost — a blind snag that only grabs deep hulls at the third flood step.`
- **ZH:** `查清了。虹橋偏左水下四尺，卡著一塊上游沖來的石木閘墩。不是水鬼——水漲三階，急流才把深底船推上去。`

---

## Scene `song_05_night_market` — Rib Broth & Red Paper Lanterns (`夜市紅燈`)

- **Era:** `song`
- **Place ID:** `the night market`
- **Time of Day:** `21:30–23:00` (Exact `ag/city-life` ordinary match: `song_zhou_sao` sells at `the night market` `16:30–24:00`, and `song_meng_hu` eats with her there `21:30–23:00`!)
- **Who Is There:** `song_zhou_sao`, `song_meng_hu`, `player` (+ optional `friend`)
- **What Starts the Scene:** Player walks into the bright, curfew-free `the night market` at night.
- **What Ends the Scene:** Player compares clues with Meng Hu & Zhou Sao over hot broth, borrows a wicker basket of **floating red oil-paper bowl-lanterns**, and prepares for tomorrow's `16:00` high-water run (`song_06_bridge_rescue`).

### What the Player Sees
Curfew-free Bianjing blazes past ten at night. Paper lanterns bob outside `Fan Lou` and down the length of `the night market`. Smoke from fried dough and spiced pork ribs drifts across **Zhou Sao's** steaming cauldron. **Meng Hu** sits on a low wooden stool resting his calloused hands around a clay bowl. Beside Zhou Sao's charcoal stove sits a dry wicker basket stacked with **six red oil-paper bowl-lanterns** weighted with tallow stubs.

### What the Player Can Do
- Eat a bowl of hot pork-rib broth with `song_zhou_sao` and `song_meng_hu`.
- Share what you found (sunken weir-block / V-ripple / Wang Er's stone note).
- Borrow Zhou Sao's basket of floating red oil-paper lanterns to drop off `the Rainbow Bridge` rail tomorrow afternoon, marking the snag line in real time.
- Ask Zhou Sao about `the Lotus playhouse` nearby (points to optional `song_05b_playhouse`).

### Spoken Lines
- `song_zhou_sao`: "Sit! Curfew's for other dynasties. Broth is still hot." — 「坐！宵禁那是別朝的事。湯還滾著。」
- `song_meng_hu` *(low voice)*: "A sunken weir-block, Sister Zhou. Four chi down. That's what took Old Wang." — 「周嫂，水底下卡了塊舊閘墩，深才四尺。老王就是撞上它。」
- `song_zhou_sao` *(setting her ladle down softly)*: "Good. Let the dock gossips shut their mouths." — 「好。叫碼頭上那些碎嘴閉上嘴。」
- `song_zhou_sao` *(pushing the wicker basket forward)*: "Take these six red bowl-lanterns. Oil-paper won't sink fast." — 「這六盞紅紙油燈拿去。油紙托著，沉得慢。」
- `player`: "Toss them off the bridge rail right ahead of the boat — they'll trace the snag line." — 「船到前從橋欄扔下水，燈光一漂就能標出暗礁邊。」
- `song_meng_hu`: "Tomorrow at four, the flood peaks. Meet us on Rainbow Bridge." — 「明兒申時水勢最頂。虹橋上見。」

### Open Paths & Choices
1. **Head to `the Rainbow Bridge` for tomorrow's `16:00` high-water run** → `song_06_bridge_rescue`
2. **Catch Wu Xiaoyi's late show at `the Lotus playhouse` first (optional Tang → Song cameo)** → `song_05b_playhouse`
3. **Finish any skipped clue first (`song_03_pagoda` or `song_04_big_boat`)** → `song_03_pagoda` / `song_04_big_boat`
4. **Return to 1910 via `the river bank`** → `song_00_return_bank`

### Walk Away / Come Back Later
- If you visit `the night market` earlier (`16:30–21:30`), `song_zhou_sao` is already there alone; she still hands you the six red oil-paper lanterns and tells you Meng Hu comes by at `21:30` and runs the bridge at `16:00` on high-water afternoon.
- Walking away leaves the lantern basket ready whenever you want to pick it up.

### Solo vs. With a Friend
- **Solo:** Zhou Sao promises she and Brother Fu will stand on the south rail of `the Rainbow Bridge` tomorrow to toss the red lanterns while you handle the boat.
- **With a Friend:** Your friend takes the wicker lantern basket directly from Zhou Sao — locking in their co-op station on `the Rainbow Bridge` rail for tomorrow's rescue!

### 1910 Notebook After This Step
- **EN:** `Zhou Sao lent six floating red oil-paper bowl-lanterns. Tomorrow at 16:00, Meng Hu shoots Rainbow Bridge at peak spring flood.`
- **ZH:** `周嫂借了六盞紅紙油燈。明兒下午四點春汛最高，孟虎的大船要闖虹橋。`

---

## Scene `song_05b_playhouse` — Optional Cross-City Link 7: *The Bitter Line on the Lotus Stage* (`瓦舍聽戲 · 唐宋呼應`)

- **Era:** `song`
- **Place ID:** `the Lotus playhouse`
- **Time of Day:** `19:30–21:30` (Exact `ag/city-life` ordinary match: `song_wu_xiaoyi` is at `the Lotus playhouse` `19:30–21:30`, performing on `the stage of the Lotus playhouse` `13:00–17:00` & `21:30–23:00`)
- **Who Is There:** `song_wu_xiaoyi`, `player` (+ optional `friend`)
- **What Starts the Scene:** Completely optional! Player enters `the Lotus playhouse` any evening.
- **What Ends the Scene:** Player hears the Tang-linked line from *The World Inside a Pillow*, chats briefly with Wu Xiaoyi, and steps back out to `song_05_night_market` or `song_06_bridge_rescue`.

### What the Player Sees
Warm lamp-oil light fills the packed timber benches of `the Lotus playhouse`. Before stepping back onstage, **Wu Xiaoyi** taps the beat of a slow *ci* tune against her collarbone with two fingers. On the painted stage, a prop clay pot of yellow millet steams beside a cardboard porcelain pillow for tonight's crowd-favourite *World Inside a Pillow* (`枕中記`) skit.

### What the Player Can Do
- Listen to Wu Xiaoyi run her closing line before the gong strikes.
- Ask where that unusual extra line came from (works whether you visited 750 Tang **before** OR **after** 1100 Song!).
- Leave anytime.

### Spoken Lines
- `song_wu_xiaoyi` *(tapping her collarbone twice, rehearsing in a clear voice)*: "'A crooked ladder is still the only ladder in Chang'an.'" — 「『歪梯子也是長安城裡唯一的梯子。』」
- `player` *(if Tang visited first)*: "Wait — that line isn't in the printed tale. I heard Lu Shi say it!" — 「等等——刻本裡沒有這句。我親耳聽盧生說過！」
- `player` *(if Song visited first)*: "Sharp line. Did the playwright write that?" — 「這句真狠。是戲班新寫的？」
- `song_wu_xiaoyi` *(smiling)*: "Old troupe prompt-book from Chang'an. Folks laugh when the millet boils." — 「長安傳下來的老戲本。黃粱一滾，台下就笑翻了。」

### Open Paths & Choices
1. **Step out to `the night market`** → `song_05_night_market`
2. **Head toward `the Rainbow Bridge` on high-water afternoon** → `song_06_bridge_rescue`
3. **Return to 1910 via `the river bank`** → `song_00_return_bank`

### Walk Away / Come Back Later
- Totally optional; skipping it never blocks the Song main story, and you can still watch Wu Xiaoyi's show after finishing the bridge rescue.

### Solo vs. With a Friend
- **Solo:** Quiet goosebump cross-era note.
- **With a Friend:** Your friend can toss three copper cash onto the wooden stage tray for a quick extra *ci* stanza from Wu Xiaoyi.

### 1910 Notebook After This Step
- **EN:** `At the Lotus playhouse, Wu Xiaoyi spoke a line from an old Chang'an prompt-book: "A crooked ladder is still the only ladder in Chang'an."`
- **ZH:** `在瓦舍蓮花戲樓，吳小乙唸了句長安老戲詞：「歪梯子也是長安城裡唯一的梯子。」`

---

## Scene `song_06_bridge_rescue` — Hands & Feet Climax: *The Arch Above the Current* (`虹橋搶桅`)

- **Era:** `song`
- **Place ID:** `the Rainbow Bridge` *(transitioning onto `the big boat` directly beneath the arch!)*
- **Time of Day:** `16:00–17:15` (Exact `ag/city-life` **`trouble` high-water day** match: `song_meng_hu`, `song_zhou_sao`, and `song_brother_fu` are ALL scheduled at `the Rainbow Bridge` `16:00–17:30`, while `song_wang_er` watches from `the quay` `15:00–17:30`!)
- **Who Is There:** `song_meng_hu`, `song_zhou_sao`, `song_brother_fu`, `player` (+ optional `friend`)
- **What Starts the Scene:** Player steps onto `the Rainbow Bridge` at `16:00` high water (triggered anytime after `song_01_quay`, best with clues from `song_03_pagoda`, `song_04_big_boat`, and `song_05_night_market`!).
- **What Ends the Scene:** `the big boat` drops its mast, swings two boat-lengths east of the sunken weir-block, and shoots cleanly beneath the pierless wooden arch → `song_07_quay_aftermath`.

### What the Player Sees
The iconic *Qingming Shanghe Tu* moment alive in roaring color. Brown floodwater surges beneath the soaring, **pierless** cantilevered wooden ribs of `the Rainbow Bridge`. Bystanders lean over the wooden rails shouting warnings. Fifty paces upstream, `the big boat` hurtles down the current — **its tall oak mast stuck halfway down**, the rain-swollen wooden locking-pin jammed tight in the tabernacle! If the spar stays up, it will smash the bridge timbers; if Meng Hu swings wide left without markers, the keel will slam straight into the sunken weir-block!

### What the Player Can Do (Hands & Feet — Little Talk!)
Four crisp physical actions in rapid flow — no long speeches:
1. **Mark the Snag (Bridge Rail):** Toss Zhou Sao's red oil-paper bowl-lanterns into the surge right ahead of the left-of-center V-ripple so the dark snag boundary glows red on the brown river. *(If player skipped `song_05_night_market`, Brother Fu tosses bright dry straw bundles instead — harder to read, still winnable!)*
2. **Drop the Guide-Line & Leap:** Drop the weighted hemp bow-line from `the Rainbow Bridge` rail down to Meng Hu's crew, then vault cleanly onto the pitching foredeck of `the big boat` as it closes to twenty paces!
3. **Three Timed Mallet Strikes:** Grab the wooden caulking mallet beside the mast-foot and land **three rhythmic strikes** on the rain-swollen oak mast-pin (`一、二、三！`) — *CRACK!* The pin shoots free and the heavy spar hinges flat down onto the deck rack with three feet to spare!
4. **Heave the Stern Sweep East:** Sprint aft and lean your full weight alongside Meng Hu onto the giant stern steering-sweep, swinging the hull two boat-lengths **east** of the glowing red lanterns — shooting clean under the cantilevered wooden arch as the bridge crowd roars!

### Spoken Lines *(Short, shouted over water — zero speeches!)*
- `song_brother_fu` *(pointing upriver)*: "The mast pin's jammed! Clear the rail!" — 「桅梢卡死了！橋欄讓開！」
- `song_zhou_sao` *(tossing a lit red lantern down)*: "Watch the red lights! Stay east!" — 「看紅燈！往東靠！」
- `song_meng_hu` *(from the pitching deck)*: "Throw the bow line! Jump now!" — 「扔纜繩！跳下來！」
- `player` *(striking the mallet)*: "One — two — loose!" — 「一——二——鬆了！」
- `song_meng_hu` *(heaving the sweep)*: "Hard east! Past the red lights — pull!" — 「死往東扳！繞過紅燈——拉！」
- `song_zhou_sao` *(cheering as the hull clears the arch)*: "Clear! Clean through!" — 「過了！平平安安過去了！」

### Open Paths & Choices (Including Mistake Recovery!)
- **Clean pass (all clues + timed strikes):** `the big boat` glides clear with zero hull scrape → `song_07_quay_aftermath`.
- **Rough pass (skipped clues or missed one mallet beat):** The hull scrapes a splinter off the weir-block rim and shipping water splashes the cargo, *but* Meng Hu and the bridge rope-haulers pull her through upright; nobody drowns → `song_07_quay_aftermath` (slightly saltier banter, same warm heart).
- **Abort / Step Off Before Starting:** If you step off `the Rainbow Bridge` before the horn sounds, Meng Hu holds at the upper mooring bollard until you return at the next afternoon surge.

### Walk Away / Come Back Later
- Cannot soft-lock: if you miss the timing completely, the bow-rope catches on the east bollard, the barge backs into the quay eddy to re-rig, and Meng Hu wipes his brow (*"Pin swelled tighter than I thought — breathe and try the next eddy"*), letting you retry immediately OR walk away to gather missing clues first!

### Solo vs. With a Friend
- **Solo:** `song_zhou_sao` and `song_brother_fu` toss the floating red lanterns from the south rail and lead bystanders hauling the bow guide-line while **you** leap onto `the big boat`, hammer the mast-pin loose, and heave the stern sweep with Meng Hu.
- **With a Friend:** **Split-station co-op!** While the host leaps onto `the big boat` to hammer the swollen mast-pin and heave the stern sweep, the **visiting friend** stays on `the Rainbow Bridge` rail — timing the throws of Zhou Sao's red oil-paper lanterns into the fast water to trace the exact snag edge in real time, then grabbing the bow stabilizer rope to haul taut with Zhou Sao and Brother Fu!

### 1910 Notebook After This Step
- **EN:** `We brought the big boat clean under Rainbow Bridge — mast dropped, keel two lengths east of the red lanterns. The whole bridge cheered.`
- **ZH:** `大船平平安安過了虹橋——放倒大桅，船底繞在紅燈東側兩船外。滿橋都在叫好。`

---

## Scene `song_07_quay_aftermath` — Clearing a Father's Name (`碼頭聚首 · 洗清舊名`)

- **Era:** `song`
- **Place ID:** `the quay`
- **Time of Day:** `17:30–18:30` (Exact `ag/city-life` **`trouble` day** match: `song_meng_hu`, `song_wang_er`, `song_zhou_sao`, and `song_brother_fu` ALL gather together at `the quay` `17:30–18:30`!)
- **Who Is There:** `song_meng_hu`, `song_wang_er`, `song_zhou_sao`, `song_brother_fu`, `player` (+ optional `friend`)
- **What Starts the Scene:** `the big boat` ties up at `the quay` right after shooting `the Rainbow Bridge` (`song_06_bridge_rescue`).
- **What Ends the Scene:** Meng Hu and Wang Er walk with you to `the smithy` to notch the bronze plumb-bob (`song_08_smithy_mark`), or you linger on `the quay` and walk away freely.

### What the Player Sees
Golden late-afternoon light hits wet stones along `the quay`. `the big boat` rocks gently against its mooring posts. All four — **Meng Hu**, **Wang Er**, **Zhou Sao**, and **Brother Fu** — stand together at the top of the third flood step. Wang Er clutches his charcoal river stone tightly against his chest while dock porters murmur with newfound respect about the hidden weir-block.

### What the Player Can Do
- Listen as Meng Hu tells the dock porters plainly what sank Wang Er's father three springs ago.
- Choose what to say to `song_wang_er` (praise his father's notes, praise his own sharp eye, or quietly pat his shoulder).
- Follow Meng Hu and Wang Er to `the smithy` (`song_08_smithy_mark`).

### Spoken Lines
- `song_meng_hu` *(loud enough for the whole quay)*: "Hear me, everyone! Old Wang didn't drink. A sunken weir-block sits four chi down." — 「大夥聽著！老王沒喝酒。橋下四尺卡了塊舊閘墩！」
- `song_brother_fu`: "Every boatman will hear it on my fifth-watch rounds." — 「明兒五更敲牌，我把這話喊給全城船家聽。」
- `song_zhou_sao` *(wiping her eyes with her apron)*: "Now no mother's boy has to run blind." — 「往後誰家孩子行船，也不用摸黑了。」
- `song_wang_er` *(voice steady, holding up his river stone)*: "My dad knew the river." — 「我爹懂水路。」
- `player`: "He did. And your stone saved the boat today." — 「他懂。今天救船的，是你抄的石頭。」
- `song_meng_hu` *(untying his bronze plumb-bob from the bow)*: "Come to the smithy. Let's mark this bronze so nobody forgets the third step." — 「去鐵匠鋪。咱們在銅錘上打個記號，叫誰也忘不了第三階。」

### Open Paths & Choices
1. **Walk to `the smithy` with Meng Hu and Wang Er** → `song_08_smithy_mark`
2. **Stay to explore Bianjing first (come to `the smithy` later)** → `song_00_return_bank`

### Walk Away / Come Back Later
- If you wander off to eat or see a play first, Meng Hu waits at `the smithy` (`15:00–18:30`, his real `market_or_rest` smithy shift!) whenever you are ready to finish the mark.

### Solo vs. With a Friend
- **Solo:** Warm circle of four on the stone steps.
- **With a Friend:** Zhou Sao hands both players hot sesame cakes, and Brother Fu nods specifically to your friend for the lantern timing on the bridge rail.

### 1910 Notebook After This Step
- **EN:** `At the quay, Meng Hu cleared Wang Er's father before the whole dock. Next: the smithy to mark the third-step flood line on the bronze plumb-bob.`
- **ZH:** `在碼頭上，孟虎當眾替王二父親洗清了冤名。下一步：去鐵匠鋪，在測水銅錘上鑿下三階水線記號。`

---

## Scene `song_08_smithy_mark` — The Notch on the Shoulder (`鐵匠鋪鑿記`)

- **Era:** `song`
- **Place ID:** `the smithy`
- **Time of Day:** `18:30–19:00` (Or `15:00–18:30` next day, matching `song_meng_hu`'s `market_or_rest` shift at `the smithy`)
- **Who Is There:** `song_meng_hu`, `song_wang_er`, `player` (+ optional `friend`)
- **What Starts the Scene:** Player enters `the smithy` with Meng Hu and Wang Er after `song_07_quay_aftermath`.
- **What Ends the Scene:** You steady the bronze plumb-bob on the anvil while Meng Hu punches **one crisp horizontal notch** into its shoulder and places it in Wang Er's palm — unlocking the closing return to 1910 (`song_09_return_1910` via `song_00_return_bank`).

### What the Player Sees
Orange forge-embers glow inside `the smithy`. On the cold iron anvil rests **Meng Hu's bronze river plumb-bob** — smooth, unmarked, waiting. Meng Hu picks up a short steel cold-chisel (`冷鑿`) and a light hammer.

### What the Player Can Do
- **Hands & Feet mini-beat:** Hold the bronze plumb-bob steady against the anvil corner with leather tongs while Meng Hu aligns the steel punch — tap once on cue (`叮！`) to strike one clean horizontal **third-step warning notch** into its bronze shoulder.
- Watch Meng Hu tie fresh hemp cord through the ring and close **Wang Er's** fingers around the warm bronze.
- Walk back down to `the river bank` (`song_00_return_bank`) to return to 1910 — or keep living in Song Bianjing as long as you like.

### Spoken Lines
- `song_meng_hu`: "Hold the tongs steady. One clean strike." — 「夾穩了。一下就成。」
- `player` *(as the punch rings: DING!)*: "There. The exact notch." — 「成了。就是這道鑿口。」
- `song_meng_hu` *(putting the plumb-bob into Wang Er's hands)*: "Yours now, boy. Keep it dry. Pass it on." — 「歸你了，小子。收好。往後傳下去。」
- `song_wang_er` *(thumbing the crisp notch)*: "Third step under — keep east. I won't forget." — 「三階沒水，靠東走。我忘不了。」
- `song_meng_hu` *(clapping your shoulder)*: "Where are you off to next, stranger?" — 「外鄉人，你下一程去哪兒？」

### Open Paths & Choices
1. **"Home — a long way downriver."** → `song_00_return_bank` *(leads straight into `song_09_return_1910`)*
2. **"Staying a while. Bianjing's broth is too good."** → `song_00_return_bank` *(remain in open-world Song freely; return anytime)*

### Walk Away / Come Back Later
- Once the notch is struck, the Song main story flag (`song_notch_marked`) is complete forever. You can stay in 1100 Bianjing for weeks playing side stories, or step back to 1910 immediately.

### Solo vs. With a Friend
- **Solo:** You hold the tongs; Meng Hu strikes the steel punch.
- **With a Friend:** One player holds the bronze plumb-bob steady in the tongs while the visiting friend swings the small hammer to strike the notch on Meng Hu's count!

### 1910 Notebook After This Step
- **EN:** `One crisp punch-notch on the plumb-bob shoulder. Meng Hu gave it to Wang Er. Eight hundred years later, his family's refugee road south brought it to my town.`
- **ZH:** `銅錘肩上鑿下一道齊整凹痕。孟虎把它交給了王二。八百年後，南渡的路把它帶到了我家小鎮。`

---

## Scene `song_09_return_1910` — Recognizing the Mark in 1910 (`重返一九一〇 · 認出鑿口`)

- **Era:** `late`
- **Place ID:** `a stall in the street`
- **Time of Day:** Same 1910 morning/afternoon (`10:30–17:00`)
- **Who Is There:** `late_hangzhou_dealer`, `player` (+ optional `friend`)
- **What Starts the Scene:** Player returns to 1910 from `song_00_return_bank` after completing `song_08_smithy_mark`.
- **What Ends the Scene:** Player closes the Song chapter entry in the 1910 notebook (1 of 8 relics recognized!) and returns cleanly to the open 1910 world (`open_04_town_hub` / `open_05_curio_fair`).

### What the Player Sees
Rushing Bian River water fades back into the quiet lap of the 1910 canal. You stand before the blue-cloth mat on `a stall in the street`, empty-handed except for the heavy **Song bronze river plumb-bob** resting in your palm. Nothing on the mat has changed — **the crisp horizontal smithy punch-notch was already there before you ever left**, and now your thumb fits right into it with a quiet ache.

### What the Player Can Do
- Choose what to tell the Hangzhou boat-dealer (tell him the plain truth about Meng Hu & Wang Er, smile and stay quiet, or jot your 1910 notebook entry right away).
- Walk freely back into 1910 to pick your next relic (Tang, Shang, Six Dynasties, Ming, Chunqiu, Qin, or Han) — or take a break at `the tea house`.

### Spoken Lines
- `late_hangzhou_dealer`: "Well? Feel the water-ghost's bite on the shoulder?" — 「怎麼樣？摸著肩上那道水鬼牙印了吧？」
- `player` *(smiling, setting the bronze gently on the blue cloth)*: "Not a ghost. Just a boatman keeping a promise to a boy." — 「不是水鬼。是一個船夫，守了對孩子的約定。」
- `late_hangzhou_dealer` *(blinking)*: "Heh. Plain stories don't fetch silver, young master." — 「嘿。平平常常的事，可賣不出銀子呀，小先生。」
- `player`: "Maybe they're worth more than two hundred dollars." — 「說不定，比兩百塊銀圓更值錢。」

### Open Paths & Choices
1. **Inspect another curio-fair relic (e.g., Peddler Jin's Tang mirror)** → `open_05_curio_fair`
2. **Walk back into town (Pan Deming's medicine shop, tea house, temple, iron shop, street gate)** → `open_04_town_hub`

### Walk Away / Come Back Later
- Song chapter is marked **Recognized (`已認出`)** in your 1910 ledger. Touching the plumb-bob again still lets you revisit 1100 CE Song Bianjing anytime (with the living-world calendar now running freely across all Song feasts!).

### Solo vs. With a Friend
- **Solo:** Quiet recognition beat closing Page 7 of the ledger.
- **With a Friend:** If your friend ran the bridge rail with you, the dealer adds a joking remark about *"two river-rats staring at one lump of bronze"* and both players' ledgers record the Song entry together.

### 1910 Notebook After This Step
- **EN:** `[Song — Complete] Legend: Rainbow Bridge water-ghost. Truth: a washed-down weir-block, four chi deep. Names kept: Meng Hu, Wang Er, Zhou Sao, Brother Fu.`
- **ZH:** `【宋·已記】傳說：虹橋水鬼。實事：水下四尺沖來的舊閘墩。留名：孟虎、王二、周嫂、釋福。`

---

## Separate Build List — What Has To Be Built (`song.md`)

### 1. Places
- **Zero new Song place IDs required!** Every single Song scene runs on verified existing places in `experiments/daily-life/cities/song/places.json`: `the quay`, `the river bank`, `the gate square`, `the pagoda`, `high up in the pagoda`, `the big boat`, `the market by the playhouse`, `the night market`, `the Lotus playhouse`, `the Rainbow Bridge`, `the smithy`.
- **Small geometry check / prop additions on existing places:**
  - Verify `the Rainbow Bridge` mesh has **no mid-river piers** (clear cantilevered timber arch) and clear water headroom underneath for `the big boat` to approach and lower its mast.
  - Add a visible **3-step carved stone flood gauge** on the river edge of `the quay` (with third step submerged during Qingming high water).
  - Add a subtle fixed **white V-ripple water decal** left-of-center beneath `the Rainbow Bridge` visible from `high up in the pagoda` and `the Rainbow Bridge`.

### 2. Objects
- Cast **bronze river plumb-bob (`測水銅錘`)** on knotted hemp sounding-line (two states: **unnotched** in Song scenes `01–07`, **notched** after `song_08_smithy_mark` and in 1910).
- Small **floating wood chips** tossed by Meng Hu to read current drift.
- **Wang Er's flat charcoal-marked river stones** (legible close-up texture: `三階沒水，靠東行`).
- **Brother Fu's iron fifth-watch dawn plate & mallet** (`報曉鐵牌`).
- **Zhou Sao's wicker basket + 6 floating red oil-paper bowl-lanterns** (glowing orange-red on dark/brown river water).
- **Jammed oak mast-pin + hinged barge mast + caulking mallet + giant stern steering-sweep** on `the big boat`.
- **Weighted hemp bow guide-line** dropped from `the Rainbow Bridge` rail.
- **Steel cold-chisel (`冷鑿`), leather tongs & small forge hammer** on `the smithy` anvil.
- Optional prop at `the Lotus playhouse`: steaming clay millet pot & painted pillow.

### 3. Movements
- `meng_spit_and_toss`: Meng Hu spitting into palms and flicking a wood chip off the bow.
- `fu_strike_dawn_plate`: Steady 3-beat iron-plate strike while walking `the gate square`.
- `zhou_ladle_tap`: Zhou Sao tapping ladle three times on pot rim and ladling broth.
- `plumb_bob_drop_count`: Lowering knotted sounding-line off boat rail with tactile jerk/clank feedback at 4 knots vs. 10 knots.
- `lantern_rail_toss`: Aimed toss of floating red bowl-lanterns from `the Rainbow Bridge` rail into moving current (host solo NPC or visiting friend co-op!).
- `bridge_to_boat_leap`: Clean jump from bridge step/rail onto pitching foredeck of `the big boat`.
- `mast_pin_three_strikes`: 3-beat rhythmic mallet strike freeing the jammed oak pin and triggering the mast-lowering hinge animation.
- `stern_sweep_heave`: Two-handed leaning push on the giant stern oar turning the hull east.
- `anvil_tongs_punch`: Holding the bronze plumb-bob steady on the anvil for one crisp chisel strike.

### 4. Sounds
- Swollen spring Bian River rush (deeper roar under the wooden arch of `the Rainbow Bridge`).
- Wood-chip plop, wet hemp-rope creak, and **bronze-on-stone clank** when the plumb-bob hits the 4-*chi* weir-block.
- Fifth-watch three-beat **iron dawn plate** (`鐺、鐺、鐺`) answered by three soft iron-ladle taps on a soup pot.
- High-altitude wind whistling through prayer ribbons `high up in the pagoda`.
- Curfew-free `the night market` hum: sizzling broth, distant `Fan Lou` chatter, soft *pipa* / *ci* hum near `the Lotus playhouse`.
- Climax foley: creaking jammed mast timber, shouting crowd on `the Rainbow Bridge`, three sharp wood-mallet cracks (`咚、咚、咔！`), rushing bow wake, roaring bridge cheer.
- Single bright metallic **steel-on-bronze `叮！`** chime in `the smithy` when the third-step notch is cut.
