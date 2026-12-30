import { doorValue, roomValue } from "./attributes.js";
import { network } from "./building-core.js";
import { T, onLang } from "./lang.js";
import {
  doorIssue,
  accessibleRoute,
  defaultDesk,
  explain,
  itinerary,
  repairs,
  roomAt,
  roomPoint,
  survey,
  transferKey,
} from "./mobility.js";
import { keep, kept, openFile, openIfc, openSample } from "./model-file.js";
import {
  $,
  address,
  download,
  el,
  icon,
  keepHeight,
  link,
  refill,
  reveal,
  whereKept,
} from "./shell.js";
import { stage } from "./stage.js";
import {
  barrierText,
  doorOf,
  doorPlace,
  doorTitle,
  floorName,
  metres,
  noWay,
  roomName,
  roomOf,
  roomTitle,
  unmeasured,
  walksOn,
} from "./wording.js";

const samples = {
  office: {
    name: () =>
      T(
        "예시: 3층 사무실",
        "Sample office, 3 floors",
        "サンプル：3階建てオフィス",
      ),
    read: openSample,
    width: 0.9,
  },
  levels: {
    name: () =>
      T(
        "예시: 계단과 승강기",
        "Sample: stairs and lifts",
        "サンプル：階段とエレベーター",
      ),
    read: () => openIfc("./example.ifc"),
    width: 0,
  },
  doors: {
    name: () =>
      T(
        "예시: 문 폭 기록 3종",
        "Sample: three door records",
        "サンプル：扉幅の記録3種",
      ),
    read: () => openIfc("./doors.ifc"),
    width: 0.9,
    assume: true,
  },
};
const tabs = {
  rooms: () => T("방", "Rooms", "部屋"),
  doors: () => T("문", "Doors", "扉"),
  points: () => T("두 지점", "Two points", "2地点"),
};
const flags = ["useOverall", "fillMissing", "restrictUnknown"];
const choices = ["width", "door", "sill", "slope", "turn"];

let g,
  parts,
  source = "office",
  tab = "rooms",
  doorEdits = {},
  spaceEdits = {},
  // rooms and doors
  begin, // room index the survey starts from
  rows = [],
  chosen = null, // { room } or { door } opened in a list
  found, // explain() for the chosen room
  // two points
  first,
  last,
  result,
  joining = null,
  progress = 0,
  running = null,
  inTab = true, // an opened plan is still there after a reload
  loading = false;

const view = stage($("stage"), { onPick: pick, describe });
const spaces = () => (g.meta?.spaces ?? []).filter((r) => r.f != null);
const portals = () => g.meta?.doors ?? [];
const number = (n, digits = 2) => +n.toFixed(digits);

function rules() {
  return {
    doorEdits,
    spaceEdits,
    doorCount: portals().length,
    ...Object.fromEntries(flags.map((key) => [key, $(key).checked])),
    ...Object.fromEntries(choices.map((key) => [key, +$(key).value])),
    outage: $("outage").checked,
    staff: $("staff").checked,
    // Doors that a drawn plan records as closed.
    closed: portals()
      .filter((d) => d.closed)
      .map((d) => d.index),
  };
}

function describe() {
  if (!g) return "";
  if (tab === "points" && result)
    return (
      T("두 지점 경로 ", "Route between two points, ", "2地点の経路 ") +
      metres(result.walk)
    );
  return $("total").textContent + " " + $("totalNote").textContent;
}

/* ---------- the address ---------- */
const settings = [...choices, "grid", "policy"];
const switches = [...flags, "outage", "staff"];
const usual = (id) =>
  id === "width"
    ? String(samples[source]?.width)
    : flags.includes(id)
      ? !!samples[source]?.assume && id !== "restrictUnknown"
      : switches.includes(id)
        ? false
        : (
            [...$(id).options].find((o) => o.defaultSelected) ??
            $(id).options[0]
          ).value;
const written = (edits) =>
  Object.entries(edits)
    .map(([index, value]) => index + "-" + value)
    .join("_") || null;
const read = (text, count) =>
  (text ?? "")
    .split("_")
    .map((pair) => pair.split("-"))
    .filter(([index, value]) => +index >= 1 && +index <= count && value);
/* What was set and measured on a sample. A file someone opened stays out of the
   address, and so do links between floors that were added by hand. */
function share() {
  const ends = [
    ["a", first, start(0)],
    ["b", last, start(1)],
  ];
  const values = {
    from: begin === entrance() ? null : roomOf(g, begin).name,
    ...Object.fromEntries(
      settings.map((id) => [
        id,
        $(id).value === usual(id) ? null : $(id).value,
      ]),
    ),
    ...Object.fromEntries(
      switches.map((id) => [
        id,
        $(id).checked === usual(id) ? null : +$(id).checked,
      ]),
    ),
    doors: written(doorEdits),
    rooms: written(spaceEdits),
    ...Object.fromEntries(
      ends.map(([key, node, own]) => [key, node === own ? null : node]),
    ),
  };
  const mine = source !== "own",
    changed = Object.values(values).some((v) => v != null);
  if (!mine) for (const key in values) values[key] = null;
  values.plan = mine && (changed || source !== "office") ? source : null;
  values.tab = mine && tab !== (begin ? "rooms" : "points") ? tab : null;
  address(values);
}
function recall(asked) {
  for (const id of settings)
    if ([...$(id).options].some((o) => o.value === asked.get(id)))
      $(id).value = asked.get(id);
  for (const id of switches)
    if (asked.has(id)) $(id).checked = asked.get(id) === "1";
  if (+$("grid").value !== g.step) reset(parts, source);
  for (const [index, value] of read(asked.get("doors"), portals().length))
    if (+value > 0 && +value <= 20) doorEdits[index] = +value;
  for (const [index, value] of read(asked.get("rooms"), g.meta.spaces.length))
    if (value === "true" || value === "false")
      spaceEdits[index] = value === "true";
  const from = spaces().find(
    (r) => r.name === asked.get("from") && roomPoint(g, r) != null,
  );
  if (from) begin = from.index;
  const node = (key, own) =>
    /^\d+$/.test(asked.get(key)) && g.nodes[asked.get(key)]
      ? +asked.get(key)
      : own;
  first = node("a", first);
  last = node("b", last);
  if (Object.hasOwn(tabs, asked.get("tab") ?? "")) tab = asked.get("tab");
  controls();
  showTab(tab);
  update();
}

