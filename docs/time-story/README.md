# Time Story — Version 2 (`docs/time-story/`)

Version 2 of the nine-city time-travel story bible for our Zelda-like open-world game. Version 1 ([`docs/manor-horror/time-story.md`](../manor-horror/time-story.md)) is left untouched as an archive.

## What Changed From Version 1

1. **Midnight Manor removed from the centre:** No Seventh Guest, no Guest Book, no Blank Stone, and none of the eight manor objects. Midnight Manor is strictly one small, optional side game — referenced in **one** small 1910 side story (`side-stories.md` 9.3, *The Liaozhai Club at the Manor Gate*) and nowhere else.
2. **Legends & literature as the spine:** Every city's main story and side stories grow out of verified Chinese legends, origin myths, and literature — with explicit `[LATER THAN CITY]` flags whenever a work was written after our city's year so residents never read books from the future.
3. **All three specific historical fixes applied:**
   - **Tang (750):** Dropped the anachronistic 1910 glass negative; replaced with a genuine **Tang high-tin bronze mirror (`瑞獸葡萄鏡`)** anchored in *The Record of an Ancient Mirror* (`古鏡記`) and *The World Inside a Pillow* (`枕中記`).
   - **Han (130):** Removed earthquake/flood prediction completely; anchored in Zhang Heng's 125 CE water-powered armillary sphere, Double Seventh (`七夕`), and the Weaver Girl & Cowherd (`牛郎織女`).
   - **Six Dynasties:** Entered via the **1910 `temple-quarter` Buddhist temple**; compared ~450 CE against 520–530 CE and recommended **529 CE (Emperor Wu of Liang & Tongtai Temple)** with an exact list of required city changes.
4. **Cross-city fabric & tragic variety:** Added **7 order-independent older-city-to-later-older-city links** (`thread-map.md`), **8 distinct story genres** with **3 non-happy endings** (Chunqiu, Qin, Tang), and **27 side stories** (3 per city, zero "fetch ten things").

---

## Reading Guide

