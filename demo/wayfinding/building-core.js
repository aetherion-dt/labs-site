import { onTriangle, readAttributes, attachAttributes } from "./attributes.js";
export { onTriangle };
import { blocked, length, inside } from "./geometry.js";
import { T } from "./lang.js";
// Expected errors carry a message meant for the person who opened the file.
const assert = (condition, ...messages) => {
  if (!condition)
    throw Object.assign(Error(T(...messages)), { expected: true });
};
const midpoint = (a, b) => a.map((n, i) => (n + b[i]) / 2);
export async function extract(W, api, bytes) {
  const id = api.OpenModel(bytes, { COORDINATE_TO_ORIGIN: true });
  assert(
    id >= 0,
    "IFC 파일을 열 수 없습니다.",
    "This IFC file could not be opened.",
    "IFCファイルを開けませんでした。",
  );
  try {
    const pieces = [readAttributes(W, api, id)];
    let total = 0;
    for (const [type, kind] of [
      ["IFCSLAB", "slab"],
      ["IFCSPACE", "space"],
      ["IFCDOOR", "door"],
      ["IFCWALL", "wall"],
      ["IFCCOLUMN", "column"],
      ["IFCSTAIR", "stairs"],
      ["IFCSTAIRFLIGHT", "stairs"],
      ["IFCTRANSPORTELEMENT", "lift"],
    ]) {
      const ids = api.GetLineIDsWithType(id, W[type], true);
      for (let i = 0; i < ids.size(); i++) {
        const ref = ids.get(i);
        const tag = api.GetLine(id, ref).PredefinedType?.value;
        if (
          (kind === "lift" && tag !== "ELEVATOR") ||
          (kind === "slab" && tag === "ROOF")
        )
          continue;
        const mesh = api.GetFlatMesh(id, ref);
        for (let k = 0; k < mesh.geometries.size(); k++) {
          const placed = mesh.geometries.get(k),
            m = placed.flatTransformation;
          const geo = api.GetGeometry(id, placed.geometryExpressID);
          const vertices = api.GetVertexArray(
            geo.GetVertexData(),
            geo.GetVertexDataSize(),
          );
          const indices = api.GetIndexArray(
            geo.GetIndexData(),
            geo.GetIndexDataSize(),
          );
          total += indices.length;
          assert(
            total <= 900000,
            "삼각형이 30만 개를 넘습니다. 구역별로 나눈 파일을 여세요.",
            "The model has more than 300,000 triangles. Open one zone at a time.",
            "三角形が30万個を超えています。区画ごとに分けて開いてください。",
          );
          const points = [],
            lo = [Infinity, Infinity, Infinity],
            hi = lo.map((x) => -x);
          for (let j = 0; j < vertices.length; j += 6) {
            const p = lo.map(
              (_, a) =>
                m[a] * vertices[j] +
                m[a + 4] * vertices[j + 1] +
                m[a + 8] * vertices[j + 2] +
                m[a + 12],
            );
            p.forEach((n, a) => {
              lo[a] = Math.min(lo[a], n);
              hi[a] = Math.max(hi[a], n);
            });
            points.push(p);
          }
          const triangles = [];
          for (let j = 0; j < indices.length; j += 3)
            triangles.push([
              points[indices[j]],
              points[indices[j + 1]],
              points[indices[j + 2]],
            ]);
          if (triangles.length) pieces.push({ kind, ref, lo, hi, triangles });
          geo.delete();
        }
        mesh.delete?.();
      }
    }
    return pieces;
  } finally {
    api.CloseModel(id);
  }
}
function section(tri, y) {
  const hits = [];
  for (let i = 0; i < 3; i++) {
    const a = tri[i],
      b = tri[(i + 1) % 3];
    if (a[1] > y === b[1] > y) continue;
    const t = (y - a[1]) / (b[1] - a[1]);
    hits.push([0, 2].map((k) => a[k] + (b[k] - a[k]) * t));
  }
  return hits.length === 2 && length(...hits) > 0.00001 ? hits : null;
}
export function network(pieces, step = 1) {
  assert(
    [0.5, 1, 2].includes(step),
    "격자 간격을 확인하세요.",
    "Check the grid spacing.",
    "グリッド間隔を確認してください。",
  );
  // A drawn plan brings a grid that runs through its doors.
  const own = pieces.find((p) => p.kind === "grid");
  if (own) step = own.step;
  const metadata = pieces.find((p) => p.kind === "attributes");
  assert(
    !metadata ||
      (Number.isFinite(metadata.lengthScale) && metadata.lengthScale > 0),
    "IFC에 길이 단위가 하나로 정해져 있지 않아 경로를 계산하지 않았습니다.",
    "The IFC file does not define one length unit, so no route was calculated.",
    "IFCの長さの単位が一つに定まらないため、経路を計算していません。",
  );
  const slabs = pieces
    .filter((p) => p.kind === "slab")
    .sort((a, b) => a.hi[1] - b.hi[1]);
  const levels = [],
    nodes = [],
    adj = [],
    links = [];
  for (const s of slabs) {
    let floor = levels.at(-1);
    if (!floor || s.hi[1] - floor.y > 0.25) {
      floor = { y: s.hi[1], slabs: [], walls: [], nodes: [] };
      levels.push(floor);
    }
    floor.slabs.push(s);
  }
  assert(
    levels.length && levels.length <= 12,
    "바닥 슬래브가 있는 1~12층 모델이 필요합니다.",
    "The model needs floor slabs on 1 to 12 levels.",
    "床スラブのある1〜12階のモデルが必要です。",
  );
  const xs = slabs.flatMap((s) => [s.lo[0], s.hi[0]]),
    zs = slabs.flatMap((s) => [s.lo[2], s.hi[2]]);
  const x0 = Math.min(...xs),
    z0 = Math.min(...zs),
    w = Math.max(...xs) - x0,
    h = Math.max(...zs) - z0;
  assert(
    w > 1 &&
      h > 1 &&
      Math.ceil(w / step) * Math.ceil(h / step) * levels.length <= 24000,
    "격자가 24,000칸을 넘습니다. 격자를 넓히거나 구역을 나누세요.",
    "The grid would exceed 24,000 cells. Use wider spacing or a smaller zone.",
    "グリッドが24,000マスを超えます。間隔を広げるか区画を分けてください。",
  );
  const edge = (a, b, kind = "walk", cost = step) => {
    adj[a].push({ to: b, kind, cost });
    adj[b].push({ to: a, kind, cost });
    if (kind !== "walk") links.push({ a, b, kind, cost });
  };
  levels.forEach((floor, f) => {
    const solids = (floor.solids = []);
    for (const p of pieces) {
      const y = floor.y + 1;
      if (!["wall", "column"].includes(p.kind) || p.lo[1] > y || p.hi[1] < y)
        continue;
      const lines = p.triangles.map((t) => section(t, y)).filter(Boolean);
      if (lines.length) {
        solids.push(lines);
        floor.walls.push(...lines);
      }
    }
    const top = floor.slabs.flatMap((p) =>
      p.triangles.filter((t) =>
        t.every((q) => Math.abs(q[1] - p.hi[1]) < 0.02),
      ),
    );
    floor.top = top;
    const supported = (p) => top.some((t) => onTriangle(p, t));
    const lines = (low, size, at) => {
      if (at == null) {
        const n = Math.floor(size / step);
        return [n, low + (size - (n - 1) * step) / 2];
      }
      const first = at + Math.ceil((low - at) / step - 1e-9) * step;
      return [Math.floor((low + size - first) / step + 1e-9) + 1, first];
    };
    const [nx, left] = lines(x0, w, own?.at[0]),
      [nz, top_] = lines(z0, h, own?.at[1]),
      grid = new Map();
    assert(
      (top.length + floor.walls.length) * nx * nz <= 6000000,
      "도면이 복잡합니다. 격자 간격을 넓히세요.",
      "This plan is too detailed. Use wider grid spacing.",
      "図面が複雑です。グリッド間隔を広げてください。",
    );
    for (let j = 0; j < nz; j++)
      for (let i = 0; i < nx; i++) {
        const p = [left + i * step, top_ + j * step];
        if (
          !supported(p) ||
          solids.some((lines) => inside(p, lines)) ||
          blocked(p, p, floor.walls, 0.28)
        )
          continue;
        const id = nodes.length;
        nodes.push({ p, f });
        floor.nodes.push(id);
        adj.push([]);
        const key = i + j * nx;
        grid.set(key, id);
        for (const k of [i ? key - 1 : -1, key - nx]) {
          const n = grid.get(k);
          if (n == null) continue;
          const q = nodes[n].p,
            c = midpoint(p, q);
          if (
            !blocked(p, q, floor.walls, 0.28) &&
            [midpoint(p, c), c, midpoint(q, c)].every(supported)
          )
            edge(id, n);
        }
      }
    assert(
      floor.nodes.length,
      "걸어 다닐 바닥이 없는 층이 있습니다.",
      "One level has no walkable floor.",
      "歩ける床のない階があります。",
    );
  });
  const nearest = (f, p) =>
    levels[f].nodes.reduce((a, b) =>
      length(nodes[a].p, p) <= length(nodes[b].p, p) ? a : b,
    );
  function connect(a, b, kind) {
    assert(
      nodes[a].f !== nodes[b].f,
      "서로 다른 층의 두 지점을 고르세요.",
      "Pick two points on different floors.",
      "異なる階の2地点を選んでください。",
    );
    if (adj[a].some((e) => e.to === b && e.kind === kind)) return;
    const rise = Math.abs(levels[nodes[a].f].y - levels[nodes[b].f].y);
    edge(
      a,
      b,
      kind,
      (kind === "stairs" ? 2 * rise : rise) + length(nodes[a].p, nodes[b].p),
    );
  }
  const connectors = [];
  for (const p of pieces.filter(
    (p) => p.kind === "stairs" || p.kind === "lift",
  )) {
    const c = midpoint(p.lo, p.hi),
      xz = [c[0], c[2]];
    connectors.push({
      kind: p.kind,
      lo: [p.lo[0], p.lo[2]],
      hi: [p.hi[0], p.hi[2]],
      from: p.lo[1],
      to: p.hi[1],
    });
    for (let f = 1; f < levels.length; f++) {
      if (p.lo[1] > levels[f - 1].y + 0.35 || p.hi[1] < levels[f].y - 0.35)
        continue;
      const a = nearest(f - 1, xz),
        b = nearest(f, xz);
      if ([a, b].every((i) => length(xz, nodes[i].p) <= Math.max(step, 2)))
        connect(a, b, p.kind);
    }
  }
  const g = {
    nodes,
    levels,
    links,
    connectors,
    adj,
    nearest,
    connect,
    x0,
    z0,
    w,
    h,
    step,
  };
  attachAttributes(g, pieces);
  return g;
}
// Dijkstra with a binary heap; vertical edges carry model costs in equivalent metres.
function spread(g, start, policy, goal, visit) {
  const d = g.nodes.map(() => Infinity),
    heap = [start].flat().map((i) => [0, i]);
  for (const [, i] of heap) d[i] = 0;
  while (heap.length) {
    const [cost, i] = heap[0],
      last = heap.pop();
    if (heap.length) {
      let t = 0;
      while (t * 2 + 1 < heap.length) {
        let j = t * 2 + 1;
        if (j + 1 < heap.length && heap[j + 1][0] < heap[j][0]) j++;
        if (last[0] <= heap[j][0]) break;
        heap[t] = heap[j];
        t = j;
      }
      heap[t] = last;
    }
    if (i === goal) break;
    if (cost !== d[i]) continue;
    for (const e of g.adj[i]) {
      if (policy !== "all" && e.kind !== "walk" && e.kind !== policy) continue;
      const n = cost + e.cost;
      if (n >= d[e.to]) continue;
      d[e.to] = n;
      visit?.(i, e);
      let j = heap.length;
      while (j > 0 && heap[(j - 1) >> 1][0] > n) {
        heap[j] = heap[(j - 1) >> 1];
        j = (j - 1) >> 1;
      }
      heap[j] = [n, e.to];
    }
  }
  return d;
}
// Model cost and metres walked to every point from a point or from the nearest
// of several. Unreachable points stay Infinity.
export function reach(g, start, policy = "all") {
  const metres = g.nodes.map(() => Infinity);
  for (const i of [start].flat()) metres[i] = 0;
  const cost = spread(g, start, policy, null, (i, e) => {
    metres[e.to] = metres[i] + (e.kind === "walk" ? g.step : 0);
  });
  return { cost, metres };
}
export function route(g, start, goal, policy = "all") {
  const d = spread(g, start, policy, goal);
  if (!Number.isFinite(d[goal])) return null;
  // Among equal-cost paths prefer fewer changes in heading.
  const states = new Map([[start, new Map([["start", { turns: 0 }]])]]);
  for (const i of g.nodes
    .map((_, i) => i)
    .filter((i) => d[i] <= d[goal])
    .sort((a, b) => d[a] - d[b])) {
    if (i === goal) break;
    for (const e of g.adj[i]) {
      if (policy !== "all" && e.kind !== "walk" && e.kind !== policy) continue;
      if (Math.abs(d[e.to] - d[i] - e.cost) > 1e-7) continue;
      const a = g.nodes[i].p,
        b = g.nodes[e.to].p;
      const dir =
        e.kind === "walk"
          ? Math.round((Math.atan2(b[0] - a[0], a[1] - b[1]) * 2) / Math.PI)
          : e.kind;
      if (!states.has(e.to)) states.set(e.to, new Map());
      const target = states.get(e.to);
      for (const [heading, s] of states.get(i) || []) {
        const turns = s.turns + Number(heading !== "start" && heading !== dir);
        if (!target.has(dir) || target.get(dir).turns > turns)
          target.set(dir, { turns, prior: s, edge: { from: i, ...e } });
      }
    }
  }
  const path = [goal],
    steps = [];
  let state = [...states.get(goal).values()].sort(
    (a, b) => a.turns - b.turns,
  )[0];
  while (state.edge) {
    steps.push(state.edge);
    path.push(state.edge.from);
    state = state.prior;
  }
  steps.reverse();
  path.reverse();
  const signs = [];
  steps.forEach((e, i) => {
    const here = g.nodes[e.from],
      before = g.nodes[steps[i - 1]?.from],
      after = g.nodes[e.to];
    const arrow =
      e.kind === "walk"
        ? ["↑", "→", "↓", "←"][
            (Math.round(
              Math.atan2(after.p[0] - here.p[0], here.p[1] - after.p[1]) /
                (Math.PI / 2),
            ) +
              4) %
              4
          ]
        : e.kind === "lift"
          ? "EV"
          : "ST";
    if (
      !before ||
      e.kind !== "walk" ||
      before.f !== here.f ||
      length(before.p, after.p) < 1.9 * g.step
    )
      signs.push({ i, node: e.from, arrow, target: after.f });
  });
  return {
    path,
    steps,
    signs,
    cost: d[goal],
    walk: steps.filter((e) => e.kind === "walk").length * g.step,
  };
}