/* ---------- everything that depends on the conditions ---------- */
function update() {
  pause();
  share();
  const p = rules();
  if (begin) rows = survey(g, { room: begin }, "all", p);
  result = accessibleRoute(g, first, last, $("policy").value, p);
  roomPanel();
  doorPanel();
  pointPanel();
  scene();
}

/* ---------- rooms ---------- */
const stateOf = (row) =>
  row.walk != null
    ? "open"
    : row.barriers.some((b) => b.type === "room")
      ? "staff"
      : unmeasured(row.barriers)
        ? "ask"
        : "shut";
function roomPanel() {
  const p = rules();
  $("rooms").querySelector(".field").hidden = !begin;
  if (!begin) {
    $("total").textContent = T(
      "이름 있는 공간이 없습니다",
      "No named rooms",
      "名前のある部屋がありません",
    );
    $("totalNote").textContent = T(
      "이 파일에는 공간(IfcSpace)이 없습니다. ‘두 지점’에서 도면을 눌러 경로를 확인하세요.",
      "This file has no spaces (IfcSpace). Use Two points and tap the plan to check a route.",
      "このファイルには空間（IfcSpace）がありません。「2地点」で図面を押して経路を確認してください。",
    );
    $("repairs").replaceChildren();
    $("roomRows").replaceChildren();
    $("csv").disabled = true;
    return;
  }
  $("csv").disabled = false;
  const counted = rows.filter(
    (r) => stateOf(r) !== "staff" && r.room !== begin,
  );
  const open = counted.filter((r) => r.walk != null).length;
  const staff = rows.filter((r) => stateOf(r) === "staff").length;
  $("total").textContent = T(
    `${counted.length}곳 중 ${open}곳에 갈 수 있음`,
    `${open} of ${counted.length} rooms reachable`,
    `${counted.length}か所中 ${open}か所へ行ける`,
  );
  $("total").classList.toggle("bad-text", open < counted.length);
  $("totalNote").textContent = [
    staff &&
      T(
        `직원 구역 ${staff}곳은 빼고 셌습니다.`,
        `${staff} staff-only rooms are not counted.`,
        `職員用の${staff}か所は数えていません。`,
      ),
    T(
      "두 방 안에서 걷는 거리는 제외했습니다.",
      "Distances leave out the walk inside the two rooms.",
      "距離に2つの部屋の中を歩く分は含みません。",
    ),
  ]
    .filter(Boolean)
    .join(" ");
  const list = repairs(rows);
  $("repairs").replaceChildren(
    ...(list.length
      ? [
          el("h2", {
            textContent: T(
              "먼저 확인할 곳",
              "What to look at first",
              "先に確認する所",
            ),
          }),
          el(
            "ol",
            { className: "rows" },
            ...list.map(({ issue, closes, lengthens, metres: extra }) =>
              el(
                "li",
                {},
                el(
                  "button",
                  {
                    type: "button",
                    className: "line",
                    onclick: () => issue.door && openDoor(issue.door),
                    disabled: !issue.door,
                    style: "opacity: 1",
                  },
                  el(
                    "span",
                    {},
                    issue.door
                      ? doorTitle(g, doorOf(g, issue.door))
                      : issue.type === "lift"
                        ? T("승강기", "The lift", "エレベーター")
                        : T(
                            "입력한 가정값",
                            "The values you assumed",
                            "入力した仮定値",
                          ),
                    el("small", {
                      textContent: advice(issue, p.width),
                    }),
                  ),
                  el("span", {
                    className: closes.length ? "bad-text" : "warm-text",
                    textContent: closes.length
                      ? T(
                          `${closes.length}곳 막힘`,
                          `${closes.length} closed off`,
                          `${closes.length}か所に影響`,
                        )
                      : T(
                          `${lengthens.length}곳 +${metres(extra)}`,
                          `${lengthens.length === 1 ? "1 room" : lengthens.length + " rooms"} +${metres(extra)}`,
                          `${lengthens.length}か所 +${metres(extra)}`,
                        ),
                  }),
                ),
              ),
            ),
          ),
        ]
      : []),
  );
  const held = chosen?.room;
  refill(
    $("roomRows"),
    ...g.levels.flatMap((_, f) => {
      const own = rows.filter((r) => roomOf(g, r.room).f === f);
      return own.length
        ? [
            el("li", {}, el("h3", { textContent: floorName(f) })),
            ...own.map((row) => roomRow(row, held === row.room, p)),
          ]
        : [];
    }),
  );
}
function advice(issue, width) {
  const need = metres(width, 2);
  return (
    {
      narrow: () =>
        T(
          `유효 폭 ${metres(issue.value, 2)} → ${need} 필요`,
          `${metres(issue.value, 2)} clear, ${need} needed`,
          `有効幅 ${metres(issue.value, 2)} → ${need} 必要`,
        ),
      unknown: () =>
        T(
          `폭 기록 없음 → ${need} 이상인지 재어 보세요`,
          `width not recorded, measure for ${need}`,
          `幅の記録なし → ${need} 以上か測ってください`,
        ),
      lift: () =>
        T("운행을 재개하면 통행 가능", "opens when it runs again", "動けば通れます"),
    }[issue.type]?.() ?? barrierText(g, issue, width)
  );
}
function roomRow(row, expanded, p) {
  const room = roomOf(g, row.room),
    state = stateOf(row);
  const extra = row.walk != null ? row.walk - row.onFoot : 0;
  const button = el(
    "button",
    {
      type: "button",
      className: "line",
      "aria-expanded": String(expanded),
      "data-room": row.room,
      onclick: () =>
        stay(`[data-room="${row.room}"]`, () =>
          openRoom(expanded ? null : row.room),
        ),
    },
    el("span", { textContent: roomTitle(room) }),
    el(
      "span",
      {},
      el("span", {
        className: { shut: "bad-text", ask: "warm-text" }[state] ?? "",
        textContent:
          row.room === begin
            ? T("출발", "start", "出発")
            : state === "open"
              ? metres(row.walk)
              : state === "staff"
                ? T("직원 구역", "staff only", "職員用")
                : state === "ask"
                  ? T("실측 필요", "measure first", "要計測")
                  : T("막힘", "blocked", "通れない"),
      }),
      extra > 0
        ? el("small", {
            className: "warm-text",
            textContent: T(
              `걸어서보다 +${metres(extra)}`,
              `+${metres(extra)} vs on foot`,
              `徒歩より +${metres(extra)}`,
            ),
          })
        : null,
    ),
  );
  if (!expanded) return el("li", {}, button);
  const reasons =
    row.walk == null ? row.barriers : (row.shortcut?.issues ?? []);
  const access = el("select", {
    onchange: () => {
      if (access.value) spaceEdits[room.index] = access.value === "true";
      else delete spaceEdits[room.index];
      update();
      focusRow();
    },
  });
  for (const [value, label] of [
    [
      "",
      T("도면 기록대로", "As recorded", "図面の記録どおり") +
        " (" +
        (room.public == null
          ? T("기록 없음", "none", "記録なし")
          : room.public
            ? T("개방", "open", "開放")
            : T("직원용", "staff", "職員用")) +
        ")",
    ],
    ["true", T("열어 두기", "Treat as open", "開放とみなす")],
    ["false", T("막아 두기", "Treat as closed", "閉鎖とみなす")],
  ])
    access.add(new Option(label, value));
  access.value = String(spaceEdits[room.index] ?? "");
  return el(
    "li",
    {},
    button,
    el(
      "div",
      { className: "more" },
      ...(row.room === begin
        ? []
        : row.walk == null && !reasons.length
          ? [el("p", { textContent: noWay() })]
          : reasons.map((b) =>
              el("p", { textContent: barrierText(g, b, p.width) }),
            )),
      el(
        "div",
        { className: "row" },
        el(
          "label",
          {},
          el("span", {
            className: "note",
            textContent: T("출입 조건", "Access", "出入り"),
          }),
          access,
        ),
      ),
      room.area
        ? el("small", {
            textContent:
              T("순면적 ", "Net area ", "正味面積 ") +
              measure(room.area, " m²"),
          })
        : null,
    ),
  );
}
const measure = (m, unit) =>
  m
    ? (m.factor === 1 ? "" : m.raw + " × " + m.factor + " → ") +
      number(m.value, 4) +
      unit
    : T("기록 없음", "not recorded", "記録なし");
