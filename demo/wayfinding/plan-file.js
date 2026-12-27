import { T } from "./lang.js";

/* A floor drawn in Floorplan Engine ("floorplan/1": rectangles and door points
   in millimetres, walls without thickness) as the shapes an IFC file gives.
   Only what the file says is used: a missing width stays unknown. */
const THIN = 0.02; // half of the wall that is drawn, m
const most = { rooms: 200, doors: 600, obstacles: 200, bytes: 1e6 };

const fail = (...text) => {
  throw Error(T(...text));
};
const sides = [
  { axis: "x", span: "w", along: "y", size: "h" },
  { axis: "y", span: "h", along: "x", size: "w" },
];

// Upright faces of a box, and a flat rectangle on the floor. Metres, y up.
const box = (kind, ref, [x0, x1], [z0, z1], top) => ({
  kind,
  ref,
  v: [0, top].flatMap((y) => [x0, y, z0, x1, y, z0, x1, y, z1, x0, y, z1]),
  t: [0, 1, 2, 3].flatMap((i) => {
    const j = (i + 1) % 4;
    return [i, j, j + 4, i, j + 4, i + 4];
  }),
});
const flat = (kind, ref, { x, y, w, h }) => ({
  kind,
  ref,
  v: [x, 0, y, x + w, 0, y, x + w, 0, y + h, x, 0, y + h],
  t: [0, 1, 2, 0, 2, 3],
});

function read(text) {
  let data;
  try {
    data = text.length <= most.bytes && JSON.parse(text);
  } catch {}
  const lists = ["rooms", "doors", "obstacles"].map((k) => data?.[k] ?? []);
  if (
    data?.schema !== "floorplan/1" ||
    data.unit !== "mm" ||
    !lists.every(Array.isArray) ||
    !lists[0].length ||
    lists.some((l, i) => l.length > Object.values(most)[i])
  )
    fail(
      "평면도 파일이 아닙니다. Floorplan Engine에서 저장한 JSON 파일이나 IFC 파일을 여세요.",
      "This is not a plan file. Open a JSON file saved in Floorplan Engine, or an IFC file.",
      "図面ファイルではありません。Floorplan Engineで保存したJSON、またはIFCを開いてください。",
    );
  const fits = (r, keys) => keys.every((k) => Number.isFinite(r?.[k]));
  const rect = (r) => fits(r, ["x", "y", "w", "h"]) && r.w > 0 && r.h > 0;
  const [rooms, doors, obstacles] = lists;
  const fault = (ko, en, ja) =>
    fail(
      `도면에 고칠 곳이 있습니다: ${ko}. Floorplan Engine에서 먼저 고쳐 주세요.`,
      `The drawing has a fault: ${en}. Repair it in Floorplan Engine first.`,
      `図面に直すところがあります：${ja}。先にFloorplan Engineで直してください。`,
    );
  rooms.forEach((r, i) => {
    const name = String(r?.name ?? "").trim() || i + 1;
    if (!rect(r))
      fault(
        `방 ‘${name}’의 숫자가 빠졌습니다`,
        `room “${name}” has a missing number`,
        `部屋「${name}」の数値が抜けています`,
      );
    const other = rooms
      .slice(0, i)
      .find(
        (q) =>
          r.x < q.x + q.w &&
          q.x < r.x + r.w &&
          r.y < q.y + q.h &&
          q.y < r.y + r.h,
      );
    if (other)
      fault(
        `방 ‘${other.name}’과 ‘${name}’이 겹칩니다`,
        `rooms “${other.name}” and “${name}” overlap`,
        `部屋「${other.name}」と「${name}」が重なっています`,
      );
  });
  const metres = (r) => ({
    ...r,
    x: r.x / 1000,
    y: r.y / 1000,
    w: r.w / 1000,
    h: r.h / 1000,
  });
  return {
    name: String(data.name ?? "").slice(0, 80),
    rooms: rooms.map(metres),
    // The wall is found on the numbers of the file, which are exact.
    doors: doors.map((d, i) => {
      for (const s of sides) {
        const beside = rooms.filter(
          (r) => d[s.along] > r[s.along] && d[s.along] < r[s.along] + r[s.size],
        );
        const a = beside.find((r) => r[s.axis] + r[s.span] === d[s.axis]),
          b = beside.find((r) => r[s.axis] === d[s.axis]);
        if (a && b)
          return {
            ...s,
            line: d[s.axis] / 1000,
            at: d[s.along] / 1000,
            from: Math.max(a[s.along], b[s.along]) / 1000,
            to: Math.min(a[s.along] + a[s.size], b[s.along] + b[s.size]) / 1000,
            width: d.widthMm > 0 ? d.widthMm / 1000 : null,
            raw: d,
          };
      }
      return fault(
        `문 ${i + 1}이 두 방 사이의 벽 위에 없습니다`,
        `door ${i + 1} is not on a wall between two rooms`,
        `ドア${i + 1}が2つの部屋の間の壁の上にありません`,
      );
    }),
    obstacles: obstacles.filter(rect).map(metres),
  };
}

/* Routes run on a grid, so its lines have to go through the doors and along
   the middle of narrow passages. Take the offset that misses the fewest, then
   move each door along its wall to the nearest line that has room for it. */
