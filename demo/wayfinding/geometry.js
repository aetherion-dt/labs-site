import { T } from "./lang.js";

// All coordinates are local metres. +x east, +z south, y up in the renderer.
export const length = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const check = (ok, text) => {
  if (!ok) throw Error(text);
};
const point = (p) =>
  Array.isArray(p) &&
  p.length === 2 &&
  p.every((n) => Number.isFinite(n) && Math.abs(n) < 1e5);
export function readPlan(raw) {
  const { size, walls, pillars = [], start, goal, step = 2 } = raw;
  check(
    point(size) && size.every((v) => v >= 4 && v <= 500),
    T(
      "도면의 폭과 깊이는 4~500 m여야 합니다.",
      "The plan must be 4 to 500 m wide and deep.",
      "図面の幅と奥行きは4～500 mにしてください。",
    ),
  );
  const inside = (p) => point(p) && p.every((v, i) => v >= 0 && v <= size[i]);
  check(
    Array.isArray(walls) &&
      walls.length <= 1200 &&
      walls.every(
        (l) =>
          Array.isArray(l) &&
          l.length === 2 &&
          l.every(inside) &&
          length(...l) > 0.001,
      ),
    T(
      "벽 선분을 확인해 주세요. 도면 안에 있어야 하고 1,200개까지 됩니다.",
      "Check the wall lines. They must lie inside the plan, 1,200 at most.",
      "壁の線分を確認してください。図面の中にあり、1,200本までです。",
    ),
  );
  check(
    Array.isArray(pillars) &&
      pillars.length <= 250 &&
      pillars.every(
        (p) =>
          Array.isArray(p) &&
          p.length === 3 &&
          inside(p.slice(0, 2)) &&
          p[2] >= 0.1 &&
          p[2] <= 8 &&
          Number.isFinite(p[2]),
      ),
    T(
      "기둥의 위치나 폭이 맞지 않습니다.",
      "A pillar has a wrong position or width.",
      "柱の位置または幅が正しくありません。",
    ),
  );
  check(
    [start, goal].every((p) => p === undefined || inside(p)),
    T(
      "출발점과 목적지는 도면 안에 있어야 합니다.",
      "Start and goal must lie inside the plan.",
      "出発点と目的地は図面の中に置いてください。",
    ),
  );
  check(
    Number.isFinite(step) && step >= 0.5 && step <= 10,
    T(
      "격자 간격은 0.5~10 m입니다.",
      "The grid must be 0.5 to 10 m.",
      "格子の間隔は0.5～10 mです。",
    ),
  );
  return { size, walls, pillars, start, goal, step };
}
// DXF text is a list of pairs: a group code, then its value.
function records(text) {
  const lines = text
    .trim()
    .split(/\r?\n/)
    .map((s) => s.trim());
  const found = [];
  let active = false,
    unit;
  for (let i = 0; i < lines.length - 1; i += 2) {
    const code = +lines[i],
      value = lines[i + 1];
    if (code === 9 && value === "$INSUNITS") unit = +lines[i + 3];
    if (code === 2 && value === "ENTITIES") active = true;
    else if (code === 0 && value === "ENDSEC") active = false;
    else if (active && code === 0) found.push([[code, value]]);
    else if (active && found.length) found.at(-1).push([code, value]);
  }
  return { found, unit };
}
const value = (e, k) => e.find((p) => p[0] === k)?.[1];
const drawn = (e) => ["LINE", "LWPOLYLINE"].includes(value(e, 0));
export const units = { 1: 0.0254, 2: 0.3048, 4: 0.001, 5: 0.01, 6: 1 };
/* What the drawing says about itself: its unit and the layers with lines. */
export function dxfInfo(text) {
  const { found, unit } = records(text),
    layers = {};
  for (const e of found.filter(drawn))
    layers[value(e, 8)] = (layers[value(e, 8)] ?? 0) + 1;
  return { scale: units[unit] ?? null, layers };
}
export function dxf(text, scale, layer, step) {
  check(
    Object.values(units).includes(scale),
    T(
      "도면의 단위를 골라 주세요.",
      "Choose the unit of the drawing.",
      "図面の単位を選んでください。",
    ),
  );
  const segments = [];
  let ignored = 0;
  for (const e of records(text).found) {
    const val = (k) => value(e, k);
    if (layer && val(8) !== layer) continue;
    if (!drawn(e)) {
      ignored++;
      continue;
    }
    if (val(0) === "LINE") {
      segments.push([
        [+val(10), +val(20)],
        [+val(11), +val(21)],
      ]);
      continue;
    }
    check(
      !e.some(([k, v]) => k === 42 && +v !== 0),
      T(
        "곡선이 있습니다. CAD에서 직선으로 나눈 뒤 열어 주세요.",
        "The drawing has curves. Split them into straight lines first.",
        "曲線があります。CADで直線に分けてから開いてください。",
      ),
    );
    const pts = [];
    for (const [k, v] of e) {
      if (k === 10) pts.push([+v, NaN]);
      if (k === 20 && pts.length) pts.at(-1)[1] = +v;
    }
    if (+val(70) & 1) pts.push(pts[0]);
    for (let i = 1; i < pts.length; i++) segments.push([pts[i - 1], pts[i]]);
  }
  check(
    segments.length && segments.length <= 1200,
    T(
      "이 레이어에서 벽 선분을 찾지 못했거나 1,200개가 넘습니다.",
      "This layer has no wall lines, or more than 1,200.",
      "このレイヤーに壁の線分がないか、1,200本を超えています。",
    ),
  );
  const pts = segments.flat(),
    xs = pts.map((p) => p[0]),
    ys = pts.map((p) => p[1]);
  check(
    pts.every((p) => p.every(Number.isFinite)),
    T(
      "좌표가 빠진 선분이 있습니다.",
      "Some lines have no coordinates.",
      "座標のない線分があります。",
    ),
  );
  const left = Math.min(...xs),
    top = Math.max(...ys);
  const size = [
    (Math.max(...xs) - left) * scale,
    (top - Math.min(...ys)) * scale,
  ];
  const walls = segments.map((s) =>
    s.map(([x, y]) => [(x - left) * scale, (top - y) * scale]),
  );
  return { plan: readPlan({ size, walls, step }), ignored };
}
const cross = (a, b, p) =>
  (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
function gap(p, a, b) {
  const u = b[0] - a[0],
    v = b[1] - a[1];
  const t = Math.max(
    0,
    Math.min(1, ((p[0] - a[0]) * u + (p[1] - a[1]) * v) / (u * u + v * v || 1)),
  );
  return Math.hypot(p[0] - a[0] - u * t, p[1] - a[1] - v * t);
}
export const inside = (p, lines) =>
  lines.reduce(
    (b, [[x, y], [u, v]]) =>
      b ^
      Number(
        y > p[1] !== v > p[1] && p[0] < x + ((u - x) * (p[1] - y)) / (v - y),
      ),
    0,
  );
export function blocked(a, b, walls, r = 0.38) {
  for (const [p, q] of walls) {
    if (
      Math.min(a[0], b[0]) > Math.max(p[0], q[0]) + r ||
      Math.max(a[0], b[0]) < Math.min(p[0], q[0]) - r ||
      Math.min(a[1], b[1]) > Math.max(p[1], q[1]) + r ||
      Math.max(a[1], b[1]) < Math.min(p[1], q[1]) - r
    )
      continue;
    if (
      cross(a, b, p) * cross(a, b, q) <= 0 &&
      cross(p, q, a) * cross(p, q, b) <= 0 &&
      Math.max(Math.min(a[0], b[0]), Math.min(p[0], q[0])) <=
        Math.min(Math.max(a[0], b[0]), Math.max(p[0], q[0])) &&
      Math.max(Math.min(a[1], b[1]), Math.min(p[1], q[1])) <=
        Math.min(Math.max(a[1], b[1]), Math.max(p[1], q[1]))
    )
      return true;
    if (Math.min(gap(a, p, q), gap(b, p, q), gap(p, a, b), gap(q, a, b)) <= r)
      return true;
  }
  return false;
}
export function build(raw) {
  const plan = readPlan(raw),
    {
      size: [w, h],
      step,
      pillars,
      walls,
    } = plan;
  const barriers = walls.slice();
  for (const [x, z, d] of pillars) {
    let r = d / 2,
      pts = [
        [x - r, z - r],
        [x + r, z - r],
        [x + r, z + r],
        [x - r, z + r],
      ];
    pts.forEach((p, i) => barriers.push([p, pts[(i + 1) % 4]]));
  }
  const nx = Math.floor((w - 0.8) / step) + 1,
    nz = Math.floor((h - 0.8) / step) + 1;
  check(
    nx * nz <= 3600 && nx * nz * barriers.length <= 1600000,
    T(
      "계산할 지점이 너무 많습니다. 격자를 넓히거나 벽 레이어만 골라 주세요.",
      "Too many points. Use a wider grid or only the wall layer.",
      "計算する点が多すぎます。格子を広げるか、壁のレイヤーだけを選んでください。",
    ),
  );
  const points = [],
    edges = [],
    ids = new Map();
  for (let j = 0; j < nz; j++)
    for (let i = 0; i < nx; i++) {
      const p = [
        (w - (nx - 1) * step) / 2 + i * step,
        (h - (nz - 1) * step) / 2 + j * step,
      ];
      if (
        blocked(p, p, barriers) ||
        pillars.some(
          ([x, z, d]) =>
            Math.max(Math.abs(x - p[0]), Math.abs(z - p[1])) < d / 2,
        )
      )
        continue;
      const id = points.length;
      points.push(p);
      edges.push([]);
      ids.set(i + j * nx, id);
      for (const k of [i ? i + j * nx - 1 : -1, i + (j - 1) * nx]) {
        const other = ids.get(k);
        if (other != null && !blocked(points[other], p, barriers)) {
          edges[id].push(other);
          edges[other].push(id);
        }
      }
    }
  const groups = [],
    seen = new Set();
  points.forEach((p, i) => {
    if (seen.has(i)) return;
    let group = [i];
    seen.add(i);
    for (const n of group)
      for (const v of edges[n])
        if (!seen.has(v)) {
          group.push(v);
          seen.add(v);
        }
    groups.push(group);
  });
  groups.sort((a, b) => b.length - a.length);
  check(
    groups[0]?.length >= 6,
    T(
      "이어지는 길이 거의 없습니다. 격자를 좁히거나 단위를 확인해 주세요.",
      "Hardly any connected floor. Use a finer grid or check the unit.",
      "つながった通路がほとんどありません。格子を細かくするか、単位を確認してください。",
    ),
  );
  const nearest = (p, pool) =>
    pool.reduce((a, i) =>
      length(points[i], p) < length(points[a], p) ? i : a,
    );
  const all = points.map((_, i) => i);
  const start = nearest(plan.start || [0, h], plan.start ? all : groups[0]);
  const pool = groups.find((g) => g.includes(start)),
    goal = nearest(plan.goal || [w, 0], plan.goal ? all : pool);
  check(
    pool.includes(goal) && start !== goal && pool.length >= 6,
    T(
      "출발점과 목적지가 이어지지 않습니다.",
      "Start and goal are not connected.",
      "出発点と目的地がつながっていません。",
    ),
  );
  check(
    (!plan.start || length(points[start], plan.start) <= step) &&
      (!plan.goal || length(points[goal], plan.goal) <= step),
    T(
      "그 자리에는 설 수 없습니다. 벽에서 조금 떨어진 곳을 골라 주세요.",
      "Nobody can stand there. Pick a place a little away from the wall.",
      "そこには立てません。壁から少し離れた所を選んでください。",
    ),
  );
  const dist = points.map(() => Infinity),
    next = [],
    queue = [goal];
  dist[goal] = 0;
  for (const i of queue)
    for (const j of edges[i])
      if (!Number.isFinite(dist[j])) {
        dist[j] = dist[i] + 1;
        next[j] = i;
        queue.push(j);
      }
  check(
    dist[start] <= 500,
    T(
      "길이 너무 깁니다. 도면을 구역으로 나누거나 격자를 넓혀 주세요.",
      "The way is too long. Split the plan or use a wider grid.",
      "経路が長すぎます。図面を区画に分けるか、格子を広げてください。",
    ),
  );
  // A remote board only guides a straight, unobstructed shortest-path approach.
  const coverage = points.map((p, i) => [i]);
  for (const i of pool) {
    let j = i;
    for (let t = 1; t * step <= 8 && j !== goal; t++) {
      j = next[j];
      if (length(points[i], points[j]) < t * step - 0.0001) break;
      coverage[j].push(i);
    }
  }
  return {
    plan,
    points,
    edges,
    dist,
    next,
    coverage,
    start,
    goal,
    pool,
    nearest: (p) => nearest(p, all),
    barriers,
  };
}
export function simulate(m, signs, seed = 1000, count = 100) {
  const { start, goal, points, edges, dist, next, coverage, plan } = m;
  const guided = new Set(signs.flatMap((i) => coverage[i]));
  const limit = Math.ceil(dist[start] * 2.2) + 6;
  const paths = [],
    traffic = new Uint32Array(points.length);
  let wrong = 0,
    miss = 0,
    extra = 0;
  for (let t = 0; t < count; t++) {
    let state = ((seed + t + 1) * 2654435761) >>> 0;
    const path = [start];
    while (path.length <= limit && path.at(-1) !== goal) {
      const i = path.at(-1);
      let j = next[i];
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      if (!guided.has(i)) {
        const prev = path.at(-2),
          options = edges[i].filter((n) => n !== prev);
        const straight =
          prev == null
            ? undefined
            : options.find(
                (n) => length(points[n], points[prev]) > 1.9 * plan.step,
              );
        const f = state / 4294967296;
        j =
          straight != null && f < 0.65
            ? straight
            : (options[
                Math.floor(
                  (straight == null ? f : (f - 0.65) / 0.35) * options.length,
                )
              ] ?? prev);
      }
      if (dist[j] > dist[i]) wrong++;
      path.push(j);
    }
    if (path.at(-1) !== goal) miss++;
    else extra += (path.length - 1 - dist[start]) * plan.step;
    for (const i of path) traffic[i]++;
    paths.push(path);
  }
  return {
    miss,
    wrong: wrong / count,
    extra: miss === count ? null : extra / (count - miss),
    paths,
    traffic: Array.from(traffic),
    limit,
  };
}
/* Signs one by one where the most undecided visitors pass. Signs in `kept`
   stay where they are and the rest are added around them. */
export function arrange(m, budget, kept = []) {
  const { pool, goal, dist, start, edges, coverage } = m;
  const candidates = pool.filter((i) => i !== goal).sort((a, b) => a - b);
  const k = Math.min(budget, candidates.length);
  const base = Array.from(
    { length: k },
    (_, i) => candidates[Math.floor(((i + 0.5) * candidates.length) / k)],
  );
  const chosen = kept.slice(0, k),
    covered = new Set(chosen.flatMap((i) => coverage[i]));
  let traffic = simulate(m, chosen, 0, 32).traffic;
  while (chosen.length < k) {
    let best = -1,
      score = -1;
    for (const i of candidates) {
      if (chosen.includes(i)) continue;
      const gain = coverage[i].reduce(
        (acc, j) =>
          acc +
          (covered.has(j)
            ? 0
            : (traffic[j] + 1) * (edges[j].length - 1) * (j === start ? 2 : 1)),
        0,
      );
      if (gain > score) {
        score = gain;
        best = i;
      }
    }
    chosen.push(best);
    coverage[best].forEach((j) => covered.add(j));
    traffic = simulate(m, chosen, 0, 32).traffic;
  }
  return { base, chosen };
}