function focusRow() {
  const id = chosen?.room
    ? `[data-room="${chosen.room}"]`
    : `[data-door="${chosen?.door}"]`;
  document.querySelector(id)?.focus({ preventScroll: true });
}
/* Opening a row closes the one that was open. When that one is further up, the
   pressed row would slide away from the pointer. */
function stay(row, change) {
  const top = () => document.querySelector(row)?.getBoundingClientRect().top;
  const before = top();
  change();
  scrollBy(0, top() - before);
}
function openRoom(room) {
  chosen = room ? { room } : null;
  roomPanel();
  scene();
  if (room) focusRow();
}

/* ---------- doors ---------- */
const why = {
  "inside-solid": () =>
    T(
      "문 중심이 벽·기둥 안",
      "its centre lies inside a wall or column",
      "扉の中心が壁・柱の中",
    ),
  occluded: () =>
    T(
      "벽·기둥에 가림",
      "a wall or column is in the way",
      "壁・柱にさえぎられている",
    ),
  overlap: () =>
    T(
      "공간이 겹치거나 경계에 닿음",
      "rooms overlap or touch there",
      "空間が重なる、または境界に接する",
    ),
  "missing-space": () =>
    T(
      "인접 공간 정보 부족",
      "no room recorded on one side",
      "隣の空間の記録が足りない",
    ),
  inconsistent: () =>
    T(
      "한쪽에 서로 다른 공간",
      "different rooms on one side",
      "片側に異なる空間がある",
    ),
  "same-space": () =>
    T("양쪽이 같은 공간", "the same room on both sides", "両側が同じ空間"),
  "no-geometry": () =>
    T("문 형상 없음", "the door has no shape", "扉の形状がない"),
  level: () =>
    T("층을 확인할 수 없음", "its floor is unclear", "階を特定できない"),
  orientation: () =>
    T("문 방향을 알 수 없음", "its direction is unclear", "扉の向きが不明"),
};
const origin = (source) =>
  ({
    manual: T("직접 입력", "entered by you", "手入力"),
    conflict: T("기록이 서로 다름", "records disagree", "記録が食い違う"),
    assumed: T("가정", "assumed", "仮定"),
    unknown: T("기록 없음", "not recorded", "記録なし"),
  })[source] ?? source;
