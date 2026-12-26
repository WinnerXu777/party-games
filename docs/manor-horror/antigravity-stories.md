# Eight Stories, Told Better

## Three best points

1. **Eight real tales you can retell after the night:** Every story moves cleanly across the opening watches (`stage/hall -> +house -> +grotto`) along one unbroken thread—glass, mask, shoe, hair, stopped hour, night flute, unsent invitation, dark storyteller—and ends strictly on its single most frightening moment in the third watch.
2. **All five best moments woven in cleanly:** The empty seat that drinks (`letter`), the robe that goes quiet behind you (`mask`), the lanterns you put out yourself (`fan`), the clock that ticks although it is pinned (`seal`), and the master's cap that is gone (`seal`) all work with today's verbs and places, with at most one optional `"later"` upgrade per story.
3. **Strictly checked against the live engine:** Drop-in [antigravity-stories.json](antigravity-stories.json) passes `test-tasks.js` (including 700 simulated 2–8 player nights) and `test-words.js`, keeps every consecutive step `<= 55.9 m` (`<= 60 m` limit), and matches or beats the present `STORIES` overlap in every watch (`Watch 0: max place 9 vs 10`, `Watch 1: 2 vs 2`, `Watch 2: 2 vs 3`).

---

## 1. `mirror` — The Guest Inside the Glass 镜中人

*Tale: Somebody never left the bronze mirror backstage; you trace their reflection from glass to black water to painted eyes, down into the Stand-In's hidden mirror in the cave.*

- **Watch 1 (`story_mirror_1`):** `Someone is still in the bronze mirror. Find it and knock at the house.` / `铜镜里还留着人影。找到它，再去叩后院的门。`
  - `mirror` (`chestW/E`, `robesW/E`, `judge` · `open`, `raise`): Lid/cloth opens; bronze face catches lantern light and briefly shows a second shadow behind you. *Why:* This is the glass where the reflection started.
  - `screen` (`screen` · `stare`): Painted river mist shimmers along the lacquer as footsteps pause behind the wood. *Why:* The mirror's reflection points straight at the back screen of the stage.
  - `door` (`doorOut/In` · `strike` ×3, loud): Three hollow knocks echo into the back yard; a bolt shifts faintly on the far side. *Why:* Whoever was in the mirror left the stage for the family house.
- **Watch 2 (`story_mirror_2`):** `Follow their reflection from the well to the family's eyes.` / `顺着水井和画像的目光，追到镜前。`
  - `well|tree` (`well` · `stare`): Black well-water ripples without wind and holds a pale silhouette beside your lantern. *Why:* Still water is the first glass outside the stage door.
  - `portrait|front` (`portraitW/E` · `stare`): Painted eyes track your flame across the living room; dust drifts down from the frame. *Why:* The ancestor portraits watched them cross the hall.
  - `vanity|curtain` (`vanity` · `stare`): Beneath the lifted veil the lady's mirror clouds from the inside as if somebody breathed on it. *Why:* The reflection jumped from the water into the bedroom mirror.
- **Watch 3 (`story_mirror_3`):** `Follow the last glass into the rock, and turn your back on it.` / `追进假山最深处的镜子，背对着它。`
  - `lamp|table` (`passageLamp` · `still`): The tiny altar-back flame stretches thin as footsteps pass on the other side of the wall. *Why:* The reflection fled east across the bridge toward the rockery.
  - `blank|tree` (`blank` · `stare`): Wet stone glints at the cave fork; no name is carved, yet lantern light catches faint fingermarks. *Why:* Whoever hides in the mirror has no name on the family stone.
  - `dressing|robes` (`dressing` · `back` — **climax**): Turning your back on the Stand-In's hidden dressing mirror, a breath brushes your collar and stops when the hold ends. *Why:* To leave them behind in the glass, you must refuse to look back.
- **Later (1 max):** At `vanity`, a whisper calls your own outfit colour behind your neck while you stare into the glass (needs per-player outfit whisper audio + `lady.mirror` swap).

---

## 2. `mask` — The Nameless Actor's Entrance 白面入戏

*Tale: You uncover the white mask backstage, cue the nameless actor's entrance for the dead guests, and finish back on the stage with your back turned to the empty robe as the silk goes quiet.*

