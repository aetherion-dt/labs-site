import { roomAt } from "./mobility.js";

// Compass heading of a step: 0 up the plan, 1 right, 2 down, 3 left.
const heading = (a, b) =>
  (Math.round(Math.atan2(b[0] - a[0], a[1] - b[1]) / (Math.PI / 2)) + 4) % 4;

/* Turn a grid route into the legs a person would follow. Walking legs carry a
   turn relative to the previous leg. After a ride the turn is "exit", because
   the way out of a lift or stair is not in the model. `start` and `end` index
   result.steps, so a drawing can highlight the same stretch. */
export function directions(g, result) {
  const legs = [];
  result.steps.forEach((e, i) => {
    const a = g.nodes[e.from],
      b = g.nodes[e.to],
      last = legs.at(-1);
    if (e.kind !== "walk") {
      const up = Math.sign(b.f - a.f);
      if (last?.kind === e.kind && last.up === up)
        Object.assign(last, { end: i + 1, toFloor: b.f });
      else
        legs.push({
          kind: e.kind,
          up,
          start: i,
          end: i + 1,
          fromFloor: a.f,
          toFloor: b.f,
          metres: 0,
          doors: [],
        });
      return;
    }
    const way = heading(a.p, b.p);
    if (last?.kind === "walk" && last.way === way) {
      last.end = i + 1;
      last.metres += g.step;
      last.doors.push(...(e.doors ?? []));
    } else
      legs.push({
        kind: "walk",
        way,
        start: i,
        end: i + 1,
        fromFloor: a.f,
        toFloor: a.f,
        metres: g.step,
        doors: [...(e.doors ?? [])],
      });
  });
  // A sidestep of one metre or less is not a turn anybody would describe.
  for (let i = 1; i + 1 < legs.length; i++) {
    const [a, b, c] = legs.slice(i - 1, i + 2);
    if (
      a.kind !== "walk" ||
      b.kind !== "walk" ||
      c.kind !== "walk" ||
      a.way !== c.way ||
      b.metres > 1
    )
      continue;
    legs.splice(i - 1, 3, {
      ...a,
      end: c.end,
      metres: a.metres + b.metres + c.metres,
      doors: [...a.doors, ...b.doors, ...c.doors],
    });
    i = Math.max(0, i - 2);
  }
  legs.forEach((leg, i) => {
    const last = legs[i - 1];
    if (leg.kind === "walk")
      leg.turn = !last
        ? "start"
        : last.kind !== "walk"
          ? "exit"
          : ["ahead", "right", "back", "left"][(leg.way - last.way + 4) % 4];
    leg.rooms = [];
    for (let k = leg.start; k <= leg.end; k++) {
      const room = roomAt(g, result.path[k]);
      if (room != null && leg.rooms.at(-1) !== room) leg.rooms.push(room);
    }
  });
  return legs;
}
