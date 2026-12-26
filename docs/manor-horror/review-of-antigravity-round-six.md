# Review of Antigravity's round six

26 December 2026, by Winner's Claude thread "Assign and review Antigravity's work". Looked at: `ag/round-eleven-task-pool` (b3621fa). It is merged into `claude/project-thread-8shasj` with small repairs, **use the copy there.**

**In short: accepted.** Everything on the list was delivered: 24 story ideas, six stories with 60 tasks, 61 scares, a check of its own and a report. The stories are good, the best that Antigravity has written for this game. The scares are half good. Two things must be settled before anybody builds from it: a cough that the game cannot make, and errands that do not fit their place.

## 1. The six stories, in my order

| | Story | Why here |
| --- | --- | --- |
| 1 | **The melon seeds** 每天少一把的瓜子 | Begins almost funny and turns. Everybody was kind to the wrong guest. The clearest to tell on the way home |
| 2 | **The green coat** 廊下的绿棉袄 | Ten people saw it and each did something polite or cowardly. Many of the best last moments |
| 3 | **The warning under the stage** 台下字条 | The strongest turn at midnight, and four friends like the players. Its first task contradicted itself, repaired |
| 4 | **The seven packets** 没拆开的七包药 | Sad and simple. Needs the cough |
| 5 | **The twelfth fortune teller** 第十二个算命的 | Good idea, but four endings are "one more than you counted" |
| 6 | **The thirty taels** 寄不出去的三十两 | The weakest: silver clinks in almost every task |

Of the other stories on the map I would write these next: `seventh_chair` (six guests saw that the wrong man sat down, and finished dinner), `hongxiu_fan` and `measured_wall`.

**Later on 26 December: Winner chose the melon seeds as the story after the first one.** All ten tasks were written anew step by step, see `task-pool/melon_seeds.md`; the file for the game is `melon_seeds.game.js`. The names of tasks and endings below are those of the first version.

## 2. The strongest last moments

- `green_coat/personal_maid`: Stand by the alley lamp. Two icy fingers straighten your collar from behind.
- `melon_seeds/laundress`: Turn your back on the washing. Wet fingers put empty shells back into your pocket.
- `warning_under_stage/runner_friend`: Steps match yours behind you, and take one more after you stop.
- `warning_under_stage/quiet_friend`: Your breath clouds the air. The stool across from you pulls close, and there is no breath above it.
- `twelve_tellers/porter`: Knock three times at the stage door. A cane slides under it towards your shoe.
- `melon_seeds/eldest_son`: One seed cracks inside the chest. Then a dozen at once.

## 3. Repaired by me

- `warning_under_stage/leader` was locked under the stage and at the same time walked through the Counting House, the alley, the Apothecary and the grotto. Four errand lines changed. The one at the alley lamp is better for it: *His friends heard his voice from here. He was already under the stage.*
- `melon_seeds`: three closing lines still named the trees where the tasks ended before Antigravity's own rewrite. The guest's seat was number four in one task and three in the others, now three. One wrong character (垫着脚, now 踮着脚).
- The lady ordered the flight in three stories, for three reasons and at different hours. Now she does so only in `thirty_taels`, at dusk on the next day. In the other two she understands and says nothing.

`pool-check.js` after the repairs: 6 stories, 60 tasks, no faults.

## 4. To settle before building

1. **The cough.** The report says "no new sounds". That is not so. Five of ten endings in `unopened_packets` are a cough, and `sound.js` has none; `antigravity-answers.md` left the cough out for the same reason. Either somebody writes one, or the story waits. `whisper` has no words either: "miss" and "Mother, I am still downstairs" can only be a murmur, unless the words stand on the screen.
2. **Errands that do not fit their place.** The game sends you to a place, and the line should say what this person did there. Many lines only say that somebody walked past, shivered or checked something. In the third chapters, Apothecary and grotto are often there because the form asks for them. Whoever builds a story goes through its lines once more and changes what does not carry the story.
3. **More new parts than the 20 it counts.** Some signs and endings show small things that the lists of the rooms do not have, or that are not marked as new. Check each task against `objects.json` when it is built.
4. **Some Chinese clues are squeezed.** To stay within 16 characters they became telegrams (樟脑香缠镜旁，新绿袄刚扣过). The limit is mine. Up to 20 characters is fine if the line then sounds spoken. A few clues also name their thing or room outright (木马, 牌位, 堂屋, 备弄), and are too easy.

## 5. The scares

All 61 use parts that exist: every id and sound was found by a script of mine, not only by Antigravity's. For lamps and coals (nine scares) somebody has to see whether they show a flame when set to `lit`.

**They repeat themselves.** In 16 something is gone when you look again. In 15 something breaks or tears, and **12 of the 17 loud ones are a pot, cup, lamp or mirror that shatters behind you.** That frightens once. So not all of them go in.

**Take these 35:**

| Place | Take |
| --- | --- |
| Hall | `missing_bun`, `knelt_beside`, `register_opens`, `vase_shatters`, `sash_drops` |
| Counting House | `seal_box_opens`, `unrolled_mat`, `silver_missing`, `head_chair_turns`, `loft_hatch_slams` |
| Grotto | `boat_hat_gone`, `river_lamps_chain`, `robe_sleeve_reaches`, `mirror_cracks` |
| Cellar | `hat_crate_peeks`, `loose_brick_pushed`, `sconces_answer`, `sump_grate_slams` |
| Apothecary | `warm_stove_pot`, `bolt_slides_alone`, `missing_acupuncture`, `water_jar_slams` |
| Living room | `warm_footwarmer`, `fresh_pillar_cut` |
| Old master | `hiding_pillow_fills`, `medicine_bowl_shatters` with only the bells, nothing breaks |
| Child | `ball_rolls_to_you`, `nanny_bed_indented`, `screen_rips` |
| Servants | `six_pillows_dent` |
| Lady | `hairpin_missing`, `chest_slams_and_cup` without the cup |
| Stage and back yard | `gavel_raps_alone`, `missing_axe`, `well_lid_closes_alone` |

**Not at all:** `apothecary.silver_turns_black`. It is the last moment of the doctor in the first story, and it takes the point away from the seven packets, where the needle stays bright.

The other 25 stay in the pool as spares.

## 6. What was not checked

Nothing of this was played or seen in the game. I read all stories, tasks and scares, but did not walk the ways between the errands. I did not go through every sign and ending to count the new parts.
