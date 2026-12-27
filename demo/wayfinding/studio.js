import { arrange, build, dxf, dxfInfo, length, simulate } from "./geometry.js";
import { T, num, onLang } from "./lang.js";
import {
  $,
  address,
  download,
  el,
  icon,
  link,
  onTheme,
  reveal,
  whereKept,
} from "./shell.js";

const pi = Math.PI;
const point = (i) => m.points[i];
const angle = (a, b) => Math.atan2(b[0] - a[0], a[1] - b[1]);
const turn = (t) => Math.atan2(Math.sin(t), Math.cos(t));
const metres = (v) => num(v, 1) + " m";
const people = (n) => T(`${n}명`, String(n), `${n}人`);

const names = {
  even: () => T("고르게", "Evenly", "均等に"),
  forks: () => T("갈림길에", "At forks", "分かれ道に"),
  mine: () => T("내 배치", "Mine", "自分の配置"),
};
const samples = {
  garage: () =>
    T(
      "예시 주차장 36 × 24 m",
      "Sample car park, 36 m",
      "例の駐車場 36 × 24 m",
    ),
  gallery: () =>
    T(
      "예시 전시장 24 × 16 m",
      "Sample gallery, 24 m",
      "例の展示場 24 × 16 m",
    ),
};

let m, // the plan as a grid of points to stand on
  layouts = {}, // sign positions of each way
  placed = null, // the signs as I put them, before the slider adds or drops any
  origin, // start and goal of the plan as it was opened
  results = {},
  curve = [], // visitors lost with 1, 2, 3 … signs at forks
  way = "forks",
  past = [],
  trial = 0,
  source = { kind: "garage" };
let eye, // the 3D view
  at, // point the camera stands on
  pos,
  yaw = 0,
  onRoute = true,
  frame = 0;
let held = null, // sign, start or goal picked up
  drag = null,
  cursor = null, // point chosen with the keyboard
  refused = "", // why the last sign, start or goal did not land
  project,
  screen;

const notice = (text = "") => {
  $("notice").hidden = !text;
  $("notice").textContent = text;
};
const signs = () => layouts[way];
const run = () => results[way];
const path = () => run().paths[trial];

/* ---------- plan, placements and results ---------- */
function setPlan(raw, kept) {
  const next = build(raw);
  stop();
  m = next;
  layouts = {};
  placed = kept?.length ? kept : null;
  origin = { start: m.start, goal: m.goal };
  way = kept?.length ? "mine" : "forks";
  past = [];
  trial = 0;
  held = cursor = null;
  $("budget").max = Math.min(15, m.pool.length - 1);
  if (kept?.length) $("budget").value = kept.length;
  eye?.build(m, source.kind === "garage" ? "B1" : null);
  notice();
  solve();
  home();
}
function solve() {
  const max = +$("budget").max,
    all = arrange(m, max).chosen;
  curve = all.map((_, i) => simulate(m, all.slice(0, i + 1)).miss);
  solveCount();
}
function solveCount() {
  const n = +$("budget").value,
    { base, chosen } = arrange(m, n);
  layouts.even = base;
  layouts.forks = chosen;
  const mine = placed?.filter((i) => m.pool.includes(i) && i !== m.goal);
  // More signs join where they help most; fewer drop the ones added last.
  layouts.mine = mine?.length ? arrange(m, n, mine).chosen : null;
  if (!layouts[way]) way = "forks";
  results = {};
  for (const [key, ids] of Object.entries(layouts))
    if (ids) results[key] = simulate(m, ids);
  show();
}
const snapshot = () => ({
  way,
  mine: placed,
  start: point(m.start),
  goal: point(m.goal),
  count: $("budget").value,
});
function remember(state) {
  past.push(state);
  if (past.length > 50) past.shift();
}
$("undo").onclick = () => {
  const last = past.pop();
  if (!last) return;
  stop();
  m = build({ ...m.plan, start: last.start, goal: last.goal });
  placed = last.mine;
  way = last.way;
  $("budget").value = last.count;
  notice();
  solve();
  home();
  keep();
};
/* The address keeps a placement on a sample plan. A plan someone opened stays
   out of it; the JSON file keeps that one. */
