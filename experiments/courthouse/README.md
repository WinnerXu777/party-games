# Quarter 6 — County Courthouse & Jail (`县衙 / 大堂 / 监牢`)

> Every building here can be entered. What stands where is in `quarter.js`; the engine, houses, rooms, people and animals are in [`../town-1910`](../town-1910/README.md). Where the text below says that a building is only a front or that a door is shut, it describes the first version.

Standalone procedural Three.js scene implementing canon shots `#41–#45` (`court_above`, `court_gate`, `court_room`, `jail_row`, `jail_cell`).

## Architectural & Atmosphere Highlights
- **Courthouse Compound (`74 × 48 m`)**: Bare paved forecourt with a raised central stone path (`甬道`), south spirit screen (`照壁`), ancient cypress trees, and high `3.8 m` grey-brick/whitewash perimeter walls (`#41`).
- **Three-Door Courthouse Gate & Grievance Drum (`县衙大门 / 鸣冤鼓`, `#42`)**: `12 × 6 m` gatehouse peaking at `7 m` with plain charcoal-black plank doors (`3 × 3.2 m` center opening) and the large `1.2 m` faded red-painted grievance drum on a `1.4 m` timber stand with a pale worn center spot where petitioners struck it.
- **Walkable Open-Front Grand Courtroom (`县衙大堂`, `16 × 10 m`, `5 m` ceiling, `#43`)**: Monumental open south colonnade (`明镜高悬` plaque), raised `4 × 3 × 0.4 m` magistrate dais, heavy desk with wooden gavel block (`惊堂木`) and bamboo tally-stick holder (`签筒`), high-backed chair, procedural faded red-sun-over-waves screen (`海水朝日屏风`), two racks of blank wooden warning boards on poles, and two worn kneeling hollows in the stone floor.
- **East Clerks' Offices (`六房`) & West Walled Jailhouse (`监牢`, `#44–#45`)**: High-walled `16 × 20 m` jail yard opening into a low `2.34 m` ceiling, `1.6 m` wide dark passage lined with five `2.6 × 2.4 m` cells behind thick `9 cm` wooden bars (brick sleeping benches with straw, slop buckets, high hand-sized windows). Four cell doors are chained shut; the last stands open with a steaming bowl of white rice resting on the stone floor before it.

## Build
```sh
chmod +x build.sh
./build.sh <OUT_DIR> <NODE_MODULES_DIR>
```
Shared CC0 scan textures and HDRIs are loaded from `../canal-street/` via `<meta name="asset-base" content="../canal-street/">`.
