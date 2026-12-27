import { legsFor, legSeconds, board } from "./journey.js";
export const exitDefaults = {
  meeting: 60,
  spread: 8,
  lanes: 1,
  service: 16,
  ramp: 12,
};
// Return trips start at the room or reception. A common release window
// produces a correlated departure peak, not a second independent arrival stream.
export function returnCars(model, cfg, options) {
  const legs = legsFor(cfg),
    gate = legs.filter((l) => l.before).length;
  const cars = model.rows.map((r) => {
    const early = r.outcome === "denied" || r.outcome === "timeout";
    const end =
      options.meeting * 60 +
      options.spread *
        60 *
        ((Math.imul(r.id + cfg.seed, 2654435761) >>> 0) / 4294967296);
    const release = early ? r.t : Math.max(r.t, end);
    return {
      id: r.id,
      speed: r.speed,
      early,
      release,
      t: release,
      returnWait: 0,
    };
  });
  for (let i = legs.length - 1; i >= 0; i--) {
    const leg = legs[i],
      group = i < gate ? cars : cars.filter((c) => !c.early);
    if (leg.kind === "lift") board(group, leg, model.id, cfg);
    for (const car of group) {
      if (leg.kind === "lift") {
        car.returnWait += car.departure - car.t;
        car.t = car.departure;
      }
      car.t += legSeconds(leg, car.speed);
    }
  }
  return cars.map(({ id, early, release, t, returnWait }) => ({
    id,
    early,
    release,
    ready: t,
    returnWait,
  }));
}
// Queue occupancy excludes vehicles in service. Capacity denotes waiting
// space only. Vehicles beyond it remain upstream until a place opens.
export function garageQueue(cars, { lanes, service, ramp }) {
  const available = Array(lanes).fill(0),
    changes = new Map();
  const change = (t, n) => changes.set(t, (changes.get(t) ?? 0) + n);
  const vehicles = [...cars]
    .sort((a, b) => a.ready - b.ready || a.id - b.id)
    .map((car) => {
      const lane = available.indexOf(Math.min(...available));
      const start = Math.max(available[lane], car.ready),
        exit = start + service;
      available[lane] = exit;
      if (start > car.ready) {
        change(car.ready, 1);
        change(start, -1);
      }
      return {
        ...car,
        lane: lane + 1,
        start,
        exit,
        wait: start - car.ready,
        elapsed: exit - car.ready,
      };
    });
  let queued = 0,
    peak = 0,
    overflow = 0,
    episodes = 0,
    last = 0;
  const series = [[0, 0]];
  for (const [t, delta] of [...changes].sort((a, b) => a[0] - b[0])) {
    if (queued > ramp) overflow += t - last;
    if (queued <= ramp && queued + delta > ramp) episodes++;
    queued += delta;
    peak = Math.max(peak, queued);
    series.push([t, queued]);
    last = t;
  }
  const end = Math.max(...available);
  series.push([end, 0]);
  const times = vehicles.map((v) => v.elapsed).sort((a, b) => a - b);
  const p90 = times[Math.ceil(times.length * 0.9) - 1] ?? null;
  return {
    lanes,
    service,
    ramp,
    peak,
    overflow,
    episodes,
    series,
    vehicles,
    p90,
    end,
  };
}
export function exitStudy(model, cfg, options) {
  const cars = returnCars(model, cfg, options);
  return {
    selected: garageQueue(cars, options),
    extra: garageQueue(cars, { ...options, lanes: options.lanes + 1 }),
  };
}