- **Watch 1 (`story_mask_1`):** `Find the white mask backstage, beat the drum, and light the dead's row.` / `找回后台的白面具，击鼓开场，照亮前排。`
  - `mask` (`CLOSETS` · `open`, `stare`): Pale opera mask stares up from the dark; its painted eyelids stay shut only while watched. *Why:* The night's last play cannot close without its mask.
  - `drum` (`drum` · `strike` ×3, loud): Three deep skin booms roll across the courtyard, calling the ghost and waking the stage. *Why:* Every entrance on this stage begins with three drum strokes.
  - `front` (`front1..5` · `raise`): Warm lantern light washes the five tables reserved for the dead; wood creaks softly under an empty seat. *Why:* The dead guests must see that the entrance has begun.
- **Watch 2 (`story_mask_2`):** `Cross to the hall and pay the actor's tribute to the dead.` / `过桥去祠堂，替戏子敬过亡灵。`
  - `rice|table` (`rice` · `raise`): Cold incense ash stirs beside the bowl of dead's rice as your flame warms the altar edge. *Why:* An actor who dies on stage owes a bowl before the tablets.
  - `bell|gong` (`bowlBell` · `strike` ×3, loud): Three bronze rings hang long in the dark hall, trembling through the rafters. *Why:* The bowl bell tells the hall the actor has come back.
  - `servant|curtain` (`servantBoy/Girl` · `back`): Paper rustles softly behind your shoulder while you keep your eyes away from the painted servant. *Why:* Paper attendants bow only when nobody looks at them.
- **Watch 3 (`story_mask_3`):** `Return to the stage, dress the empty robe, and turn your back.` / `回到戏台挂上戏服，背对着等它安静。`
  - `door` (`doorOut/In` · `strike` ×3, loud): Three knocks on the blue stage door signal the actor's final exit off the deck. *Why:* The entrance door must be knocked again to close the play.
  - `curtain` (`curtainW/E` · `back`): Heavy crimson silk sways gently behind you as if somebody just stepped into the wing. *Why:* You cross behind the curtain into the costume wing without looking back.
  - `robes` (`robesW/E` · `back` — **climax**): With your back turned to the hanging costumes, embroidered sleeves shift right behind your neck, pause, and fall dead quiet. *Why:* Once the empty robe stills behind you, the actor's cue is finished.
- **Later (1 max):** Carry the found mask and hang it onto `stage.robeE3` before turning your back so the dressed sleeve sways visibly behind you (needs carry + put-down on robe hook).

---

## 3. `shoe` — The Left-Behind Shoe 落下的绣鞋

*Tale: One small embroidered shoe lies hidden by the stage; following its damp footprints leads into the child's room and ends with your back turned to the rocking horse that stops behind you.*

- **Watch 1 (`story_shoe_1`):** `One embroidered shoe was left behind. Follow its trail to the yard.` / `有人落下一只绣花鞋。顺着踪迹追到后院。`
  - `shoe` (`CLOSETS` · `open`, `back`): A single damp cloth shoe lies inside; turning your back, soft footsteps pad two paces away. *Why:* Finding the shoe wakes the path of whoever lost it.
  - `tree` (`treeW/E/SW/SE/NW/NE` · `stare`): Wet prints darken the stone beneath the potted tree and point straight toward the stage doors. *Why:* Somebody paused in the shadow of the tree before running inside.
  - `door` (`doorOut/In` · `strike` ×3, loud): Three knocks rattle the latch; a small gasp answers briefly from the back yard. *Why:* The trail runs through the back stage door into the house.
- **Watch 2 (`story_shoe_2`):** `Step through the yard into the child's room and light what he drew.` / `穿过后院进小少爷房，照亮墙上的画。`
  - `washing|table` (`washing` · `back`): Damp cloth swings slightly on the bamboo pole behind you though the yard air is dead still. *Why:* The footprints cross beneath the washing line toward the east wing.
  - `drawing|front` (`drawing` · `raise`): Holding the lantern up to the child's charcoal wall drawings brings out small figures standing at a shut door. *Why:* The boy drew who came to his door that night.
  - `puppets|screen` (`puppets` · `stare`): Behind the little shadow screen, a faceless cutout leans closer to the paper while you watch. *Why:* The child hid his story inside the shadow theatre.
