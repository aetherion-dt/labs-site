import { T, num } from "./lang.js";

/* The trip as a cut through the building: one band for each floor it uses,
   horizontal distance to scale, everyone who is on the way at that moment. */
const LEFT = 58,
  RIGHT = 26,
  GAP = 9.5;
const ns = "http://www.w3.org/2000/svg";
function node(tag, props = {}, text) {
  const n = document.createElementNS(ns, tag);
  for (const [k, v] of Object.entries(props)) n.setAttribute(k, v);
  if (text != null) n.textContent = text;
  return n;
}
const level = (n) =>
  n < 0
    ? T(`지하 ${-n}층`, "B" + -n, `地下${-n}階`)
    : T(n + "층", n + "F", n + "階");
const pen = document.createElement("canvas").getContext("2d");
const wideAs = (s) => {
  pen.font = "650 13px system-ui, sans-serif";
  return pen.measureText(s).width;
};

// Standing on the floor line, about 30 px high.
const things = {
  car: "M-19 0v-9l6-2 5-8h15l7 9 6 2v8zM-11 0a4 4 0 1 0 8 0M6 0a4 4 0 1 0 8 0",
  desk: "M-15 0v-14h30v14M-18-14h36M-4-20a4 4 0 1 0 8 0 4 4 0 0 0-8 0",
  room: "M-16-13h32M-11-13V0M11-13V0M-20 0v-10M20 0v-10M-8-24h16v7H-8z",
  flag: "M-6 0v-26h14l-4 5 4 5H-6",
};

