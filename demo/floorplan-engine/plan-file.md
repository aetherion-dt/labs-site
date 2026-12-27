# The plan file

**Save** on the first page writes a plan as one JSON file. It is small on purpose, so another program can read it without this project, or write one that the page opens under **Use my own plan → Open a saved plan**.

```json
{
  "schema": "floorplan/1",
  "name": "Two rooms",
  "unit": "mm",
  "rooms": [
    {"name": "Hall", "x": 0, "y": 0, "w": 4000, "h": 3000},
    {"name": "Office", "x": 4000, "y": 0, "w": 3000, "h": 3000}
  ],
  "doors": [
    {"x": 4000, "y": 1500, "widthMm": 900, "slopePct": 0, "step": false}
  ],
  "obstacles": [
    {"x": 1000, "y": 0, "w": 1200, "h": 600}
  ],
  "graph": {
    "nodes": ["Hall", "Office"],
    "edges": [{"a": "Hall", "b": "Office", "door": 0, "widthMm": 900}]
  }
}
```

| Field | Meaning |
| --- | --- |
| `schema`, `unit` | Always `floorplan/1` and `mm`. A format that cannot be read in the same way will get another number, and the page refuses it |
| `name` | Any text. The page leaves it empty |
| `rooms` | One floor of rectangles: `x`, `y` is the top left corner, `w`, `h` the size. x runs to the right and y down the page. Every `name` is used once. `turnMm` is the turning circle that fits, if somebody measured it; otherwise the short side of the room counts |
| `doors` | `x`, `y` is the middle of the opening. `widthMm` is the clear width, `slopePct` the slope in percent, `step` whether there is a step, `closed` is `true` for a closed door |
| `obstacles` | Furniture, as rectangles like the rooms |
| `graph` | Worked out from the rest for programs that only need to know what is next to what: room names, and for each door its number in `doors`, counted from 0, the two rooms and the width. It is empty while the drawing has a fault, and it is ignored when a file is opened |

## What a reader has to know

- **Missing means unknown.** A door without `widthMm`, `slopePct` or `step` has not been measured. Do not read it as 0, as level or as wide enough. In `graph` an unknown width is `null`.
- **Walls have no thickness.** Two rooms share a wall where their edges have exactly the same coordinate. A door lies exactly on such a wall and joins these two rooms. Everything else is a wall.
- A file can hold a drawing that is not finished: rooms that overlap, a door beside its wall, a coordinate that is `null`. `inspect(plan)` in `engine.js` lists these faults.
- The page opens files up to 1 MB with 200 rooms, 600 doors and 200 pieces of furniture, and drops fields it does not know. A file from elsewhere may give coordinates in another unit with `mmPerUnit`, for example 1000 for metres; `widthMm` and `turnMm` stay in millimetres.

## A file to test with

[clinic.json](clinic.json) is the sample clinic as the page saves it. On foot all 8 rooms can be reached from Reception. For a wheelchair that needs 0.90 m it is 6: door 6 (0.80 m) closes the toilet, and door 8 (a step) and door 9 (0.85 m) close the storage room.

## The same plan in a link

A link for visitors carries the plan after `#plan=`, a part of the address that browsers do not send to a server. The first character is `1` for raw DEFLATE or `0` for no compression, the rest is base64url without padding. Inside are three lists in place of the field names: `r` with name, x, y, w, h, turnMm; `d` with x, y, widthMm, slopePct, step, closed as 0 or 1; `o` with x, y, w, h.
