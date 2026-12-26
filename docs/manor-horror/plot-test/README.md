# Three small plots — phone test page

Single-file shadow-play viewer for Winner's friends to test the first three small plots on a phone (`index.html`, no server required, opens directly as a local file).

## Files

- `index.html` — complete standalone page (shadow-play cloth, puppets copied from `games/toomany/src/puppets.js`, all 18 pictures, EN/ZH toggle, pause screen, three closing questions, collapsible 5-task drawer from `small-plots.md`).
- `sheet-1.png`, `sheet-2.png`, `sheet-3.png` — contact sheets of all six pictures and exact EN/ZH lines for each plot.

## How to change a line or a picture

- **Change a line or task:** open `index.html` and edit the `PLOTS` array (search for `const PLOTS =`). Each plot has `title`, `slides` (`en` and `zh` for all 6 pictures), and `tasks` (the five collapsible tasks). UI chrome strings (start screen, pause prompt, closing questions, buttons) live right above it in `const UI =`.
- **Change a picture:** edit the matching function inside `const SCENES =` (`p1_q` through `p3_a3`). Characters use `CHAR` palettes and `guest(c, { ... })` with two-segment articulated arms (`nearArm: [elbowX, elbowY, handX, handY, palm]`) or `headless(c, { ... })`. Refresh `index.html` in any browser to see changes immediately.
- **Line notes:** all 18 lines match `brief-plot-pictures.md` letter for letter. Every line read cleanly alongside its picture; none needed flagging.

## Checked

- **Automated check (headless Chrome):** verified all 18 EN and ZH lines letter-for-letter against `brief-plot-pictures.md`; walked every screen from Start to End and back in EN and ZH at `390×844` and `360×640` via `file://`; verified zero horizontal overflow, all buttons `>= 44 px`, all captions `>= 22 px`, and zero console/page errors.
- **Visual inspection:** inspected `sheet-1.png`, `sheet-2.png`, `sheet-3.png`, and phone screenshots directly — checked hands reaching mouth/sleeve/hat/`名`, late-Qing/early-Republic dress, no child harmed, no killer named, `headless` only in Plot 2 Answer 3 and Plot 3 Answer 3.

## Not checked

- Not tested on a physical phone touch screen or in Safari/WeChat in-app browsers (checked in desktop Chromium mobile emulation only).
- Google Fonts (`Crimson Pro`, `Noto Serif SC`, `Ma Shan Zheng`) require network access; offline `file://` opens fall back to system serif fonts.

## Changed in the review, 26 December 2026 (Winner's plot thread + Round Four A2)

In plot 2 the coughing hands reach the mouth and the teacher before the stage is a clean figure from behind (`ab37fe3`). Round Four A2 switched all plot robes to undyed brown/grey/ink, replaced the master's winged hat with a late-Qing skullcap (`瓜皮帽`) across all three plots (including the door shadow and Plot 2 Answer 1), redrew both human hands in Plot 3 Midnight, raised the two seated servants above the table in Plot 3 First bell, and regenerated `sheet-1.png` to `sheet-3.png`.