export function section(svg, legs, names) {
  // Horizontal place of every end of a leg. Each change of floor turns back.
  let x = 0,
    turn = 1;
  const ends = [{ x, f: legs[0].from }];
  for (const l of legs) {
    x += turn * (l.kind === "walk" ? l.metres : (l.offset ?? 0));
    if (l.kind !== "walk") turn = -turn;
    ends.push({ x, f: l.to });
  }
  const gate = legs.filter((l) => l.before).length;
  const floors = [...new Set(ends.map((e) => e.f))].sort((a, b) => b - a);
  const low = Math.min(...ends.map((e) => e.x)),
    wide = Math.max(...ends.map((e) => e.x)) - low;
  // The side a line forms on: where people come from.
  const behind = ends.map((e, i) => {
    const from = ends[i - 1]?.x ?? e.x,
      to = ends[i + 1]?.x ?? e.x;
    return from !== e.x ? Math.sign(from - e.x) : -Math.sign(to - e.x) || -1;
  });
  let W, H, band;
  const X = (i) =>
    wide ? LEFT + ((ends[i].x - low) / wide) * (W - LEFT - RIGHT) : W / 2;
  const Y = (f) => 12 + (floors.indexOf(f) + 1) * band - 14;
  const ground = (i) => Y(ends[i].f);

  let people, done, away;
  const text = (x, y, s, props = {}) =>
    node(
      "text",
      {
        x,
        y,
        "font-size": 13,
        "font-weight": 650,
        fill: "var(--mut)",
        ...props,
      },
      s,
    );
  function base() {
    ({ width: W, height: H } = svg.getBoundingClientRect());
    band = (H - 18) / floors.length;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const parts = [];
    for (const f of floors) {
      const y = Y(f);
      parts.push(
        node("rect", {
          x: 10,
          y: y - band + 24,
          width: W - 20,
          height: band - 24,
          rx: 6,
          fill: "var(--room)",
        }),
        node("rect", {
          x: 10,
          y,
          width: W - 20,
          height: 5,
          rx: 1.5,
          fill: "var(--wall)",
        }),
        text(20, y - band + 44, level(f), {
          "font-size": 14,
          "font-weight": 750,
        }),
      );
    }
    legs.forEach((l, i) => {
      if (l.kind === "walk")
        return parts.push(
          node("path", {
            d: `M${X(i)} ${ground(i) - 7}H${X(i + 1)}`,
            stroke: "var(--wall-a)",
            "stroke-width": 2,
            "stroke-dasharray": "2 6",
            "stroke-linecap": "round",
          }),
        );
      const top = Math.min(ground(i), ground(i + 1)),
        foot = Math.max(ground(i), ground(i + 1));
      if (l.kind === "stairs")
        return parts.push(
          node("path", {
            d: `M${X(i)} ${ground(i)}L${X(i + 1)} ${ground(i + 1)}`,
            stroke: "var(--wall-a)",
            "stroke-width": 7,
            "stroke-dasharray": "3 4",
          }),
        );
      parts.push(
        node("rect", {
          x: X(i) - 12,
          y: top - 34,
          width: 24,
          height: foot - top + 34,
          rx: 4,
          fill: "var(--slab)",
          stroke: "var(--wall-a)",
          "stroke-width": 1.5,
        }),
        node("path", {
          d: `M${X(i) - 4} ${top - 22}l4-5 4 5M${X(i) - 4} ${top - 15}l4 5 4-5`,
          fill: "none",
          stroke: "var(--mut)",
          "stroke-width": 1.8,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        }),
      );
    });
    const places = [
      [0, names.start],
      [gate, names.gate],
      [legs.length, names.end],
    ];
    for (const [i, [shape, label]] of places) {
      // Beside a lift the picture moves away from the shaft.
      const inShaft =
        (legs[i] && legs[i].kind !== "walk") ||
        (legs[i - 1] && legs[i - 1].kind !== "walk");
      const px = Math.max(
        34,
        Math.min(W - 34, X(i) - (inShaft ? 34 * behind[i] : 0)),
      );
      const g = node("g", {
        transform: `translate(${px} ${ground(i)})`,
        fill: "none",
        stroke: "var(--mut)",
        "stroke-width": 1.8,
        "stroke-linejoin": "round",
        "stroke-linecap": "round",
      });
      g.append(node("path", { d: things[shape] }));
      parts.push(g);
      // On a low floor there is no room above the picture: the name of the first
      // and the last place would run into the floor number or the totals.
      if (band < 114 && i !== gate) {
        const side = i ? -1 : 1;
        parts.push(
          text(px + side * 26, ground(i) - 22, label, {
            "text-anchor": i ? "end" : "start",
            fill: "var(--ink)",
          }),
        );
        continue;
      }
      // The name leans away from the line that forms beside the desk.
      const half = wideAs(label) / 2 + 2,
        lean = i === gate ? -behind[i] * (half - 12) : 0;
      parts.push(
        text(
          Math.max(14 + half, Math.min(W - 14 - half, px + lean)),
          ground(i) - 42,
          label,
          { "text-anchor": "middle", fill: "var(--ink)" },
        ),
      );
    }
    people = node("g");
    done = text(0, 0, "", { "text-anchor": "end" });
    away = text(0, 0, "", { "text-anchor": "end" });
    done.setAttribute("x", W - 20);
    done.setAttribute("y", Y(ends.at(-1).f) - band + 44);
    away.setAttribute("x", W - 20);
    away.setAttribute("y", Y(ends[gate].f) - band + 44);
    svg.replaceChildren(...parts, people, done, away);
  }

  const colors = {
    walk: "var(--blue)",
    stairs: "var(--blue)",
    ride: "var(--blue)",
    pass: "var(--blue)",
    check: "var(--blue)",
    liftWait: "var(--w1)",
    deskWait: "var(--w2)",
    reply: "var(--w3)",
  };
  /* rows: visitors with their events; t: seconds since the first car. */
  function draw(rows, t, chosen) {
    // Long lines get wider, not taller than the floor, so every dot shows.
    const now = (v) => v.events.find((e) => t - v.time < e.end),
      inside = rows.filter((v) => t >= v.time && t < v.time + v.elapsed);
    const lines = new Map(),
      lengths = new Map();
    for (const v of inside) {
      const e = now(v),
        id = e.key + e.from;
      lengths.set(id, (lengths.get(id) ?? 0) + 1);
    }
    const gap = W < 500 ? 7.4 : GAP;
    const tall = Math.max(2, Math.floor((band - 58) / gap));
    const spot = (key, i) => {
      const id = key + i,
        k = lines.get(id) ?? 0;
      lines.set(id, k + 1);
      const side = behind[i];
      const per = Math.max(
        Math.min(10, Math.floor((W * 0.25) / gap)),
        Math.ceil(lengths.get(id) / tall),
      );
      const room = side > 0 ? W - 40 - X(i) : X(i) - 40,
        wide = Math.min(gap, room / per);
      const col = k % per,
        up = Math.floor(k / per);
      if (key === "liftWait" || key === "deskWait")
        return [X(i) + side * (22 + col * wide), ground(i) - 7 - up * gap];
      if (key === "reply")
        return [X(i) - side * (24 + col * gap), ground(i) - 21 - up * gap];
      return [X(i) - side * (6 + (k % 4) * gap), ground(i) - 7];
    };
    const dots = [];
    let arrived = 0,
      turned = 0,
      late = 0,
      mark;
    for (const v of rows) {
      const at = t - v.time;
      if (at < 0) continue;
      if (at >= v.elapsed) {
        if (v.outcome === "ontime") arrived++;
        else if (v.outcome === "late") {
          arrived++;
          late++;
        } else turned++;
        if (v.id !== chosen) continue;
      }
      const e = now(v) ?? v.events.at(-1);
      const k = Math.min(1, (at - e.start) / (e.end - e.start || 1));
      let p;
      if (e.from !== e.to)
        p = [
          X(e.from) + (X(e.to) - X(e.from)) * k,
          ground(e.from) -
            7 +
            (ground(e.to) - ground(e.from)) * k -
            (e.key === "ride" ? 0 : (v.id % 3) * 2.5),
        ];
      else p = spot(e.key, e.from);
      const dot = node("circle", {
        cx: p[0],
        cy: p[1],
        r: v.id === chosen ? 8 : W < 500 ? 3.2 : 4,
        fill: colors[e.key],
        stroke: v.id === chosen ? "var(--ink)" : "var(--room)",
        "stroke-width": v.id === chosen ? 2.5 : 1,
      });
      if (v.id === chosen) mark = [dot, p];
      else dots.push(dot);
    }
    if (mark) {
      const [dot, [px, py]] = mark;
      const left = Math.max(44, Math.min(W - 44, px));
      dots.push(
        dot,
        text(left, py - 15, "#" + String(chosen + 1).padStart(3, "0"), {
          "text-anchor": "middle",
          fill: "var(--ink)",
          "font-weight": 800,
          stroke: "var(--room)",
          "stroke-width": 4,
          "paint-order": "stroke",
        }),
      );
    }
    people.replaceChildren(...dots);
    done.textContent =
      T(
        `도착 ${num(arrived)}명`,
        `${num(arrived)} arrived`,
        `到着 ${num(arrived)}人`,
      ) +
      (late ? T(` · 지각 ${late}`, `, ${late} late`, `・遅刻 ${late}`) : "");
    away.textContent = turned
      ? T(
          `돌아감 ${num(turned)}명`,
          `${num(turned)} turned away`,
          `引き返し ${num(turned)}人`,
        )
      : "";
  }
  base();
  return { draw, base };
}
