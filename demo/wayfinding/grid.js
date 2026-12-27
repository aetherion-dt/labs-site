import { T, num, onLang } from "./lang.js";
import { $, download, el, icon, reveal } from "./shell.js";
import { simulate } from "./simulate.js";

const START = 24,
  EXIT = 5,
  TESTS = 20; // the first garage of the ten kept for testing
const ways = [
  () => T("고르게", "Evenly", "均等に"),
  () => T("큰 갈림길에", "Largest forks", "大きな分岐に"),
  () => T("최적화로", "Solver", "最適化で"),
  () => T("내 배치", "Mine", "自分の配置"),
];
const rules = [
  () => T("기본", "Default", "基本"),
  () => T("안내판 하나가 가려짐", "One sign is hidden", "案内板1枚が隠れる"),
  () => T("덜 간 길부터 가 봄", "Least used way first", "通っていない道から"),
];
const place = (i) => "P" + String(i + 1).padStart(2, "0");
const X = (i) => 40 + (i % 6) * 68,
  Y = (i) => 36 + Math.floor(i / 6) * 68;
const turns = { "-6": 0, 1: 90, 6: 180, "-1": 270 };

let garages,
  site = 25,
  rule = 0,
  way = 2,
  mine = null, // my own signs, or null
  from = 2, // the placement mine started from
  runs = [], // results of the three placements and mine
  trial = 2,
  shown = Infinity, // steps of the route drawn so far
  timer = 0,
  me = START,
  taken = null,
  blind = false,
  walked = 0;

const g = () => garages[site];
const signs = () => (way === 3 ? mine : g().layouts[way]);
const run = () => runs[way];
const hidden = (i) => rule === 1 && signs()[trial % 5] === i;
const arrived = (r) => 100 - r.miss;

function solve() {
  runs = g().layouts.map((s) => simulate(g(), s, rule));
  runs[3] = mine ? simulate(g(), mine, rule) : null;
}
function halt() {
  clearInterval(timer);
  timer = 0;
  shown = Infinity;
}
function open(i) {
  halt();
  site = i;
  way = 2;
  from = 2;
  mine = taken = null;
  me = START;
  walked = 0;
  trial = i === 25 ? 2 : 0;
  solve();
  draw();
}