function doorPanel() {
  const p = rules();
  const suspect = (d) => {
    const { value } = doorValue(d, p);
    return !d.mapped || value == null || (p.width && value < p.width);
  };
  const all = portals(),
    marked = all.filter(suspect);
  const filter = $("filter"),
    asked = filter.value;
  filter.replaceChildren(
    new Option(
      T(
        `좁거나 기록 없는 문 (${marked.length})`,
        `Narrow or not recorded (${marked.length})`,
        `狭い、または記録なし (${marked.length})`,
      ),
      "marked",
    ),
    new Option(
      T(
        `모든 문 (${all.length})`,
        `All doors (${all.length})`,
        `すべての扉 (${all.length})`,
      ),
      "all",
    ),
  );
  filter.value = asked || (marked.length ? "marked" : "all");
  let list = filter.value === "all" ? all : marked;
  const held = chosen?.door;
  if (held && !list.some((d) => d.index === held)) {
    list = all;
    filter.value = "all";
  }
  refill(
    $("doorRows"),
    ...(list.length
      ? list.map((d) => doorRow(d, held === d.index, p))
      : [
          el("li", {
            className: "note",
            style: "padding: 14px 8px",
            textContent: all.length
              ? T(
                  "조건에 걸리는 문이 없습니다.",
                  "No door stands out.",
                  "問題のある扉はありません。",
                )
              : T(
                  "이 파일에는 문이 없습니다.",
                  "This file has no doors.",
                  "このファイルには扉がありません。",
                ),
          }),
        ]),
  );
}
function doorRow(d, expanded, p) {
  const v = doorValue(d, p);
  const narrow = p.width && v.value != null && v.value < p.width;
  const state = !d.mapped
    ? d.f == null
      ? T("위치 미상", "place unknown", "位置不明")
      : T("경로와 떨어져 있음", "not on any walkway", "経路から離れている")
    : v.value == null
      ? T("기록 없음", "not recorded", "記録なし")
      : narrow
        ? T("좁음", "too narrow", "狭い")
        : v.source === "assumed" || v.source === "manual"
          ? origin(v.source)
          : "";
  const button = el(
    "button",
    {
      type: "button",
      className: "line",
      "aria-expanded": String(expanded),
      "data-door": d.index,
      onclick: () =>
        stay(`[data-door="${d.index}"]`, () =>
          openDoor(expanded ? null : d.index),
        ),
    },
    el(
      "span",
      {},
      doorTitle(g, d),
      el("small", { textContent: d.f == null ? "" : floorName(d.f) }),
    ),
    el(
      "span",
      {},
      v.value == null ? "—" : metres(number(v.value, 4), 2),
      el("small", {
        className: narrow ? "bad-text" : v.value == null ? "warm-text" : "",
        textContent: state,
      }),
    ),
  );
  if (!expanded) return el("li", {}, button);
  const input = el("input", {
    type: "number",
    min: 0.01,
    max: 20,
    step: "any",
    placeholder: "m",
    value: doorEdits[d.index] ?? "",
  });
  const apply = () => {
    if (!input.reportValidity()) return;
    if (input.value) doorEdits[d.index] = input.valueAsNumber;
    else delete doorEdits[d.index];
    update();
    focusRow();
  };
  input.onkeydown = (e) => e.key === "Enter" && apply();
  return el(
    "li",
    {},
    button,
    el(
      "div",
      { className: "more" },
      el("div", {
        textContent:
          T("유효 폭: ", "Clear width: ", "有効幅：") +
          (d.conflict
            ? origin("conflict")
            : d.clear
              ? d.clear.source + " " + measure(d.clear, " m")
              : origin("unknown")),
      }),
      el("div", {
        textContent:
          T("전체 폭: ", "Overall width: ", "全体幅：") +
          measure(d.overall, " m"),
      }),
      el("div", {
        textContent:
          T("양쪽 공간: ", "Rooms on both sides: ", "両側の空間：") +
          (d.adjacent
            ? d.adjacent.map((i) => roomTitle(roomOf(g, i))).join(" ↔ ") +
              T(" (추정)", " (inferred)", "（推定）")
            : T("알 수 없음", "unknown", "不明") + " · " + why[d.reason]()),
      }),
      el(
        "div",
        { className: "row" },
        el(
          "label",
          {},
          el("span", {
            className: "note",
            textContent: T("잰 폭 (m)", "Measured width (m)", "実測幅 (m)"),
          }),
          input,
        ),
        el("button", {
          type: "button",
          className: "primary",
          textContent: T("적용", "Apply", "適用"),
          onclick: apply,
        }),
        d.index in doorEdits
          ? el("button", {
              type: "button",
              textContent: T("되돌리기", "Undo", "元に戻す"),
              onclick: () => {
                delete doorEdits[d.index];
                update();
                focusRow();
              },
            })
          : null,
      ),
    ),
  );
}
function openDoor(door) {
  chosen = door ? { door } : null;
  if (tab !== "doors") return showTab("doors", true);
  doorPanel();
  scene(true);
  if (door) focusRow();
}
$("filter").onchange = () => {
  chosen = null;
  doorPanel();
  scene();
};

