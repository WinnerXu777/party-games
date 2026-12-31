# Townspeople Lines (`experiments/world-data/lines/`)

Short spoken dialogue lines that townspeople say to a player or to each other across the nine simulated Chinese eras (`shang`, `chunqiu`, `qin`, `han`, `six`, `tang`, `song`, `ming`, `late`).

## Files

- **`lines.json`** — 284 bilingual lines (`en` + spoken Traditional Chinese `zh`, matching `experiments/daily-life/`).
- **`check.js`** — Node validator checking schema, unique IDs, empty/duplicate text, `en` length (≤ 90 chars), valid `JOBS` / `ERAS` / `DEED` references, blank parity, and era/style guardrails.
- **`README.md`** — this file.

## Breakdown (284 lines)

1. **30 common jobs × 6 situations = 180 lines** (`greeting`, `selling`, `busy`, `tired`, `happy`, `annoyed`):
   `farmer`, `greens`, `fisher`, `boatman`, `porter`, `carter`, `water_carrier`, `builder`, `beggar`, `smith`, `carpenter`, `potter`, `weaver`, `dyer`, `grain_seller`, `cloth_seller`, `stall_keeper`, `innkeeper`, `tea_keeper`, `host`, `cook`, `healer`, `butcher`, `housewife`, `elder`, `scholar`, `merchant`, `guard`, `watchman`, `peddler`.
2. **8 memory deeds (`DEED`) × 8 lines = 64 lines** (`served`, `cheated`, `helped`, `gave`, `quarrel`, `talked`, `stole`, `feast`):
   - 4 firsthand lines (`deed:<id>:self`, spoken by someone it happened to).
   - 4 hearsay lines (`deed:<id>:heard`, spoken by someone who only heard about it).
3. **Town chatter = 40 lines**:
   - `weather` (10), `festival` (10), `price` (10), `rumour` (10).

## Schema

Every entry in `lines.json` has:

| Field | Meaning |
| --- | --- |
| `id` | Unique `snake_case` identifier (e.g. `farmer_greeting`, `deed_stole_heard_2`, `weather_01`) |
| `situation` | One of the 6 job situations, `deed:<deed>:self`, `deed:<deed>:heard`, or `weather` / `festival` / `price` / `rumour` |
| `job` | A job ID from `experiments/daily-life/life.js` (`JOBS`), or `null` for deed and town lines |
| `eras` | Ordered subset of the 9 era IDs in which the line is historically valid |
| `mood` | Short tone tag (`warm`, `eager`, `rushed`, `weary`, `cheerful`, `grumpy`, `angry`, `wary`, `curious`, `grateful`, `calm`, `festive`) |
| `en` | Short spoken English (≤ 90 chars; current max is 66 chars) |
| `zh` | Natural spoken Traditional Chinese (not a literal translation of `en`) |

## Template Blanks

Only four blanks are used, and every line uses the exact same multiset of blanks in `en` and `zh`:

- `{name}` — another townsperson's name
- `{good}` — a good being sold, hauled, shared, or talked about
- `{price}` — era-formatted exchange value (barter goods/cowries in Shang; cash/silver in later eras)
- `{place}` — a place in town (market, quay, bridge, gate, etc.)

## Era & Style Guardrails

- **Job availability matches `eras.js`:** `smith` starts in `chunqiu` (Shang had bronze casters, `smith: 0`); `beggar` omits `shang` and `qin` (`beggar: 0`); `tea_keeper` starts in `six` (`tea: true`); `scholar` and `peddler` start in `han`; `merchant` starts in `chunqiu`; `guard` runs `shang`–`ming` (`guard: 0` in `late`).
- **No anachronisms:** Shang lines avoid coins/cash (`錢`), iron, bricks, roof tiles, paper, lanterns, woks/deep-frying, board games, and tea. Lantern Festival lines start in `tang`, Cold Food in `six`, Mid-Autumn mooncakes in `ming`, gunpowder firecrackers and Kitchen God offerings in `song`, Song all-night markets (`rumour_08`) in `song`, and `baixi` troupes (`rumour_05`) in `han`.
- **No modern words and no real historical people.**

## Validation

Run from the repository root:

```bash
node experiments/world-data/lines/check.js
```