/* ---------- words and numbers ---------- */
function lead() {
  const mean = [0, 1, 2].map((k) => {
    const list = garages
      .slice(TESTS)
      .map((a) => 100 - a.rows[rule * 3 + k].miss);
    return num(list.reduce((a, b) => a + b, 0) / list.length, 1) + "%";
  });
  $("lead").textContent = T(
    `방법을 만들 때 쓰지 않은 합성 주차장 10곳에 안내판을 5개씩 놓았습니다. 평균 도착률은 고르게 ${mean[0]}, 큰 갈림길에 ${mean[1]}, 최적화로 ${mean[2]}입니다.`,
    `Five signs each in ten synthetic car parks that played no part in the design. On average ${mean[0]} arrive when signs are spread evenly, ${mean[1]} at the largest forks and ${mean[2]} with the solver.`,
    `方法を作るときに使っていない合成の駐車場10か所に、案内板を5枚ずつ置きました。平均の到着率は、均等に ${mean[0]}、大きな分岐に ${mean[1]}、最適化で ${mean[2]} です。`,
  );
  return mean;
}
function results() {
  $("ways").replaceChildren(
    ...ways.map((name, k) => {
      const r = runs[k];
      return el(
        "button",
        {
          type: "button",
          "aria-pressed": String(k === way),
          disabled: !r,
          onclick: () => {
            halt();
            way = k;
            taken = null;
            draw();
            $("ways").children[k].focus({ preventScroll: true });
          },
        },
        el("span", { textContent: name() }),
        el(
          "b",
          {},
          r ? arrived(r) + "% " : "—",
          r && el("i", { textContent: T("도착", "arrive", "到着") }),
        ),
        el("small", {
          textContent: r
            ? T(
                `틀린 길 ${num(r.wrong, 1)}번`,
                `${num(r.wrong, 1)} wrong turns`,
                `間違い ${num(r.wrong, 1)}回`,
              ) +
              (r.extra == null
                ? ""
                : " · " +
                  T(
                    `${num(r.extra, 1)} m 더`,
                    `${num(r.extra, 1)} m extra`,
                    `${num(r.extra, 1)} m 余分`,
                  ))
            : T("안내판을 옮기면 생김", "Move a sign", "案内板を動かすと表示"),
        }),
      );
    }),
  );
}
function table() {
  const mean = lead();
  $("heads").replaceChildren(
    el(
      "tr",
      {},
      el("th", { textContent: T("주차장", "Car park", "駐車場") }),
      ...ways.slice(0, 3).map((n) => el("th", { textContent: n() })),
    ),
  );
  $("bench").replaceChildren(
    ...garages.slice(TESTS).map((a, n) => {
      const list = [0, 1, 2].map((k) => arrived(a.rows[rule * 3 + k])),
        best = Math.max(...list);
      return el(
        "tr",
        {
          className: n + TESTS === site ? "on" : "",
          onclick: () => open(n + TESTS),
        },
        el(
          "td",
          {},
          el("button", { type: "button", textContent: place(n + TESTS) }),
        ),
        ...list.map((v) =>
          el("td", {}, el(v === best ? "b" : "span", { textContent: v + "%" })),
        ),
      );
    }),
  );
  $("mean").replaceChildren(
    el(
      "tr",
      {},
      el("td", { textContent: T("평균", "Mean", "平均") }),
      ...mean.map((v) => el("td", { textContent: v })),
    ),
  );
  const controls = garages.slice(TESTS).flatMap((a) => a.controls),
    chance =
      100 - controls.reduce((sum, c) => sum + c.miss, 0) / controls.length;
  $("control").textContent = rule
    ? ""
    : T(
        `아무렇게나 놓은 배치 200개는 평균 ${num(chance, 1)}%입니다.`,
        `200 random placements average ${num(chance, 1)}%.`,
        `無作為に置いた200通りの平均は ${num(chance, 1)}% です。`,
      );
}

