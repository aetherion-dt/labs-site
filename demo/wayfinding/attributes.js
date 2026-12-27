import { inside, blocked } from "./geometry.js";
// Geometry returned by web-ifc is in metres. Convert property values only.
const factors = { MILLI: 0.001, CENTI: 0.01, DECI: 0.1, KILO: 1e3, "": 1 };
export function unitScale(
  unit,
  dimension,
  get = () => null,
  visited = new Set(),
) {
  if (
    !unit ||
    visited.has(unit) ||
    visited.size > 8 ||
    unit.UnitType?.value !== (dimension === 1 ? "LENGTHUNIT" : "AREAUNIT")
  )
    return null;
  visited.add(unit);
  if (unit.ConversionFactor) {
    const measure = get(unit.ConversionFactor);
    const factor = Number(measure?.ValueComponent?.value);
    const base = unitScale(
      get(measure?.UnitComponent),
      dimension,
      get,
      visited,
    );
    return base && Number.isFinite(factor) && factor > 0 ? base * factor : null;
  }
  if (unit.Name?.value !== (dimension === 1 ? "METRE" : "SQUARE_METRE"))
    return null;
  const k = factors[unit.Prefix?.value ?? ""];
  return typeof k === "number" ? k ** dimension : null;
}
export function readAttributes(W, api, id) {
  const cache = new Map();
  function get(ref) {
    const key = typeof ref === "number" ? ref : ref?.value;
    if (!Number.isInteger(key) || key <= 0) return null;
    if (!cache.has(key)) cache.set(key, api.GetLine(id, key));
    return cache.get(key);
  }
  function refs(type) {
    const ids = api.GetLineIDsWithType(id, type, true);
    return Array.from({ length: ids.size() }, (_, i) => ids.get(i));
  }
  const units = (
    get(get(refs(W.IFCPROJECT)[0])?.UnitsInContext)?.Units ?? []
  ).map(get);
  const scale = (dim) => {
    const type = dim === 1 ? "LENGTHUNIT" : "AREAUNIT";
    const matches = units.filter((u) => u?.UnitType?.value === type);
    return matches.length === 1 ? unitScale(matches[0], dim, get) : null;
  };
  const lengthScale = scale(1),
    areaScale = scale(2);
  const doors = refs(W.IFCDOOR),
    spaces = refs(W.IFCSPACE);
  const properties = new Map([...doors, ...spaces].map((i) => [i, []]));
  if (properties.size)
    for (const key of refs(W.IFCRELDEFINESBYPROPERTIES)) {
      const rel = get(key);
      const targets =
        rel?.RelatedObjects?.filter((r) => properties.has(r.value)) ?? [];
      if (!targets.length) continue;
      const set = get(rel.RelatingPropertyDefinition);
      for (const r of set?.Quantities ?? set?.HasProperties ?? []) {
        const entry = get(r);
        if (!entry) continue;
        for (const target of targets) properties.get(target.value).push(entry);
      }
    }
  function measure(value, unit, dim, source) {
    const factor = unit
      ? unitScale(get(unit), dim, get)
      : dim === 1
        ? lengthScale
        : areaScale;
    const raw = Number(value?.value);
    if (
      !Number.isFinite(raw) ||
      raw <= 0 ||
      !factor ||
      !Number.isFinite(raw * factor)
    )
      return null;
    return {
      value: Number((raw * factor).toPrecision(15)),
      raw,
      factor,
      source,
    };
  }
  function property(key, names) {
    for (const name of names) {
      const field = properties.get(key).find((q) => q.Name?.value === name);
      if (field) return field;
    }
  }
  const label = (s) => String(s?.value ?? "").slice(0, 80);
  return {
    kind: "attributes",
    lengthScale,
    areaScale,
    doors: doors.map((key, i) => {
      const item = get(key);
      const widths = properties
        .get(key)
        .filter((q) =>
          ["ClearWidth", "EffectiveClearWidth", "ClearOpeningWidth"].includes(
            q.Name?.value,
          ),
        )
        .map((p) =>
          measure(p.NominalValue ?? p.LengthValue, p.Unit, 1, p.Name.value),
        );
      const overall = measure(item?.OverallWidth, null, 1, "OverallWidth");
      const conflict =
        widths.length > 0 &&
        widths.some(
          (w) =>
            !w ||
            !widths[0] ||
            Math.abs(w.value - widths[0].value) > 1e-6 ||
            (overall && w.value > overall.value + 1e-6),
        );
      return {
        key,
        index: i + 1,
        overall,
        conflict,
        clear: conflict ? null : (widths[0] ?? null),
      };
    }),
    spaces: spaces.map((key, i) => {
      const item = get(key),
        p = property(key, ["NetFloorArea"]),
        access = property(key, ["PubliclyAccessible"])?.NominalValue?.value;
      return {
        key,
        index: i + 1,
        name: label(item?.Name),
        description: label(item?.LongName),
        category: label(item?.PredefinedType),
        area: measure(
          p?.AreaValue ?? p?.NominalValue,
          p?.Unit,
          2,
          "NetFloorArea",
        ),
        public: typeof access === "boolean" ? access : null,
      };
    }),
  };
}
export function onTriangle([x, z], tri) {
  const s = tri.map(([a, , b], i) => {
    const [u, , v] = tri[(i + 1) % 3];
    return (u - a) * (z - b) - (v - b) * (x - a);
  });
  return s.every((n) => n >= -1e-7) || s.every((n) => n <= 1e-7);
}

