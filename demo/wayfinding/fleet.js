import { length, blocked as sightBlocked } from "./geometry.js";
import { explain, filterGraph, roomAt, roomPoint } from "./mobility.js";

/* Several robots on one walking grid. Time runs in ticks of one cell, so at
   1 m/s a 1 m grid has one-second ticks. Assumed, not measured. */
export const timing = {
  speed: 1, // m/s on the floor
  liftSpeed: 1.5, // m/s
  boarding: 10, // s for doors and entering, per ride
  load: 20,
  drop: 30,
  look: 5, // s at each patrol point
  clean: 1, // s for each metre cleaned, so cleaning runs at half speed
  apart: 1, // m between the middles of two robots
};
const FOREVER = Infinity;

function heap(before) {
  const a = [];
  return {
    get size() {
      return a.length;
    },
    push(v) {
      let i = a.length;
      while (i && before(v, a[(i - 1) >> 1])) {
        a[i] = a[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      a[i] = v;
    },
    pop() {
      const top = a[0],
        v = a.pop();
      if (a.length) {
        let i = 0;
        for (;;) {
          let c = 2 * i + 1;
          if (c >= a.length) break;
          if (c + 1 < a.length && before(a[c + 1], a[c])) c++;
          if (!before(a[c], v)) break;
          a[i] = a[c];
          i = c;
        }
        a[i] = v;
      }
      return top;
    },
  };
}

/* The grid as a robot sees it. Cells inside a lift car are not floor to wait
   on: a ride runs from the landing on one floor to the landing on another. */
export function floorFor(g, profile) {
  const clear = filterGraph(g, { ...profile, staff: true });
  const tick = g.step / timing.speed;
  const ticks = (seconds) => Math.ceil(seconds / tick - 1e-9);
  const cars = new Set(),
    shafts = [],
    shaftOf = new Map();
  const onLift = (i) => clear.adj[i].filter((e) => e.kind === "lift");
  g.nodes.forEach((_, i) => {
    if (shaftOf.has(i) || !onLift(i).length) return;
    const stops = [i];
    for (const n of stops) {
      shaftOf.set(n, shafts.length);
      for (const e of onLift(n)) if (!stops.includes(e.to)) stops.push(e.to);
    }
    shafts.push({ stops });
  });
  for (const shaft of shafts) {
    const p = g.nodes[shaft.stops[0]].p;
    const box = g.connectors?.find(
      (c) =>
        c.kind === "lift" &&
        p.every((v, a) => v >= c.lo[a] - 1e-6 && v <= c.hi[a] + 1e-6),
    );
    const inCar = (i) =>
      box != null &&
      g.nodes[i].p.every(
        (v, a) => v >= box.lo[a] - 1e-6 && v <= box.hi[a] + 1e-6,
      );
    shaft.landings = shaft.stops.map((stop) => {
      const queue = [[stop, 0]],
        seen = new Set([stop]);
      for (const [i, far] of queue) {
        if (!inCar(i)) return { stop, node: i, access: far * g.step };
        cars.add(i);
        for (const e of clear.adj[i])
          if (e.kind === "walk" && !seen.has(e.to)) {
            seen.add(e.to);
            queue.push([e.to, far + 1]);
          }
      }
      return null;
    });
    // Every cell of the car on this floor, not only those on the way out.
    for (const l of shaft.landings)
      if (l)
        for (const i of g.levels[g.nodes[l.stop].f].nodes)
          if (inCar(i)) cars.add(i);
    const y = shaft.stops.map((i) => g.levels[g.nodes[i].f].y);
    shaft.recall = ticks((Math.max(...y) - Math.min(...y)) / timing.liftSpeed);
  }
  const moves = clear.adj.map((edges, i) =>
    cars.has(i)
      ? []
      : edges
          .filter((e) => e.kind === "walk" && !cars.has(e.to))
          .map((e) => e.to),
  );
  const rides = new Map();
  shafts.forEach((shaft, s) =>
    shaft.landings.forEach((a, m) => {
      shaft.landings.forEach((b, n) => {
        if (m === n || !a || !b) return;
        const rise = Math.abs(
          g.levels[g.nodes[a.stop].f].y - g.levels[g.nodes[b.stop].f].y,
        );
        if (!rides.has(a.node)) rides.set(a.node, []);
        rides.get(a.node).push({
          shaft: s,
          to: b.node,
          ticks: ticks(
            (a.access + b.access) / timing.speed +
              timing.boarding +
              rise / timing.liftSpeed,
          ),
        });
      });
    }),
  );
  // Cells a robot keeps free around its own: everything closer than `apart`
  // on foot, so not the cells behind a wall. On a 1 m grid that is one cell.
  const around = new Map();
  const near = (i) => {
    if (!around.has(i)) {
      const cells = [i];
      for (const n of cells)
        for (const to of moves[n])
          if (
            !cells.includes(to) &&
            length(g.nodes[to].p, g.nodes[i].p) < timing.apart - 1e-6
          )
            cells.push(to);
      around.set(i, cells);
    }
    return around.get(i);
  };
  return { g, moves, rides, shafts, cars, tick, ticks, near };
}

// Ticks to a target from everywhere, with nobody else around.
function field(floor, target, blocked) {
  const d = new Float64Array(floor.moves.length).fill(FOREVER);
  d[target] = 0;
  const open = heap((a, b) => a[0] < b[0]);
  open.push([0, target]);
  while (open.size) {
    const [t, i] = open.pop();
    if (t > d[i]) continue;
    const relax = (to, cost) => {
      if (blocked.has(to) || t + cost >= d[to]) return;
      d[to] = t + cost;
      open.push([d[to], to]);
    };
    for (const to of floor.moves[i]) relax(to, 1);
    for (const r of floor.rides.get(i) ?? []) relax(r.to, r.ticks);
  }
  return d;
}

/* Times when a robot may stand on a cell. Others hold it from `in` to `out`
   and leave one empty tick behind them, so nobody swaps places or cuts a
   corner: the next robot arrives at out + 2 or later. */
function gaps(stays) {
  const free = [];
  let from = 0;
  for (const [a, b] of stays) {
    if (a - 2 >= from) free.push([from, a - 2]);
    from = Math.max(from, b + 2);
  }
  if (from < FOREVER) free.push([from, FOREVER]);
  return free;
}

/* Earliest finish through every stop in order, around the reservations of
   robots that went first. States are cells and their free periods, so waiting
   costs nothing to search (safe interval path planning). */
function search(floor, robot, taken, lifts, blocked) {
  const { stops, dock } = robot;
  const fields = stops.map((s) => field(floor, s.node, blocked));
  const rest = Array(stops.length).fill(0);
  for (let k = stops.length - 2; k >= 0; k--)
    rest[k] =
      rest[k + 1] + fields[k + 1][stops[k].node] + floor.ticks(stops[k].stay);
  if (!Number.isFinite(rest[0] + fields[0][dock])) return null;
  const free = new Map();
  const periods = (i) => {
    if (!free.has(i)) free.set(i, gaps(taken.get(i) ?? []));
    return free.get(i);
  };
  const N = floor.moves.length,
    best = new Map();
  const open = heap((a, b) => a.f < b.f || (a.f === b.f && a.t > b.t));
  const push = (k, node, p, t, from, via) => {
    const id = (k * N + node) * 4096 + p;
    if (t >= (best.get(id) ?? FOREVER)) return;
    const f = t + rest[k] + fields[k][node];
    if (!Number.isFinite(f)) return;
    best.set(id, t);
    open.push({ f, k, node, p, t, from, via, id });
  };
  push(0, dock, 0, 0, null, "start");
  while (open.size) {
    const s = open.pop();
    if (s.t > best.get(s.id)) continue;
    const until = periods(s.node)[s.p][1];
    const stop = stops[s.k];
    if (s.node === stop.node) {
      const ready = s.t + floor.ticks(stop.stay);
      if (s.k === stops.length - 1) {
        // The last stop is the robot's own dock, where it can stay for good.
        if (until === FOREVER) return s;
      } else if (ready <= until) push(s.k + 1, s.node, s.p, ready, s, "stay");
    }
    for (const to of floor.moves[s.node]) {
      if (blocked.has(to)) continue;
      periods(to).forEach(([a, b], p) => {
        const t = Math.max(s.t + 1, a);
        if (t <= b && t - 1 <= until) push(s.k, to, p, t, s, "walk");
      });
    }
    for (const r of floor.rides.get(s.node) ?? []) {
      if (blocked.has(r.to)) continue;
      const { recall } = floor.shafts[r.shaft];
      periods(r.to).forEach(([a, b], p) => {
        let leave = Math.max(s.t, a - r.ticks);
        for (const [x, y] of lifts[r.shaft])
          if (leave - recall <= y && leave + r.ticks >= x)
            leave = y + recall + 1;
        if (leave <= until && leave + r.ticks <= b)
          push(s.k, r.to, p, leave + r.ticks, s, r);
      });
    }
  }
  return null;
}

// Turn the search result into visits to cells and rides between floors.
function unfold(floor, robot, end) {
  const states = [];
  for (let s = end; s; s = s.from) states.push(s);
  states.reverse();
  const visits = [],
    rides = [];
  for (const s of states) {
    const last = visits.at(-1);
    if (s.via === "stay") {
      last.busy += s.t - s.from.t;
      last.stops.push({ index: s.k - 1, at: s.from.t, until: s.t });
      last.ready = s.t;
      continue;
    }
    if (last) last.out = s.t - (s.via === "walk" ? 1 : s.via.ticks);
    if (s.via.ticks)
      rides.push({
        shaft: s.via.shaft,
        depart: last.out,
        arrive: s.t,
        from: last.node,
        to: s.node,
      });
    visits.push({ node: s.node, in: s.t, ready: s.t, busy: 0, stops: [] });
  }
  const last = visits.at(-1);
  last.out = FOREVER;
  last.stops.push({
    index: robot.stops.length - 1,
    at: last.in,
    until: FOREVER,
  });
  return { visits, rides, finish: last.in };
}

const held = (floor, ride) => [
  ride.depart - floor.shafts[ride.shaft].recall,
  ride.arrive,
];
const insert = (list, item) => {
  let i = list.findIndex(([a]) => a > item[0]);
  list.splice(i < 0 ? list.length : i, 0, item);
};

/* Where two timetables put robots on one cell without a tick between them, or
   call one lift twice. Close repeats of one pair count as one meeting. */
export function meetings(floor, plans) {
  const found = [];
  const cells = new Map();
  plans.forEach((plan, id) =>
    plan?.visits.forEach((v) => {
      if (!cells.has(v.node)) cells.set(v.node, []);
      cells.get(v.node).push({ id, in: v.in, out: v.out });
    }),
  );
  const pair = (a, b, t, node, kind) =>
    found.push({ t, node, kind, robots: [a, b].sort((x, y) => x - y) });
  // Each visit against those that were there or beside it before.
  for (const [node, stays] of cells)
    for (const b of stays)
      for (const beside of floor.near(node))
        for (const a of cells.get(beside) ?? [])
          if (
            a.id !== b.id &&
            (a.in < b.in || (a.in === b.in && a.id < b.id)) &&
            b.in <= a.out + 1
          )
            pair(a.id, b.id, b.in, node, "floor");
  const trips = plans.flatMap((plan, id) =>
    (plan?.rides ?? []).map((r) => ({ id, ...r, held: held(floor, r) })),
  );
  trips.forEach((a, i) => {
    for (const b of trips.slice(i + 1))
      if (
        a.id !== b.id &&
        a.shaft === b.shaft &&
        a.held[0] <= b.held[1] &&
        b.held[0] <= a.held[1]
      ) {
        const later = a.depart > b.depart ? a : b;
        pair(a.id, b.id, later.depart, later.from, "lift");
      }
  });
  found.sort((a, b) => a.t - b.t);
  const merged = [];
  for (const m of found) {
    const open = merged.findLast(
      (x) => x.kind === m.kind && x.robots.join() === m.robots.join(),
    );
    if (open && m.t - open.until <= 5) open.until = Math.max(open.until, m.t);
    else merged.push({ ...m, until: m.t });
  }
  return merged;
}

// Who a waiting robot is waiting for: replay the rest of its trip without the
// pause and take the first robot it would run into.
function cause(floor, plans, id, visit, before) {
  const plan = plans[id],
    pause = visit.out - visit.ready;
  const next = plan.visits.slice(plan.visits.indexOf(visit) + 1);
  let hit = null;
  const consider = (t, other, kind, node) => {
    if (!hit || t < hit.t) hit = { t, robot: other, kind, node };
  };
  for (const other of before) {
    for (const v of next) {
      const a = v.in - pause,
        b = v.out === FOREVER ? FOREVER : v.out - pause;
      for (const o of plans[other].visits)
        if (
          o.in <= b + 1 &&
          a <= o.out + 1 &&
          floor.near(v.node).includes(o.node)
        )
          consider(a, other, "floor", v.node);
    }
    for (const r of plan.rides) {
      if (r.depart < visit.out) continue;
      const [a, b] = held(floor, r).map((t) => t - pause);
      for (const o of plans[other].rides) {
        const [x, y] = held(floor, o);
        if (o.shaft === r.shaft && a <= y && x <= b)
          consider(r.depart - pause, other, "lift", r.from);
      }
    }
  }
  return hit;
}

/* Plan every robot in order of priority. `robots` holds { dock, stops } with
   stops as { node, stay } and the dock as the last stop. Returns seconds. */
export function schedule(floor, robots) {
  const taken = new Map(),
    lifts = floor.shafts.map(() => []);
  const others = (id) =>
    new Set(robots.flatMap((r, i) => (i === id ? [] : floor.near(r.dock))));
  const alone = [],
    plans = [];
  robots.forEach((robot, id) => {
    const blocked = others(id);
    const idle = floor.shafts.map(() => []);
    const free = search(floor, robot, new Map(), idle, blocked);
    alone[id] = free && unfold(floor, robot, free);
    const found = free && search(floor, robot, taken, lifts, blocked);
    const plan = found && unfold(floor, robot, found);
    plans[id] = plan;
    if (!plan) return;
    for (const v of plan.visits)
      for (const i of floor.near(v.node)) {
        if (!taken.has(i)) taken.set(i, []);
        insert(taken.get(i), [v.in, v.out]);
      }
    for (const r of plan.rides) insert(lifts[r.shaft], held(floor, r));
  });
  const s = (t) => t * floor.tick;
  return {
    alone,
    plans,
    before: meetings(floor, alone),
    after: meetings(floor, plans),
    robots: plans.map((plan, id) => {
      if (!plan) return { done: false, reachable: !!alone[id] };
      const earlier = plans.flatMap((p, i) => (p && i < id ? [i] : []));
      const waits = plan.visits
        .filter((v) => v.out !== FOREVER && v.out > v.ready)
        .map((v) => ({
          at: s(v.ready),
          seconds: s(v.out - v.ready),
          node: v.node,
          cause: cause(floor, plans, id, v, earlier),
        }));
      return {
        done: true,
        reachable: true,
        finish: s(plan.finish),
        delay: s(plan.finish - alone[id].finish),
        metres: (plan.visits.length - 1 - plan.rides.length) * floor.g.step,
        rides: plan.rides.length,
        waits,
        waited: waits.reduce((n, w) => n + w.seconds, 0),
      };
    }),
  };
}

// Where a robot is at a given second, for drawing. Between floors `f` is a
// fraction and `riding` is true.
export function place(floor, plan, seconds) {
  const { g } = floor,
    t = Math.max(0, seconds / floor.tick);
  let lo = 0,
    hi = plan.visits.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (plan.visits[mid].in <= t) lo = mid;
    else hi = mid - 1;
  }
  const v = plan.visits[lo],
    a = g.nodes[v.node];
  const state =
    v.stops.some((x) => t >= x.at && t < x.until) && lo < plan.visits.length - 1
      ? "work"
      : lo === plan.visits.length - 1
        ? "done"
        : t < v.out
          ? "wait"
          : "move";
  if (t <= v.out) return { p: a.p, f: a.f, state, visit: lo };
  const next = plan.visits[lo + 1],
    b = g.nodes[next.node];
  const u = (t - v.out) / (next.in - v.out);
  if (a.f === b.f)
    return {
      p: a.p.map((n, i) => n + (b.p[i] - n) * u),
      f: a.f,
      state: "move",
      visit: lo,
    };
  const ride = plan.rides.find((r) => r.depart === v.out && r.to === next.node);
  const car = floor.shafts[ride.shaft].landings;
  const from = g.nodes[car.find((l) => l?.node === ride.from).stop].p;
  // Drive in, travel, drive out: a fifth, three fifths, a fifth of the ride.
  const step = (x, y, w) => x.map((n, i) => n + (y[i] - n) * w);
  if (u < 0.2)
    return { p: step(a.p, from, u / 0.2), f: a.f, state: "ride", visit: lo };
  if (u > 0.8)
    return {
      p: step(from, b.p, (u - 0.8) / 0.2),
      f: b.f,
      state: "ride",
      visit: lo,
    };
  return {
    p: from,
    f: a.f + (b.f - a.f) * ((u - 0.2) / 0.6),
    state: "ride",
    riding: true,
    visit: lo,
  };
}

/* Stops for each kind of work. Cells of a room are cleaned nearest first. */
export function sweep(floor, room, start) {
  const { g } = floor;
  const todo = new Set(
    g.nodes.flatMap((_, i) =>
      roomAt(g, i) === room && floor.moves[i].length ? [i] : [],
    ),
  );
  const order = [];
  let here = start;
  const far = field(floor, start, new Set());
  for (const i of todo) if (!Number.isFinite(far[i])) todo.delete(i);
  if (!todo.size) return [];
  while (todo.size) {
    // Breadth first from the current cell; ties go to the cell nearer a wall
    // already cleaned, which keeps the lanes straight.
    const seen = new Set([here]);
    let ring = [here],
      found = null;
    while (ring.length && found == null) {
      const hits = ring.filter((i) => todo.has(i));
      if (hits.length) {
        const open = (i) => floor.moves[i].filter((n) => todo.has(n)).length;
        found = hits.reduce((a, b) => (open(b) < open(a) ? b : a));
        break;
      }
      const next = [];
      for (const i of ring)
        for (const n of [
          ...floor.moves[i],
          ...(floor.rides.get(i) ?? []).map((r) => r.to),
        ])
          if (!seen.has(n)) {
            seen.add(n);
            next.push(n);
          }
      ring = next;
    }
    if (found == null) break;
    order.push(found);
    todo.delete(found);
    here = found;
  }
  return order;
}

/* Parking places: cells of the dock room away from its doors, two metres apart
   if there is room. Everyone parked can still leave, and the point where work
   in this room is done stays free. */
export function docks(floor, room, count, keep) {
  const { g } = floor;
  const leaves = (dock, all) => {
    const shut = new Set(all.flatMap((d) => (d === dock ? [] : floor.near(d))));
    if (shut.has(dock)) return false;
    const seen = new Set([dock]);
    for (const i of seen) {
      if (roomAt(g, i) !== room) return true;
      for (const n of [
        ...floor.moves[i],
        ...(floor.rides.get(i) ?? []).map((r) => r.to),
      ])
        if (!shut.has(n)) seen.add(n);
    }
    return false;
  };
  const inside = g.nodes.flatMap((_, i) =>
    roomAt(g, i) === room && floor.moves[i].length ? [i] : [],
  );
  if (!inside.length) return [];
  const doors = (g.meta?.doors ?? []).filter((d) => d.adjacent?.includes(room));
  const far = (i) =>
    Math.min(...doors.map((d) => length(d.center, g.nodes[i].p)), 1e6);
  const order = inside
    .map((i) => [far(i), i])
    .sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  const chosen = [];
  for (const gap of [2, 1])
    for (const [, i] of order) {
      if (chosen.length === count) return chosen;
      if (
        !chosen.includes(i) &&
        chosen.every((c) => length(g.nodes[c].p, g.nodes[i].p) >= gap - 1e-6) &&
        !(keep != null && floor.near(i).includes(keep)) &&
        [...chosen, i].every((c, _, all) => leaves(c, all)) &&
        (keep == null || leaves(keep, [...chosen, i]))
      )
        chosen.push(i);
    }
  // Nobody can leave: park one robot, so that the page can name the door.
  return chosen.length ? chosen : [order[0][1]];
}

/* jobs: { kind: "delivery", from, to } | { kind: "cleaning", room } |
   { kind: "patrol", rooms }, all with room numbers from the model. */
export function dispatch(g, jobs, { home, width = 0.6, outage, closed } = {}) {
  const profile = { width, outage, closed, staff: true };
  const floor = floorFor(g, profile);
  const rooms = new Map((g.meta?.spaces ?? []).map((r) => [r.index, r]));
  const spot = (room) => {
    const at = roomPoint(g, rooms.get(room), width);
    return at != null && floor.cars.has(at) ? null : at;
  };
  const parking = docks(floor, home, jobs.length, spot(home));
  const robots = jobs.map((job, id) => {
    const dock = parking[id];
    if (dock == null) return { ...job, id, problem: "dock" };
    const stop = (room, stay, label) => ({
      node: spot(room),
      stay,
      label,
      room,
    });
    const stops =
      job.kind === "delivery"
        ? [
            stop(job.from, timing.load, "load"),
            stop(job.to, timing.drop, "drop"),
          ]
        : job.kind === "patrol"
          ? job.rooms.map((r) => stop(r, timing.look, "look"))
          : sweep(floor, job.room, dock).map((node) => ({
              node,
              stay: timing.clean * g.step,
              label: "clean",
              room: job.room,
            }));
    if (!stops.length || stops.some((s) => s.node == null)) {
      const room = job.kind === "cleaning" ? job.room : null;
      return {
        ...job,
        id,
        dock,
        problem: "route",
        barriers: room
          ? explain(g, dock, { room }, "all", profile).barriers
          : [],
      };
    }
    stops.push({ node: dock, stay: 0, label: "dock", room: home });
    return { ...job, id, dock, stops };
  });
  const ready = robots.filter((r) => r.stops);
  const outcome = schedule(floor, ready);
  ready.forEach((robot, i) => {
    Object.assign(robot, outcome.robots[i], {
      plan: outcome.plans[i],
      alone: outcome.alone[i],
    });
    if (!robot.done) {
      robot.problem = robot.reachable ? "slot" : "route";
      const wanted = robot.stops.find(
        (s) => !explain(g, robot.dock, s.node, "all", profile).result,
      );
      robot.barriers = wanted
        ? explain(g, robot.dock, wanted.node, "all", profile).barriers
        : [];
    }
  });
  const real = (m) => ({
    ...m,
    t: m.t * floor.tick,
    robots: m.robots.map((i) => ready[i].id),
  });
  for (const r of ready)
    for (const w of r.waits ?? [])
      if (w.cause) w.cause = { ...w.cause, robot: ready[w.cause.robot].id };
  return {
    floor,
    robots,
    before: outcome.before.map(real),
    after: outcome.after.map(real),
    end: Math.max(0, ...ready.map((r) => r.finish ?? 0)),
    endAlone: Math.max(
      0,
      ...ready.map((r) => (r.alone ? r.alone.finish * floor.tick : 0)),
    ),
  };
}

// Only the idle interval at the boarding landing belongs to this ride.
export function liftTrips(floor, path) {
  if (!path) return [];
  const { tick, g } = floor;
  return path.rides.flatMap(({ from, to, depart, arrive }) => {
    const visit = path.visits.find(v => v.node === from && v.out === depart);
    if (!Number.isFinite(visit?.ready)) return [];
    return [{
      fromFloor: g.nodes[from].f + 1, toFloor: g.nodes[to].f + 1,
      ready: visit.ready * tick, depart: depart * tick, arrive: arrive * tick,
      waitSec: (depart - visit.ready) * tick, rideSec: (arrive - depart) * tick,
    }];
  });
}

export function liftReplay(lang, job, trip) {
  if (!trip || !["ko","en","ja"].includes(lang) ||
      !["delivery","cleaning","patrol"].includes(job)) return null;
  const { fromFloor, toFloor, rideSec, waitSec } = trip;
  const valid = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
  if (!valid(fromFloor, 1, 100) || !valid(toFloor, 1, 100) ||
      fromFloor === toFloor || !valid(rideSec, 1, 3600) || !valid(waitSec, 0, 3600)) return null;
  return "/demo/elevator-lab/?" + new URLSearchParams({
    lang, fromFloor, toFloor, rideSec, waitSec, job,
  });
}

// Compare the same job at the same elapsed second, using physical heights
// rather than the exploded drawing's exaggerated floor spacing.
export function separationTime(before, after, id) {
  const a = before.robots[id], b = after.robots[id];
  if (!a?.plan || !b?.plan) return null;
  const levels = after.floor.g.levels;
  function height(f) {
    f = Math.min(levels.length - 1, Math.max(0, f));
    const lower = Math.floor(f), y = levels[lower].y;
    return y + (f - lower) * (levels[Math.ceil(f)].y - y);
  }
  let best = 0, at = 0;
  const end = Math.max(a.finish, b.finish);
  // Bound work for large imported plans.
  for (let t = 0; t <= end; t += Math.max(1, Math.ceil(end / 5000))) {
    const x = place(before.floor, a.plan, t), y = place(after.floor, b.plan, t);
    const d = Math.hypot(x.p[0]-y.p[0], x.p[1]-y.p[1], height(x.f)-height(y.f));
    if (d > best) { best = d; at = t; }
  }
  return at;
}

// Match the first closed crossing to the same uninterrupted floor walk.
// Do not pair an outward passage with a later return or a different landing.
export function doorDetour(g, before, after, door) {
  if (!before || !after) return null;
  function runs(path) {
    const rows = [];
    for (const {node} of path.visits) {
      if (!rows.length || g.nodes[rows.at(-1).at(-1)].f !== g.nodes[node].f)
        rows.push([]);
      rows.at(-1).push(node);
    }
    return rows;
  }
  const old = runs(before), fresh = runs(after);
  const crosses = (node,i,row) => i < row.length - 1 &&
    g.adj[node].some(e => e.to === row[i+1] && e.doors?.includes(door));
  const index = old.findIndex(row => row.some(crosses));
  if (index < 0 || !fresh[index]) return null;
  const a = old[index], b = fresh[index];
  if (a[0] !== b[0] || a.at(-1) !== b.at(-1) || b.some(crosses) ||
      new Set(a).size !== a.length || new Set(b).size !== b.length) return null;
  const edge = a.findIndex(crosses);
  const offsets = new Map(b.map((node,i) => [node,i]));
  let start = edge, end = edge + 1;
  while (!offsets.has(a[start])) start--;
  while (!offsets.has(a[end])) end++;
  const left = offsets.get(a[start]), right = offsets.get(a[end]);
  if (right <= left) return null;
  return { original:a.slice(start,end+1), alternative:b.slice(left,right+1),
    crossing:edge-start, floor:g.nodes[a[start]].f };
}

// Synthetic orthogonal approaches. Visibility is a readout, not a dispatch input.
export function cornerExperiment(priority = "A", wall = true) {
  const nodes = [], moves = [], robots = [];
  const add = p => {
    moves.push([]);
    return nodes.push({p, f: 0}) - 1;
  };
  const center = add([0,0]);
  for (const axis of [0,1]) {
    let dock, previous;
    for (let m = -5; m <= 3; m++) {
      const node = m === 0 ? center : add(axis ? [0,m] : [m,0]);
      if (previous == null) dock = node;
      else {
        moves[node].push(previous);
        moves[previous].push(node);
      }
      previous = node;
    }
    robots.push({dock, stops: [{node:previous, stay:0}]});
  }
  const floor = {
    g:{nodes,step:1}, moves, rides:new Map(), shafts:[], cars:new Set(),
    tick:1/timing.speed, ticks:s=>Math.ceil(s*timing.speed), near:i=>[i],
  };
  const reverse = priority === "B";
  const result = schedule(floor, reverse ? robots.reverse() : robots);
  const plans = priority === "free" ? result.alone : result.plans;
  if (reverse) plans.reverse();
  const walls = wall ? [[[-5,-1.5],[-1.5,-1.5]],[[-1.5,-1.5],[-1.5,-5]]] : [];
  const actors = plans.map(plan => {
    const pause = plan.visits.find(v=>v.out>v.ready && v.out!==FOREVER);
    return {
      path:plan.visits.map(v=>nodes[v.node].p),
      enter:plan.visits.find(v=>v.node===center).in*floor.tick,
      wait:pause ? (pause.out-pause.ready)*floor.tick : 0,
      start:pause ? pause.ready*floor.tick : null,
    };
  });
  const end = Math.max(...plans.map(p=>p.finish))*floor.tick;
  const frames = [];
  for (let t=0; t<=end; t+=.5) {
    const points = plans.map(p=>place(floor,p,t).p);
    frames.push({t, points, visible:!sightBlocked(points[0],points[1],walls,0)});
  }
  return {actors, frames, walls, end, first:frames.find(f=>f.visible)?.t ?? null,
    conflicts:(priority==="free" ? result.before : result.after).length};
}
