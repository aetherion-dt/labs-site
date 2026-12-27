# 100 floors: rooms, lifts and bridges

[campus.html](campus.html) asks which closed lift or bridge cuts off the most rooms. Seen from tower A, floor 1, without stairs, the bridges do: 1,440 of the 1,799 other rooms. With both lifts closed at the same time it is 1,746.

## The buildings

Everything is made up: tower A has 20 floors, tower B 32 and tower C 48. Each floor has 18 squares of 10 m in two rows, six meeting rooms (M1 to M6) and twelve other rooms (Z1 to Z12). Neighbouring rooms share a door. The west lift is at Z4, the stairs at Z8 and the east lift at Z12. Bridges join A to B and B to C on floor 1.

Closing a lift closes that side in all three towers. Closing the bridges closes both.

## What the numbers mean

- **Cut off** counts the rooms that could be reached before and cannot be reached now. **Longer way** counts the rooms that take more steps than before. Both are seen from the chosen start.
- A step is one room, one floor or one bridge. The way with the fewest steps is shown. The distance counts 10 m for each step to the next room. Waiting for a lift, riding it and the length of a bridge are not included.
- **Blocked in …** names the floor where the usual way meets the closure. **If reopened** lists every smallest set of closures that would have to end for this trip, each found by searching again.
- After something reopens, the page says how many rooms can be reached again, or how many are closer again.

Door widths, lift capacity and timetables are not part of this model. It says nothing about evacuation or how often a lift fails.

## Views

`?role=staff` opens the room search without closures and `?role=field` the check of a detour. `?role=desk` opens the whole page. Roles are views, not permissions.

## Checks

`node campus-test.js` checks the grid, the connections, the shafts and the bridges, finds seven deliberately broken copies, compares 200 trips to the top floors with the bridges open and closed, and runs 1,000 searches and 1,000 routes. It also adds up the floors of every closure and compares the sum with the ranking. `check.py` uses the page in Chromium and WebKit.