- **Watch 3 (`story_shoe_3`):** `Wait in the back alley, ring the bells, then face the quiet room.` / `走过暗弄摇响唤铃，回房背对木马。`
  - `alley|curtain` (`alleyLamp` · `still`): The dim alley oil lamp dips once while small bare steps pause outside the child's back door. *Why:* Somebody listened in the dark passage behind the bedrooms.
  - `bells|gong` (`bells` · `strike` ×3, loud): Three thin copper rings jingle along the servants' bell board—six bells for five rooms. *Why:* The bell pulls whoever is wandering in the alley back toward the rooms.
  - `horse|robes` (`horse` · `back` — **climax**): With your back turned to the child's rocking horse, the wooden rockers creak forward, creak back, and stop inches behind your heels. *Why:* When the horse stops moving behind you, whoever lost the shoe has returned.
- **Later (1 max):** Carry the shoe into the child's room and lay it beside `child.rocking_horse` so the horse visibly shifts one pose behind your back (needs carry + `horse` pose trigger).

---

## 4. `comb` — Hair in the Boxwood Comb 木梳青丝

*Tale: A boxwood comb tangled with long black hair draws you from the zither she played into the servants' quarters and the well, ending face to face with the lady's covered mirror.*

- **Watch 1 (`story_comb_1`):** `The boxwood comb holds long hair. Pluck the zither and listen.` / `黄杨木梳缠着长发。拨响古筝听回音。`
  - `comb` (`CLOSETS` · `open`, `still`): A boxwood comb coiled with cold black hair lies inside; standing still, a fingernail taps wood softly. *Why:* Somebody left this comb backstage before returning to the house.
  - `zither` (`zither` · `strike` ×3, loud): Three clear string notes ring across the yard; a fourth faint hum lingers after your hand lifts. *Why:* She always tuned three notes before going back inside.
  - `table` (`table1..4` · `still`): Sitting still by a courtyard tea table, the air cools beside the opposite stool as if somebody just stood up. *Why:* She paused by the guest tables before slipping behind the stage.
- **Watch 2 (`story_comb_2`):** `Follow her through the yard, the dark alley, and the sixth bowl.` / `穿过后院和暗弄，去大堂看第六只碗。`
  - `washing|curtain` (`washing` · `back`): A dark hem brushes faintly on the washing pole behind your back as damp air rolls off the yard. *Why:* Wet silk left a cold scent beneath the yard pole.
  - `alley|front` (`alleyLamp` · `still`): Standing by the servants' alley lamp, a soft comb-scrape echoes down the narrow plaster corridor. *Why:* She slipped behind the rooms through the dark service passage.
  - `dinner|screen` (`dinner` · `raise`): Your lantern lights the family dining table where a sixth bowl sits untouched beside cold chopsticks. *Why:* She counted the bowls at supper and knew one place was wrong.
- **Watch 3 (`story_comb_3`):** `Look down the well, ring for the servants, and face her mirror.` / `探过水井、摇响唤铃，直视太太妆镜。`
  - `well|tree` (`well` · `stare`): Looking down the stone well shaft, a pale ripple spreads far below like hair floating in ink. *Why:* Something heavy dropped into the well before dawn.
  - `bells|drum` (`bells` · `strike` ×3, loud): Three sharp pulls on the servants' bell board rattle the iron wires across the alley ceiling. *Why:* She rang three times from her room and nobody answered.
  - `vanity|robes` (`vanity` · `stare` — **climax**): Staring into the lady's uncovered mirror without blinking, the glass darkens at the edges as a silver comb taps softly behind your shoulder. *Why:* She only wants somebody to look straight into her mirror until she is seen.
- **Later (1 max):** Lay the comb on `lady.vanity` so the mirror swaps to show somebody standing behind your shoulder (needs carry + `lady.mirror` pose switch).

---

## 5. `seal` — The Master's Stopped Hour 老爷的停钟

*Tale: The old master's seal sends you past the sixth bowl and the watching portraits to the clock that keeps ticking even when pinned—and the missing skullcap beside the breathing figure in his bed.*

- **Watch 1 (`story_seal_1`):** `The master's seal is missing. Find it and strike the bronze gong.` / `老爷的印丢了。找到它，敲响铜锣。`
  - `seal` (`CLOSETS` · `open`, `raise`): Raising your lantern over the heavy brass seal reveals dried red paste on its face. *Why:* Somebody stamped an order tonight with the master's own seal.
  - `curtain` (`curtainW/E` · `back`): Turning your back on the red stage curtain, a slow dry cough sounds once behind the cloth. *Why:* The master's cough was heard backstage before the show ended.
  - `gong` (`gong` · `strike` ×1, loud): One deep bronze boom rolls through the yard and shakes dust from the eaves. *Why:* One gong stroke closes the stage and opens the house for the master.