const dot = (p, v) => p[0] * v[0] + p[1] * v[1];
const offset = (p, c) => [p[0] - c[0], p[1] - c[1]];
const eps = 1e-6;

// flatTransformation has already composed the IFC placement chain.
// Look for a long side on a vertical face, excluding cap diagonals.
function portal(shapes) {
  const points = [];
  let longest = 0,
    along;
  for (const shape of shapes)
    for (const t of shape.triangles) {
      const projected = t.map(([x, , z]) => [x, z]);
      points.push(...projected);
      const [a, b, c] = projected;
      if (
        Math.abs(
          (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]),
        ) > eps
      )
        continue;
      for (let i = 0; i < 3; i++) {
        const v = offset(projected[i], projected[(i + 1) % 3]),
          len = Math.hypot(...v);
        if (len > longest) {
          longest = len;
          along = v.map((x) => x / len);
        }
      }
    }
  if (longest < 0.1) return null;
  const normal = [-along[1], along[0]];
  function range(v) {
    let lo = Infinity,
      hi = -Infinity;
    for (const p of points) {
      const x = dot(p, v);
      lo = Math.min(lo, x);
      hi = Math.max(hi, x);
    }
    return { mid: (lo + hi) / 2, size: hi - lo };
  }
  const u = range(along),
    v = range(normal);
  if (v.size < eps || u.size < 2 * v.size || longest < u.size * 0.75)
    return null;
  const center = along.map((x, i) => x * u.mid + normal[i] * v.mid);
  // Reject offset leaves and irregular footprints without four supported corners.
  const corners = new Set();
  for (const p of points) {
    const x = dot(p, along) - u.mid,
      y = dot(p, normal) - v.mid;
    if (Math.abs(x) >= u.size / 2 - 0.001 && Math.abs(y) >= v.size / 2 - 0.001)
      corners.add([Math.sign(x), Math.sign(y)].join());
  }
  if (corners.size !== 4) return null;
  return { center, along, normal, span: u.size, depth: v.size };
}
// Test the whole band between probes, including a small obstacle entirely
// inside the band and a solid that fully encloses the band.
function band(d, near, far) {
  const point = (u, v) =>
    d.center.map((x, i) => x + u * d.span * d.along[i] + v * d.normal[i]);
  const corners = [
    point(-0.25, near),
    point(0.25, near),
    point(0.25, far),
    point(-0.25, far),
  ];
  const edges = corners.map((p, i) => [p, corners[(i + 1) % 4]]);
  return {
    corners,
    touches: (lines) =>
      lines.some(([a, b]) => inside(a, edges) || blocked(a, b, edges, eps)),
  };
}
function neighbors(d, rooms, floor) {
  const reach = d.depth / 2 + 0.2;
  if (floor.solids.some((lines) => inside(d.center, lines)))
    return { reason: "inside-solid" };
  if (band(d, -reach, reach).touches(floor.walls))
    return { reason: "occluded" };
  const pair = [];
  const candidates = rooms.filter((r) => r.f === d.f);
  for (const side of [-1, 1]) {
    const zone = band(d, side * (d.depth / 2 + 0.05), side * reach);
    let id;
    for (const point of [
      ...zone.corners,
      ...[0, 2].map((k) =>
        zone.corners[k].map((x, i) => (x + zone.corners[k + 1][i]) / 2),
      ),
    ]) {
      const hits = candidates.filter((r) =>
        r.floor.some((tri) => onTriangle(point, tri)),
      );
      if (hits.length > 1) return { reason: "overlap" };
      if (!hits.length) return { reason: "missing-space" };
      if (id != null && id !== hits[0].index) return { reason: "inconsistent" };
      id = hits[0].index;
    }
    for (const r of candidates) {
      if (r.index === id) continue;
      for (const tri of r.floor) {
        const points = tri.map(([x, , z]) => [x, z]);
        if (zone.touches(points.map((p, i) => [p, points[(i + 1) % 3]])))
          return { reason: "overlap" };
      }
    }
    pair.push(id);
  }
  return pair[0] === pair[1]
    ? { reason: "same-space" }
    : { adjacent: pair.sort((a, b) => a - b), reason: null };
}
function crosses(d, p, q) {
  const a = offset(p, d.center),
    b = offset(q, d.center);
  const x = dot(a, d.normal),
    y = dot(b, d.normal);
  // A point exactly in the door belongs to one side, so a door counts once.
  if (x > -eps === y > -eps) return false;
  const t = x / (x - y);
  return (
    Math.abs(dot(a, d.along) * (1 - t) + dot(b, d.along) * t) <=
    d.span / 2 + eps
  );
}
export function attachAttributes(g, pieces) {
  const raw = pieces.find((p) => p.kind === "attributes");
  if (!raw) return;
  const meta = (g.meta = {
    ...raw,
    doors: raw.doors.map((d) => ({
      ...d,
      mapped: false,
      adjacent: null,
      reason: "no-geometry",
    })),
    spaces: raw.spaces.map((s) => ({ ...s })),
  });
  const objects = new Map(
    [...meta.doors, ...meta.spaces].map((obj) => [obj.key, []]),
  );
  for (const p of pieces) objects.get(p.ref)?.push(p);
  for (const obj of [...meta.doors, ...meta.spaces]) {
    const shapes = objects.get(obj.key);
    if (!shapes.length) continue;
    const low = shapes.reduce((y, s) => Math.min(y, s.lo[1]), Infinity);
    const levels = g.levels.filter((l) => Math.abs(l.y - low) < 0.45);
    if (levels.length !== 1) {
      if (shapes[0].kind === "door") obj.reason = "level";
      continue;
    }
    if (shapes[0].kind === "door") {
      const frame = portal(shapes);
      if (!frame) {
        obj.reason = "orientation";
        continue;
      }
      Object.assign(obj, frame);
    } else {
      obj.floor = shapes.flatMap((s) =>
        s.triangles.filter(
          (t) =>
            t.every((p) => Math.abs(p[1] - low) < 0.02) &&
            Math.abs(
              (t[1][0] - t[0][0]) * (t[2][2] - t[0][2]) -
                (t[1][2] - t[0][2]) * (t[2][0] - t[0][0]),
            ) > 1e-9,
        ),
      );
      if (!obj.floor.length) continue;
    }
    obj.f = g.levels.indexOf(levels[0]);
  }
  for (const d of meta.doors) {
    if (d.f == null) continue;
    Object.assign(d, neighbors(d, meta.spaces, g.levels[d.f]));
    for (const i of g.levels[d.f].nodes) {
      const p = g.nodes[i].p;
      if (
        Math.abs(p[0] - d.center[0]) > d.span / 2 + g.step + eps ||
        Math.abs(p[1] - d.center[1]) > d.span / 2 + g.step + eps
      )
        continue;
      for (const e of g.adj[i])
        if (e.kind === "walk" && crosses(d, p, g.nodes[e.to].p)) {
          (e.doors ??= []).push(d.index);
          d.mapped = true;
        }
    }
  }
}
// source is manual, conflict, assumed, unknown or the IFC property that was read.
export function doorValue(d, profile) {
  const manual = profile.doorEdits?.[d.index];
  if (Number.isFinite(manual) && manual > 0)
    return { value: manual, source: "manual" };
  if (d.conflict) return { value: null, source: "conflict" };
  if (d.clear) return d.clear;
  if (d.overall && profile.useOverall) return d.overall;
  if (profile.fillMissing) return { value: profile.door, source: "assumed" };
  return { value: null, source: "unknown" };
}
// Staff and robots may cross rooms that the file marks as not public.
export function roomValue(room, profile) {
  return (
    profile.spaceEdits?.[room.index] ?? (profile.staff ? true : room.public)
  );
}
