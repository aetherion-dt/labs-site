import { onTriangle } from "./building-core.js";
import { length } from "./geometry.js";
import { T } from "./lang.js";
import { el, icon, onTheme, still } from "./shell.js";
import { floorName, roomName, roomNumber } from "./wording.js";

/* One drawing of the building for every page: all floors at an angle, or one
   floor from above. Everything drawn comes from the walking graph `g`. */
const PITCH = 0.62; // radians above the horizon
const WALL = 0.9; // walls are cut at this height, in metres
const SLAB = 0.3;

// Join unordered wall segments into outlines and drop points on straight runs.
const overlap = (a, b) =>
  a[0] < b[0] + b[2] &&
  b[0] < a[0] + a[2] &&
  a[1] < b[1] + b[3] &&
  b[1] < a[1] + a[3];
function outlines(lines) {
  const key = (p) => p.map((v) => Math.round(v * 1000)).join();
  const at = new Map(),
    used = new Set(),
    found = [];
  lines.forEach((s, i) =>
    s.forEach((p) => {
      if (!at.has(key(p))) at.set(key(p), []);
      at.get(key(p)).push(i);
    }),
  );
  lines.forEach((s, i) => {
    if (used.has(i)) return;
    used.add(i);
    const loop = [...s];
    for (;;) {
      const end = key(loop.at(-1)),
        next = at.get(end).find((j) => !used.has(j));
      if (next == null) break;
      used.add(next);
      loop.push(lines[next].find((p) => key(p) !== end) ?? loop.at(-1));
    }
    const closed = key(loop[0]) === key(loop.at(-1));
    if (closed) loop.pop();
    const turn = (a, b, c) =>
      (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const kept = loop.filter(
      (p, n) =>
        (!closed && (n === 0 || n === loop.length - 1)) ||
        Math.abs(turn(loop.at(n - 1), p, loop[(n + 1) % loop.length])) > 1e-6,
    );
    if (kept.length < 2) return;
    const area = kept.reduce((n, p, i) => {
      const q = kept[(i + 1) % kept.length];
      return n + p[0] * q[1] - q[0] * p[1];
    }, 0);
    found.push({ points: kept, closed, side: Math.sign(area) || 1 });
  });
  return found;
}

// Where a room name fits: the walking point farthest from the room's edges.
function anchor(g, room) {
  const inside = (p) => room.floor.some((t) => onTriangle(p, t));
  const points = g.levels[room.f].nodes
    .map((i) => g.nodes[i].p)
    .filter((p) => inside(p));
  if (!points.length) return null;
  const reach = (p, dx, dz) => {
    let n = 0;
    while (
      n < 60 &&
      inside([p[0] + dx * (n + 1) * 0.5, p[1] + dz * (n + 1) * 0.5])
    )
      n++;
    return n * 0.5;
  };
  let best = null;
  for (const p of points) {
    const w = Math.min(reach(p, 1, 0), reach(p, -1, 0)),
      h = Math.min(reach(p, 0, 1), reach(p, 0, -1));
    const score = Math.min(w, h * 1.6) + Math.min(w, h) * 0.1;
    if (!best || score > best.score) best = { p, w, h, score };
  }
  return best;
}
const passage = /corridor|hall|lobby|foyer|entrance|복도|로비|홀|廊下|ホール/i;

export function stage(host, { onPick, onFloor, describe } = {}) {
  const canvas = el("canvas", { tabIndex: 0 });
  canvas.setAttribute("role", "img");
  const floors = el("div", { className: "choices floors" }),
    views = el("div", { className: "views" });
  host.classList.add("stage");
  host.append(canvas, floors, views);
  const c = canvas.getContext("2d");
  let g,
    model,
    colors,
    bubble,
    base,
    stale = true,
    queued = false,
    floor = null, // null shows every floor
    yaw = -0.5,
    spread = false,
    zoom = 1,
    centre = [0, 0],
    size = [0, 0, 1],
    glide;
  let scene = {
    routes: [],
    pins: [],
    doors: new Map(),
    rooms: new Map(),
    movers: [],
    marks: [],
    outage: false,
    names: true,
    dots: false, // walking points
    tags: false, // door numbers
  };

  const css = () => {
    const s = getComputedStyle(document.documentElement);
    colors = Object.fromEntries(
      [
        "bg",
        "card",
        "ink",
        "mut",
        "line",
        "blue",
        "green",
        "warm",
        "step",
        "bad",
        "slab",
        "room",
        "hall",
        "staff",
        "unsure",
        "wall",
        "wall-a",
        "wall-b",
        "edge",
      ].map((k) => [k, s.getPropertyValue("--" + k).trim()]),
    );
  };

  // Screen position of a point `up` metres above floor f.
  let view;
  function aim() {
    const [w, h] = size;
    const flat = floor != null;
    const cx = g.x0 + g.w / 2,
      cz = g.z0 + g.h / 2;
    if (flat) {
      const fit = Math.min((w - 24) / g.w, (h - 76) / g.h);
      const k = fit * zoom;
      // Keep the plan in the frame, whatever was dragged.
      const free = [
        Math.max(0, g.w - (w - 24) / k),
        Math.max(0, g.h - (h - 76) / k),
      ];
      centre = [cx, cz].map((mid, a) =>
        Math.min(mid + free[a] / 2, Math.max(mid - free[a] / 2, centre[a])),
      );
      const [x, z] = centre;
      view = {
        flat,
        k,
        fit,
        at: (p) => [w / 2 + (p[0] - x) * k, 26 + h / 2 + (p[1] - z) * k],
        back: (X, Y) => [(X - w / 2) / k + x, (Y - 26 - h / 2) / k + z],
      };
      return;
    }
    const cos = Math.cos(yaw),
      sin = Math.sin(yaw),
      sp = Math.sin(PITCH),
      cp = Math.cos(PITCH);
    const wide = Math.abs(cos) * g.w + Math.abs(sin) * g.h,
      deep = (Math.abs(sin) * g.w + Math.abs(cos) * g.h) * sp;
    const n = g.levels.length - 1,
      rise = n ? deep * (spread ? 1.06 : 0.74) + WALL * cp : 0;
    const tall = deep + n * rise + (WALL + SLAB) * cp;
    const k = Math.min((w - 70) / wide, (h - 84) / tall);
    const left = 20 + w / 2,
      bottom = 30 + h / 2 + (tall * k) / 2 - (deep / 2 + SLAB * cp) * k;
    view = {
      flat,
      k,
      rise: rise * k,
      front: (nx, nz) => -nx * sin + nz * cos,
      side: (nx, nz) => nx * cos + nz * sin,
      at: (p, f = 0, up = 0) => {
        const x = p[0] - cx,
          z = p[1] - cz;
        return [
          left + (x * cos + z * sin) * k,
          bottom + (-x * sin + z * cos) * sp * k - f * rise * k - up * cp * k,
        ];
      },
      back: (X, Y, f) => {
        const a = (X - left) / k,
          b = (Y - bottom + f * rise * k) / (k * sp);
        return [a * cos - b * sin + cx, a * sin + b * cos + cz];
      },
    };
  }

  function shape(ctx, points, f, up) {
    points.forEach((p, i) => {
      const [x, y] = view.at(p, f, up);
      if (i) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    });
  }
  function fill(ctx, triangles, color, f, up = 0) {
    ctx.beginPath();
    for (const t of triangles) {
      shape(
        ctx,
        t.map((q) => (q.length === 3 ? [q[0], q[2]] : q)),
        f,
        up,
      );
      ctx.closePath();
    }
    ctx.fillStyle = ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.fill();
    ctx.stroke(); // hides the seams between triangles
  }
  function text(ctx, s, x, y, { font, color, halo, align = "center" }) {
    ctx.font = font;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    if (halo) {
      ctx.lineJoin = "round";
      ctx.lineWidth = 4;
      ctx.strokeStyle = halo;
      ctx.strokeText(s, x, y);
    }
    ctx.fillStyle = color;
    ctx.fillText(s, x, y);
  }
  const face = (px, weight = 650) => `${weight} ${px}px system-ui, sans-serif`;

  function rooms(ctx, f) {
    for (const room of model.rooms[f]) {
      const mark = scene.rooms.get(room.index);
      const open = room.public;
      let color =
        open === false
          ? colors.staff
          : open == null && model.anyAccess
            ? colors.unsure
            : passage.test(room.description ?? "")
              ? colors.hall
              : colors.room;
      if (mark?.fill) color = mark.fill;
      fill(ctx, room.floor, color, f);
      if (open === false && !mark?.fill) hatch(ctx, room.floor, f);
      if (mark?.line) {
        ctx.save();
        ctx.beginPath();
        for (const t of room.floor) {
          shape(
            ctx,
            t.map((q) => (q.length === 3 ? [q[0], q[2]] : q)),
            f,
          );
          ctx.closePath();
        }
        ctx.clip();
        ctx.fillStyle = mark.line;
        ctx.globalAlpha = 0.22;
        ctx.fill();
        ctx.restore();
      }
    }
  }
  // Staff areas are striped, so they differ from open rooms without colour.
  function hatch(ctx, triangles, f) {
    ctx.save();
    ctx.beginPath();
    for (const t of triangles) {
      shape(
        ctx,
        t.map((q) => (q.length === 3 ? [q[0], q[2]] : q)),
        f,
      );
      ctx.closePath();
    }
    ctx.clip();
    ctx.beginPath();
    const [w, h] = size;
    for (let x = -h; x < w; x += 9) {
      ctx.moveTo(x, h);
      ctx.lineTo(x + h, 0);
    }
    ctx.strokeStyle = colors.edge;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }
  function connectors(ctx, f) {
    for (const box of g.connectors ?? []) {
      const y = g.levels[f].y;
      if (box.from > y + 0.35 || box.to < y - 0.35) continue;
      const [a, b] = [box.lo, box.hi];
      const ring = [a, [b[0], a[1]], b, [a[0], b[1]]];
      ctx.beginPath();
      shape(ctx, ring, f);
      ctx.closePath();
      ctx.fillStyle = colors.card;
      ctx.strokeStyle = colors["wall-b"];
      ctx.lineWidth = 1;
      ctx.fill();
      ctx.beginPath();
      if (box.kind === "stairs") {
        const long = b[1] - a[1] >= b[0] - a[0] ? 1 : 0;
        const n = Math.max(3, Math.round((b[long] - a[long]) / 0.5));
        for (let i = 0; i <= n; i++) {
          const v = a[long] + ((b[long] - a[long]) * i) / n;
          shape(
            ctx,
            long
              ? [
                  [a[0], v],
                  [b[0], v],
                ]
              : [
                  [v, a[1]],
                  [v, b[1]],
                ],
            f,
          );
        }
      } else {
        shape(ctx, [...ring, a], f);
        shape(ctx, [a, b], f);
        shape(ctx, [ring[1], ring[3]], f);
      }
      ctx.stroke();
    }
  }
  function walls(ctx, f) {
    const pieces = model.walls[f];
    if (view.flat) {
      ctx.beginPath();
      for (const { points, closed } of pieces) {
        shape(ctx, points, f);
        if (closed) ctx.closePath();
      }
      ctx.fillStyle = ctx.strokeStyle = colors.wall;
      ctx.lineWidth = Math.max(1, view.k * 0.04);
      ctx.lineJoin = "miter";
      ctx.fill("evenodd");
      ctx.stroke();
      return;
    }
    const faces = [];
    for (const { points, closed, side } of pieces)
      points.forEach((a, i) => {
        if (!closed && i === points.length - 1) return;
        const b = points[(i + 1) % points.length];
        const nx = (b[1] - a[1]) * side,
          nz = (a[0] - b[0]) * side;
        const seen = view.front(nx, nz);
        if (closed && seen <= 1e-9) return;
        const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        faces.push({
          a,
          b,
          depth: view.front(...mid),
          lit: view.side(nx, nz) > 0,
        });
      });
    faces.sort((p, q) => p.depth - q.depth);
    for (const { a, b, lit } of faces) {
      ctx.beginPath();
      const low = [view.at(a, f), view.at(b, f)],
        high = [view.at(b, f, WALL), view.at(a, f, WALL)];
      [...low, ...high].forEach(([x, y], i) =>
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y),
      );
      ctx.closePath();
      ctx.fillStyle = ctx.strokeStyle = lit
        ? colors["wall-b"]
        : colors["wall-a"];
      ctx.lineWidth = 0.6;
      ctx.fill();
      ctx.stroke();
    }
    ctx.beginPath();
    for (const { points, closed } of pieces) {
      shape(ctx, points, f, WALL);
      if (closed) ctx.closePath();
    }
    ctx.fillStyle = ctx.strokeStyle = colors.wall;
    ctx.lineWidth = 0.8;
    ctx.fill("evenodd");
    ctx.stroke();
  }
  const doorColor = (state) =>
    ({
      closed: colors.bad,
      narrow: colors.bad,
      unknown: colors.warm,
      used: colors.green,
    })[state];
  function doors(ctx, f) {
    for (const d of model.doors[f]) {
      const state = scene.doors.get(d.index);
      const half = d.span / 2 || 0.5;
      const ends = [-half, half].map((s) => [
        d.center[0] + d.along[0] * s,
        d.center[1] + d.along[1] * s,
      ]);
      ctx.beginPath();
      shape(ctx, ends, f);
      ctx.lineCap = "butt";
      ctx.strokeStyle = doorColor(state) ?? colors["wall-a"];
      ctx.lineWidth = state
        ? Math.max(5, view.k * 0.3)
        : Math.max(2, view.k * 0.12);
      ctx.stroke();
    }
    for (const d of model.doors[f]) {
      const state = scene.doors.get(d.index);
      if (!["closed", "narrow", "unknown"].includes(state)) continue;
      sign(
        ctx,
        ...view.at(d.center, f),
        state === "unknown" ? "?" : "×",
        doorColor(state),
      );
    }
  }
  function sign(ctx, x, y, mark, color) {
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, 7);
    ctx.fillStyle = color;
    ctx.strokeStyle = colors.card;
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
    text(ctx, mark, x, y + 0.5, { font: face(13, 800), color: colors.card });
  }
  function dots(ctx, f) {
    ctx.fillStyle = colors["wall-a"];
    for (const i of g.levels[f].nodes) {
      const [x, y] = view.at(g.nodes[i].p, f);
      ctx.fillRect(x - 1, y - 1, 2, 2);
    }
  }
  // Door numbers, marked doors first; a number that would cover another is left
  // out. Returns the places taken, so that room names can keep clear of them.
  function tags(ctx, f) {
    const taken = [];
    if (!scene.tags || !view.flat || view.k < 9) return taken;
    const marked = (d) =>
      ["used", "closed", "narrow", "unknown"].includes(
        scene.doors.get(d.index),
      );
    for (const d of [...model.doors[f]].sort((a, b) => marked(b) - marked(a))) {
      const [x, y] = view.at(d.center, f);
      const side = Math.abs(d.along[0]) > Math.abs(d.along[1]);
      const cx = side ? x : x + (marked(d) ? 24 : 17),
        cy = side ? y + (marked(d) ? 18 : 12) : y;
      const box = [cx - 14, cy - 8, 28, 16];
      if (taken.some((r) => overlap(r, box))) continue;
      taken.push(box);
      text(ctx, "D" + d.index, cx, cy, {
        font: face(11, 700),
        color: colors.mut,
        halo: colors.card,
      });
    }
    return taken;
  }
  function stopped(ctx, f) {
    if (!scene.outage) return;
    for (const box of g.connectors ?? []) {
      const y = g.levels[f].y;
      if (box.kind !== "lift" || box.from > y + 0.35 || box.to < y - 0.35)
        continue;
      const mid = [0, 1].map((a) => (box.lo[a] + box.hi[a]) / 2);
      sign(ctx, ...view.at(mid, f), "×", colors.bad);
    }
  }

  // The part of a route on one floor, as polylines through walking points.
  function runs(route, f) {
    const found = [];
    let run = null;
    route.steps.forEach((e, i) => {
      const on = e.kind === "walk" && g.nodes[e.from].f === f;
      if (!on) {
        run = null;
        return;
      }
      if (!run) found.push((run = { from: i, points: [g.nodes[e.from].p] }));
      run.points.push(g.nodes[e.to].p);
      run.to = i + 1;
    });
    return found;
  }
  function trace(ctx, points, f, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    shape(ctx, points, f);
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  }
  // Arrowheads along the way, one for every stretch of about 70 pixels.
  function arrows(ctx, points, f, color) {
    const screen = points.map((p) => view.at(p, f));
    let left = 34;
    for (let i = 1; i < screen.length; i++) {
      const [a, b] = [screen[i - 1], screen[i]],
        l = length(a, b);
      while (left <= l && l > 0) {
        const t = left / l,
          x = a[0] + (b[0] - a[0]) * t,
          y = a[1] + (b[1] - a[1]) * t,
          q = Math.atan2(b[1] - a[1], b[0] - a[0]);
        ctx.beginPath();
        ctx.moveTo(x + 4.4 * Math.cos(q), y + 4.4 * Math.sin(q));
        for (const s of [2.4, -2.4])
          ctx.lineTo(x + 5 * Math.cos(q + s), y + 5 * Math.sin(q + s));
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        left += 70;
      }
      left -= l;
    }
  }
  function routes(ctx, f, over) {
    for (const r of scene.routes)
      for (const { points, from, to } of runs(r, f)) {
        const color = r.color ?? colors.blue,
          width = r.width ?? 6;
        const dim = r.faint ? 0.35 : 1;
        if (!over) trace(ctx, points, f, color, width, dim);
        else if (!view.flat) trace(ctx, points, f, color, width, 0.35 * dim);
        if (!over && !r.faint && !r.thin) arrows(ctx, points, f, colors.card);
        // The stretch being read aloud stands out from the rest.
        if (over && r.focus) {
          const a = Math.max(from, r.focus[0]) - from,
            b = Math.min(to, r.focus[1]) - from;
          if (b > a) {
            const part = points.slice(a, b + 1);
            trace(ctx, part, f, colors.card, width + 7);
            trace(ctx, part, f, colors.step, width + 2);
            arrows(ctx, part, f, colors.card);
            if (r.marker && to >= r.focus[1]) {
              const [x, y] = view.at(part.at(-1), f);
              ctx.save();
              ctx.font = face(14, 750);
              const label = String(r.marker);
              ctx.beginPath();
              ctx.arc(x, y, Math.max(13, ctx.measureText(label).width / 2 + 4), 0, 2 * Math.PI);
              ctx.fillStyle = "#164574";
              ctx.fill();
              ctx.strokeStyle = "#fff";
              ctx.lineWidth = 2;
              ctx.stroke();
              ctx.fillStyle = "#fff";
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText(label, x, y);
              ctx.restore();
            }
          }
        }
      }
  }
  // Stairs and lift between two floors; drawn dashed on top of the slabs too.
  function rises(ctx, f, over) {
    const seen = new Set();
    for (const l of g.links) {
      const [a, b] = g.nodes[l.a].f < g.nodes[l.b].f ? [l.a, l.b] : [l.b, l.a];
      if (g.nodes[a].f !== f) continue;
      seen.add(a);
      line(a, b, colors["wall-a"], 2, over ? 0.35 : 0.9, [3, 4]);
    }
    for (const r of scene.routes)
      r.steps.forEach((e, i) => {
        if (e.kind === "walk") return;
        const [a, b] =
          g.nodes[e.from].f < g.nodes[e.to].f ? [e.from, e.to] : [e.to, e.from];
        if (g.nodes[a].f !== f) return;
        const focus = r.focus && i >= r.focus[0] && i < r.focus[1];
        const dim = r.faint ? 0.35 : 1;
        if (focus) line(a, b, colors.card, 13, 1, []);
        line(
          a,
          b,
          focus ? colors.step : (r.color ?? colors.blue),
          focus ? 8 : (r.width ?? 6),
          (over && !focus ? 0.45 : 1) * dim,
          over && !focus ? [2, 8] : [],
        );
      });
    function line(a, b, color, width, alpha, dash) {
      const p = view.at(g.nodes[a].p, g.nodes[a].f),
        q = view.at(g.nodes[b].p, g.nodes[b].f);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.setLineDash(dash);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(...p);
      ctx.lineTo(...q);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.restore();
    }
  }
  function names(ctx, f, taken) {
    if (!scene.names) return;
    const px = view.flat ? Math.min(14, Math.max(11, view.k * 0.85)) : 11;
    if (!view.flat && view.k < 11) return;
    for (const room of model.rooms[f]) {
      const spot = room.spot;
      if (!spot || scene.rooms.get(room.index)?.quiet) continue;
      const width =
        (2 * spot.w + 0.6) * view.k * (view.flat ? 1 : Math.abs(Math.cos(yaw)));
      const [x, y] = view.at(spot.p, f);
      ctx.font = face(px);
      const full = roomName(room),
        number = scene.names === "short" ? "" : roomNumber(room);
      const fits = (s) => ctx.measureText(s).width <= width - 4;
      const tall = (n) => 2 * spot.h * view.k + 6 >= n * px * 1.2;
      const muted = room.public === false;
      const words = full.split(" ");
      const name = fits(full)
        ? [full]
        : words.length > 1 && words.every(fits)
          ? words
          : [];
      // Number and name, or whichever of them has room.
      const rows = [
        name.length && tall(name.length + 1) && number && [number, ...name],
        tall(name.length) && name,
        number && fits(number) && [number],
      ].find((r) => r && r.length);
      if (!rows) continue;
      const wide = Math.max(...rows.map((s) => ctx.measureText(s).width)),
        high = rows.length * px * 1.2;
      const box = [x - wide / 2, y - high / 2, wide, high];
      if (taken.some((r) => overlap(r, box))) continue;
      rows.forEach((s, i) =>
        text(ctx, s, x, y + (i - (rows.length - 1) / 2) * px * 1.2, {
          font: face(px, s === number && rows.length > 1 ? 500 : 650),
          color:
            muted || (s === number && rows.length > 1)
              ? colors.mut
              : colors.ink,
          halo: muted ? colors.staff : null,
        }),
      );
    }
  }
  function chip(ctx, s, x, y, color, ink, taken) {
    ctx.font = face(13, 700);
    const w = ctx.measureText(s).width + 16,
      h = 24;
    let left = Math.max(6, Math.min(size[0] - w - 6, x - w / 2)),
      top = Math.max(54, y - h);
    // Two labels never share a place: the later one moves below its point.
    if (taken.some((r) => overlap(r, [left, top, w, h]))) top = y + 24;
    taken.push([left, top, w, h]);
    ctx.beginPath();
    ctx.roundRect(left, top, w, h, 8);
    ctx.fillStyle = color;
    ctx.strokeStyle = colors.card;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fill();
    text(ctx, s, left + w / 2, top + h / 2 + 0.5, {
      font: face(13, 700),
      color: ink,
    });
  }
  function pins(ctx, f, taken) {
    for (const pin of scene.pins) {
      const node = g.nodes[pin.node];
      if (node.f !== f) continue;
      const [x, y] = view.at(node.p, f);
      const color = pin.color ?? colors.blue;
      ctx.beginPath();
      ctx.arc(x, y, 7.5, 0, 7);
      ctx.fillStyle = pin.hollow ? colors.card : color;
      ctx.strokeStyle = pin.hollow ? color : colors.card;
      ctx.lineWidth = pin.hollow ? 4 : 3;
      ctx.fill();
      ctx.stroke();
      if (pin.mark)
        text(ctx, pin.mark, x, y + 0.5, {
          font: face(11, 800),
          color: pin.hollow ? color : colors.card,
        });
      // The label of one end must not hide the other end of a short way.
      taken.push([x - 8, y - 8, 16, 16]);
      const seen = x > 0 && y > 0 && x < size[0] && y < size[1];
      if (pin.label && seen) taken.later.push([pin.label, x, y - 13, color]);
    }
  }

  function paint(ctx) {
    const [w, h, dpr] = size;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const shown = view.flat ? [floor] : g.levels.map((_, f) => f);
    const taken = [];
    taken.later = [];
    for (const f of shown) {
      if (!view.flat) fill(ctx, g.levels[f].top, colors.edge, f, -SLAB);
      fill(ctx, g.levels[f].top, colors.slab, f);
      rooms(ctx, f);
      connectors(ctx, f);
      if (!view.flat) routes(ctx, f, false);
      walls(ctx, f);
      if (scene.dots && view.flat) dots(ctx, f);
      doors(ctx, f);
      if (view.flat) routes(ctx, f, false);
      names(ctx, f, tags(ctx, f));
      routes(ctx, f, true);
      if (!view.flat) {
        rises(ctx, f, false);
        const corners = [
          [g.x0, g.z0],
          [g.x0 + g.w, g.z0],
          [g.x0, g.z0 + g.h],
          [g.x0 + g.w, g.z0 + g.h],
        ].map((p) => view.at(p, f));
        const [x, y] = corners.reduce((a, b) => (b[0] < a[0] ? b : a));
        text(ctx, floorName(f), Math.max(24, x - 22), y, {
          font: face(14, 750),
          color: colors.mut,
          halo: colors.card,
        });
      }
    }
    if (!view.flat) for (const f of shown) rises(ctx, f, true);
    for (const f of shown) stopped(ctx, f);
    for (const f of shown) pins(ctx, f, taken);
    for (const m of scene.marks)
      if (!view.flat || g.nodes[m.node].f === floor) {
        const [x, y] = view.at(g.nodes[m.node].p, g.nodes[m.node].f);
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, 7);
        ctx.fillStyle = m.color ?? (m.on ? colors.warm : colors.green);
        ctx.strokeStyle = colors.card;
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
        text(ctx, m.text, x, y + 0.5, {
          font: face(m.text.length > 1 ? 9 : 13, 800),
          color: colors.card,
        });
      }
    for (const [s, x, y, color] of taken.later)
      chip(ctx, s, x, y, color, colors.card, taken);
  }
  function movers() {
    const [, , dpr] = size;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const m of scene.movers) {
      // Between floors only the all-floors drawing can show the car.
      if (view.flat && Math.round(m.f) !== floor) continue;
      if (view.flat && m.f % 1) continue;
      const [x, y] = view.at(m.p, m.f);
      const r = m.r ?? 10;
      c.beginPath();
      c.arc(x, y, r + (m.state === "wait" ? 5 : 3), 0, 7);
      c.fillStyle = m.state === "wait" ? colors.bad : colors.card;
      c.fill();
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fillStyle = m.color;
      c.fill();
      if (m.text)
        text(c, m.text, x, y + 0.5, {
          font: face(12, 800),
          color: colors.card,
        });
    }
  }
  function draw() {
    queued = false;
    if (!g || !size[0]) return;
    if (stale) {
      aim();
      base ??= document.createElement("canvas");
      base.width = canvas.width;
      base.height = canvas.height;
      paint(base.getContext("2d"));
      stale = false;
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.drawImage(base, 0, 0);
    movers();
  }
  function ask(again = true) {
    stale ||= again;
    if (queued) return;
    queued = true;
    requestAnimationFrame(draw);
  }

  // Ease the camera; with reduced motion it arrives at once.
  function move(to, apply) {
    cancelAnimationFrame(glide);
    const from = apply();
    if (still.matches) {
      apply(to);
      return ask();
    }
    const begin = performance.now();
    const step = (now) => {
      const t = Math.min(1, Math.max(0, (now - begin) / 240)),
        u = t * (2 - t);
      apply(from.map((v, i) => v + (to[i] - v) * u));
      ask();
      if (t < 1) glide = requestAnimationFrame(step);
    };
    glide = requestAnimationFrame(step);
  }
  const camera = (v) => {
    if (v) [zoom, centre[0], centre[1]] = v;
    canvas.classList.toggle("pan", floor != null && zoom > 1.01);
    return [zoom, ...centre];
  };
  const middle = () => [g.x0 + g.w / 2, g.z0 + g.h / 2];

  function buttons() {
    const flat = floor != null;
    floors.replaceChildren(
      ...[null, ...g.levels.keys()].map((f) =>
        el("button", {
          type: "button",
          textContent: f == null ? T("전체", "All", "全階") : floorName(f),
          "aria-pressed": String(f === floor),
          onclick: () => show(f),
        }),
      ),
    );
    floors.hidden = g.levels.length < 2;
    floors.setAttribute("role", "group");
    floors.setAttribute("aria-label", T("층 선택", "Floor", "階の選択"));
    const button = (name, label, onclick) =>
      el(
        "button",
        { type: "button", title: label, "aria-label": label, onclick },
        icon(name),
      );
    views.replaceChildren(
      ...(flat
        ? [
            button("plus", T("확대", "Zoom in", "拡大"), () => scale(1.5)),
            button("minus", T("축소", "Zoom out", "縮小"), () =>
              scale(1 / 1.5),
            ),
          ]
        : [
            button("turn", T("돌려 보기", "Turn the building", "回転"), () =>
              move([yaw + Math.PI / 4], (v) => (v ? ([yaw] = v) : [yaw])),
            ),
            button(
              "spread",
              spread
                ? T("층 모으기", "Bring floors together", "階を寄せる")
                : T("층 펼치기", "Spread the floors", "階を広げる"),
              () => {
                spread = !spread;
                buttons();
                ask();
              },
            ),
          ]),
    );
  }
  function scale(by) {
    const next = Math.min(5, Math.max(1, zoom * by));
    move([next, ...(next === 1 ? middle() : centre)], camera);
  }
  function show(f, quiet) {
    hush();
    const changed = f !== floor;
    floor = f;
    if (changed) {
      zoom = 1;
      centre = middle();
      camera();
      buttons();
      ask();
    }
    if (!quiet) onFloor?.(floor);
  }
  /* Show a stretch of a route. Small screens zoom in until names are legible;
     when the whole floor is already legible the view stays where it is. */
  function focus(f, points) {
    show(f, true);
    aim();
    const { fit } = view;
    const lo = [0, 1].map((a) => Math.min(...points.map((p) => p[a])) - 3),
      hi = [0, 1].map((a) => Math.max(...points.map((p) => p[a])) + 3);
    const [w, h] = size;
    const k = Math.min(
      Math.max(fit, 17),
      Math.max(
        fit,
        Math.min((w - 24) / (hi[0] - lo[0]), (h - 90) / (hi[1] - lo[1])),
      ),
    );
    move([k / fit, (lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2], camera);
  }

  function hit(X, Y) {
    const order = view.flat ? [floor] : g.levels.map((_, f) => f).reverse();
    for (const f of order) {
      const p = view.back(X, Y, f);
      if (!g.levels[f].top.some((t) => onTriangle(p, t))) continue;
      const near = model.doors[f]
        .map((d) => [length(view.at(d.center, f), [X, Y]), d])
        .sort((a, b) => a[0] - b[0])[0];
      const node = g.nearest(f, p);
      return {
        f,
        p,
        x: X,
        y: Y,
        door: near && near[0] <= 18 ? near[1] : null,
        room: model.rooms[f].find((r) => r.floor.some((t) => onTriangle(p, t))),
        node: length(g.nodes[node].p, p) <= Math.max(g.step, 1) ? node : null,
      };
    }
    return null;
  }
  let drag;
  const local = (e) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  canvas.onpointerdown = (e) => {
    if (!g || e.button) return;
    drag = { from: local(e), yaw, centre: [...centre], moved: false };
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!g) return;
    const [x, y] = local(e);
    if (!drag) {
      if (e.pointerType === "mouse")
        canvas.style.cursor = !onPick
          ? "default"
          : hit(x, y)
            ? "pointer"
            : "default";
      return;
    }
    const dx = x - drag.from[0],
      dy = y - drag.from[1];
    if (Math.hypot(dx, dy) > 6 && !drag.moved) {
      drag.moved = true;
      hush();
    }
    if (!drag.moved) return;
    if (floor == null) yaw = drag.yaw - dx * 0.008;
    else centre = [drag.centre[0] - dx / view.k, drag.centre[1] - dy / view.k];
    ask();
  };
  canvas.onpointerup = (e) => {
    if (drag && !drag.moved) {
      const [x, y] = local(e),
        found = hit(x, y);
      hush();
      if (found) onPick?.(found);
    }
    drag = null;
  };
  canvas.onpointercancel = () => (drag = null);
  canvas.onkeydown = (e) => {
    const step = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    }[e.key];
    if (step && floor == null && step[0]) yaw -= step[0] * 0.15;
    else if (step && floor != null && zoom > 1)
      centre = centre.map((v, a) => v + step[a] * 2);
    else if (floor != null && (e.key === "+" || e.key === "=")) scale(1.5);
    else if (floor != null && e.key === "-") scale(1 / 1.5);
    else if (e.key === "Escape") return hush();
    else return;
    e.preventDefault();
    ask();
  };

  // A small card next to the tapped place: what it is, and what can be done.
  function hush() {
    bubble?.remove();
    bubble = null;
  }
  function say({ x, y }, title, lines, actions = []) {
    hush();
    bubble = el(
      "div",
      { className: "bubble", role: "dialog", "aria-label": title },
      el("strong", { textContent: title }),
      ...lines.map((s) => el("div", { textContent: s })),
      actions.length
        ? el(
            "div",
            { className: "row" },
            ...actions.map(([name, run, kind]) =>
              el("button", {
                type: "button",
                textContent: name,
                className: kind ?? "",
                onclick: () => {
                  hush();
                  run();
                },
              }),
            ),
          )
        : null,
      el("button", {
        type: "button",
        className: "quiet close",
        textContent: "✕",
        "aria-label": T("닫기", "Close", "閉じる"),
        onclick: () => {
          hush();
          canvas.focus();
        },
      }),
    );
    bubble.onkeydown = (e) => {
      if (e.key !== "Escape") return;
      hush();
      canvas.focus();
    };
    host.append(bubble);
    const [w, h] = size;
    const r = bubble.getBoundingClientRect();
    bubble.style.left =
      Math.max(8, Math.min(w - r.width - 8, x - r.width / 2)) + "px";
    const below = y + 16 + r.height < h - 4;
    bubble.style.top =
      Math.max(8, below ? y + 16 : Math.max(8, y - r.height - 16)) + "px";
  }

  new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    size = [host.clientWidth, host.clientHeight, dpr];
    canvas.width = Math.round(size[0] * dpr);
    canvas.height = Math.round(size[1] * dpr);
    hush();
    stale = true;
    // Draw now, so a resized canvas never shows an empty frame.
    draw();
  }).observe(host);
  onTheme(() => {
    css();
    if (g) ask();
  });
  css();

  return {
    canvas,
    colors: () => colors,
    load(graph) {
      g = graph;
      model = {
        walls: g.levels.map((l) => l.solids.flatMap(outlines)),
        rooms: g.levels.map((_, f) =>
          (g.meta?.spaces ?? [])
            .filter((r) => r.f === f)
            .map((r) =>
              Object.assign(Object.create(r), { spot: anchor(g, r) }),
            ),
        ),
        doors: g.levels.map((_, f) =>
          (g.meta?.doors ?? []).filter((d) => d.f === f && d.center && d.along),
        ),
        anyAccess: (g.meta?.spaces ?? []).some((r) => r.public != null),
      };
      floor = g.levels.length > 1 ? null : 0;
      zoom = 1;
      yaw = g.w >= g.h ? -0.42 : -1.15;
      centre = middle();
      hush();
      camera();
      buttons();
      canvas.setAttribute("aria-label", describe?.() ?? "");
      ask();
    },
    set(next) {
      const only = Object.keys(next);
      scene = { ...scene, ...next };
      if (describe && !only.every((k) => k === "movers"))
        canvas.setAttribute("aria-label", describe());
      ask(!only.every((k) => k === "movers"));
    },
    words() {
      if (!g) return;
      hush();
      buttons();
      canvas.setAttribute("aria-label", describe?.() ?? "");
      ask();
    },
    show,
    focus,
    say,
    hush,
    floor: () => floor,
  };
}