- **Watch 2 (`story_seal_2`):** `Check the sixth bowl, the watching portraits, and his back wall.` / `查看第六只碗、遗像，再绕去后廊。`
  - `dinner|table` (`dinner` · `raise`): Lifting your light over the sixth bowl, cold condensation beads along the lacquer rim. *Why:* One extra seat was laid at the master's own table.
  - `portrait|screen` (`portraitW/E` · `stare`): The third ancestor portrait turns its eyes steadily toward the east bedroom door as you watch. *Why:* Even the portraits look toward the old master's room.
  - `alley|curtain` (`alleyLamp` · `still`): Holding still by the back alley lamp, slow heavy breathing carries faintly through the plaster behind his bed. *Why:* Somebody is already lying inside his locked room.
- **Watch 3 (`story_seal_3`):** `Pin the stopped clock, check the shadow cap, then stand by his bed.` / `按住还在走声的停钟，再站到老爷床边。`
  - `clock|drum` (`clock` · `strike` ×3, loud): Three taps pin the frozen pendulum—yet the dry *tick... tick...* goes on inside the mahogany case. *Why:* The house stopped at midnight, but the master's hour never ended.
  - `puppets|tree` (`puppets` · `stare`): On the child's shadow screen, the master's skullcap stands at the door—though the cap beside his bed is gone. *Why:* Somebody wore the master's skullcap out of his room tonight.
  - `sleeper|robes` (`sleeper` · `back` — **climax**): With your back turned to the figure under the quilt in the master's bed, the shoulder rises once, exhales slowly, and stays silent. *Why:* Whoever sleeps under his quilt is not the master—do not turn round.
- **Later (1 max):** Pinning `living.clock` freezes the pendulum visually while its muffled ticking continues from inside the case until the watch ends (needs `clock` audio override while pinned).

---

## 6. `flute` — The Night Musician in the Rock 石洞残笛

*Tale: A bamboo flute answers from the dark; its tune leads from the stage instruments across the bridge to the Ancestral Hall's bronze bowl bell and deep into the Rockery Grotto where stone chimes ring back.*

- **Watch 1 (`story_flute_1`):** `Someone plays a bamboo flute at night. Find it and answer on stage.` / `夜里有人吹竹笛。找到笛子，在台上应一声。`
  - `flute` (`CLOSETS` · `open`, `still`): Holding still over the bamboo flute, a single cool note hums faintly through its stops. *Why:* The flute is still damp from somebody's breath.
  - `zither` (`zither` · `strike` ×3, loud): Three plucked strings answer across the courtyard toward the eastern stone bridge. *Why:* In the troupe, strings always call the flute player out.
  - `drum` (`drum` · `strike` ×3, loud): Three drum beats echo east over the pond, drawing an answer from beyond the moon gate. *Why:* The tune has already crossed the bridge into the Ancestral Hall.
- **Watch 2 (`story_flute_2`):** `Cross the bridge to the hall and follow the music behind the altar.` / `过桥进祠堂，顺着笛声走到供桌后面。`
  - `tablets|screen` (`tablets` · `stare`): Staring at the rows of wooden spirit tablets, one bare slot near the top catches your lantern glare. *Why:* The flute player has no tablet among the family dead.
  - `bell|gong` (`bowlBell` · `strike` ×3, loud): Three bronze rings roll out of the hall and die away toward the north rockery lane. *Why:* The bronze bowl bell clears the air so you can hear where the notes come from.
  - `lamp|table` (`passageLamp` · `still`): Waiting still by the narrow back-altar lamp, a cold draft carries faint stone notes from the grotto. *Why:* The music is coming through the passage to the rockery caves.
- **Watch 3 (`story_flute_3`):** `Follow the notes into the caves and strike the stone chimes.` / `循声进假山石洞，敲响深处的石磬。`
  - `rice|front` (`rice` · `raise`): Your lantern warms the bowl of dead's rice before the altar; incense smoke bends sharply toward the grotto gate. *Why:* Even the smoke leans toward whoever plays inside the rock.
  - `gogame|curtain` (`gogame` · `still`): Standing still beside the unfinished stone Go board in the cave, one black stone clicks softly without a hand. *Why:* The musician waited here for a partner who never came back.
  - `chimes|door` (`chimes` · `strike` ×3, loud — **climax**): Striking the stone chimes three times in the dark back passage, the cave hums deep and calls the ghost straight down the rock gallery. *Why:* Three stone notes finish the tune—and tell whatever is in the rock where you stand.
