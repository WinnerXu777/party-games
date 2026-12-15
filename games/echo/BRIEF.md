# Echo Chamber (`echo`)

**Players:** 2 to 8
**Length:** 4 minutes (up to 8 rounds; options: 6, 8, 10)
**Modes:** Pass the phone, Rooms (simultaneous + server `deadline`, Shape B), Computer players (easy, medium, hard)

## Pitch

Watch the glowing 4-pad pattern and echo it back before the clock runs out — each round adds one more step until only the sharpest memory stands.

## Rules

1. Every round generates one shared pattern of 4 colour pads (Rose, Cyan, Gold, Violet). Round 1 has **3 steps**, and each round adds **+1 step** (`3, 4, 5, ...`).
2. **Echo phase:** Watch the sequence play back on your phone, then tap it back in order before the server `deadline` (`15s + 1.8s × length`).
3. **Scoring & survival:**
   - Matching the pattern keeps you **alive** and earns **+length points** (and `+1` streak).
   - A wrong sequence or missed clock eliminates you for the rest of the match (your score is locked in).
4. **End of game:** Ends when 1 or 0 players remain alive, or after `maxRounds` rounds (default 8). Highest score / longest streak wins. Ties stay tied.

## Engine contract

- **Shape:** B with server-enforced `deadline(state)` (`key: "r<round>:echo"`, `ms: 15000 + len * 1800`, `action: { type: "timeUp" }`).
- **Actions:** `{ type: "echo", seq: number[] }` in `"echo"`; `{ type: "timeUp" }` from seat `null` only; `{ type: "next" }` from seat `0` in `"reveal"`.
- **`ranking(state)`:** Sorted by score descending, ties grouped, every seat once, no mutation.
- **`onlineOptions`:** `["maxRounds"]` (`6`, `8`, `10`).

## Look & Feel

- **Palette:** Acoustic Synth Chamber — midnight indigo `#0D0F1A`, panel `#171B2E`, Rose `#F43F5E`, Cyan `#06B6D4`, Gold `#F59E0B`, Violet `#8B5CF6`.
- **Fonts:** Space Grotesk (display/UI), JetBrains Mono (streaks/scores).
- **Art:** Zero images required — pure CSS glowing synth pads + optional Web Audio pentatonic chimes.
