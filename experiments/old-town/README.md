# Old Town Streets (`城中街巷`) — Multi-Block 1910 City Expansion

> Every building here can be entered. What stands where is in `quarter.js`; the engine, houses, rooms, people and animals are in [`../town-1910`](../town-1910/README.md). Where the text below says that a building is only a front or that a door is shut, it describes the first version.

A seamless `150 × 112 m` interconnected multi-street expansion of the 1910 Jiangnan town uniting **six ordinary street archetypes** and an expanded procedural architecture grammar.

## Street Archetypes Included
1. **Main Commercial Avenue (`大街`)**: 92 m flagstone high street with timber shop arcades (`廊棚`), vertical shop banners, hanging trade signs, and east/west curfew gates.
2. **Central Archway Crossroad (`牌坊十字口`)**: 3-bay carved stone memorial archway (`清风流芳`), four two-face corner shops (`转角楼`) with wrap-around balconies, public brick notice wall (`告示墙`), and street-corner stone well.
3. **North Secondary Canal Reach (`支河街`)**: 92 m willow-lined canal with planar mirror water reflections, single-arch stone bridge, timber plank footbridge, stone water-steps, and 6 bobbing black-awning boats.
4. **West Gentry Courtyard Lane (`深宅大院巷`)**: Quiet 4.4 m lane flanked by tall whitewashed compound walls, projecting tile-hood gatehouses (`门楼`) with stone drum stops, and peeking courtyard bamboo.
5. **East Bridge-House Back Alley (`过街楼曲巷`)**: Narrow looping shortcut spanned overhead by 3 plastered `过街楼` bridge-houses, bamboo laundry poles, and a recessed street-corner Earth God shrine (`土地龛`).
6. **South Craftsman & Workshop Row (`百工坊街`)**: Worn artisan street with mixed 1- and 2-storey clay/plank workshops, stacked timber poles, stoneware jars, cloth stalls, and firewood stacks.

## Live Street Variety (`New street`)
Click **New street** in the toolbar to procedurally re-roll all ordinary street blocks (building heights, wall materials, horse-head firewalls, shop trades, colors, signs, and subtle setbacks) while keeping the crossroad landmarks and bridges anchored.

## Build
```sh
./build.sh <output-dir> <node_modules-dir>
```
Shares `code/`, `fine/`, and `sky/` from `../canal-street/` via `<meta name="asset-base" content="../canal-street/">`.