- **Later (1 max):** After the third chime strike, wait 7 seconds still while one fourth chime rings by itself from deeper in the rock (needs delayed chime echo + `still` tail step).

---

## 7. `letter` — The Unsent Invitation 未寄之信

*Tale: An unsent letter asks the guests to count again; its warning carries you from the empty front-row seat that drinks to the Ancestral Hall's coffin and the nameless stone tablet at the cave mouth.*

- **Watch 1 (`story_letter_1`):** `An unsent letter warns: count again. Light the empty front row.` / `没寄出的信写着：再数一遍。去照亮前排。`
  - `letter` (`CLOSETS` · `open`, `raise`): Under your lantern, faded ink columns end with one smeared line: *count the seats again*. *Why:* Somebody tried to warn the guests before the play began.
  - `table` (`table1..4` · `still`): Holding still by a guest table, four cups stand ready for three chairs—one extra cup sits cold. *Why:* Even out in the yard, the headcount is already off by one.
  - `front` (`front1..5` · `raise`): Raising your lantern over the dead's front row, dark tea trembles in a cup and sinks as if somebody drank. *Why:* The empty front-row seat never missed a single show.
- **Watch 2 (`story_letter_2`):** `Carry the warning across the bridge to the altar lamp and dead's rice.` / `带着这封信过桥，照亮供桌后的灯与倒头饭。`
  - `curtain` (`curtainW/E` · `back`): Turning your back on the stage curtain, crisp paper rustles behind you as if somebody read over your shoulder. *Why:* Something on stage already knows what the letter says.
  - `lamp|robes` (`passageLamp` · `still`): Standing still by the hidden lamp behind the altar, its small wick gutters once toward the empty coffin. *Why:* The letter names the one lamp that must not go out behind the altar.
  - `rice|tree` (`rice` · `raise`): Your lantern catches two upright chopsticks in the bowl of dead's rice—the wood casts three shadows. *Why:* Even in the hall, the offerings count one person too many.
- **Watch 3 (`story_letter_3`):** `Knock on the empty coffin, then read the last line at the blank stone.` / `叩响空棺，再去无字碑前念完最后一句。`
  - `servant|door` (`servantBoy/Girl` · `back`): With your back to the paper servant, dry painted paper shifts a hair closer behind your ear. *Why:* The paper servants are the only witnesses left in the hall.
  - `coffin|gong` (`coffin` · `strike` ×3, loud): Three heavy knocks on the empty coffin lid echo hollowly—then stop dead as if something inside pressed against the wood. *Why:* You must check whether the coffin is still empty before counting.
  - `blank|screen` (`blank` · `stare` — **climax**): Staring into the nameless stone tablet at the dark cave fork, wet letters almost form in the lantern glare—then wash away in black water. *Why:* The last guest has no name to read aloud—only a blank stone.
- **Later (1 max):** Carry the missing celadon cup from `front2` slowly (`<= 1.2 m/s`) to `front3` without spilling so the empty seat visibly drains it in three sips while you stand still (needs slow-carry spill + cup liquid level).

---

## 8. `fan` — The Storyteller's Last Lamp 残灯说书

*Tale: The storyteller's folding fan opens by itself backstage; its tale dims the yard's lanterns one by one, leads across the bridge to the spirit tablets and cave board, and closes on the empty coffin lid.*

- **Watch 1 (`story_fan_1`):** `The storyteller's fan opened alone. Follow its tale into the dark yard.` / `说书人的折扇自己开了。顺着故事走进暗院。`
  - `fan` (`CLOSETS` · `open`, `stare`): Looking straight at the painted paper fan, its ink figures stand under dark unlit lanterns. *Why:* The fan tells tonight's tale in pictures, one watch at a time.
  - `robes` (`robesW/E` · `back`): Turning your back on the hanging robes, a sleeve brushes lightly as if the storyteller just stepped offstage. *Why:* The narrator always leaves the robes before the lights go down.
  - `tree` (`treeW/E/SW/SE/NW/NE` · `stare`): Staring into the dark potted tree beside the wall lantern, the lantern glow above dims until only your hand flame remains. *Why:* In the storyteller's tale, the yard must grow dark before the guests walk east.
