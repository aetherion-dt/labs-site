// Times are seconds since the synthetic morning began. No observed visitors.
// desk: everyone checks in at a counter. pass: approved visitors scan a code.
// split: as pass, and the two cars of the second lift leave in turns.
export const policies = ["desk", "pass", "split"];
export const defaults = {
  seed: 300,
  count: 240,
  pace: 1.2,
  rate: 5,
  deadline: 10,
  access: "mixed",
  distance: 120,
};
export function cohort(cfg) {
  let state = cfg.seed >>> 0;
  const rand = () =>
    ((state = (Math.imul(1664525, state) + 1013904223) >>> 0) + 0.5) /
    4294967296;
  let time = 0;
  return Array.from({ length: cfg.count }, (_, id) => {
    time += (-Math.log(rand()) * 60) / cfg.rate;
    const r = rand(),
      access =
        cfg.access === "mixed"
          ? r < 0.7
            ? "approved"
            : r < 0.94
              ? "host"
              : "denied"
          : cfg.access;
    return {
      id,
      time,
      access,
      speed: cfg.pace * (0.85 + 0.3 * rand()),
      check: (32 + 28 * rand()) * ((cfg.calibration?.deskMean ?? 46) / 46),
      reply: 25 + 210 * rand(),
    };
  });
}
export function dispatch(ready, seats, period, phase) {
  // FCFS. Every departure has its own finite capacity; a tie uses visitor ID.
  const order = [...ready].sort((a, b) => a.t - b.t || a.id - b.id);
  let slot = 0,
    used = 0;
  for (const v of order) {
    const earliest = Math.max(0, Math.ceil((v.t - phase) / period));
    if (earliest > slot) {
      slot = earliest;
      used = 0;
    }
    if (used === seats) {
      slot++;
      used = 0;
    }
    v.departure = phase + slot * period;
    used++;
  }
}
// A building import replaces all walks and transfers, not just the first distance.
export function legsFor(cfg) {
  if (cfg.trip) return cfg.trip.legs;
  // Parking on floor -2, reception on 1, the meeting room on 8.
  return [
    { kind: "walk", metres: cfg.distance, before: true, from: -2, to: -2 },
    { kind: "lift", ride: 18, before: true, from: -2, to: 1 },
    { kind: "walk", metres: 32, before: true, from: 1, to: 1 },
    { kind: "walk", metres: 32, before: false, from: 1, to: 1 },
    { kind: "lift", ride: 35, before: false, from: 1, to: 8 },
    { kind: "walk", metres: 116, before: false, from: 8, to: 8 },
  ];
}
export function legSeconds(leg, speed) {
  if (leg.kind === "walk") return leg.metres / speed;
  if (leg.kind === "stairs") return leg.rise / 0.32 + leg.offset / speed;
  return leg.ride ?? 10 + leg.rise / 1.5 + leg.offset / speed;
}
export function board(group, leg, policy, cfg) {
  const split = !leg.before && policy === "split";
  const units = cfg.units ?? 1;
  const seats =
    Math.floor((leg.before ? 8 : 6) / units) * (leg.before || split ? 1 : 2);
  dispatch(
    group,
    seats,
    leg.before ? 60 : split ? 45 : 90,
    leg.before ? 15 : 30,
  );
}

export function run(people, policy, cfg) {
  const cases = people.map((p) => ({ ...p, t: p.time, events: [] }));
  // from and to count the ends of the legs, so 0 is the start of the trip.
  function add(v, key, duration, from, to = from) {
    if (duration < -1e-7) throw Error("Invalid time order");
    const start = v.t - v.time;
    v.t += Math.max(0, duration);
    v.events.push({ key, start, end: v.t - v.time, from, to });
  }
  function finish(v, outcome) {
    v.elapsed = v.t - v.time;
    v.outcome = outcome ?? (v.elapsed <= cfg.deadline * 60 ? "ontime" : "late");
    v.wait = v.events
      .filter((e) => e.key === "liftWait")
      .reduce((sum, e) => sum + e.end - e.start, 0);
  }
  const legs = legsFor(cfg);
  const gate = legs.filter((l) => l.before).length;
  function advance(group, i) {
    const leg = legs[i];
    if (leg.kind === "lift") board(group, leg, policy, cfg);
    for (const v of group) {
      if (leg.kind === "lift") add(v, "liftWait", v.departure - v.t, i);
      add(
        v,
        leg.kind === "lift" ? "ride" : leg.kind,
        legSeconds(leg, v.speed),
        i,
        i + 1,
      );
    }
  }
  for (let i = 0; i < gate; i++) advance(cases, i);
  const desks = [0, 0, 0],
    admitted = [];
  for (const v of [...cases].sort((a, b) => a.t - b.t || a.id - b.id)) {
    if (policy !== "desk" && v.access === "approved") add(v, "pass", 8, gate);
    else {
      const i = desks.indexOf(Math.min(...desks));
      add(v, "deskWait", Math.max(0, desks[i] - v.t), gate);
      add(v, "check", v.check, gate);
      desks[i] = v.t;
      if (v.access === "denied") {
        finish(v, "denied");
        continue;
      }
      if (v.access === "host") {
        add(v, "reply", Math.min(v.reply, 180), gate);
        if (v.reply > 180) {
          finish(v, "timeout");
          continue;
        }
      }
    }
    admitted.push(v);
  }
  for (let i = gate; i < legs.length; i++) advance(admitted, i);
  for (const v of admitted) finish(v);
  return cases;
}
export function summarize(rows) {
  const counts = { ontime: 0, late: 0, denied: 0, timeout: 0 };
  const elapsed = [];
  let wait = 0;
  for (const r of rows) {
    counts[r.outcome]++;
    if (r.outcome === "ontime" || r.outcome === "late") {
      elapsed.push(r.elapsed);
      wait += r.wait;
    }
  }
  elapsed.sort((a, b) => a - b);
  const q = (p) => elapsed[Math.ceil(elapsed.length * p) - 1] ?? null;
  return {
    ...counts,
    total: rows.length,
    onTimePct: (counts.ontime * 100) / rows.length,
    median: q(0.5),
    p90: q(0.9),
    liftMean: elapsed.length ? wait / elapsed.length : null,
  };
}
export function compare(settings = {}) {
  const cfg = { ...defaults, ...settings },
    people = cohort(cfg);
  return policies.map((id) => {
    const rows = run(people, id, cfg);
    return { id, rows, summary: summarize(rows) };
  });
}
