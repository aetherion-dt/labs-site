import { doorValue, roomValue } from "./attributes.js";
import { blocked, length } from "./geometry.js";
import { onTriangle, reach, route } from "./building-core.js";
import { T } from "./lang.js";

// Width and sill values are scenario inputs, not regulatory thresholds or IFC door measurements.
function supported(p, floor, radius) {
  if (!floor.top) return true;
  for (let i = 0; i < 8; i++) {
    const point = [
      p[0] + radius * Math.cos((i * Math.PI) / 4),
      p[1] + radius * Math.sin((i * Math.PI) / 4),
    ];
    if (!floor.top.some((t) => onTriangle(point, t))) return false;
  }
  return true;
}
// Clearance depends only on the model and the moving width, so keep it.
const measured = new WeakMap();
function clearance(g, width) {
  if (!measured.has(g)) measured.set(g, new Map());
  const widths = measured.get(g),
    radius = width / 2;
  if (!widths.has(width))
    widths.set(width, {
      nodes: g.nodes.map(
        ({ p, f }) =>
          !blocked(p, p, g.levels[f].walls, radius) &&
          supported(p, g.levels[f], radius),
      ),
      edges: new WeakMap(),
    });
  const { nodes, edges } = widths.get(width);
  return {
    node: (i) => nodes[i],
    edge(i, e) {
      if (!edges.has(e)) {
        const { p, f } = g.nodes[i],
          q = g.nodes[e.to].p,
          floor = g.levels[f];
        edges.set(
          e,
          !blocked(p, q, floor.walls, radius) &&
            supported([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], floor, radius),
        );
      }
      return edges.get(e);
    },
  };
}
// Rooms at each walking point and at the middle of each step.
const located = new WeakMap();
function locate(g) {
  if (!located.has(g)) {
    const spaces = (g.meta?.spaces ?? []).filter((r) => r.f != null);
    const at = (p, f) =>
      spaces
        .filter((r) => r.f === f && r.floor.some((t) => onTriangle(p, t)))
        .map((r) => r.index);
    located.set(g, {
      nodes: g.nodes.map(({ p, f }) => at(p, f)),
      middle: new WeakMap(),
      at,
    });
  }
  return located.get(g);
}
// Only identify a landmark if exactly one space contains the point.
export function landmarkAt(g, i) {
  const matches = locate(g).nodes[i];
  return matches.length === 1 ? matches[0] : null;
}

// The room a walking point belongs to, or null in unnamed areas.
export const roomAt = (g, i) => locate(g).nodes[i][0] ?? null;

// What stops somebody at a door, or null. Steps and slopes come with drawn
// plans; an IFC file has neither, so there one assumption covers the building.
export function doorIssue(d, profile) {
  if (profile.closed?.includes(d.index))
    return { type: "closed", door: d.index };
  if (!profile.width) return null;
  if (d.step) return { type: "step", door: d.index };
  if (d.slope > 8) return { type: "steep", door: d.index, value: d.slope };
  const { value } = doorValue(d, profile);
  return value == null
    ? { type: "unknown", door: d.index }
    : value < profile.width
      ? { type: "narrow", door: d.index, value }
      : null;
}

// Points in the opening of a door: whether somebody fits there is up to the
// width of the door, so its frame does not count as a wall.
const framed = new WeakMap();
function doorway(g, i) {
  if (!framed.has(g)) framed.set(g, new Map());
  const known = framed.get(g);
  if (!known.has(i)) {
    const { p, f } = g.nodes[i];
    known.set(
      i,
      (g.meta?.doors ?? []).some((d) => {
        if (d.f !== f) return false;
        const v = p.map((n, a) => n - d.center[a]);
        const at = (axis) => Math.abs(v[0] * axis[0] + v[1] * axis[1]);
        return at(d.normal) < 0.6 && at(d.along) < d.span / 2;
      }),
    );
  }
  return known.get(i);
}

/* Keep only the steps this person or robot can take. With a penalty, steps
   that break a rule someone could change stay in, cost that much more and
   carry the rule in `issues`: a closed or narrow door, a room that is not
   open to visitors, a lift out of service. Walls and stairs never bend. */