/* ---------- the plan ---------- */
const svg = (tag, attrs, ...inner) => {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  node.append(...inner);
  return node;
};
function route(path, kind) {
  const steps = path.slice(0, Math.min(path.length, shown)),
    shift = kind === "even" ? -4 : 0,
    [x, y] = [X(steps.at(-1)), Y(steps.at(-1))];
  const color = kind === "even" ? "var(--warm)" : "var(--blue)";
  return svg(
    "g",
    { transform: `translate(${shift} ${shift})`, "pointer-events": "none" },
    svg("polyline", {
      points: steps.map((i) => X(i) + "," + Y(i)).join(" "),
      fill: "none",
      stroke: color,
      "stroke-width": kind === "even" ? 3 : 4.5,
      "stroke-linejoin": "round",
      "stroke-linecap": "round",
      ...(kind === "even" && { "stroke-dasharray": "7 6" }),
    }),
    svg("circle", { cx: x, cy: y, r: 6, fill: color }),
  );
}
function plan() {
  const { graph, pillars, arrow } = g(),
    parts = [];
  graph.forEach((near, i) =>
    near.forEach((j) => {
      if (i < j)
        parts.push(
          svg("path", {
            d: `M${X(i)} ${Y(i)}L${X(j)} ${Y(j)}`,
            stroke: "var(--room)",
            "stroke-width": 36,
            "stroke-linecap": "round",
          }),
        );
    }),
  );
  for (const i of pillars)
    parts.push(
      svg("rect", {
        x: X(i) + 13,
        y: Y(i) - 25,
        width: 11,
        height: 11,
        rx: 1.5,
        fill: "var(--wall-a)",
      }),
    );
  // The placement in use against the even one, or my change against its origin.
  const other = way === 3 ? from : 0;
  if (way !== other) parts.push(route(runs[other].runs[trial][0], "even"));
  parts.push(route(run().runs[trial][0], "now"));
  for (let i = 0; i < 30; i++) {
    const sign = signs().includes(i),
      up = taken === i;
    const what = sign
      ? T("안내판", "sign", "案内板")
      : i === EXIT
        ? T("출구", "exit", "出口")
        : i === START
          ? T("출발점", "start", "出発点")
          : T("빈 자리", "free spot", "空き");
    const node = svg("g", {
      class: sign ? "sign" : "",
      role: "button",
      tabindex: 0,
      "data-node": i,
      "aria-label": `${i} ${what}`,
      transform: `translate(${X(i)} ${Y(i)})`,
    });
    node.append(
      svg("circle", { class: "halo", r: 19, fill: "transparent" }),
      svg("circle", {
        r: sign ? 14 : 2.4,
        fill: sign
          ? hidden(i)
            ? "var(--mut)"
            : "var(--green)"
          : "var(--wall-a)",
        stroke: up ? "var(--warm)" : "var(--card)",
        "stroke-width": sign ? (up ? 4 : 2.5) : 0,
      }),
    );
    if (sign)
      node.append(
        svg("path", {
          d: hidden(i) ? "M-5 -5L5 5M5 -5L-5 5" : "M0 7V-7M-5 -2L0 -7L5 -2",
          transform: hidden(i) ? "" : `rotate(${turns[arrow[i] - i]})`,
          fill: "none",
          stroke: "var(--card)",
          "stroke-width": 2.4,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        }),
      );
    parts.push(node);
  }
  for (const [i, text] of [
    [START, T("출발", "Start", "出発")],
    [EXIT, T("출구", "Exit", "出口")],
  ]) {
    const wide = text.length * 12 + (/^[A-Z]/.test(text) ? -14 : 12),
      y = i === EXIT ? 27 : -27;
    parts.push(
      svg(
        "g",
        {
          transform: `translate(${X(i)} ${Y(i)})`,
          "pointer-events": "none",
        },
        svg("circle", {
          r: 6,
          fill: i === EXIT ? "var(--blue)" : "var(--card)",
          stroke: i === EXIT ? "var(--card)" : "var(--blue)",
          "stroke-width": 3,
        }),
        svg("rect", {
          x: -wide / 2,
          y: y - 11,
          width: wide,
          height: 22,
          rx: 6,
          fill: "var(--blue)",
        }),
      ),
    );
    parts
      .at(-1)
      .append(
        svg(
          "text",
          { y: y + 4.5, "font-size": 13, fill: "var(--on-blue)" },
          text,
        ),
      );
  }
  parts.push(
    svg("path", {
      d: "M0 -10L7 7L0 3L-7 7Z",
      transform: `translate(${X(me)} ${Y(me)})`,
      fill: "var(--ink)",
      stroke: "var(--card)",
      "stroke-width": 1.8,
      "stroke-linejoin": "round",
      "pointer-events": "none",
    }),
  );
  const had = document.activeElement?.dataset?.node;
  $("map").replaceChildren(...parts);
  if (had) $("map").querySelector(`[data-node="${had}"]`)?.focus();
}
const nodeAt = (e) => {
  const found = document
    .elementFromPoint(e.clientX, e.clientY)
    ?.closest("[data-node]");
  return found ? +found.dataset.node : null;
};
function put(i) {
  if (i === EXIT || signs().includes(i)) {
    taken = null;
    return draw();
  }
  halt();
  if (way !== 3) from = way;
  mine = signs().map((s) => (s === taken ? i : s));
  taken = null;
  // The same signs as before are not a change.
  if (mine.join() === g().layouts[from].join()) {
    mine = null;
    way = from;
  } else way = 3;
  solve();
  draw();
}
function press(i) {
  if (i == null) return;
  if (taken != null && !signs().includes(i)) return put(i);
  if (signs().includes(i)) taken = taken === i ? null : i;
  else {
    halt();
    me = i;
    walked = 0;
  }
  draw();
}
let pressed = null;
$("map").onpointerdown = (e) => {
  pressed = nodeAt(e);
  // A drawing that changes under the finger would lose the release.
  if (pressed != null) e.preventDefault();
};
addEventListener("pointerup", (e) => {
  if (pressed == null) return;
  const from = pressed,
    to = nodeAt(e);
  pressed = null;
  if (to === from) return press(to);
  if (to == null || !signs().includes(from)) return;
  taken = from;
  put(to);
});
addEventListener("pointercancel", () => (pressed = null));
$("map").onkeydown = (e) => {
  const i = e.target.dataset?.node;
  if (i == null) return;
  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -6, ArrowDown: 6 }[
    e.key
  ];
  if (step) {
    const next = +i + step;
    if (
      next >= 0 &&
      next < 30 &&
      !(Math.abs(step) === 1 && ((next / 6) | 0) !== ((i / 6) | 0))
    )
      $("map").querySelector(`[data-node="${next}"]`).focus();
  } else if (e.key === "Enter" || e.key === " ") press(+i);
  else if (e.key === "Escape") {
    taken = null;
    draw();
  } else return;
  e.preventDefault();
};
$("reset").onclick = () => {
  halt();
  way = from;
  mine = taken = null;
  solve();
  draw();
};