| File | What's Inside |
|---|---|
| [`story.md`](story.md) | Two competing non-manor centres (half a page each) + full write-up of the recommended centre (*The Skeptic's Ledger*); the one-sentence Time Logic Rule + full 1200 BCE–1910 timeline stress test; First Ten Minutes scene by scene; Six Dynasties 450 vs. 529 comparison & engine delta; all 8 city main stories with "why here, why then" provenance; all 4 endings in full. |
| [`legends.md`](legends.md) | 46 cataloged legends & literary works (5–6 per era across all 9 eras) with author, written date, set date, 2-sentence summary, our twist, `[LATER THAN CITY]` flags, source tags (`read` / `usual` / `guess`), and chosen main legend per city. |
| [`side-stories.md`](side-stories.md) | 27 optional side stories (3 per city × 9 cities), each with EN+ZH title, source tag, who asks, gameplay (no fetch-ten), twist, reward, and cross-city thread. Includes the single small Midnight Manor side story (9.3). |
| [`new-places.md`](new-places.md) | 8 proposed new locations/scenes ordered most useful first (with visual look, rough size, player actions, historical reality, and source tags) + complete audit confirming all 8 main stories and 27 side stories can run on already-built places today. |
| [`thread-map.md`](thread-map.md) | Mermaid map of the 9-city web, 7 concrete older-to-later cross-city links with explicit "A first vs. B first" payoffs, and the complete 35-story cross-reference matrix. |

### Source Tag Convention
- **`read`** — Verified directly from a source page opened during this task (URL cited inline).
- **`usual`** — Widely established historical/literary consensus not individually opened during this task.
- **`guess`** — Original game fiction or plausible extrapolation in the spirit of the era.

---

## Critic's Review: What Still Doesn't Hold

Before pushing, we reread all five documents as a hostile critic — historian, systems designer, and skeptical player. One outright anachronism we caught during reread (calling the 529 CE Jiankang temple object a "sutra-printing block" before Tang woodblock printing existed) was fixed directly in `story.md` and `new-places.md` to a historically accurate **carved cedarwood sutra cover-board (`經夾木板`)**.

The **eight honest cracks below still remain** and need deliberate owner/engineering decisions before implementation:

### 1. Carrying Rewards Across Eras Breaks Both Immersion and the Time Logic Rule
In `side-stories.md`, several rewards are physical period objects (a 1430 Ming peony lantern, 529 Six Dynasties oiled rain clogs, a 1100 Song recipe book, a 1200 BCE Shang clay spindle). If a player carries a 1430 silk peony lantern into 1200 BCE Great City Shang and lights it in front of bronze-casters, our strict historical grounding and closed-loop Time Logic Rule shatter instantly!
- **What needs deciding:** Either (a) **physical items never cross eras** — only *knowledge* (journal notes, skills, songs, recipes, trade-savviness) crosses between cities, while physical keepsakes stay safely on your 1910 loft shelf, OR (b) the game explicitly accepts a lightweight "Zelda-pocket" exception for utility tools like lanterns and rain clogs. Option (a) is far cleaner for our tone.

### 2. The Tang Mirror Arrival Scene Has a Subtle Duplicate-Object Glitch
In `story.md` §3 (Minute 8–10), you touch the scratched Tang bronze mirror in 1910 and materialize in 750 Chang'an *holding* the unscratched mirror — which Pei Qing immediately calls "my father's mirror!" Wait: if you appeared out of thin air holding it, how did it vanish from her father's workshop?
- **Better fix for v3 / implementation:** You should arrive in each past city **empty-handed**, standing right near the object as it naturally exists in that era (e.g., Pei Qing is *already* holding the mirror at `the West Market`, or it's sitting on the polisher's cloth). To step back to 1910, you touch a small neutral return-charm or simply use the menu/mirror reflection when resting — avoiding "quantum object teleportation."

### 3. Branching Moral Choices Strain a Strict Closed Loop
Our one-sentence Time Logic Rule is a tight closed loop (*"you were always the unnamed stranger who made that mark"*). That holds cleanly for linear climaxes, **but** several quests invite genuine player choice (e.g., Chunqiu: shout the truth to Ye vs. let her believe Jiang died; Six Dynasties 5.3: deliver the clogs faithfully vs. swap the notes; Ming 8.3: smuggle medicine vs. submit Xiulan's essay; Qin 3.3: pass vs. expose the hidden songs).
- **The tension:** If both branches produce the *exact same* physical mark and historical aftermath, a cynical player might notice their choice didn't alter history. If the branches *do* alter later cities, the closed-loop rule breaks.
- **Honest verdict:** The closed loop holds best when choices explicitly alter **how people remember you, your 1910 notebook text, and local rewards** — never the macro-historical mark. We should avoid promising "history-changing" choices anywhere in UI copy.

### 4. Eight Unrelated National Relics Landing in One Small 1910 Canal Town Is Still a Convenience
Each individual provenance chain works (Anyang dragon-bone medicine trade in 1900s, local Suzhou Wu–Yue canal dredging, 1856 salvaged Nanjing pagoda bricks, 1127 Song and 549 Liang refugees fleeing south into Jiangnan). Still, having **all eight** happen to sit within walking distance of one single 1910 canal town stretches coincidence — especially the Qin bronze weight in a county courthouse cupboard and the Han Luoyang astronomer's ring in a small-town bookshop.
- **Possible softening:** Make the 1910 `harbour` steam launch (`小火輪`) explicitly bring a traveling Shanghai/Suzhou antiquarian fair or county collector's estate auction into town — or simply accept the classic RPG hub-town concentration as a deliberate design trade-off for open-world accessibility.

### 5. Festival-Locked Stories Clash With a Live Running Calendar
Several main and side stories rely on specific calendar moments: Han's Main Story culminates on **Double Seventh (`7/7`)**, Shang Side 1.3 needs **Dancing for Rain (`5/10`)**, Chunqiu Side 2.2 needs **War Boats (`5/5`)**, Six Dynasties Main Story needs **autumn 529's 12-day Tongtai ransom**, and 1910 Side 9.1 needs **Squeezing Past the Immortals (`4/14`)**.
- **The friction:** In a continuous-calendar simulation (`eras.js`), a player who steps into Han Luoyang in the 10th month would have to wait nine in-game months for Double Seventh unless the engine intervenes!
- **What needs deciding:** Either (a) each time-portal pins the past city's **initial arrival week** to the eve of its signature season/festival (and afterward time flows freely), OR (b) players can sleep/wait at inns to jump ahead to festival days, OR (c) main stories decouple from exact calendar dates. Option (a) feels most seamless.

### 6. Merging Tongtai Temple and Anle Temple — Plus the Engineering Cost of Moving `six` From 450 to 529 CE
- In `new-places.md` (#3), we combined **Tongtai Temple** (Emperor Wu's self-offering) and **Anle Temple** (Zhang Sengyou's four dragons) into one monastery complex for game scale. Historically, they were two separate Jiankang temples. Keeping Side Story 5.1 as a mural commissioned at a *wing* of the same grand temple works emotionally, though strict Nanjing historians will notice the conflation.
- Moving Jiankang from `450` to `529` requires real edits to `eras.js` and `cities/six/places.js` (year, surnames, vegetarian offerings, iron coins). If the engineering team wants zero changes to `six`, Six Dynasties' main story and Side Story 5.1 would need to be rewritten for 450 CE Liu Song.

### 7. The 3,110-Year Language Barrier Is Quietly Hand-Waved — Then Poked in Chunqiu 2.1
A 1910 Suzhou student could not understand a single spoken sentence in 1200 BCE Shang, 500 BCE Wu–Yue, 215 BCE Qin, or 130 CE Han Luoyang. Like almost every historical time-travel game, we accept universal translation as a necessary storytelling convention — **except** Chunqiu Side Story 2.1 (*White Hair at the Water Gate*) explicitly hinges on a Chu vs. Wu spoken accent difference! A sharp player might chuckle and ask how a 1910 stranger speaks spotless 500 BCE Wu dialect well enough to pass as a local toll-speaker.
- **Easy fix:** Have the player carry Old Boatman Wen's *written bamboo tally* or pay with a silent gesture/rice-wine bowl rather than imitating a native Wu accent.

### 8. Narrative Density vs. 3D Open-World Gameplay (and Co-op Roles)
Reading across all 35 stories (8 main + 27 side), the dominant verbs are **talk, inspect, compare ledgers, smuggle, expose fraud, and make moral choices**. While that completely avoids boring "fetch ten things" quests and fits our ordinary-people tone, a 3D Zelda-like open world also thrives on **physical, spatial, wordless gameplay** (climbing the 184 steps of the Porcelain Pagoda, steering a pole-skiff through Chunqiu reeds, racing across Song's crowded bridges before the 5th-watch iron plates, balancing Zhang Heng's water-clock).
- **Next step for prototyping:** When turning any of these stories into playable scenes, keep dialogue short and put the puzzle *in the 3D space* (sightlines, timing, moving props, sound cues), and design clear **two-player co-op beats** (one distracts the watch while a visiting friend slips the tally, or two players carry oil jars up the pagoda together) so visiting friends feel essential rather than sidelined.

### 9. Remaining `usual` Claims to Verify Before Final In-Game Text
Most major figures and literary works are tagged `read` with verified URLs, but a handful of supporting details remain tagged `usual` and should be verified directly before shipping final dialogue or codex cards:
- Exact dating and text of the Yunmeng/Shuihudi **Heifu wooden letters** (c. 223 BCE)
- **Cai Lun's** 105 CE paper-making memorial date and Luoyang workshop details
- **General Meng Tian's** 215 BCE northern wall campaign start date and **221 BCE** Qin weapon-melting edict
- **Yinxu Pit YH127** exact shell count
- **Tang Xianzu's *Peony Pavilion*** (1598) date