export function filterGraph(g, profile = {}, penalty = null) {
  const { width = 0, door = 1, sill = 0, outage = false, slope = 0 } = profile;
  const portals = g.meta?.doors ?? [];
  const spaces = g.meta?.spaces ?? [];
  const issueAt = portals.map((d) => doorIssue(d, profile));
  const excluded = new Map(
    spaces
      .filter(
        (r) =>
          r.f != null &&
          (roomValue(r, profile) === false ||
            (profile.restrictUnknown && roomValue(r, profile) == null)),
      )
      .map((r) => [r.index, { type: "room", room: r.index }]),
  );
  const assumed = !width
    ? null
    : !portals.length && door < width
      ? { type: "assumed-door" }
      : sill > 20
        ? { type: "assumed-sill" }
        : slope > 8
          ? { type: "assumed-slope" }
          : null;
  if (!width && !outage && !excluded.size && !profile.closed?.length) return g;
  const soft = penalty != null;
  const clear = width && clearance(g, width);
  const rooms = excluded.size && locate(g);
  const valid = g.nodes.map(
    (_, i) =>
      (soft ||
        (!assumed &&
          !(rooms && rooms.nodes[i].some((r) => excluded.has(r))))) &&
      (!width || clear.node(i) || (soft && doorway(g, i))),
  );
  const adj = g.adj.map((edges, i) => {
    if (!valid[i]) return [];
    const kept = [];
    for (const e of edges) {
      if (!valid[e.to]) continue;
      if (e.kind === "stairs") {
        if (!width) kept.push(e);
        continue;
      }
      const issues = [];
      if (e.kind === "lift") {
        if (outage) issues.push({ type: "lift" });
      } else {
        if (rooms) {
          if (!rooms.middle.has(e)) {
            const { p, f } = g.nodes[i],
              q = g.nodes[e.to].p;
            rooms.middle.set(
              e,
              rooms.at([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], f),
            );
          }
          // Charge a closed room once, on the step that enters it.
          const before = soft ? rooms.nodes[i] : [];
          for (const r of new Set([
            ...rooms.middle.get(e),
            ...rooms.nodes[e.to],
          ]))
            if (excluded.has(r) && !before.includes(r))
              issues.push(excluded.get(r));
        }
        for (const index of e.doors ?? [])
          if (issueAt[index - 1]) issues.push(issueAt[index - 1]);
        if (
          width &&
          !clear.edge(i, e) &&
          !(soft && (doorway(g, i) || doorway(g, e.to)))
        )
          continue;
      }
      if (!issues.length) kept.push(e);
      else if (soft)
        kept.push({ ...e, cost: e.cost + penalty * issues.length, issues });
    }
    return kept;
  });
  return { ...g, adj };
}

// Split each restricted point into two independent axes. This allows
// straight passage, but prohibits turning or changing lifts without room.
export function accessibleRoute(g, first, last, policy, profile, penalty) {
  const clear = filterGraph(g, profile, penalty);
  if (!profile.width || !profile.turn) return route(clear, first, last, policy);

  const nodes = [...g.nodes],
    orig = nodes.map((_, i) => i),
    vertical = [];
  for (let i = 0; i < g.nodes.length; i++) {
    if (i === first || i === last || !clear.adj[i].length) continue;
    const floor = g.levels[g.nodes[i].f],
      p = g.nodes[i].p;
    if (
      !blocked(p, p, floor.walls, profile.turn / 2) &&
      supported(p, floor, profile.turn / 2)
    )
      continue;
    vertical[i] = nodes.length;
    nodes.push(nodes[i]);
    orig.push(i);
  }
  const adj = nodes.map(() => []);
  clear.adj.forEach((edges, i) => {
    for (const e of edges) {
      if (e.kind === "lift" && (vertical[i] != null || vertical[e.to] != null))
        continue;
      const ns = e.kind === "walk" && nodes[i].p[0] === nodes[e.to].p[0];
      adj[ns ? (vertical[i] ?? i) : i].push({
        ...e,
        to: ns ? (vertical[e.to] ?? e.to) : e.to,
      });
    }
  });
  const r = route({ ...clear, nodes, adj }, first, last, policy);
  if (!r) return null;
  r.path = r.path.map((i) => orig[i]);
  r.steps = r.steps.map((e) => ({ ...e, from: orig[e.from], to: orig[e.to] }));
  r.signs = r.signs.map((s) => ({ ...s, node: orig[s.node] }));
  return r;
}