function keep() {
  const own = !samples[source.kind],
    mine = !own && placed;
  address({
    signs:
      own || $("budget").value === $("budget").defaultValue
        ? null
        : $("budget").value,
    way: own || way === "forks" ? null : way,
    mine: mine ? mine.join("-") : null,
    start: own || m.start === origin.start ? null : m.start,
    goal: own || m.goal === origin.goal ? null : m.goal,
  });
}
function recall(asked) {
  const ids = (key) =>
    (asked.get(key) ?? "")
      .split("-")
      .filter((s) => /^\d+$/.test(s) && m.points[s])
      .map(Number);
  const [start = m.start] = ids("start"),
    [goal = m.goal] = ids("goal");
  try {
    m = build({ ...m.plan, start: point(start), goal: point(goal) });
  } catch {
    // An address made for another plan: its start and goal do not connect.
  }
  const mine = [...new Set(ids("mine"))].filter((i) => m.pool.includes(i));
  placed = mine.length ? mine.slice(0, 15) : null;
  if (+asked.get("signs")) $("budget").value = asked.get("signs");
  if (Object.hasOwn(names, asked.get("way") ?? "")) way = asked.get("way");
  solve();
  home();
}
$("budget").oninput = () => {
  const state = { ...snapshot(), count: signs().length };
  // One long drag of the slider is one step back.
  if (past.at(-1)?.slide !== true) remember({ ...state, slide: true });
  stop();
  notice();
  solveCount();
  look();
};
$("budget").onchange = () => {
  if (past.length) past.at(-1).slide = false;
  keep();
};

/* What a sign, the start or the goal does when it lands on a point. */
function move(kind, id) {
  const near = m.pool.includes(id);
  const state = snapshot();
  if (kind.sign == null) {
    try {
      const next = build({
        ...m.plan,
        start: point(m.start),
        goal: point(m.goal),
        [kind.anchor]: point(id),
      });
      if (id === (kind.anchor === "start" ? m.start : m.goal)) return;
      m = next;
    } catch (e) {
      refused = e.message;
      return;
    }
    remember(state);
    notice();
    trial = 0;
    solve();
    home();
    keep();
    return;
  }
  if (id === kind.sign) return;
  refused =
    id === m.goal
      ? T(
          "목적지에는 안내판이 이미 있습니다.",
          "The goal already has its own sign.",
          "目的地にはすでに表示があります。",
        )
      : !near
        ? T(
            "출발점에서 갈 수 없는 곳입니다.",
            "Nobody can get there from the start.",
            "出発点から行けない所です。",
          )
        : signs().includes(id)
          ? T(
              "그 자리에는 안내판이 있습니다.",
              "There is a sign already.",
              "そこには案内板があります。",
            )
          : "";
  if (refused) return;
  remember(state);
  notice();
  // Signs of mine that a lower count hides stay for when it goes up again.
  const hidden = way === "mine" ? placed.slice(signs().length) : [];
  placed = signs()
    .map((i) => (i === kind.sign ? id : i))
    .concat(hidden.filter((i) => i !== id));
  way = "mine";
  stop();
  solveCount();
  look();
  keep();
}