/* ---------- two points ---------- */
const kind = (k) => (k === "lift" ? "EV" : "ST");
const coord = (i) => {
  const [x, z] = g.nodes[i].p;
  return [number(x - g.x0, 3), number(z - g.z0, 3)];
};
function pointPanel() {
  const p = rules();
  $("info").textContent = joining
    ? T(
        `${floorName(g.nodes[joining.node].f)}에서 시작했습니다. 다른 층을 열고 이을 곳을 누르세요.`,
        `Started on ${floorName(g.nodes[joining.node].f)}. Open another floor and tap where it arrives.`,
        `${floorName(g.nodes[joining.node].f)}から始めました。別の階を開き、つなぐ場所を押してください。`,
      )
    : T(
        "도면을 눌러 출발점과 도착점을 바꾸거나 층을 이을 수 있습니다.",
        "Tap the plan to move the start or the goal, or to link floors.",
        "図面を押すと、出発点と到着点の変更や階の接続ができます。",
      );
  const rides = result?.steps.filter((e) => e.kind !== "walk").length;
  $("numbers").replaceChildren(
    ...[
      [T("걷는 거리", "Walking", "歩く距離"), result && metres(result.walk)],
      [T("층간 이동", "Floor changes", "階の移動"), result && String(rides)],
      [
        T("비교 비용", "Route cost", "比較コスト"),
        result && String(number(result.cost, 1)),
      ],
    ].map(([k, v]) =>
      el(
        "div",
        {},
        el("dt", { textContent: k }),
        el("dd", { textContent: v || "—" }),
      ),
    ),
  );
  for (const id of ["play", "move", "desk", "transfer", "save"])
    $(id).disabled = !result;
  progress = 0;
  $("move").value = 0;
  if (result) {
    $("desk").max = result.steps.length;
    $("desk").value = defaultDesk(result);
  }
  deskInfo();
  $("position").textContent = floorName(g.nodes[first].f);
  $("signs").replaceChildren(
    ...(result?.signs ?? []).map((s, i) =>
      el("button", {
        type: "button",
        textContent:
          `${i + 1} · ${floorName(g.nodes[s.node].f)} ` +
          (roomAt(g, s.node)
            ? roomTitle(roomOf(g, roomAt(g, s.node))) + " "
            : "") +
          s.arrow +
          (s.target === g.nodes[s.node].f ? "" : " → " + floorName(s.target)),
        onclick: () => {
          pause();
          seek(s.i / (result.path.length - 1));
        },
      }),
    ),
  );
  $("count").textContent = T(
    `층을 잇는 곳 ${g.links.length}개`,
    `${g.links.length} links between floors`,
    `階をつなぐ所 ${g.links.length}か所`,
  );
  refill(
    $("links"),
    ...g.links.map((l) =>
      el(
        "li",
        {},
        el(
          "div",
          { className: "line" },
          el("span", {
            textContent:
              (l.kind === "lift"
                ? T("승강기", "Lift", "エレベーター")
                : T("계단", "Stairs", "階段")) +
              " " +
              floorName(g.nodes[l.a].f) +
              " ↔ " +
              floorName(g.nodes[l.b].f) +
              " · x " +
              coord(l.a).join(", z "),
          }),
          el("button", {
            type: "button",
            "data-link": kind(l.kind),
            textContent: T("지우기", "Remove", "削除"),
            onclick: () => {
              g.links.splice(g.links.indexOf(l), 1);
              for (const [a, b] of [
                [l.a, l.b],
                [l.b, l.a],
              ])
                g.adj[a] = g.adj[a].filter(
                  (e) => e.to !== b || e.kind !== l.kind,
                );
              update();
            },
          }),
        ),
      ),
    ),
  );
  if (!result && tab === "points") {
    const { barriers } = explain(g, first, last, $("policy").value, p);
    $("now").textContent = barriers.length
      ? barriers.map((b) => barrierText(g, b, p.width)).join(" ")
      : noWay();
  }
}
function deskInfo() {
  if (!result) {
    $("deskInfo").textContent = "—";
    return;
  }
  const index = +$("desk").value;
  const before =
    result.steps.slice(0, index).filter((e) => e.kind === "walk").length *
    g.step;
  $("deskInfo").textContent =
    floorName(g.nodes[result.path[index]].f) +
    T(
      ` · 앞 ${metres(before)} · 뒤 ${metres(result.walk - before)}`,
      ` · ${metres(before)} before, ${metres(result.walk - before)} after`,
      `・手前 ${metres(before)}・先 ${metres(result.walk - before)}`,
    );
}
$("desk").oninput = () => {
  pause();
  deskInfo();
  seek(+$("desk").value / result.steps.length);
};
$("transfer").onclick = () => {
  if (!result || loading) return;
  try {
    const trip = itinerary(
      g,
      result,
      +$("desk").value,
      rules(),
      source !== "own",
    );
    sessionStorage.setItem(transferKey, JSON.stringify(trip));
    location.assign(link("arrival.html") + "#ifc");
  } catch (e) {
    complain(e.message);
  }
};
function cursor() {
  const v = progress * (result.path.length - 1),
    i = Math.floor(v);
  return [result.path[i], result.path[i + 1] ?? result.path[i], v - i];
}
function seek(v) {
  progress = v;
  $("move").value = Math.round(v * 1000);
  const [a, b, t] = cursor();
  const f = g.nodes[t < 0.5 ? a : b].f;
  if (view.floor() != null && view.floor() !== f) view.show(f);
  const p = g.nodes[a].p.map((n, i) => n + (g.nodes[b].p[i] - n) * t);
  $("position").textContent = floorName(f) + " · " + Math.round(v * 100) + "%";
  view.set({
    movers: [
      {
        p,
        f: g.nodes[a].f + (g.nodes[b].f - g.nodes[a].f) * t,
        color: view.colors().warm,
        r: 8,
      },
    ],
  });
}
function face() {
  $("play").replaceChildren(icon(running ? "pause" : "play"));
  $("play").setAttribute(
    "aria-label",
    running
      ? T("멈춤", "Pause", "停止")
      : T("경로 재생", "Play the route", "経路を再生"),
  );
}
function pause() {
  cancelAnimationFrame(running);
  running = null;
  face();
}
$("play").onclick = () => {
  if (running) return pause();
  const offset = progress === 1 ? 0 : progress,
    begun = performance.now();
  const step = (now) => {
    const n = Math.min(1, offset + (now - begun) / 12000);
    seek(n);
    if (n < 1) running = requestAnimationFrame(step);
    else pause();
  };
  running = requestAnimationFrame(step);
  face();
};
$("move").oninput = () => {
  pause();
  seek(+$("move").value / 1000);
};

