# Scanned materials: what they are and where they are saved

Real surfaces, photographed and measured, that the manor's rooms are covered with. Every room and the characters can use them.

- **Google Drive:** the folder [Manor scanned materials (Poly Haven, CC0)](https://drive.google.com/drive/folders/1c6n5OQsxOVKeE1lfMnjXmX9jK5JmH9gw). It holds the 16 materials that are in use. Drive's connection takes at most about 7 MB a file, so most of them are split into parts. Unzip all parts of one material into the same folder.
- **Project files:** `/mnt/project-files/manor-look/scans/` holds all 22, one zip for each material. The 6 spare ones are only here.
- **Made ready for the 3D view:** `/mnt/project-files/manor-look/textures/` (`col.ktx2`, `nrm.ktx2`, `art.ktx2`, `layers.json`). `live/materials.py` makes these from the zips.

**Licence:** all of them are [CC0](https://polyhaven.com/license). They may be used for anything, also commercially, and no credit is needed. Nothing here was paid for. They were downloaded on 25 December 2026 as 2K JPG.

Each zip has four pictures and a README: the colour (`_diff`), the direction the surface faces (`_nor_gl`), the height (`_disp`), and one picture with three facts in it (`_arm`: red is the soft shadow in cracks, green the roughness, blue the metal).

## In use in the Opera Stage courtyard

"Used as" gives the name in `live/materials.json`. "One repeat" is how many metres one copy of the picture covers in our rooms. Keep to it: a wood grain at the wrong size is one of the first things that looks fake.

| Material | Made by | Used as | One repeat | Google Drive | Project files |
| --- | --- | --- | --- | --- | --- |
| [Concrete Floor 02](https://polyhaven.com/a/concrete_floor_02) | Rob Tuytel | `stone`: courtyard paving, roof tiles | 2 m | [file](https://drive.google.com/file/d/1Pb7dhCQQ90sH_CkMdPaDxwnp2QXZW5OT/view) | `scans/concrete_floor_02.zip` (5 MB) |
| [Stone Wall 03](https://polyhaven.com/a/stone_wall_03) | eye-candy.xyz | `granite`: foundation blocks | 2.17 m | [part 1](https://drive.google.com/file/d/10tw5r-mcqnoyVjovU40Y-FE52td5tNPd/view), [part 2](https://drive.google.com/file/d/1EIKEUX3-LrLwv3qyKkwRzhDfQf_DjBvf/view), [part 3](https://drive.google.com/file/d/1Br2qQTTBSCWMR1jfRgU-BTknbZ_5fvVK/view) | `scans/stone_wall_03.zip` (13 MB) |
| [Rock Boulder Dry](https://polyhaven.com/a/rock_boulder_dry) | Dimitrios Savva, Rico Cilliers | `limestone`: scholar rocks, marble | 1.8 m | [part 1](https://drive.google.com/file/d/1gSyaKpyGTtOD7MrpUjqs9vEfUQiIS-YM/view), [part 2](https://drive.google.com/file/d/14aMV0mzP-B80Ra16okYvGIxkEkhCKMgI/view) | `scans/rock_boulder_dry.zip` (11 MB) |
| [Rock Surface](https://polyhaven.com/a/rock_surface) | Amal Kumar | `slab`: dark stone; toned down also celadon, candles, tea | 2 m | [part 1](https://drive.google.com/file/d/1ci7ZeQdUA_V3o5EcrV_3XAQr4zwTHFog/view), [part 2](https://drive.google.com/file/d/14IkE9oHi7Iw7dKCmrsa8gLqoNOMHEhyv/view), [part 3](https://drive.google.com/file/d/1Go-ta2UBxjsyBrNErZyFP5f03s5Y8abW/view) | `scans/rock_surface.zip` (13 MB) |
| [Worn Mossy Plasterwall](https://polyhaven.com/a/worn_mossy_plasterwall) | Amal Kumar | `plaster`: whitewashed walls | 1.8 m | [part 1](https://drive.google.com/file/d/1l5PkRJ9t_Ah9iJ93fwbIsZWekez2iUe9/view), [part 2](https://drive.google.com/file/d/1kvWMDI02EzDp67OHzCqKlZYej3wz2U-g/view), [part 3](https://drive.google.com/file/d/15isZyfvRi4BehHRSPa-6fW_2Q5BYoX-K/view) | `scans/worn_mossy_plasterwall.zip` (12 MB) |
| [Peeling Painted Wall](https://polyhaven.com/a/peeling_painted_wall) | Dimitrios Savva | `lacquer_red`, `lacquer_grey`: painted and lacquered wood, recoloured | 1.8 m | [part 1](https://drive.google.com/file/d/11yzeNJ7H7f8JxvFwpXGbrOWY9NHRcwUJ/view), [part 2](https://drive.google.com/file/d/1-E8c8kPQ-ARuDyjb98jS9RvLt2jRfECH/view) | `scans/peeling_painted_wall.zip` (10 MB) |
| [Fine Grained Wood](https://polyhaven.com/a/fine_grained_wood) | Rob Tuytel | `timber`: posts, beams, doors, tables, stools | 0.6 m | [file](https://drive.google.com/file/d/1m_yVysXvAGLH98Iw4RH3T2QLF6ki12FF/view) | `scans/fine_grained_wood.zip` (3 MB) |
| [Wood Table Worn](https://polyhaven.com/a/wood_table_worn) | Dimitrios Savva, Rico Cilliers | `furniture`: bamboo | 0.55 m | [part 1](https://drive.google.com/file/d/1_hAJV_rYaYdXvUFuOk1IG-h7tNopSRHX/view), [part 2](https://drive.google.com/file/d/1kBmjEX9nq_QLd3B1xBWD84C5q0lwnj4o/view) | `scans/wood_table_worn.zip` (12 MB) |
| [Rough Wood](https://polyhaven.com/a/rough_wood) | Rob Tuytel | `board`: stage floor | 0.5 m | [file](https://drive.google.com/file/d/1aLnkyihjT59qpUw_1db-dtHsFOG0bxKU/view) | `scans/rough_wood.zip` (6 MB) |
| [Velour Velvet](https://polyhaven.com/a/velour_velvet) | colormass, Rico Cilliers | `velvet`: stage curtains | 0.28 m | [part 1](https://drive.google.com/file/d/1Z2hqLbOaqgs5yqsAySKz9AVYcxJhzHaf/view), [part 2](https://drive.google.com/file/d/1WzxbZLnuQa-3ABxPUYCRR0xEpNKLOWFa/view) | `scans/velour_velvet.zip` (12 MB) |
| [Floral Jacquard](https://polyhaven.com/a/floral_jacquard) | colormass, Rico Cilliers | `jacquard`: silk, costumes | 0.25 m | [part 1](https://drive.google.com/file/d/13pB00hCnBNGIMsn3hDmjBCGxtuWSFcr8/view), [part 2](https://drive.google.com/file/d/1VWQjJgu2uuEFXoaW8Pqp5HzlsBnu0X_6/view), [part 3](https://drive.google.com/file/d/12mGulLy0REXFdMdVxgYBxd57yrGgFMM3/view), [part 4](https://drive.google.com/file/d/1R6U5J8lMkI_fGT3PDUIesZcrLwt22qLL/view) | `scans/floral_jacquard.zip` (23 MB) |
| [Rust Coarse 01](https://polyhaven.com/a/rust_coarse_01) | Dimitrios Savva, Rico Cilliers | `metal`: gold leaf, brass, gongs, iron, recoloured | 2.2 m | [part 1](https://drive.google.com/file/d/1Ft16treuXo0x-BcVxop24bQDIlhuhQtS/view), [part 2](https://drive.google.com/file/d/1lL1t4WZ26xEi7Q0JVij4bNUQc-0xeNtC/view), [part 3](https://drive.google.com/file/d/1E4njHFfkxzifBSOkwKinIABe8QGnOZM-/view) | `scans/rust_coarse_01.zip` (12 MB) |
| [Brown Mud Leaves 01](https://polyhaven.com/a/brown_mud_leaves_01) | Rob Tuytel | `ground`: planting beds | 1.3 m | [part 1](https://drive.google.com/file/d/1Ft_mMOWrCqmO7d766DdAMekPcYoXqbTa/view), [part 2](https://drive.google.com/file/d/1slzIBISRlwCDrJFqmUkeFVOM2MFLs7XU/view), [part 3](https://drive.google.com/file/d/1ZMMb7JOnvT_5uTbHAnyN7mZXFI0SPpYN/view) | `scans/brown_mud_leaves_01.zip` (16 MB) |
| [Hessian 230](https://polyhaven.com/a/hessian_230) | colormass, Rico Cilliers | `hessian`: tassels, rope, window and lantern paper | 0.27 m | [part 1](https://drive.google.com/file/d/185ZWgN33gyXaKvVNLQJjpEuFisEQcS66/view), [part 2](https://drive.google.com/file/d/1JveQ0GqYLFUyHds35s2T885CXRcpeUnJ/view), [part 3](https://drive.google.com/file/d/1KXhk6eRz0vzuCoe7VTsRRF7CAuOo50ks/view) | `scans/hessian_230.zip` (14 MB) |
| [Pine Bark](https://polyhaven.com/a/pine_bark) | Dimitrios Savva | `bark`: trees and bonsai | 2 m | [part 1](https://drive.google.com/file/d/1wAD_ySO_NdEp2qxoSwkBVIhbYAI7J-PA/view), [part 2](https://drive.google.com/file/d/1xu38X9dBQjfeb-lbs5B8J3jukylL7yOL/view) | `scans/pine_bark.zip` (12 MB) |
| [Concrete Moss](https://polyhaven.com/a/concrete_moss) | Rob Tuytel | `moss`: moss, pine needles, grass, maple leaves | 3 m | [part 1](https://drive.google.com/file/d/1u8zoHvVgdtA4girl3F8_RiQg7Q8gUNE6/view), [part 2](https://drive.google.com/file/d/1YaLRlE7b-cx1seUXF81PHmus-6pdwEac/view) | `scans/concrete_moss.zip` (9 MB) |

## Spare

| Material | Made by | Used as | One repeat | Google Drive | Project files |
| --- | --- | --- | --- | --- | --- |
| [Bark Willow](https://polyhaven.com/a/bark_willow) | Dario Barresi, Dimitrios Savva | spare, not used yet | 1 m | not in Drive | `scans/bark_willow.zip` (14 MB) |
| [Clay Plaster](https://polyhaven.com/a/clay_plaster) | Amal Kumar | spare, not used yet | 2 m | not in Drive | `scans/clay_plaster.zip` (8 MB) |
| [Damaged Plaster](https://polyhaven.com/a/damaged_plaster) | Amal Kumar | spare, not used yet | 1.85 m | not in Drive | `scans/damaged_plaster.zip` (10 MB) |
| [Dark Wood](https://polyhaven.com/a/dark_wood) | Dario Barresi, Dimitrios Savva, Rico Cilliers | spare, not used yet | 2 m | not in Drive | `scans/dark_wood.zip` (10 MB) |
| [Mossy Rock](https://polyhaven.com/a/mossy_rock) | Rob Tuytel | spare, not used yet | 3 m | not in Drive | `scans/mossy_rock.zip` (13 MB) |
| [Quatrefoil Jacquard Fabric](https://polyhaven.com/a/quatrefoil_jacquard_fabric) | colormass, Rico Cilliers | spare, not used yet | 0.2838 m | not in Drive | `scans/quatrefoil_jacquard_fabric.zip` (14 MB) |

## Painted by our own scripts

The things nobody can download are drawn or modelled in this repo, so there is no licence to follow: the painted beams, the name board, the screens, the carpets and robes (`blender/opera_stage/`), and the relief of the carvings.

## Other rooms

A room that adds a material adds a row here, with its source, its licence and where it is saved. Look in the list above first: each new material costs every phone about 0.6 MB of download and 2 MB of graphics memory.

| Material | Source and licence | Room | Saved in |
| --- | --- | --- | --- |
