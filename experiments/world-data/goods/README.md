# World Goods

Goods, recipes, payment systems, and additional maker jobs for a simple economy across all nine simulated Chinese city eras (`shang`, `chunqiu`, `qin`, `han`, `six`, `tang`, `song`, `ming`, `late`), aligned with `experiments/daily-life/`.

## Files

| File | What it holds |
| --- | --- |
| `goods.json` | 122 goods (39 raw inputs with empty `ingredients`, 83 crafted goods) across 14 kinds, with era availability, recipes, batch size, work hours, places, spoilage, porter capacity, tool wear, seasonality, value, and source certainty. |
| `money.json` | How people paid in each of the nine eras: Shang uses barter and cowrie shells (`uses_coins: false`), while later eras move through bronze spade/knife coins, Ban Liang, Wu Zhu, clipped Six Dynasties cash, Kaiyuan Tongbao, Song cash and Jiaozi/Huizi notes, Ming Baochao and silver taels, and 1910 Late Qing copper cash/cents, silver dollars, and banknotes. |
| `new-jobs.json` | 28 maker jobs referenced in `goods.json` that are not yet in `experiments/daily-life/life.js` (`JOBS`), each with a one-line description. |
| `check.js` | Validator that checks JSON schema, unique `snake_case` IDs, exact era keys (`daily-life/eras.js`), valid place kinds (`daily-life/cities/plain.js`), valid makers (`JOBS` + `new-jobs.json`), ingredient existence and era compatibility, positive crafting margins, and acyclicity (no good requires itself directly or indirectly). |

## Conventions

- **Value scale (`base_value`)**: `1` = one adult's daily staple grain ration (`millet`, 1 `sheng`). `value_sure` marks whether `base_value` is backed by a linked source (`"read"`) or is a game-balanced estimate (`"guess"`, 120 of 122 goods). `sure` (`"read"`, `"usual"`, `"guess"`) rates the good's historical presence and era assignment; every `"read"` entry carries a verified URL in `source`.
- **Era anchors**: Dates follow `experiments/daily-life/eras.js` (`shang` 1200 BCE, `chunqiu` 500 BCE, `qin` 215 BCE, `han` 130, `six` 450, `tang` 750, `song` 1100, `ming` 1430, `late` 1910). Because `ming` is set in 1430 Nanjing, New World crops (sweet potato, tobacco) appear only in `late` (1910), while Ming loose-leaf tea and teapots already replace Song tea bricks (abolished in 1391).
- **Porter loads (`carry`) and wear (`uses`)**: `carry` is how many units one porter can carry (~30–40 kg on a shoulder pole); values below `1` (such as `0.25` for a `hand_loom` or `0.1` for a `river_boat`) indicate multi-porter or waterborne movement. Only goods with `kind: "tool"` have numeric `uses` (work days until worn out); all others use `null`.

## Five complete chains (raw material to finished good)

1. **Dyed silk robe (`silk_robe`, all 9 eras)**
   - `mulberry_leaf` (`farmer`/`silk_reeler`, `field`) + `firewood` (`woodcutter`, `edge`) → `raw_silk` (`silk_reeler`, `home`/`loom`) → `silk_bolt` (`weaver`, `loom`)
   - `indigo_leaf` (`farmer`, `field`) + `clean_water` (`water_carrier`, `well`) → `indigo_dye` (`dyer`, `dye`)
   - `silk_bolt` (1) + `indigo_dye` (1) + `raw_silk` (0.5) → **`silk_robe`** (1 piece, 14 h, `tailor`/`dyer`, `base_value: 52`)

2. **Ritual bronze vessel (`bronze_vessel`, `shang`–`han`)**
   - `timber` (`woodcutter`, `edge`) → `charcoal` (`charcoal_burner`, `edge`/`kiln`)
   - `copper_ore` (4, `miner`, `edge`) + `tin_ore` (1, `miner`, `edge`) + `charcoal` (3) → `bronze_ingot` (4 ingots, `smelter`/`caster`, `foundry`)
   - `bronze_ingot` (4) + `clay` (3, `miner`/`potter`, `edge`) + `charcoal` (4) → **`bronze_vessel`** (1 vessel, 24 h, `caster`, `base_value: 70`)

3. **Iron ploughshare (`iron_ploughshare`, `han`–`late`)**
   - `timber` (`woodcutter`, `edge`) → `charcoal` (`charcoal_burner`) and `lumber` (`carpenter`, `workshop`)
   - `iron_ore` (4, `miner`, `edge`) + `charcoal` (4) → `iron_ingot` (4 bars, `smelter`, `foundry`)
   - `iron_ingot` (2) + `lumber` (1) + `charcoal` (2) → **`iron_ploughshare`** (1 piece, 8 h, `smith`, `uses: 360` days, `base_value: 24`)

4. **Woodblock-printed book (`woodblock_book`, `tang`–`late`)**
   - `raw_hemp` (`farmer`) + `bamboo` (`woodcutter`) + `clean_water` (`water_carrier`) + `firewood` (`woodcutter`) → `paper` (`paper_maker`, `paper`)
   - `firewood` + `raw_hide` (`butcher`/`herder`) → `inkstick` (`ink_maker`, `workshop`)
   - `timber` → `lumber` (`carpenter`, `workshop`, for carved blocks)
   - `paper` (4) + `inkstick` (1) + `lumber` (1) → **`woodblock_book`** (4 volumes, 12 h, `printer`, `print`/`books`, `base_value: 4`)

5. **Paper firecracker string (`firecracker`, `song`–`late`)**
   - `timber` → `charcoal` (`charcoal_burner`)
   - `saltpeter` (3, `miner`) + `sulfur` (1, `miner`) + `charcoal` (1) → `gunpowder` (4 jin, `firework_maker`, `workshop`)
   - `raw_hemp` + `bamboo` + `clean_water` + `firewood` → `paper` (`paper_maker`)
   - `raw_hemp` → `hemp_yarn` (`weaver`/`housewife`)
   - `gunpowder` (1) + `paper` (2) + `hemp_yarn` (0.5) → **`firecracker`** (10 strings, 4 h, `firework_maker`, `base_value: 1.2`)

## Check

```bash
node experiments/world-data/goods/check.js
```