/* ---------- visitors ---------- */
function visitors() {
  $("trial").textContent = T(
    `방문자 ${trial + 1} / 100`,
    `Visitor ${trial + 1} of 100`,
    `来客 ${trial + 1} / 100`,
  );
  const line = (k, kind) => {
    const [path, , extra] = runs[k].runs[trial],
      far = (path.length - 1) * 8 + " m";
    return el(
      "span",
      {},
      el("i", { className: kind }),
      ways[k]() +
        ": " +
        (extra == null
          ? T(
              `${far} 걷고도 못 찾음`,
              `lost after ${far}`,
              `${far} 歩いても着かない`,
            )
          : T(`${far} 걸어 도착`, `arrives after ${far}`, `${far} 歩いて到着`)),
    );
  };
  const other = way === 3 ? from : 0;
  $("trips").replaceChildren(
    line(way, "now"),
    way === other ? "" : line(other, "even"),
    el(
      "span",
      {},
      el("i", { className: "pillar" }),
      T(
        "기둥 옆에서는 앞쪽 안내판이 안 보임",
        "Beside a pillar the sign ahead is hidden",
        "柱の横からは先の案内板が見えない",
      ),
    ),
  );
  const { miss } = run();
  $("lost").disabled = !miss;
  $("lost").textContent = miss
    ? T(
        `길 잃은 ${miss}명 보기`,
        `See ${miss} who get lost`,
        `迷った${miss}人を見る`,
      )
    : T("모두 찾았습니다", "Everyone finds it", "全員が到着");
  $("other").hidden = way !== 3;
  $("other").textContent = T(
    "길이 달라진 사람",
    "Whose way changed",
    "経路が変わった人",
  );
  $("follow").replaceChildren(
    icon(timer ? "pause" : "play"),
    timer ? T("멈춤", "Pause", "停止") : T("따라가기", "Follow", "たどる"),
  );
  $("reset").disabled = !mine;
}
const visit = (i) => {
  halt();
  trial = (i + 100) % 100;
  draw();
};
$("prev").onclick = () => visit(trial - 1);
$("next").onclick = () => visit(trial + 1);
const seek = (test) => {
  for (let k = 1; k <= 100; k++) {
    const i = (trial + k) % 100;
    if (test(i)) return visit(i);
  }
};
$("lost").onclick = () => seek((i) => run().runs[i][2] == null);
$("other").onclick = () =>
  seek((i) => run().runs[i][0].join() !== runs[from].runs[i][0].join());