/* ---------- results ---------- */
function show() {
  $("count").textContent = $("budget").value;
  $("curve").replaceChildren(
    ...curve.map((lost, i) => {
      const bar = el("i", {
        className: i + 1 === +$("budget").value ? "on" : "",
      });
      bar.style.height = 100 - lost + "%";
      bar.style.left = (i / Math.max(1, curve.length - 1)) * 100 + "%";
      return bar;
    }),
  );
  // Enough means that no larger count loses anybody either.
  const enough = curve.findLastIndex((lost) => lost > 0) + 2;
  $("enough").textContent =
    enough <= curve.length
      ? T(
          `갈림길에 ${enough}개면 모두 도착`,
          `${enough} at forks are enough for all`,
          `分かれ道に${enough}枚で全員到着`,
        )
      : T(
          `갈림길에 ${curve.length}개로도 ${curve.at(-1)}명 못 찾음`,
          `${curve.at(-1)} still lost with ${curve.length} at forks`,
          `分かれ道に${curve.length}枚でも${curve.at(-1)}人が迷う`,
        );
  $("ways").replaceChildren(
    ...Object.keys(names).map((key) => {
      const r = results[key];
      return el(
        "button",
        {
          type: "button",
          id: "way-" + key,
          "aria-pressed": String(key === way),
          disabled: !r,
          onclick: () => {
            way = key;
            held = null;
            stop();
            notice();
            show();
            look();
            keep();
            $("way-" + key).focus({ preventScroll: true });
          },
        },
        el("span", { textContent: names[key]() }),
        r
          ? el(
              "b",
              {},
              100 - r.miss + "% ",
              el("i", { textContent: T("도착", "arrive", "到着") }),
            )
          : el("b", { textContent: "—" }),
        el("small", {
          textContent: r
            ? T(
                `틀린 길 ${num(r.wrong, 1)}번 · `,
                `${num(r.wrong, 1)} wrong turns · `,
                `間違い ${num(r.wrong, 1)}回 · `,
              ) +
              (r.extra == null
                ? T("도착한 사람 없음", "nobody arrives", "到着した人なし")
                : T(
                    `${metres(r.extra)} 더 걸음`,
                    `${metres(r.extra)} extra`,
                    `${metres(r.extra)} 余分`,
                  ))
            : T(
                "안내판을 옮기면 생깁니다",
                "Appears when you move a sign",
                "案内板を動かすと表示",
              ),
        }),
      );
    }),
  );
  $("undo").disabled = !past.length;
  const lost = run().miss;
  $("lost").disabled = !lost;
  $("lost").textContent = lost
    ? T(
        `길 잃은 ${lost}명 보기`,
        `See ${lost} who get lost`,
        `迷った${lost}人を見る`,
      )
    : T("모두 찾았습니다", "Everyone finds it", "全員が到着");
  $("facts").textContent = T(
    `격자 ${metres(m.plan.step)}, 최단 경로 ${metres(m.dist[m.start] * m.plan.step)}. ${metres(run().limit * m.plan.step)}를 걸어도 못 찾으면 길을 잃은 것으로 봅니다. 더 걸은 거리는 도착한 사람만 평균합니다.`,
    `Grid ${metres(m.plan.step)}, shortest way ${metres(m.dist[m.start] * m.plan.step)}. Whoever has not arrived after ${metres(run().limit * m.plan.step)} counts as lost. The extra distance is the average of those who arrive.`,
    `格子 ${metres(m.plan.step)}、最短経路 ${metres(m.dist[m.start] * m.plan.step)}。${metres(run().limit * m.plan.step)} 歩いても着かない人を「迷った」とします。余分な距離は到着した人の平均です。`,
  );
  eye?.signs(signs());
}
function trips() {
  $("trial").textContent = T(
    `방문자 ${trial + 1} / 100`,
    `Visitor ${trial + 1} of 100`,
    `来客 ${trial + 1} / 100`,
  );
  const line = (key) => {
    const p = results[key].paths[trial],
      walked = metres((p.length - 1) * m.plan.step),
      found = p.at(-1) === m.goal;
    return el(
      "span",
      {},
      el("i", { className: key === "even" && way !== "even" ? "even" : "now" }),
      names[key]() +
        ": " +
        (found
          ? T(
              `${walked} 걸어 도착`,
              `arrives after ${walked}`,
              `${walked} 歩いて到着`,
            )
          : T(
              `${walked} 걷고도 못 찾음`,
              `lost after ${walked}`,
              `${walked} 歩いても着かない`,
            )),
    );
  };
  $("trips").replaceChildren(line(way), way === "even" ? "" : line("even"));
}
function visit(i) {
  stop();
  notice();
  trial = (i + 100) % 100;
  $("seek").value = 0;
  home();
}
$("prev").onclick = () => visit(trial - 1);
$("next").onclick = () => visit(trial + 1);
$("lost").onclick = () => {
  for (let k = 1; k <= 100; k++) {
    const i = (trial + k) % 100;
    if (run().paths[i].at(-1) !== m.goal) return visit(i);
  }
};

/* ---------- the plan ---------- */
const css = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const map = $("map"),
  ctx = map.getContext("2d");
