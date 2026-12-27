# One real apartment: where the figures come from

[ifc.html](ifc.html) asks whether a wheelchair can pass every door of one apartment. The answer is no: door 2, to the meter cupboard, is 0.68 m wide in the design model; the other six are 0.93 m.

## Source and changes

The data is adapted from the [Schependomlaan dataset](https://github.com/openBIMstandards/Archive-DataSetSchependomlaan/tree/e6971d897b60f04ea28b4e3f2acf80d05f269197), a design model by ROOT bv, © original owners. [Dataset terms](https://github.com/openBIMstandards/Archive-DataSetSchependomlaan/blob/e6971d897b60f04ea28b4e3f2acf80d05f269197/LICENSE.MD) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Room codes, STEP door numbers, overall widths and door positions were taken over. Room names were translated, and shared boundary records were turned into connections between rooms.

These are design data, not a survey. The usable opening can be narrower than the overall width. Door swing, thresholds and turning space are not in the extract. The wheelchair and robot widths on the page are examples, not a standard.

## What the page does

- **Widths.** Type a width in m, cm or mm, in steps of 0.1 mm. The unit changes the number shown, not the width. The strip above the slider shows how many doors remain at each width.
- **Error at each door post.** With a width W, a required width R and an error of ±e at each post, the room to spare lies between W − R − 2e and W − R + 2e. A door passes if the lower end is not negative and fails if the upper end is negative. In between it has to be measured. At 680 mm with ±5 mm, door 2 lies between −10 and +10 mm.
- **Measure first.** Of the doors that have to be measured, the one that the most rooms depend on. Rooms behind a door that fails anyway are left out.
- **Widening.** The button on the answer tries out wider doors; the record stays as it is. The line under the list names the single door that opens the most further rooms, and then the smallest change.
- **From room to room.** The shortest chain of recorded doors. Following it stops in front of the first door that is too narrow. With reduced motion the end is shown at once.
- **Location readings.** Five made-up positions over 21 seconds. A line is marked if a door on the way is too narrow, if a room without a reading was passed, or if somebody was back within four seconds. None of this proves a fault of a locator. No device and no real movement is involved.

## The drawing

Doors stand at their recorded positions, with their recorded widths and directions. Room outlines are not in this repository: each room has a name on the side of the door where the model has it, and pale bands join the doors of one room. They are not walls or walking paths.

## Is it the unchanged record?

The browser compares the stored extract with its SHA-256 checksum. If they differ, the extract is not used. **Read the original file again** downloads the 47 MB file at a fixed revision, checks its checksum, reads the seven doors and compares them with the stored extract. If anything fails, the stored extract stays in use and the page says what went wrong. A checksum shows a changed record. It does not prove the page itself or any real dimension.

## The whole building

[ifc-graph.json](ifc-graph.json) covers all 100 IfcSpace records of the model. Of 205 doors, 21 have boundaries for two different rooms. The other 184 are listed as `unresolved` and make no connection: a missing record does not mean that two rooms are separate. Widths are the nominal `OverallWidth` in mm.

To repeat the extraction with the file named in `source.url`:

```sh
node ifc-record.js model.ifc > reproduced.json
cmp reproduced.json ifc-graph.json
MODEL=model.ifc node --test door-check.test.js
```

The reader is made for this one export and is not a general IFC importer.

## Rooms worked out from positions

`python3 ifc-infer.py model.ifc` writes [ifc-augmented.json](ifc-augmented.json) and [ifc-evidence.json](ifc-evidence.json): the 21 recorded doors stay in `edges`, 50 more are proposed in `inferred`, and 134 stay `unresolved`. The page only counts these proposals and does not use them.

For this export the script moves 94 footprint outlines and six swept profiles into their parent frames. At each suitable door it probes both sides at 150 and 250 mm. A side counts if the centre probe and at least one of the two probes beside it name the same room at both distances; a conflicting probe excludes the door. The door and both rooms must belong to the same storey, and their heights may differ by at most 150 mm.

For the 21 recorded doors the same probes gave the recorded pair 19 times and no answer twice. That is a check within the same model, not an independent one. Probes do not show whether a wall is open or a passage is usable.

`node ifc-infer-test.js` and `python3 ifc-infer.py --check-probes` check the stored files without the model. `python3 ifc-infer.py model.ifc --test` also tests the storey rule.