$("follow").onclick = () => {
  if (timer) {
    halt();
    return draw();
  }
  const path = run().runs[trial][0];
  shown = 1;
  const step = () => {
    me = path[Math.min(shown, path.length) - 1];
    if (shown > path.length) halt();
    draw();
    shown++;
  };
  timer = setInterval(step, 420);
  step();
};

/* ---------- on foot ---------- */
const ahead = [
  [-1, "left", () => T("서쪽으로", "West", "西へ")],
  [-6, "ahead", () => T("북쪽으로", "North", "北へ")],
  [6, "back", () => T("남쪽으로", "South", "南へ")],
  [1, "right", () => T("동쪽으로", "East", "東へ")],
];
function walk() {
  const open = (d) => g().graph[me].includes(me + d);
  const near = signs().includes(me) && !hidden(me) ? me : null,
    sign = near ?? signs().find((i) => !hidden(i) && g().view[i].includes(me));
  const glyph = { 0: "↑", 90: "→", 180: "↓", 270: "←" };
  const text =
    me === EXIT
      ? "EXIT"
      : sign == null
        ? null
        : "EXIT " + glyph[turns[g().arrow[me] - me]];
  const side = (i) => `<g transform="${i ? "translate(420) scale(-1 1)" : ""}">
    ${open(i ? 1 : -1) ? '<path fill="#1c2a38" d="M0 0L166 56V99L0 156Z"/>' : '<path fill="#4a6076" d="M0 0L166 56V99L0 156Z"/>'}
    <path fill="#8699aa" d="M80 27L116 40V117L80 129Z"/><path fill="#ffb450" d="M80 70L116 71V88L80 91Z"/>
    <path fill="#33475b" d="M116 40L131 43V112L116 117Z"/><path stroke="#edf3ff" stroke-width="2" d="M133 156L195 100"/></g>`;
  $("eye").innerHTML =
    `<svg viewBox="0 0 420 156" role="img" aria-label="${T("북쪽을 본 모습", "The view to the north", "北を向いた様子")}">
    <rect width="420" height="156" rx="10" fill="#0b1622"/>
    <clipPath id="frame"><rect width="420" height="156" rx="10"/></clipPath>
    <g clip-path="url(#frame)"><path fill="#53667a" d="M0 156V95H420V156Z"/><path fill="#304152" d="M0 0H420L255 59H165Z"/>
    <path stroke="#e6f0fa" stroke-width="4" d="M46 8H374M112 33H308M160 52H260"/>
    ${open(-6) ? '<rect x="165" y="56" width="90" height="43" fill="#16222e"/>' : '<rect x="152" y="54" width="116" height="47" fill="#62768b"/>'}
    ${side(0)}${side(1)}
    <path stroke="#ffce6c" stroke-width="2" stroke-dasharray="7 5" d="M210 103V156"/>
    ${text ? `<rect x="144" y="${near == null && me !== EXIT ? 44 : 30}" width="132" height="${near == null && me !== EXIT ? 34 : 44}" rx="4" fill="#006249" stroke="#ebfff9" stroke-width="1.5"/><text x="210" y="${near == null && me !== EXIT ? 68 : 61}" text-anchor="middle" fill="#fff" font-size="${near == null && me !== EXIT ? 20 : 25}" font-weight="700" font-family="system-ui,sans-serif">${text}</text>` : ""}
    </g></svg>`;
  $("seen").textContent =
    me === EXIT
      ? T(
          `출구에 도착했습니다. ${walked * 8} m 걸었습니다.`,
          `You reached the exit after ${walked * 8} m.`,
          `出口に着きました。${walked * 8} m 歩きました。`,
        )
      : text
        ? T(
            "안내판의 화살표가 다음 통로를 가리킵니다. 위가 북쪽입니다.",
            "The arrow shows the next aisle. North is up.",
            "案内板の矢印が次の通路を示します。上が北です。",
          )
        : T(
            "여기서는 안내판이 보이지 않습니다.",
            "No sign can be seen from here.",
            "ここからは案内板が見えません。",
          );
  const focus = document.activeElement?.dataset?.step;
  $("move").replaceChildren(
    ...ahead.map(([d, name, label]) => {
      const b = el(
        "button",
        {
          type: "button",
          disabled: !open(d),
          "aria-label": label(),
          onclick: () => {
            halt();
            me += d;
            walked++;
            draw();
          },
        },
        glyph[turns[d]],
      );
      b.dataset.step = d;
      return b;
    }),
    el("button", {
      type: "button",
      style: "width: auto; padding: 0 12px",
      textContent: T("출발점으로", "Back to the start", "出発点へ"),
      onclick: () => {
        halt();
        me = START;
        walked = 0;
        draw();
      },
    }),
  );
  if (focus) {
    const all = [...$("move").querySelectorAll("[data-step]")];
    (
      all.find((b) => b.dataset.step === focus && !b.disabled) ??
      all.find((b) => !b.disabled)
    )?.focus();
  }
}
$("blind").onclick = () => {
  blind = !blind;
  halt();
  if (blind) {
    me = START;
    walked = 0;
  }
  draw();
};