const arrow = (a, b) => ((Math.round(angle(a, b) / (pi / 2)) % 4) * pi) / 2;
function draw() {
  if (!m || !pos) return;
  const { width: w, height: h } = map.getBoundingClientRect();
  if (!w) return;
  const dpr = Math.min(devicePixelRatio, 2);
  if (map.width !== Math.round(w * dpr) || map.height !== Math.round(h * dpr)) {
    map.width = Math.round(w * dpr);
    map.height = Math.round(h * dpr);
  }
  const [W, H] = m.plan.size,
    k = Math.min((w - 28) / W, (h - 28) / H),
    ox = (w - W * k) / 2,
    oy = (h - H * k) / 2;
  project = (x, y) => [(x - ox) / k, (y - oy) / k];
  screen = ([x, z]) => [ox + x * k, oy + z * k];
  const color = Object.fromEntries(
    [
      "slab",
      "ink",
      "card",
      "wall",
      "wall-a",
      "edge",
      "blue",
      "green",
      "warm",
      "on-blue",
    ].map((c) => [c, css("--" + c)]),
  );
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.lineCap = ctx.lineJoin = "round";
  const line = (pts, stroke, width, dash = []) => {
    ctx.beginPath();
    pts.forEach((p, i) =>
      i ? ctx.lineTo(...screen(p)) : ctx.moveTo(...screen(p)),
    );
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.stroke();
    ctx.setLineDash([]);
  };
  const disc = ([x, y], r, fill, ring) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * pi);
    ctx.fillStyle = fill;
    ctx.fill();
    if (!ring) return;
    ctx.strokeStyle = ring;
    ctx.lineWidth = 3;
    ctx.stroke();
  };
  ctx.fillStyle = color.slab;
  ctx.fillRect(ox, oy, W * k, H * k);
  const busy = $("heat").checked ? run().traffic : null;
  for (const i of m.pool) {
    if (busy?.[i]) {
      ctx.globalAlpha = Math.min(0.75, busy[i] / 120);
      disc(screen(point(i)), m.plan.step * k * 0.62, color.warm);
      ctx.globalAlpha = 1;
    }
    disc(screen(point(i)), 1.4, color.edge);
  }
  line(
    [
      [0, 0],
      [W, 0],
      [W, H],
      [0, H],
      [0, 0],
    ],
    color.wall,
    4,
  );
  for (const wall of m.plan.walls)
    line(wall, color.wall, Math.max(3.5, 0.15 * k));
  ctx.fillStyle = color["wall-a"];
  for (const [x, z, d] of m.plan.pillars) {
    const [u, v] = screen([x, z]);
    ctx.fillRect(u - (d * k) / 2, v - (d * k) / 2, d * k, d * k);
  }
  if (way !== "even") {
    ctx.save();
    ctx.translate(-2.5, -2.5);
    line(results.even.paths[trial].map(point), color.warm, 2.5, [7, 6]);
    ctx.restore();
  }
  line(path().map(point), color.blue, 4);

  // The visitor: a cone for the view and a small arrow.
  const [x, y] = screen(pos);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(yaw);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, Math.min(58, k * 5), -pi * 0.69, -pi * 0.31);
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = color.blue;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.restore();

  const r = Math.max(10, Math.min(13, k * m.plan.step * 0.42));
  signs().forEach((i) => {
    const up = held?.sign === i;
    const [u, v] = up && drag?.moved ? drag.to : screen(point(i));
    disc([u, v], r + (up ? 3 : 0), color.green, up ? color.warm : color.card);
    // An arrow that points the way of the next step.
    ctx.save();
    ctx.translate(u, v);
    ctx.rotate(arrow(point(i), point(m.next[i])));
    ctx.strokeStyle = color.card;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, r * 0.5);
    ctx.lineTo(0, -r * 0.5);
    ctx.moveTo(-r * 0.36, -r * 0.1);
    ctx.lineTo(0, -r * 0.5);
    ctx.lineTo(r * 0.36, -r * 0.1);
    ctx.stroke();
    ctx.restore();
  });
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const [anchor, id, text] of [
    ["start", m.start, T("출발", "Start", "出発")],
    ["goal", m.goal, T("목적지", "Goal", "目的地")],
  ]) {
    const up = held?.anchor === anchor;
    const [u, v] = up && drag?.moved ? drag.to : screen(point(id));
    if (anchor === "goal") disc([u, v], 7, color.blue, color.card);
    else disc([u, v], 6, color.card, color.blue);
    const wide = ctx.measureText(text).width + 14,
      cx = Math.max(wide / 2 + 2, Math.min(w - wide / 2 - 2, u)),
      cy = v < 40 ? v + 24 : v - 24;
    ctx.beginPath();
    ctx.roundRect(cx - wide / 2, cy - 12, wide, 24, 7);
    ctx.fillStyle = up ? color.warm : color.blue;
    ctx.fill();
    ctx.fillStyle = color["on-blue"];
    ctx.fillText(text, cx, cy + 0.5);
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(yaw);
  ctx.beginPath();
  ctx.moveTo(0, -11);
  ctx.lineTo(8, 8);
  ctx.lineTo(0, 4);
  ctx.lineTo(-8, 8);
  ctx.closePath();
  ctx.fillStyle = color.ink;
  ctx.fill();
  ctx.strokeStyle = color.card;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.restore();
  if (cursor != null && document.activeElement === map) {
    const [u, v] = screen(point(cursor));
    ctx.strokeStyle = color.warm;
    ctx.lineWidth = 3;
    ctx.strokeRect(u - 15, v - 15, 30, 30);
  }
}
function look() {
  draw();
  eye?.draw(pos, yaw);
  trips();
  const p = path(),
    length = (p.length - 1) * m.plan.step;
  $("progress").textContent = onRoute
    ? num(+$("seek").value * length) + " / " + metres(length)
    : T("경로 밖", "off the route", "経路の外");
  $("seek").setAttribute("aria-valuetext", $("progress").textContent);
  const seen = signs().some((i) => m.coverage[i].includes(at));
  $("hud").textContent =
    at === m.goal
      ? T("목적지에 도착했습니다", "Arrived at the goal", "目的地に着きました")
      : seen
        ? T(
            "안내판이 보이는 자리",
            "A sign is in view here",
            "案内板が見える所",
          )
        : T(
            "안내판이 안 보이는 자리 · 짐작으로 걷습니다",
            "No sign in view · the visitor guesses",
            "案内板が見えない所・勘で歩きます",
          );
  help();
}
const what = (kind) =>
  kind.sign != null
    ? T("안내판", "the sign", "案内板")
    : kind.anchor === "start"
      ? T("출발점", "the start", "出発点")
      : T("목적지", "the goal", "目的地");
