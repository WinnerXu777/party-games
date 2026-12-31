# City Life & Side Stories (`experiments/world-data/city-life/`)

Everyday society, named townspeople, 24-hour schedules across five day types, unscripted street moments, and era-specific side stories for the nine simulated Chinese cities (`shang`, `chunqiu`, `qin`, `han`, `six`, `tang`, `song`, `ming`, `late`).

## Validation

Run from the repository root:

```bash
node experiments/world-data/city-life/check.js
```

Add `--strict-all` once all nine eras are populated to require all 9 eras (108 people, 540 schedules, 90 moments, 45 side stories).

## Progress

- **Completed and critic-reviewed:** `song` (1100 CE Bianjing — 12 people, 60 schedules, 10 moments, 5 side stories).
- **Remaining eras:** `shang`, `chunqiu`, `qin`, `han`, `six`, `tang`, `ming`, `late`.

## Three Best Side Stories of Each Era

### Song, Bianjing (`song`, 1100 CE)
1. **The Clay Characters of Dream Brook (泥字暗報, `song-02`):** Trace a hairline nick on a single baked-clay movable type character across Bianjing to clear a book printer and uncover who secretly printed an accusation during the 1100 palace succession crisis.
2. **The Fan Across the Face (遮面一揖, `song-03`):** Confront a nervous Ministry official who lifts a round silk fan across his face whenever he passes a banished friend's daughter — only to discover he secretly risked his career to hide her father's banned poems.
3. **The Ox Without a Tongue (割舌辨牛, `song-04`):** Help a retired clerk who served under Bao Zheng in 1057 spring Lord Bao's famous fake-slaughter trap to catch a landlord who maimed a neighbour's plough ox to trigger Song penal law.

## What We Were Unsure About (and Critic Fixes Applied)

- **Song (`song`, 1100 CE):**
  - *Critic pass caught and fixed:* Early drafts gave Northern Song official Zheng Gui a folding fan (`摺扇`, common in Ming, rare foreign novelty in 1100 — fixed to a period-accurate round silk fan `團扇`), mentioned "Shaoxing wine" (the prefecture was still Yuezhou until renamed Shaoxing in 1131 — fixed to Yuezhou wine), used Yuan opera's "act" term (`折`, fixed to Song *zaju* `正雜劇`), and used modern fee phrasing (`percent` / `手續費`, fixed to `每貫貼水二十文`).
  - *Remaining uncertainty:* Exact Bianjing coal-brazier street-stall hours on rainy nights and whether `the hall over the gate` should stand in for Kaifeng Prefectural Yamen (`開封府衙`) until a dedicated office place is added (logged in `missing.json` and `new-places.md`).