function draw() {
  results();
  table();
  plan();
  visitors();
  walk();
  $("site").value = site;
  $("rule").value = rule;
  $("map").toggleAttribute("hidden", blind);
  $("cover").hidden = !blind;
  $("visits").hidden = $("reset").hidden = blind;
  $("blind").setAttribute("aria-pressed", String(blind));
  $("blind").textContent = blind
    ? T("지도 보기", "Show the map", "地図を表示")
    : T("지도 숨기고 찾아보기", "Hide the map and try", "地図を隠して探す");
  $("hint").textContent = blind
    ? ""
    : taken != null
      ? T(
          "안내판을 옮길 곳을 누르세요.",
          "Press the place for the sign.",
          "案内板を置く所を押してください。",
        )
      : T(
          "안내판을 끌어 옮기세요. 빈 곳을 누르면 거기 서 봅니다.",
          "Drag a sign. Press a free spot to stand there.",
          "案内板をドラッグして動かせます。空いた所を押すとそこに立ちます。",
        );
}
function words() {
  $("site").replaceChildren(
    el(
      "optgroup",
      { label: T("검증용", "For testing", "検証用") },
      ...garages
        .slice(TESTS)
        .map((_, i) => new Option(place(i + TESTS), i + TESTS)),
    ),
    el(
      "optgroup",
      { label: T("만들 때 쓴 것", "Used in the design", "作成に使用") },
      ...garages.slice(0, TESTS).map((_, i) => new Option(place(i), i)),
    ),
  );
  $("rule").replaceChildren(...rules.map((n, i) => new Option(n(), i)));
  draw();
}
$("site").onchange = () => open(+$("site").value);
$("rule").onchange = () => {
  halt();
  rule = +$("rule").value;
  solve();
  draw();
};
$("save").onclick = () => {
  const { runs: routes, ...sums } = run();
  download(`signs-${place(site)}.json`, {
    schema: "wayfinding-grid/1",
    synthetic: true,
    garage: site + 1,
    rule: ["default", "one sign hidden", "least used first"][rule],
    placement: ["evenly", "largest forks", "solver", "mine"][way],
    original: g().layouts[way === 3 ? from : way],
    signs: signs().map((node) => ({
      node,
      to: g().arrow[node],
      direction: { 0: "N", 90: "E", 180: "S", 270: "W" }[
        turns[g().arrow[node] - node]
      ],
      text: "EXIT",
    })),
    results: sums,
    routes: routes.map(([path, wrong, extra]) => ({ path, wrong, extra })),
  });
};

try {
  garages = await (await fetch("./garages.json")).json();
  solve();
  words();
  onLang(words);
} catch (e) {
  $("notice").hidden = false;
  $("notice").textContent = T(
    "실험 자료를 불러오지 못했습니다. 새로 고쳐 주세요.",
    "The data could not be loaded. Please reload.",
    "データを読み込めませんでした。再読み込みしてください。",
  );
  console.error(e);
}
reveal();