/* ---------- drawing ---------- */
function scene(look) {
  const p = rules(),
    c = view.colors();
  const doors = new Map();
  for (const d of portals()) {
    const issue = doorIssue(d, p)?.type;
    if (issue) doors.set(d.index, /^ste/.test(issue) ? "narrow" : issue);
  }
  const rooms = new Map();
  let routes = [],
    pins = [],
    marks = [],
    now = "";
  if (tab === "points") {
    routes = result ? [{ steps: result.steps }] : [];
    pins = [
      {
        node: first,
        hollow: true,
        label: T("출발", "Start", "出発"),
        mark: result && "1",
      },
      { node: last, label: T("도착", "Goal", "到着") },
    ];
    // The numbers of the list of signs; the first one is the start.
    marks = (result?.signs ?? [])
      .map((s, i) => ({ node: s.node, text: String(i + 1) }))
      .slice(1);
    now = result
      ? metres(result.walk) +
        " · " +
        floorName(g.nodes[first].f) +
        " → " +
        floorName(g.nodes[last].f)
      : $("now").textContent;
  } else if (begin) {
    if (tab === "rooms")
      for (const row of rows)
        if (["shut", "ask"].includes(stateOf(row)))
          rooms.set(row.room, { line: stateOf(row) === "ask" ? c.warm : c.bad });
    const start = {
      node: roomPoint(g, roomOf(g, begin)),
      hollow: true,
      label: T("출발", "Start", "出発"),
    };
    pins = [start];
    if (chosen?.room && chosen.room !== begin) {
      found = explain(g, { room: begin }, { room: chosen.room }, "all", p);
      const stop = unmeasured(found.barriers) ? c.warm : c.bad;
      const way = found.result ?? found.relaxed;
      if (way) {
        if (view.floor() != null && !walksOn(g, way, view.floor()))
          view.show(null);
        start.node = way.path[0];
        routes = [
          {
            steps: way.steps,
            faint: !found.result,
            color: found.result ? null : stop,
          },
        ];
        pins.push({
          node: way.path.at(-1),
          label: roomTitle(roomOf(g, chosen.room)),
        });
      }
      rooms.set(chosen.room, { line: found.result ? c.blue : stop });
      now = roomTitle(roomOf(g, chosen.room)) + " · ";
      now += found.result
        ? [
            metres(found.result.walk),
            ...(found.shortcut?.issues ?? []).map((b) =>
              barrierText(g, b, p.width),
            ),
          ].join(" · ")
        : found.barriers.length
          ? found.barriers.map((b) => barrierText(g, b, p.width)).join(" ")
          : noWay();
    }
  }
  if (tab === "doors" && chosen?.door) {
    const d = doorOf(g, chosen.door);
    if (d.adjacent) for (const r of d.adjacent) rooms.set(r, { line: c.blue });
    now = doorTitle(g, d);
    if (d.f != null && look)
      view.focus(d.f, [
        d.center,
        ...[-6, 6].flatMap((n) => [
          [d.center[0] + n, d.center[1]],
          [d.center[0], d.center[1] + n],
        ]),
      ]);
    if (d.f != null && !doors.has(d.index)) doors.set(d.index, "used");
  }
  // On a phone the count in the list is below the screen, so it is here as well.
  $("now").replaceChildren(
    ...(now
      ? [now]
      : tab === "doors"
        ? [
            T(
              "목록이나 도면에서 문을 고르세요.",
              "Choose a door in the list or on the plan.",
              "一覧か図面で扉を選んでください。",
            ),
          ]
        : [
            begin ? el("b", { textContent: $("total").textContent }) : "",
            T(
              "방을 고르면 길이 보입니다.",
              "Choose a room to see the way.",
              "部屋を選ぶと経路が見えます。",
            ),
          ]),
  );
  view.set({
    routes,
    pins,
    marks,
    rooms,
    doors,
    outage: p.outage,
    movers: [],
    names: tab === "doors" ? "short" : true,
    tags: tab === "doors",
    dots: tab === "points",
  });
  legend(doors, rooms);
}
function legend(doors) {
  const states = [...doors.values()];
  const items = [
    tab === "rooms" &&
      rows.some((r) => stateOf(r) === "shut") && [
        "color-mix(in srgb, var(--bad) 25%, var(--room))",
        "",
        T("못 가는 방", "Room out of reach", "行けない部屋"),
      ],
    tab === "rooms" &&
      rows.some((r) => stateOf(r) === "ask") && [
        "color-mix(in srgb, var(--warm) 25%, var(--room))",
        "",
        T("문 폭을 확인할 방", "Room to measure for", "計測が必要な部屋"),
      ],
    states.includes("narrow") && [
      "var(--bad)",
      "dot",
      T("× 좁은 문", "× Too narrow", "× 狭い扉"),
    ],
    states.includes("unknown") && [
      "var(--warm)",
      "dot",
      T("? 폭 기록 없음", "? Width not recorded", "? 幅の記録なし"),
    ],
    tab === "points" && [
      "var(--green)",
      "dot",
      T("안내판 후보", "Possible sign", "案内板の候補"),
    ],
    spaces().some((s) => s.public === false) && [
      "repeating-linear-gradient(135deg, var(--edge) 0 2px, var(--staff) 2px 5px)",
      "",
      T("직원 구역", "Staff only", "職員用"),
    ],
    spaces().some((s) => s.public == null) &&
      spaces().some((s) => s.public != null) && [
        "var(--unsure)",
        "",
        T("개방 여부 기록 없음", "Access not recorded", "開放の記録なし"),
      ],
  ].filter(Boolean);
  $("legend").replaceChildren(
    ...items.map(([paint, shape, text]) => {
      const mark = el("i", { className: shape });
      mark.style.background = paint;
      return el("span", {}, mark, text);
    }),
  );
}