const issuesOf = (result) => {
  const seen = new Map();
  for (const e of result?.steps ?? [])
    for (const issue of e.issues ?? [])
      seen.set([issue.type, issue.door, issue.room].join(), issue);
  return [...seen.values()];
};
const insideOf = (g, room) =>
  locate(g).nodes.flatMap((r, i) => (r.includes(room) ? [i] : []));
const cheapest = (list, cost) => {
  const best = list.reduce((a, b) => (cost[b] < cost[a] ? b : a), list[0]);
  return best != null && Number.isFinite(cost[best]) ? best : null;
};

/* Why there is no route, or why it is longer than it could be. Either end is a
   walking point or { room }: between rooms the way runs from edge to edge, so
   going there and coming back measure the same.
   barriers: the fewest things to change before a route exists.
   shortcut: the shortest way if every such rule were lifted. */
export function explain(g, first, last, policy, profile) {
  const points = (end) => (end.room ? insideOf(g, end.room) : [end]);
  const starts = points(first),
    goals = points(last);
  const run = (penalty) => {
    const graph = filterGraph(g, profile, penalty);
    const goal = cheapest(goals, reach(graph, starts, policy).cost);
    if (goal == null) return null;
    const start = cheapest(starts, reach(graph, goal, policy).cost);
    return accessibleRoute(g, start, goal, policy, profile, penalty);
  };
  const result = run();
  if (!result) {
    const relaxed = run(1000);
    return { result, barriers: relaxed ? issuesOf(relaxed) : [], relaxed };
  }
  const ideal = run(0);
  return {
    result,
    barriers: [],
    shortcut:
      ideal && ideal.cost < result.cost - 1e-6
        ? {
            walk: ideal.walk,
            saves: result.walk - ideal.walk,
            issues: issuesOf(ideal),
          }
        : null,
  };
}

// The walking point nearest the middle of a room that this width can stand on.
export function roomPoint(g, room, width = 0) {
  const inside = insideOf(g, room.index);
  if (!inside.length) return null;
  const mean = [0, 1].map(
    (a) => inside.reduce((n, i) => n + g.nodes[i].p[a], 0) / inside.length,
  );
  const clear = width ? clearance(g, width) : null;
  const fits = inside.filter((i) => !clear || clear.node(i));
  return cheapest(
    fits.length ? fits : inside,
    g.nodes.map(({ p }) => length(p, mean)),
  );
}

/* Every room from one starting point or { room }. walk: metres now, onFoot: metres with
   stairs and nothing in the way, best: metres for the same traveller if every
   changeable obstacle were gone. Unreachable is null, never zero. */
export function survey(g, start, policy, profile) {
  const free = { staff: profile.staff, spaceEdits: profile.spaceEdits };
  const starts = start.room ? insideOf(g, start.room) : start;
  const now = reach(filterGraph(g, profile), starts, policy),
    open = reach(filterGraph(g, free), starts, "all"),
    ideal = reach(filterGraph(g, profile, 0), starts, policy);
  const metres = (inside, { cost, metres }) => {
    const i = cheapest(inside, cost);
    return i == null ? null : metres[i];
  };
  return (g.meta?.spaces ?? [])
    .filter((r) => r.f != null)
    .map(({ index: room }) => {
      const inside = insideOf(g, room);
      const row = {
        room,
        walk: metres(inside, now),
        onFoot: metres(inside, open),
        best: metres(inside, ideal),
        barriers: [],
        shortcut: null,
      };
      // Turning space is judged along a path, so those rooms are routed singly.
      if (
        inside.length &&
        (row.walk == null || row.best < row.walk || profile.turn)
      ) {
        const { result, barriers, shortcut } = explain(
          g,
          start,
          { room },
          policy,
          profile,
        );
        Object.assign(row, { walk: result?.walk ?? null, barriers, shortcut });
      }
      return row;
    });
}
/* What to look at first: each obstacle with the rooms it closes and the metres
   it adds. Rooms kept for staff are a rule, not a fault, and are left out. */
