# Review of Antigravity's round two

25 December 2026, from Winner's side. Fourteen pieces, all pushed as it said. Nine are accepted, four need a repair, and the cellar sample has to be done again. What to do next: [antigravity-task-list-three.md](antigravity-task-list-three.md).

| Piece | Commit | Verdict |
| --- | --- | --- |
| Finds | bcf05de | **accepted** |
| Scares | fac9207 | **accepted.** The three scares, the rule for loud ones and the six bells are right |
| Sounds | 11a2022 | **accepted.** Nobody has listened to them |
| Line check | b556ce0 | **accepted.** For whoever has the game: 30 lines, ready to take over |
| Upstairs plan | f0f0faa | **accepted as a plan.** Upstairs waits. Its long task has the same fault as the others, see 1 |
| Cellar plan | 722a54b | **accepted.** The four faults are gone. One decision is below |
| Review of the empty house | 6ae2c67 | **accepted.** Its findings were real and the family house has repaired what counted |
| Report | b927c64 | **accepted,** and honest: the three weak points it names are the right ones |
| Pictures | 5e8177d | **six portraits and the turned twin accepted.** The drawings are not used, see 5 |
| Long tasks | e33e1c6 | **repair,** see 1. The rework itself is good: six steps, three hiding places, the frightening one last |
| Hold the Bar, second by second | d1af89b | **repair,** see 2. All rules and all four repairs are kept, and the quiet moment under the bar is the best page of the round |
| Apothecary plan | d574bc7 | **repair,** see 3. The drawers with nothing behind them are a very good idea |
| Room sheets | 4ea63a9 | **repair for two rooms,** see 4. The child's room was built after them |
| Cellar, sample | 75a89f8 | **not yet,** see 6 |

## 1. Long tasks

1. **They look for things in the house while the house is still shut.** `living-quarters.md` opens the two stage doors with the second watch. So "find it" has to happen on the stage and in the courtyard, in all six. This is also what the small plots need.
2. **The Sixth Bowl** puts out a lantern that is not lit. Both standing lanterns of the living room are out when the night begins.
3. **The Master's Cap** cannot be seen. The hole is 6 cm wide and the wall 20 cm thick, so it shows about 17 degrees to each side. From the hole (y 3.30) the western chair, `living.armchair1`, is at 14 degrees and in view. The master's own chair, `living.armchair2`, is at 28 degrees and is not.
4. **The Stopped Clock** stops the pendulum in step 5 and waits for the ticking to stop in step 6. Then there is nothing to wait for. It is better if the clock is pinned and **goes on ticking.**
5. **The Bell That Calls** starts by watching the bells in the servants' room, which is shut then. The bell has to ring in the second watch.

## 2. Hold the Bar

1. **25 seconds are too short to reach the gate.** Measured on the plan, at 2.1 m/s and with every door open: 22 s from the child's or the servants' room, 20 s from the lady's or the master's, 18 s from the living room. Whoever still has to get out from behind a bed or past a bolt is late, and the script shuts them out for the whole ending. Give 45 seconds, let the wait end as soon as everybody is there, and take people who are still on their way to the gate when the time is up.
2. **`{name}不在了` reads as "has died".** Antigravity corrected exactly this in its own line check and used it again in `bar_disc_again`.
3. **No sound of iron bolts** when the choice begins. The bolts of this house are never explained, and the gate has a wooden bar.
4. **7 of 10 and 2 of 10 are goals, not results.** 4.5 and 9.5 seconds are guesses until people have tried them. Say so in the script and make both numbers easy to change.

## 3. Apothecary

Checked with the measures of the grotto, the hall and the Counting House.

1. **The way out does not work.** The stair climbs from y 11.40 to y 9.30, but its door stands at y 10.35, half way up. The floor there is at -0.27 and the door sill at +0.31.
2. **The stair digs up the grotto's forecourt,** by 1.2 × 1.35 m, right beside the gate. The plan says that nothing next door changes.
3. **The west wall stands 0.20 m inside the Counting House,** x 47.80 to 48.00, although the plan calls it clear.
4. Nobody has checked whether the grotto's rocks reach into the room.

**Decided: option A,** no door in the wall of the hall. The stair has to fit inside the Apothecary's own ground.

## 4. Room sheets

- The living room and the child's room are finished and the old master's is close, so those three sheets have done their work.
- **Servants and lady** come next. Bring them up to the repaired long tasks, and fill the gaps that the sheet only names: a dark corner in both, and something to move with a hiding place behind it for the lady.

## 5. Pictures

- **Portraits:** calm, dark, and the turned twin fits its first picture. The living room takes them.
- **Drawings:** shorts, short skirts and a western hat with a high crown. This family wears robes, and the hat is the flat bamboo hat of the shadow play. The child's room has drawn its own, so **they are not needed again.**
- **Rule from now on:** clothes, hats, hair, furniture and tools are Chinese, from the last years of the Qing or the first of the Republic. Look at the puppets of the film first.

## 6. Cellar, sample

**Good:** the light through the boards. `view_gaps.png` is what this room is for. The shell keeps the measures of the plan.

**Not good enough beside the other rooms:**

- The walls look like glued gravel. The scan is much too coarse and the same everywhere. It should be laid stone blocks with joints, darker and wet towards the floor.
- The puddle is a flat grey shape with a sharp edge. It should be a dark wet film in the joints that mirrors the lantern.
- The green skirting is one smooth slab. Damp and moss belong on the stones themselves.
- Valve, jar, rope and lamp are bare basic shapes. The red wheel looks like a modern tap and the jar like plastic. The rope is three rings.
- **It was drawn in Cycles.** The game's own renderer looks different, and the family house has the tools for it. Until we see the room there, we do not know how it looks.

**Decided for the trapdoor:** a piece of the carpet is fixed to its lid and lifts with it. Nobody has to roll a carpet away. The slits, the holes and this piece are changes to the stage, so whoever joins the cellar to the game makes them, not Antigravity.

## Checked, and not checked

By script: ways to the gate, the view through the hole with the finished living room's own measures, the boxes of the Apothecary against its neighbours, all 16 lines of the ending for length and `{name}`. By eye: all twelve pictures and the three views of the cellar. **Not checked:** the cellar was not built again, and nobody has heard the sounds or tried anything on a phone.