/* ---------- tapping the drawing ---------- */
function pick(hit) {
  if (tab === "points") return pickPoint(hit);
  if (hit.door) return openDoor(hit.door.index);
  if (!hit.room) return;
  if (tab !== "rooms") showTab("rooms", true);
  openRoom(hit.room.index);
  document
    .querySelector(`[data-room="${hit.room.index}"]`)
    ?.scrollIntoView({ block: "nearest" });
}
function pickPoint(hit) {
  if (hit.node == null)
    return view.say(hit, floorName(hit.f), [
      T(
        "걸을 수 있는 곳을 눌러 주세요.",
        "Tap a place people can walk.",
        "歩ける場所を押してください。",
      ),
    ]);
  const place = floorName(hit.f) + " · x " + coord(hit.node).join(", z ");
  const join = (type) => () => {
    joining = { node: hit.node, type };
    pointPanel();
    $("now").textContent = $("info").textContent;
  };
  if (joining) {
    return view.say(
      hit,
      place,
      [],
      [
        [
          T("여기와 잇기", "Link to here", "ここにつなぐ"),
          () => {
            try {
              g.connect(joining.node, hit.node, joining.type);
              joining = null;
              update();
            } catch (e) {
              joining = null;
              update();
              $("now").textContent = e.message;
            }
          },
          "primary",
        ],
        [
          T("그만두기", "Cancel", "やめる"),
          () => {
            joining = null;
            update();
          },
        ],
      ],
    );
  }
  const move = (which) => () => {
    if (hit.node === (which === "first" ? last : first)) return;
    if (which === "first") first = hit.node;
    else last = hit.node;
    update();
  };
  view.say(
    hit,
    place,
    [],
    [
      [T("출발점으로", "Start here", "出発点にする"), move("first")],
      [T("도착점으로", "Go here", "到着点にする"), move("last"), "primary"],
      ...(g.levels.length > 1
        ? [
            [T("계단 잇기", "Link stairs", "階段をつなぐ"), join("stairs")],
            [
              T("승강기 잇기", "Link a lift", "エレベーターをつなぐ"),
              join("lift"),
            ],
          ]
        : []),
    ],
  );
}

/* ---------- tabs, files ---------- */
function showTab(name, keepChoice) {
  tab = name;
  if (!keepChoice) chosen = null;
  joining = null;
  pause();
  keepHeight($("lists"));
  $("tabs").replaceChildren(
    ...Object.entries(tabs).map(([key, label]) =>
      el("button", {
        type: "button",
        role: "tab",
        id: "tab-" + key,
        textContent: label(),
        "aria-selected": String(key === tab),
        "aria-pressed": String(key === tab),
        "aria-controls": key,
        tabIndex: key === tab ? 0 : -1,
        onclick: () => {
          showTab(key);
          $("tab-" + key).focus();
        },
        onkeydown: (e) => {
          const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
          if (!step) return;
          const keys = Object.keys(tabs);
          const next = keys.at((keys.indexOf(tab) + step) % keys.length);
          showTab(next);
          $("tab-" + next).focus();
        },
      }),
    ),
  );
  for (const key of Object.keys(tabs)) {
    $(key).hidden = key !== tab;
    $(key).setAttribute("aria-labelledby", "tab-" + key);
  }
  if (!chosen?.door) view.show(g.levels.length > 1 ? null : 0);
  roomPanel();
  doorPanel();
  pointPanel();
  scene(true);
  share();
}
function complain(text) {
  $("message").hidden = !text;
  $("message").textContent = text ?? "";
}
function controls() {
  const select = $("source");
  select.replaceChildren(
    ...Object.entries(samples).map(([key, s]) => new Option(s.name(), key)),
    ...(source === "own"
      ? [new Option(T("내 도면", "Your plan", "自分の図面"), "own")]
      : []),
  );
  select.value = source;
  $("kept").hidden = source !== "own";
  $("kept").textContent = whereKept(inTab);
  $("start").replaceChildren(
    ...g.levels.map((_, f) => {
      const group = el("optgroup", { label: floorName(f) });
      group.append(
        ...spaces()
          .filter((r) => r.f === f && roomPoint(g, r) != null)
          .map((r) => new Option(roomTitle(r), r.index)),
      );
      return group.childElementCount ? group : "";
    }),
  );
  $("start").value = begin;
  $("outage").disabled = !g.links.some((l) => l.kind === "lift");
  face();
}
// Where the page starts on a plan: its two corners and its entrance.
const start = (end) =>
  end
    ? g.nearest(g.levels.length - 1, [g.x0 + g.w * 0.92, g.z0 + g.h * 0.12])
    : g.nearest(0, [g.x0 + g.w * 0.08, g.z0 + g.h * 0.88]);