function help() {
  // The line under the plan answers the last press, then turns into the hint.
  $("hint").classList.toggle("bad-text", !!refused);
  $("hint").textContent =
    refused ||
    (held
      ? T(
          `${what(held)}을 놓을 곳을 누르세요.`,
          `Press the place for ${what(held)}.`,
          `${what(held)}を置く所を押してください。`,
        )
      : T(
          "안내판·출발·목적지를 끌어 옮기세요. 빈 곳을 누르면 거기 서 봅니다.",
          "Drag a sign, the start or the goal. Press a free spot to stand there.",
          "案内板・出発・目的地をドラッグして動かせます。空いた所を押すとそこに立ちます。",
        ));
  refused = "";
}

/* Pick up with a drag, or press once to take and once to put down. */
function grab(x, y) {
  const near = (id, reach) => {
    const [u, v] = screen(point(id));
    return Math.hypot(u - x, v - y) < reach;
  };
  const sign = signs()
    .filter((i) => near(i, 24))
    .sort(
      (a, b) =>
        length(screen(point(a)), [x, y]) - length(screen(point(b)), [x, y]),
    )[0];
  if (sign != null) return { sign };
  // The name above the point belongs to it too.
  for (const [anchor, id] of [
    ["goal", m.goal],
    ["start", m.start],
  ]) {
    const [u, v] = screen(point(id)),
      label = v < 40 ? v + 24 : v - 24;
    if (near(id, 20) || (Math.abs(u - x) < 30 && Math.abs(label - y) < 15))
      return { anchor };
  }
  return null;
}
const local = (e) => {
  const r = map.getBoundingClientRect();
  return [e.clientX - r.left, e.clientY - r.top];
};
const pick = (x, y) => {
  const p = project(x, y),
    id = m.nearest(p);
  return length(p, point(id)) <= m.plan.step * 1.2 ? id : null;
};
// A finger on a sign moves the sign; elsewhere it scrolls the page.
map.addEventListener(
  "touchstart",
  (e) => {
    if (e.touches.length === 1 && grab(...local(e.touches[0])))
      e.preventDefault();
  },
  { passive: false },
);
map.onpointerdown = (e) => {
  if (e.button) return;
  const [x, y] = local(e),
    kind = grab(x, y);
  drag = { from: [x, y], to: [x, y], kind, moved: false };
  if (kind) map.setPointerCapture(e.pointerId);
};
map.onpointermove = (e) => {
  const [x, y] = local(e);
  if (!drag) return map.classList.toggle("over", !!grab(x, y));
  if (!drag.kind) return;
  drag.to = [x, y];
  if (!drag.moved && length(drag.from, drag.to) < 6) return;
  if (!drag.moved) stop();
  drag.moved = true;
  held = drag.kind;
  map.classList.add("held");
  draw();
  help();
};
map.onpointerup = (e) => {
  const d = drag;
  drag = null;
  map.classList.remove("held");
  if (!d) return;
  const [x, y] = local(e),
    id = pick(x, y);
  if (d.moved) {
    held = null;
    if (id != null) move(d.kind, id);
    look();
    return;
  }
  press(d.kind, id);
};
map.onpointercancel = () => {
  drag = held = null;
  map.classList.remove("held");
  look();
};
/* With something in hand the nearest point decides, however close it is;
   otherwise a press takes whatever is within reach of the finger. */
