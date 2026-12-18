# Hidden Fleet: requests and notes from the look refresh

## Doc vs code
- `how_to_refine_look.md` says cells are about 21 px. The refreshed board removes the gutters, so cells are 33.4 px at 390, which meets the doc's 30 px target. A 10×10 grid can't reach 44 px on a phone, so placement uses press, drag and release with a ghost preview to make up for it.

## Engine requests
- **Sunk ship positions:** the view only marks individual cells as `"sunk"`. The page rebuilds enemy hulls by grouping adjacent sunk cells, which works but can join two sunk ships that touch. Please expose `view.enemySunk = [{id, cells:[...]}]`.
- **Shot events:** a `shot` event with `{seat, cell, result: "miss"|"hit"|"sunk", shipId}` would let the page animate exactly what happened, without diffing views.
- **Save:** the page keeps using `game.save()` under `pg_save_fleet_v1`. Restore goes back to the handover gate so the board stays hidden.
