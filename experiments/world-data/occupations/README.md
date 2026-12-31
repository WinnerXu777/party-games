# World Occupations

Economy definitions for all 72 existing jobs in `experiments/daily-life/life.js` (`JOBS`) plus 60 new historical Chinese city occupations across all nine eras (`shang`, `chunqiu`, `qin`, `han`, `six`, `tang`, `song`, `ming`, `late`).

## Files

| File | What it holds |
| --- | --- |
| `existing-jobs.json` | Part A: economy fields only (`needs`, `makes`, `tools`, `paid_by`, `pay_per_day`, `train_days`, `share`, `sure`, `source`) keyed by every job ID in `daily-life/life.js`. |
| `occupations.json` | Part B: 60 new occupations not in `JOBS` (all 28 maker jobs from `experiments/world-data/goods/new-jobs.json` plus 32 urban trades, services, finance, law, and arts), with 20 to 57 new jobs in every era. |
| `check.js` | Validator confirming all 72 `JOBS` are covered, all 28 `new-jobs.json` makers are present, all IDs, eras, goods, places, and `ACTS` movements are valid, crafting margins are positive, and every era has at least 8 new occupations. |

## Notes and Conventions

- **Pay & Shares:** `pay_per_day` uses the `goods.json` scale (`1` = one adult-day's staple grain). `share` is heads per 100 grown-ups, so child roles (`child`, `pupil`, `small_child`, `newsboy`) have `share: 0`. Training times, daily pay, and population shares are game values; `sure: "read"` cites a verified source for the historical existence, social role, or wage benchmark of the occupation.
- **New workplaces (`new_place: true`):** 7 workplaces not yet in `cities/plain.js` are flagged with `"new_place": true`: `pawnshop`, `money_house`, `counting_house`, `escort_agency`, `post_station`, `martial_hall`, and `photo_studio`.

## Ten Most Fun Jobs for a Player

1. **Pawnbroker (`pawnbroker`, 當鋪掌櫃, `six`–`late`)** — Appraise coats, jade, and tools brought in by desperate townspeople, spot counterfeits, set interest terms, and decide whether to grant mercy or auction unredeemed pledges.
2. **Armed Escort (`armed_escort`, 鏢師, `ming`–`late`)** — Train with steel blades in the escort yard, guard silver carts and merchant caravans between city gates and inns, and build a reputation that deters bandits before a fight starts.
3. **Moneychanger (`moneychanger`, 錢莊掌櫃, `song`–`late`)** — Weigh silver sycee, test copper strings for clipped coins, profit from exchange rates between cash, silver, and paper notes, and finance city merchants.
4. **Market Broker (`broker`, 牙人, `tang`–`late`)** — Meet arriving cargo boats at the quay, read shortages before shops react, broker wholesale deals over tea, and live on commission, trust, and street intelligence.
5. **Firework Maker (`firework_maker`, 爆竹匠, `song`–`late`)** — Source scarce saltpeter and sulfur, blend black powder safely, test batches in the yard, and race to meet huge New Year and festival demand.
6. **Yamen Runner (`yamen_runner`, 衙役, `tang`–`late`)** — Serve magistrate summonses, patrol markets, track down thieves, and navigate the constant pull between lawful duty and street favors.
7. **Matchmaker (`matchmaker`, 媒婆, `chunqiu`–`late`)** — Visit every household in town, piece together family wealth and gossip over tea, negotiate betrothals, and visibly reshape family alliances across the city.
8. **Geomancer (`fengshui_master`, 風水師, `han`–`late`)** — Survey hills, canals, and house gates, advise wealthy families on auspicious siting and dates, and turn persuasion and social standing into steep fees.
9. **Tea Wholesaler (`tea_broker`, 茶商, `tang`–`late`)** — Sample spring hill harvests, grade pressed tea bricks or Ming loose leaf, corner prized lots at the quay, and supply the teahouses where half the town's business happens.
10. **Mender & Tinker (`tinker`, 鋦匠, `han`–`late`)** — Walk every alley calling for cracked porcelain bowls and leaky iron woks, work with zero shop rent, and hear every household's doorstep gossip while stapling broken wares back together.

## Missing Goods to Consider Later

Not added here so `experiments/world-data/goods/goods.json` stays untouched:
- **Tools & gear:** `carrying_pole` (扁擔), `steelyard_scale` (桿秤), `broom` (掃帚), `forge_hammer` (鐵錘), `carving_burin` (刻刀), `barber_razor` (剃刀), `bamboo_whisk` (茶筅), `medicine_mortar` (藥碾), `stone_mill` (石磨), `sedan_chair` (轎子), `war_chariot` (戰車), `camera_plate` (照相玻璃片), `seal_stone` (印石), `string_instrument` (琵琶 · 古琴), `shadow_puppet` (皮影), `copper_basin` (銅盆), `silver_hairpin` (銀簪).
- **Consumables & trade goods:** `nightsoil` (農家肥), `cinnabar_paste` (印泥), `moxa` (艾絨), `fighting_cricket` (鬥蛐蛐), `game_meat` (野味).

## Check

```bash
node experiments/world-data/occupations/check.js
```