function press(kind, id) {
  if (held && id != null) {
    const it = held,
      own = it.sign ?? (it.anchor === "start" ? m.start : m.goal);
    held = null;
    if (id !== own && it.sign != null && signs().includes(id))
      held = { sign: id };
    else if (id !== own) move(it, id);
  } else if (kind) held = kind;
  else if (id != null && m.pool.includes(id)) {
    stop();
    notice();
    at = id;
    pos = point(id);
    onRoute = false;
  }
  look();
}
map.onkeydown = (e) => {
  const step = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  }[e.key];
  if (e.key === "Escape") held = null;
  else if (step) {
    const from = point(cursor ?? m.start);
    // Nearest point in that direction, so the cursor crosses walls.
    const ahead = m.pool
      .map((i) => {
        const d = [point(i)[0] - from[0], point(i)[1] - from[1]];
        return [
          i,
          d[0] * step[0] + d[1] * step[1],
          Math.abs(d[0] * step[1] + d[1] * step[0]),
        ];
      })
      .filter(([, along, aside]) => along > 0.01 && aside <= along)
      .sort((a, b) => a[1] + 2 * a[2] - b[1] - 2 * b[2])[0];
    cursor = ahead?.[0] ?? cursor ?? m.start;
  } else if (e.key === "Enter" || e.key === " ") {
    cursor ??= m.start;
    press(
      signs().includes(cursor)
        ? { sign: cursor }
        : cursor === m.goal
          ? { anchor: "goal" }
          : cursor === m.start && !held
            ? { anchor: "start" }
            : null,
      cursor,
    );
  } else return;
  e.preventDefault();
  e.stopPropagation();
  if (step || e.key === "Escape") look();
  if (step) {
    const [x, z] = point(cursor);
    $("hint").textContent = [
      `${num(x, 1)}, ${num(z, 1)} m`,
      signs().includes(cursor) && T("안내판", "sign", "案内板"),
      cursor === m.start && T("출발점", "start", "出発点"),
      cursor === m.goal && T("목적지", "goal", "目的地"),
      held
        ? T("Enter로 놓기", "Enter puts it here", "Enterで置く")
        : T(
            "Enter로 집거나 서기",
            "Enter takes it or stands here",
            "Enterで取る・立つ",
          ),
    ]
      .filter(Boolean)
      .join(" · ");
  }
};
map.onfocus = map.onblur = () => draw();
$("heat").onchange = draw;

/* ---------- walking ---------- */
function face() {
  $("tour").replaceChildren(
    icon(frame ? "pause" : "play"),
    frame ? T("멈춤", "Pause", "停止") : T("따라가기", "Follow", "たどる"),
  );
}
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  if (m && at != null && point(at)) pos = point(at);
  face();
}
function home() {
  stop();
  $("seek").value = 0;
  onRoute = true;
  at = m.start;
  pos = point(at);
  yaw = angle(pos, point(path()[1] ?? m.next[at]));
  look();
}
function seek(fraction) {
  const p = path(),
    t = fraction * (p.length - 1),
    i = Math.min(p.length - 2, Math.floor(t)),
    f = t - i;
  const a = point(p[i]),
    b = point(p[i + 1]);
  at = p[i + Math.round(f)];
  pos = a.map((v, j) => v + (b[j] - v) * f);
  const heading = angle(a, b),
    before = i ? angle(point(p[i - 1]), a) : heading;
  yaw = before + turn(heading - before) * Math.min(1, f * 3);
  onRoute = true;
  $("seek").value = fraction;
  look();
}
$("seek").oninput = () => {
  const f = +$("seek").value;
  stop();
  seek(f);
};
$("tour").onclick = () => {
  if (frame) {
    const f = +$("seek").value;
    stop();
    return seek(f);
  }
  const time = (path().length - 1) * 640,
    from = !onRoute || +$("seek").value === 1 ? 0 : +$("seek").value;
  let start;
  const tick = (now) => {
    start ??= now;
    const f = Math.min(1, from + (now - start) / time);
    if (f < 1) frame = requestAnimationFrame(tick);
    else stop();
    seek(f);
  };
  frame = requestAnimationFrame(tick);
  face();
};
function step(action) {
  stop();
  onRoute = false;
  if (action === "left" || action === "right")
    yaw =
      ((Math.round(yaw / (pi / 2)) + (action === "left" ? -1 : 1)) * pi) / 2;
  else {
    const aim = yaw + (action === "down" ? pi : 0);
    const next = m.edges[at].find(
      (i) => Math.abs(turn(angle(pos, point(i)) - aim)) <= pi / 4 + 0.0001,
    );
    if (next == null) {
      look();
      $("hud").textContent = T(
        "벽입니다. 다른 쪽으로 돌아보세요.",
        "A wall. Turn another way.",
        "壁です。別の方向を向いてください。",
      );
      return;
    }
    at = next;
    pos = point(at);
  }
  look();
}
for (const id of ["left", "right", "up"]) $(id).onclick = () => step(id);
$("home").onclick = home;
const view = $("eye");
addEventListener("keydown", (e) => {
  if (!e.key.startsWith("Arrow") || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target !== view && e.target !== document.body) return;
  e.preventDefault();
  step(e.key.slice(5).toLowerCase());
});
let swing = null;
view.onpointerdown = (e) => {
  stop();
  swing = [e.clientX, yaw];
  view.setPointerCapture(e.pointerId);
};
view.onpointermove = (e) => {
  if (!swing) return;
  yaw = swing[1] - (e.clientX - swing[0]) * 0.009;
  look();
};
view.onlostpointercapture = view.onpointercancel = () => (swing = null);