export function repairs(rows) {
  const found = new Map();
  for (const row of rows) {
    const issues =
      row.walk == null ? row.barriers : (row.shortcut?.issues ?? []);
    if (!issues.length || issues.some((b) => b.type === "room")) continue;
    for (const issue of issues) {
      const id = issue.type + (issue.door ?? "");
      if (!found.has(id))
        found.set(id, { issue, closes: [], lengthens: [], metres: 0 });
      const item = found.get(id);
      if (row.walk == null) item.closes.push(row.room);
      else if (row.shortcut.saves > 0) {
        item.lengthens.push(row.room);
        item.metres += row.shortcut.saves;
      }
    }
  }
  return [...found.values()]
    .filter((r) => r.closes.length || r.lengthens.length)
    .sort((a, b) => b.closes.length - a.closes.length || b.metres - a.metres);
}

export const transferKey = "wayfinding.trip.v2";
export function defaultDesk(result) {
  const i = result.steps.findIndex((e) => e.kind !== "walk");
  return i >= 0 && i + 1 < result.steps.length
    ? i + 1
    : Math.floor(result.steps.length / 2);
}
// Keep only stage lengths, level numbers and vertical deltas. No XY coordinates or source names.
export function itinerary(g, result, desk, profile, synthetic) {
  if (
    !result ||
    !Number.isInteger(desk) ||
    desk < 0 ||
    desk > result.steps.length
  )
    throw Error(
      T(
        "접수 지점을 확인하세요.",
        "Check the reception point.",
        "受付の位置を確認してください。",
      ),
    );
  const legs = [];
  for (const [i, e] of result.steps.entries()) {
    const a = g.nodes[e.from],
      b = g.nodes[e.to];
    const item = {
      kind: e.kind,
      from: a.f + 1,
      to: b.f + 1,
      metres: e.kind === "walk" ? g.step : 0,
      rise: e.kind === "walk" ? 0 : Math.abs(g.levels[a.f].y - g.levels[b.f].y),
      offset: e.kind === "walk" ? 0 : length(a.p, b.p),
      before: i < desk,
    };
    const prev = legs.at(-1);
    // A continuous lift ride through intermediate levels is one boarding.
    if (
      prev &&
      prev.kind === item.kind &&
      prev.before === item.before &&
      (item.kind === "walk" ||
        (prev.offset === 0 &&
          item.offset === 0 &&
          Math.sign(prev.to - prev.from) === Math.sign(item.to - item.from)))
    ) {
      prev.to = item.to;
      prev.rise += item.rise;
      prev.metres += item.metres;
    } else legs.push(item);
  }
  if (legs.length > 64)
    throw Error(
      T(
        "구간이 64개를 넘습니다. 경로를 나눠 주세요.",
        "The route has more than 64 legs. Split it first.",
        "区間が64を超えています。経路を分けてください。",
      ),
    );
  return {
    version: 2,
    synthetic,
    profile,
    grid: g.step,
    walk: result.walk,
    legs,
  };
}
export function readTrip(raw) {
  const trip = JSON.parse(raw);
  if (
    trip?.version !== 2 ||
    ![0.5, 1, 2].includes(trip.grid) ||
    !Array.isArray(trip.legs) ||
    !trip.legs.length ||
    trip.legs.length > 64 ||
    typeof trip.synthetic !== "boolean"
  )
    return null;
  const p = trip.profile;
  if (
    !p ||
    ![0, 5, 10].includes(p.slope ?? 0) ||
    ![0, 1.5, 1.8].includes(p.turn ?? 0) ||
    ![0, 0.9, 1.2].includes(p.width) ||
    ![0.8, 0.95, 1.3].includes(p.door) ||
    ![0, 15, 35].includes(p.sill) ||
    typeof p.outage !== "boolean"
  )
    return null;
  let sum = 0;
  for (const [i, l] of trip.legs.entries()) {
    const prev = trip.legs[i - 1];
    if (
      !["walk", "stairs", "lift"].includes(l.kind) ||
      typeof l.before !== "boolean" ||
      ![l.from, l.to].every((n) => Number.isInteger(n) && n > 0 && n <= 12) ||
      ![l.metres, l.offset, l.rise].every(
        (n) => Number.isFinite(n) && n >= 0 && n <= 50000,
      ) ||
      (prev && (prev.to !== l.from || (!prev.before && l.before))) ||
      (l.kind === "walk"
        ? l.metres <= 0 || l.from !== l.to || l.rise || l.offset
        : l.metres || !l.rise || l.from === l.to) ||
      (l.kind === "stairs" && p.width) ||
      (l.kind === "lift" && p.outage)
    )
      return null;
    sum += l.metres;
  }
  return sum === trip.walk ? trip : null;
}