- **Watch 2 (`story_fan_2`):** `Knock at the stage door, then carry the tale into the Ancestral Hall.` / `叩响戏台门，再把故事带进祠堂。`
  - `door` (`doorOut/In` · `strike` ×3, loud): Three crisp knocks snap like a storyteller's clapper across the courtyard. *Why:* Three raps mark the turn from the first watch to the second.
  - `tablets|screen` (`tablets` · `stare`): Watching the tall rows of ancestor tablets, lantern light skips across the gilded names in silence. *Why:* The fan's middle chapter names every soul buried under this roof.
  - `servant|front` (`servantBoy/Girl` · `back`): Turning your back on the paper servant beside the altar, thin footsteps stop dead right behind the incense table. *Why:* Never look at the listener standing behind you in the middle of a tale.
- **Watch 3 (`story_fan_3`):** `Ring the altar bell, wait in the cave, and knock to end the tale.` / `敲响铜磬、石洞静候，最后叩棺收尾。`
  - `bell|gong` (`bowlBell` · `strike` ×3, loud): Three slow rings on the bronze bowl bell hush the hall before the final chapter. *Why:* The bell tells the manor the last part of the story has begun.
  - `gogame|table` (`gogame` · `still`): Waiting still beside the stone Go table in the cave, cold air settles across the unfinished black-and-white stones. *Why:* Every tale in this manor ends with an unfinished game waiting for one last piece.
  - `coffin|drum` (`coffin` · `strike` ×3, loud — **climax**): Returning to knock three times on the empty coffin lid in the dark hall, one slow heavy thud answers back from inside the wood. *Why:* The storyteller's tale only ends when somebody inside the box answers.
- **Later (1 max):** In Watch 1 (`tree`), carry a brass snuffer to put out three odd burning courtyard lanterns (`stage.lantern4/19/2`) yourself so you build the dark around you (needs per-lantern `flame` toggle + carry).

---

## Checked & Unsure

**Checked (by script on a copy of `origin/claude/project-thread-hbl56k`):**
- `node /tmp/hbl_repo/games/toomany/test-tasks.js`: **PASSED** with `antigravity-stories.json` patched into `tasks.js` (including all 700 simulated 2–8 player nights with sabotage, breaks, undoes, and far-room locks).
- `node /tmp/hbl_repo/games/toomany/test-words.js`: **PASSED** with all 24 new `story_<name>_1..3` lines patched into `words.js` (max EN `71 <= 78`, max ZH `22 <= 24`, zero `—`/`→`, zero unmatched holes).
- **Watch region legality:** Watch 0 uses `stage` only (`from <= 0`), Watch 1 uses `stage`/`hall`/`house` (`from <= 1`), Watch 2 uses `stage`/`hall`/`house`/`grotto` (`from <= 2`). Every `far` errand has a `stage` spare after `|`.
- **Overlap vs present `STORIES`:** Watch 0 max `(task=2, place=9)` vs old `(2, 10)`; Watch 1 max `(2, 2)` vs old `(2, 2)`; Watch 2 max `(2, 2)` vs old `(3, 3)`.
- **Consecutive step distance:** Worst-case max distance across ALL place pairs of any two consecutive errands is **`55.9 m`** (`mirror`: `vanity -> lamp`, strictly `<= 60 m`).

**Unsure:**
1. **`mirror` Watch 2 -> Watch 3 leg (`vanity -> lamp`):** Straight-line distance is `55.9 m` (`<= 60 m`), though walking through the house door, stage, bridge, and hall is longer (~85 m walked). If the 60 m limit means walked door-to-door metres rather than straight-line metres, `mirror` Watch 3 can swap `lamp` for `door` (breaking the leg into `vanity -> door` 16 m, then `door -> blank` 53 m, or staying in the house/hall).
2. **Watch 0 hall errands:** Putting all Watch 0 errands on the `stage` guarantees zero Watch 0 cross-bridge walks and matches the present `STORIES` Watch 0 layout, though if you want 1–2 stories to cross into the Ancestral Hall already in Watch 0, `flute` (`drum -> tablets`) or `fan` (`tree -> tablets`) can step east one errand earlier.
3. **Spare errands in `test-tasks.js`:** Every `a|b` spare is on the `stage` so fallback works when `far` rooms are not loaded yet; two stories (`seal`, `mask`) reuse a stage errand as a spare in Watch 1/2 that does not collide with their own primary 9 errands (`Set.size === 9`), which `test-tasks.js` accepts cleanly.