/* ---------- plans in and out ---------- */
function choices() {
  const own = !samples[source.kind];
  $("plan").replaceChildren(
    ...Object.entries(samples).map(([key, name]) => new Option(name(), key)),
    ...(own ? [new Option(source.name, "own")] : []),
  );
  $("plan").value = own ? "own" : source.kind;
  $("cad").hidden = !own || !source.text;
  $("kept").hidden = !own;
  $("kept").textContent =
    whereKept(false) +
    T(
      " JSON으로 저장하면 도면과 안내판이 함께 남습니다.",
      " Saving the JSON keeps the plan with its signs.",
      "JSONで保存すると、図面と案内板が一緒に残ります。",
    );
  const all = T("모든 레이어", "All layers", "すべてのレイヤー");
  if (source.text) {
    const was = $("layer").value;
    $("layer").replaceChildren(
      new Option(all, ""),
      ...Object.entries(source.layers).map(
        ([name, n]) => new Option(`${name} (${n})`, name),
      ),
    );
    $("layer").value = was;
    const [w, h] = m.plan.size;
    $("readout").textContent =
      T(
        `${num(w, 1)} × ${num(h, 1)} m, 벽 선분 ${m.plan.walls.length}개`,
        `${num(w, 1)} × ${num(h, 1)} m, ${m.plan.walls.length} wall lines`,
        `${num(w, 1)} × ${num(h, 1)} m、壁の線分 ${m.plan.walls.length}本`,
      ) +
      (source.ignored
        ? T(
            `, 읽지 않은 객체 ${source.ignored}개`,
            `, ${source.ignored} other objects left out`,
            `、読まなかった要素 ${source.ignored}個`,
          )
        : "");
  }
}
function cad() {
  const { plan, ignored } = dxf(
    source.text,
    +$("units").value,
    $("layer").value,
    +$("grid").value,
  );
  setPlan(plan);
  source.ignored = ignored;
  choices();
}
function useDxf(text, kind, name) {
  const before = source,
    held = ["units", "layer", "grid"].map((id) => $(id).value);
  try {
    const { scale, layers } = dxfInfo(text);
    source = { kind, name, text, layers };
    $("units").value = scale ?? 0.001;
    $("grid").value = 2;
    // A layer named after walls is the likely one; otherwise take them all.
    const guess = Object.keys(layers).find((l) => /wall|벽|壁/i.test(l)) ?? "";
    $("layer").replaceChildren(new Option(guess, guess));
    cad();
  } catch (e) {
    source = before;
    ["units", "layer", "grid"].forEach((id, i) => ($(id).value = held[i]));
    throw e;
  }
}
for (const id of ["units", "layer", "grid"])
  $(id).onchange = () => {
    try {
      cad();
    } catch (e) {
      notice(e.message);
    }
  };
