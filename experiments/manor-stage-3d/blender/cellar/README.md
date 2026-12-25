# Cellar under the Opera Stage 台下地窖 — Step A sample

Built by Antigravity, 25 December 2026 (`round-eleven-cellar`, B4 Step A only). Matches the repaired plan in `docs/manor-horror/antigravity-cellar-plan.md` (`722a54b`) on exact courtyard/stage axes.

**Scope of Step A (stopping here until review):**
- Whole cellar shell and prop layout in rough clay blockout with exact A3 measures (`x = -4.00..+4.00`, `y = 5.25..10.30`, floor `z = -1.40`, ceiling joists `z = 0.765..0.965`, `2.165 m` standing headroom everywhere, `y = 7.00` joist split cleanly around the trapdoor shaft `(-0.50..+0.50, 6.30..8.10)`, upright `cellar.arch_door` at `y = 10.94`, 34 overhead stage deck planks with `30 mm` slits and four broken holes strictly outside the stage carpet `±2.35, 5.60..8.70`).
- **One finished corner** (`x = -4.00..-1.60, y = 7.80..10.30`, NW corner): real Poly Haven CC0 2K PBR scans, beveled damp stone walls with corner quoins and mossy plinth, flagstone floor with wet puddle beneath the NW broken-board hole `(-2.70, 9.20)`, weathered timber joists with iron straps, sub-grade well iron grate `cellar.sump_grate` (`x = -2.80..-2.10, y = 10.30`), pond sluice pipe + 6-spoke handwheel `cellar.pond_valve` + wrench `cellar.valve_key`, oil sconce `cellar.sconce_w`, planked puppet prop crate `cellar.crate_puppets`, coiled hemp rope, and chipped greasepaint jar `cellar.paint_jar`.
- **Nothing in the back yard** (`y <= 10.94`) and **nothing outside `experiments/manor-stage-3d/blender/cellar/`**.

## Three pictures by lantern light

All three views are rendered in Cycles (`1280×720`, OpenImageDenoise, AgX) by player handheld lantern light plus the warm glowing Opera Stage lantern standing on the deck planks above the NW gaps:

- `view_trapdoor.png` — from the foot of the trapdoor ladder looking NW into the finished corner, well grate, pond valve, puppet crate, wet puddle, and golden stage light streaming through the ceiling gaps.
- `view_arch.png` — from the north archway looking S-SW across the cellar (trapdoor ladder, split `y = 7.00` ceiling beam, rough central table, and finished NW corner on the right).
- `view_gaps.png` — from the finished NW corner looking steeply upward past the weathered joists through the `30 mm` plank slits and jagged broken-board hole `(-2.70, 9.20)` directly at the glowing stage lantern above.

## Materials used (all shared Poly Haven CC0 from `MATERIALS.md`)

`stone_wall_03`, `concrete_floor_02`, `concrete_moss`, `rough_wood`, `wood_table_worn`, `rust_coarse_01`, `hessian_230`. Zero new external textures added.

## How to rebuild and check

```bash
# 1. Python 3.13 venv with Blender 5.3.1 (outside repo)
uv venv --python 3.13 /tmp/cellar_venv
uv pip install --python /tmp/cellar_venv/bin/python "bpy==5.3.1" numpy scipy pillow

# 2. Fetch the 7 Poly Haven CC0 2K scans into /tmp/cellar_scans, then build + render:
/tmp/cellar_venv/bin/python experiments/manor-stage-3d/blender/cellar/build.py \
  --scans /tmp/cellar_scans --out /tmp/cellar_out --render all --samples 40

# 3. Verify exact A3 measures, split beam, headroom >= 2.15 m, carpet clearance, y <= 10.94:
/tmp/cellar_venv/bin/python experiments/manor-stage-3d/blender/cellar/check.py /tmp/cellar_out/cellar_sample.blend
```