function entrance() {
  const pool = spaces().filter((r) => roomPoint(g, r) != null);
  return (
    pool.find((r) => source === "office" && r.name === "112") ??
    pool.find((r) => roomValue(r, {}) !== false) ??
    pool[0]
  )?.index;
}
function reset(model, name) {
  // A drawn plan comes with the grid that fits its doors, and takes it along.
  const drawn = $("grid").disabled && model !== parts;
  const graph = network(model, drawn ? 1 : +$("grid").value);
  if (model !== parts) {
    doorEdits = {};
    spaceEdits = {};
    const sample = samples[name];
    for (const key of flags)
      $(key).checked = !!sample?.assume && key !== "restrictUnknown";
    if (sample) $("width").value = sample.width;
  }
  g = graph;
  $("grid").disabled = !!g.meta?.plan;
  $("grid").value = g.step;
  parts = model;
  source = name;
  chosen = null;
  joining = null;
  first = start(0);
  last = start(1);
  begin = entrance();
  view.load(g);
  controls();
  if (begin) rows = survey(g, { room: begin }, "all", rules());
  result = accessibleRoute(g, first, last, $("policy").value, rules());
  $("filter").replaceChildren();
  showTab(!begin ? "points" : tab);
  if (tab === "points") update();
}
async function load(name, file) {
  if (loading) return;
  loading = true;
  complain();
  document.querySelector(".plan").inert = true;
  $("open").disabled = $("source").disabled = true;
  $("now").textContent = T(
    "도면을 읽는 중…",
    "Reading the plan…",
    "図面を読み込み中…",
  );
  try {
    const model = file
      ? await openFile(file)
      : name === "own"
        ? kept()
        : await samples[name].read();
    // Only the visitor's own choice of a sample lets an opened plan go.
    const chosen = !!g;
    reset(model, file ? "own" : name);
    if (file || (chosen && name !== "own")) inTab = keep(file ? model : null);
    $("kept").textContent = whereKept(inTab);
  } catch (e) {
    complain(e.message);
    if (g) scene();
  } finally {
    loading = false;
    document.querySelector(".plan").inert = !g;
    $("open").disabled = $("source").disabled = false;
    if (g) $("source").value = source;
    $("file").value = "";
  }
}
$("more").onclick = () => {
  const box = $("assume");
  box.hidden = !box.hidden;
  $("more").setAttribute("aria-expanded", String(!box.hidden));
};
$("open").onclick = () => $("file").click();
$("file").onchange = () => $("file").files[0] && load(null, $("file").files[0]);
$("source").onchange = () => load($("source").value);
$("start").onchange = () => {
  begin = +$("start").value;
  chosen = null;
  update();
};
for (const id of [...choices, ...flags, "outage", "staff", "policy"])
  $(id).onchange = () => g && update();
// The switches above the drawing: on a short phone the answer comes up to them.
for (const id of ["width", "outage", "staff"])
  $(id).addEventListener("change", () => {
    if (matchMedia("(max-width: 860px)").matches)
      $("now").scrollIntoView({ block: "nearest" });
  });
$("grid").onchange = () => {
  const room = begin;
  try {
    reset(parts, source);
    if (room) {
      begin = room;
      $("start").value = room;
      update();
    }
  } catch (e) {
    $("grid").value = g.step;
    complain(e.message);
  }
};

/* ---------- exports ---------- */
$("csv").onclick = () => {
  const p = rules();
  const cell = (v) => '"' + String(v ?? "").replaceAll('"', '""') + '"';
  const head = [
    T("층", "floor", "階"),
    T("번호", "number", "番号"),
    T("이름", "name", "名前"),
    T("상태", "state", "状態"),
    T("거리 m", "walking m", "距離 m"),
    T("걸어서 m", "on foot m", "徒歩 m"),
    T("이유", "reason", "理由"),
  ];
  const lines = rows.map((row) => {
    const room = roomOf(g, row.room);
    const reasons =
      row.walk == null ? row.barriers : (row.shortcut?.issues ?? []);
    return [
      room.f + 1,
      room.name,
      roomName(room),
      {
        open: T("갈 수 있음", "reachable", "行ける"),
        staff: T("직원 구역", "staff only", "職員用"),
        ask: T("실측 필요", "measure first", "要計測"),
        shut: T("막힘", "blocked", "通れない"),
      }[stateOf(row)],
      row.walk,
      row.onFoot,
      reasons.map((b) => barrierText(g, b, p.width)).join(" "),
    ];
  });
  // The mark in front lets spreadsheet programs read Korean and Japanese.
  const text =
    "\ufeff" + [head, ...lines].map((r) => r.map(cell).join(",")).join("\r\n");
  const a = el("a", {
    download: "rooms.csv",
    href: URL.createObjectURL(new Blob([text], { type: "text/csv" })),
  });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
$("save").onclick = () =>
  download("route.json", {
    schema: "wayfinding-levels/1",
    modelOnly: true,
    units: "m",
    axis: "local x right, z down, level index",
    policy: $("policy").value,
    profile: rules(),
    deskStep: +$("desk").value,
    walk: result.walk,
    cost: result.cost,
    path: result.path.map((i) => [...coord(i), g.nodes[i].f + 1]),
    signs: result.signs.map((s) => ({
      step: s.i,
      arrow: s.arrow,
      toLevel: s.target + 1,
    })),
  });

onLang(() => {
  if (!g) return;
  view.words();
  controls();
  showTab(tab, true);
});
const asked = new URLSearchParams(location.search),
  plan = asked.get("plan");
if (Object.hasOwn(samples, plan ?? "")) {
  await load(plan);
  if (g) recall(asked);
} else await load(kept() ? "own" : "office");
reveal();