function useJson(data, name) {
  if (data.schema === "floorplan/1")
    throw Error(
      T(
        "Floorplan Engine에서 그린 도면은 길찾기, 도면 점검, 로봇에서 열립니다. 여기서는 벽이 선으로 그려진 DXF나 여기서 저장한 JSON이 필요합니다.",
        "Plans drawn in Floorplan Engine open under Routes, Plan check and Robots. This page needs a DXF with walls drawn as lines, or a JSON saved here.",
        "Floorplan Engineで描いた図面は、経路・図面点検・ロボットで開けます。ここでは、壁が線で描かれたDXFか、ここで保存したJSONが必要です。",
      ),
    );
  let kept = null;
  if (data.schema === "wayfinding/1") {
    const model = build(data);
    const list = Array.isArray(data.signs) ? data.signs : [];
    kept = list.map((s) => model.nearest(s.position));
    if (
      !kept.length ||
      kept.length > 15 ||
      new Set(kept).size !== kept.length ||
      kept.some(
        (i, j) =>
          !model.pool.includes(i) ||
          i === model.goal ||
          length(model.points[i], list[j].position) > 0.001,
      )
    )
      throw Error(
        T(
          "저장된 안내판 위치가 도면과 맞지 않습니다.",
          "The saved signs do not match the plan.",
          "保存された案内板の位置が図面と合いません。",
        ),
      );
  }
  const before = source;
  source = { kind: "own", name };
  try {
    setPlan(data, kept);
  } catch (e) {
    source = before;
    throw e;
  }
  if (Number.isInteger(data.trial) && data.trial >= 1 && data.trial <= 100)
    visit(data.trial - 1);
  choices();
}
async function sample(kind) {
  if (kind === "gallery") {
    useDxf(await (await fetch("./gallery.dxf")).text(), "gallery");
    return;
  }
  const data = await (await fetch("./atrium.json")).json();
  source = { kind: "garage" };
  setPlan(data);
  choices();
}
$("plan").onchange = async () => {
  if (!samples[$("plan").value]) return;
  await sample($("plan").value);
  const url = new URL(link("studio.html"), location.href);
  if (source.kind !== "garage") url.searchParams.set("plan", source.kind);
  history.replaceState(null, "", url);
  keep();
};
$("open").onclick = () => $("file").click();
$("file").onchange = async () => {
  const file = $("file").files[0];
  $("file").value = "";
  if (!file) return;
  try {
    if (file.size > 2000000)
      throw Error(
        T(
          "2 MB까지 열 수 있습니다.",
          "Files up to 2 MB can be opened.",
          "2 MBまで開けます。",
        ),
      );
    const text = await file.text();
    if (/\.dxf$/i.test(file.name)) useDxf(text, "own", file.name);
    else useJson(JSON.parse(text), file.name);
    keep();
  } catch (e) {
    choices();
    notice(
      (e instanceof SyntaxError || e instanceof TypeError
        ? T(
            "이 파일은 읽을 수 없습니다. 벽이 선으로 그려진 DXF나 여기서 저장한 JSON을 열어 주세요.",
            "This file cannot be read. Open a DXF with walls drawn as lines, or a JSON saved here.",
            "このファイルは読み取れません。壁が線で描かれたDXFか、ここで保存したJSONを開いてください。",
          )
        : e.message) +
        " " +
        T(
          "보던 도면은 그대로입니다.",
          "The plan on screen has not changed.",
          "表示中の図面はそのままです。",
        ),
    );
  }
};
$("save").onclick = () =>
  download("signs.json", {
    ...m.plan,
    start: point(m.start),
    goal: point(m.goal),
    schema: "wayfinding/1",
    units: "m",
    simulation: true,
    axis: "x east, z south",
    signs: signs().map((i) => ({ position: point(i), to: point(m.next[i]) })),
    baseline: layouts.even.map(point),
    results: [results.even, run()].map(({ miss, wrong, extra, limit }) => ({
      miss,
      wrong,
      extra,
      limit,
    })),
    trial: trial + 1,
    tour: path().map(point),
    visits: m.pool.map((i) => ({ point: point(i), count: run().traffic[i] })),
  });
$("glb").onclick = async () => {
  $("glb").disabled = true;
  try {
    const buffer = await eye.exportModel(path().map(point));
    const a = el("a", {
      download: "signs.glb",
      href: URL.createObjectURL(
        new Blob([buffer], { type: "model/gltf-binary" }),
      ),
    });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  } catch {
    notice(
      T(
        "3D 모델을 만들지 못했습니다.",
        "The 3D model could not be made.",
        "3Dモデルを作成できませんでした。",
      ),
    );
  }
  $("glb").disabled = false;
};

/* ---------- start ---------- */
function words() {
  map.setAttribute(
    "aria-label",
    T(
      "평면도. 화살표 키로 지점을 고르고 Enter로 안내판을 집거나 놓습니다.",
      "Floor plan. Choose a point with the arrow keys; Enter takes or puts down a sign.",
      "平面図。矢印キーで点を選び、Enterで案内板を取ったり置いたりします。",
    ),
  );
  face();
  if (!m) return;
  choices();
  show();
  look();
}
try {
  eye = (await import("./space.js")).viewer(view);
  $("glb").disabled = false;
} catch {
  $("hud").textContent = "";
  view.hidden = true;
  view.after(
    el("p", {
      className: "message",
      style: "margin: 12px",
      textContent: T(
        "이 브라우저는 3D를 그릴 수 없어 평면도만 보여 줍니다.",
        "This browser cannot draw 3D, so only the plan is shown.",
        "このブラウザは3Dを描けないため、平面図だけを表示します。",
      ),
    }),
  );
}
try {
  const asked = new URLSearchParams(location.search),
    plan = asked.get("plan");
  await sample(samples[plan] ? plan : "garage");
  if (["signs", "way", "mine", "start", "goal"].some((k) => asked.has(k)))
    recall(asked);
  onLang(words);
  onTheme(draw);
  words();
  let seen = 0;
  new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (width + height !== seen) requestAnimationFrame(look);
    seen = width + height;
  }).observe(map);
} catch (e) {
  notice(
    T(
      "예시 도면을 불러오지 못했습니다. 새로 고쳐 주세요.",
      "The sample plan could not be loaded. Please reload.",
      "サンプル図面を読み込めませんでした。再読み込みしてください。",
    ),
  );
  console.error(e);
}
reveal();