function lay({ rooms, doors, obstacles }, step) {
  const at = {};
  for (const s of sides) {
    const { along, size } = s;
    const own = doors.filter((d) => d.along === along);
    const gaps = rooms.flatMap((r) => {
      const inside = obstacles.filter((o) =>
        sides.every(
          (q) =>
            o[q.axis] < r[q.axis] + r[q.span] &&
            o[q.axis] + o[q.span] > r[q.axis],
        ),
      );
      return [
        [r[along], r[along] + r[size]],
        ...inside.flatMap((o) => [
          [r[along], o[along]],
          [o[along] + o[size], r[along] + r[size]],
        ]),
      ].filter(([a, b]) => b - a >= 0.6 && b - a < 1.2 + step);
    });
    const line = (p, phase) => phase + Math.round((p - phase) / step) * step;
    const spot = (d, phase) => {
      const room = Math.min(d.width ?? 0.9, d.to - d.from) / 2;
      const [low, high] = [d.from + room, d.to - room];
      let best = line(d.at, phase);
      if (best < low - 1e-6) best += step;
      if (best > high + 1e-6) best -= step;
      return best >= low - 1e-6 && best <= high + 1e-6 ? best : null;
    };
    const price = (phase) =>
      own.reduce((n, d) => {
        const p = spot(d, phase);
        return n + (p == null ? 5 : Math.abs(p - d.at));
      }, 0) +
      gaps.reduce((n, [a, b]) => {
        const off = Math.abs(line((a + b) / 2, phase) - (a + b) / 2),
          free = (b - a) / 2 - off;
        return n + (free < 0.31 ? 3 : free < 0.46 && b - a > 0.94 ? 1 : 0);
      }, 0);
    const phases = [
      0,
      ...own.map((d) => d.at),
      ...gaps.map(([a, b]) => (a + b) / 2),
    ].map((p) => Math.round((((p % step) + step) % step) * 1e4) / 1e4);
    at[along] = [...new Set(phases)].reduce((a, b) =>
      price(b) < price(a) - 1e-9 ? b : a,
    );
    for (const d of own) {
      const p = spot(d, at[along]);
      d.moved = p == null ? 0 : Math.abs(p - d.at);
      d.at = p ?? d.at;
    }
  }
  return at;
}

export function readPlan(text) {
  const plan = read(text),
    { rooms, doors, obstacles } = plan;
  const reach = (axis, span) =>
    Math.max(...rooms.map((r) => r[axis] + r[span])) -
    Math.min(...rooms.map((r) => r[axis]));
  const step = (reach("x", "w") * reach("y", "h")) / 0.25 <= 24000 ? 0.5 : 1;
  const at = lay(plan, step);
  const key = { room: (i) => i + 1, door: (i) => rooms.length + i + 1 };
  const pieces = [
    {
      kind: "attributes",
      lengthScale: 1,
      areaScale: 1,
      plan: {
        name: plan.name,
        moved: doors.filter((d) => d.moved > 0.005).length,
        most: Math.max(0, ...doors.map((d) => d.moved)),
      },
      doors: doors.map((d, i) => ({
        key: key.door(i),
        index: i + 1,
        overall: null,
        conflict: false,
        clear: d.width && {
          value: d.width,
          raw: d.width,
          factor: 1,
          source: "widthMm",
        },
        step: d.raw.step === true,
        slope: Number.isFinite(d.raw.slopePct) ? d.raw.slopePct : null,
        closed: d.raw.closed === true,
      })),
      spaces: rooms.map((r, i) => ({
        key: key.room(i),
        index: i + 1,
        name: String(r.name ?? "").slice(0, 80),
        description: "",
        category: "",
        area: null,
        public: null,
      })),
    },
    { kind: "grid", step, at: [at.x, at.y] },
    ...rooms.flatMap((r, i) => [
      flat("slab", null, r),
      // Inside its walls, so that no point belongs to two rooms.
      flat("space", key.room(i), {
        x: r.x + THIN,
        y: r.y + THIN,
        w: r.w - 2 * THIN,
        h: r.h - 2 * THIN,
      }),
    ]),
  ];
  const place = (s, across, along) =>
    s.axis === "x" ? [across, along] : [along, across];
  const width = (d) => d.width ?? 0.9;
  for (const s of sides) {
    // Every edge of a room is a wall, once, with an opening at each door.
    const lines = new Map();
    for (const r of rooms)
      for (const c of [r[s.axis], r[s.axis] + r[s.span]]) {
        const id = Math.round(c * 1e4);
        if (!lines.has(id)) lines.set(id, { c, parts: [] });
        lines.get(id).parts.push([r[s.along], r[s.along] + r[s.size]]);
      }
    for (const { c, parts } of lines.values()) {
      parts.sort((a, b) => a[0] - b[0]);
      const walls = [];
      for (const [a, b] of parts) {
        const last = walls.at(-1);
        if (last && a <= last[1] + 1e-6) last[1] = Math.max(last[1], b);
        else walls.push([a, b]);
      }
      const open = doors
        .filter((d) => d.axis === s.axis && Math.abs(d.line - c) < 1e-6)
        // A hair wider, so that a door of exactly the needed width is enough.
        .map((d) => [d.at - width(d) / 2 - 0.01, d.at + width(d) / 2 + 0.01])
        .sort((a, b) => a[0] - b[0]);
      for (let [from, to] of walls) {
        from -= THIN;
        to += THIN;
        for (const [a, b] of [...open, [to, to]]) {
          if (b < from || a > to) continue;
          if (a - from > 0.001)
            pieces.push(
              box(
                "wall",
                null,
                ...place(s, [c - THIN, c + THIN], [from, a]),
                2.4,
              ),
            );
          from = Math.max(from, b);
        }
      }
    }
  }
  doors.forEach((d, i) =>
    pieces.push(
      box(
        "door",
        key.door(i),
        ...place(
          d,
          [d.line - THIN, d.line + THIN],
          [d.at - width(d) / 2, d.at + width(d) / 2],
        ),
        2.1,
      ),
    ),
  );
  for (const o of obstacles)
    pieces.push(box("column", null, [o.x, o.x + o.w], [o.y, o.y + o.h], 1.2));
  return pieces;
}
