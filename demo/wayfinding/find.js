import { doorValue } from "./attributes.js";
import { network } from "./building-core.js";
import { directions } from "./directions.js";
import { T, onLang } from "./lang.js";
import { doorIssue, explain, landmarkAt, roomPoint } from "./mobility.js";
import { keep, kept, openFile, openSample } from "./model-file.js";
import { $, el, icon, reveal, whereKept } from "./shell.js";
import { stage } from "./stage.js";
import {
  barrierText,
  doorOf,
  doorTitle,
  edgeNote,
  floorName,
  gridNote,
  metres,
  mustMeasure,
  noWay,
  roomOf,
  roomTitle,
  stepIcon,
  stepPlace,
  stepText,
  unmeasured,
  walksOn,
} from "./wording.js";

const movers = {
  foot: { name: () => T("걸어서", "On foot", "徒歩"), profile: {} },
  wheels: {
    name: () => T("휠체어", "Wheelchair", "車いす"),
    profile: { width: 0.9 },
  },
  staff: { name: () => T("직원", "Staff", "職員"), profile: { staff: true } },
};
let g,
  sample = true,
  inTab = true, // an opened plan is still there after a reload
  from, // { room } or { node }
  to,
  who = "foot",
  outage = false,
  closed = [],
  found, // explain() for the chosen traveller
  legs = [],
  step = -1; // -1 shows the whole route

const view = stage($("stage"), { onPick: pick, describe });
const profileOf = (key) => ({ ...movers[key].profile, outage, closed });
// Where to put the marker of an end that no route reaches.
const middle = (end) => end.node ?? roomPoint(g, roomOf(g, end.room));
const floorOf = (end) =>
  end.room ? roomOf(g, end.room).f : g.nodes[end.node].f;
const title = (end) =>
  end.room
    ? roomTitle(roomOf(g, end.room))
    : T("지도에서 고른 곳", "Point on the map", "地図で選んだ場所");
const same = (a, b) => (a.room ? a.room === b.room : a.node === b.node);
// Ends that are points need a node number, rooms keep their index.
const place = (end) => (end.room ? end : end.node);

function describe() {
  if (!found) return "";
  const trip = title(from) + " → " + title(to);
  return found.result
    ? trip + ", " + metres(found.result.walk)
    : trip + ", " + T("길 없음", "no route", "経路なし");
}

function update() {
  if (same(from, to)) return;
  const all = Object.fromEntries(
    Object.keys(movers).map((key) => {
      const profile = profileOf(key);
      return [key, explain(g, place(from), place(to), "all", profile)];
    }),
  );
  found = all[who];
  legs = found.result ? directions(g, found.result) : [];
  // The old step or floor may have nothing of the new way on it.
  const way = found.result ?? found.relaxed,
    floor = view.floor();
  if (step >= 0 || (floor != null && !walksOn(g, way, floor)))
    view.show(g.levels.length > 1 ? null : 0);
  step = -1;
  $("who").replaceChildren(
    ...Object.entries(movers).map(([key, m]) => {
      const { result, barriers } = all[key];
      const ask = unmeasured(barriers);
      return el(
        "button",
        {
          type: "button",
          className: result ? "" : ask ? "ask" : "none",
          "aria-pressed": String(key === who),
          onclick: () => {
            who = key;
            update();
            $("who").querySelector("[aria-pressed=true]").focus();
          },
        },
        el("span", { textContent: m.name() }),
        el("b", {
          textContent: result
            ? metres(result.walk)
            : ask
              ? T("실측 필요", "not known", "要計測")
              : T("길 없음", "no route", "経路なし"),
        }),
      );
    }),
  );
  answer();
  draw();
  remember();
}

function answer() {
  const { result, barriers, shortcut } = found;
  const width = movers[who].profile.width,
    ask = unmeasured(barriers);
  $("total").textContent = result
    ? metres(result.walk)
    : ask
      ? mustMeasure()
      : who === "wheels"
      ? T("휠체어로 갈 수 없습니다", "No step-free way", "車いすでは行けません")
      : T(
          "갈 수 있는 길이 없습니다",
          "No way through",
          "通れる経路がありません",
        );
  $("total").classList.toggle("bad-text", !result && !ask);
  $("total").classList.toggle("warm-text", ask);
  const doors = result ? result.steps.flatMap((e) => e.doors ?? []) : [];
  const widths = doors
    .map((d) => doorValue(doorOf(g, d), {}).value)
    .filter((v) => v != null);
  const rides = legs.filter((l) => l.kind === "lift").length,
    stairs = legs.filter((l) => l.kind === "stairs").length;
  $("facts").textContent = result
    ? [
        rides &&
          T(`승강기 ${rides}회`, `lift ×${rides}`, `エレベーター ${rides}回`),
        stairs &&
          T(`계단 ${stairs}회`, `stairs ×${stairs}`, `階段 ${stairs}回`),
        doors.length &&
          T(
            `문 ${doors.length}개`,
            `doors ×${doors.length}`,
            `扉 ${doors.length}か所`,
          ),
        width &&
          widths.length &&
          T("가장 좁은 문 ", "narrowest door ", "最も狭い扉 ") +
            metres(Math.min(...widths), 2),
        (from.room || to.room) && edgeNote(),
      ]
        .filter(Boolean)
        .join(" · ")
    : title(from) + " → " + title(to);
  const why = $("why");
  why.hidden = !(shortcut || !result);
  why.classList.toggle("bad", !result && !ask);
  if (!result) {
    const fix =
      barriers.length === 1 && barriers[0].type === "lift"
        ? [
            T("승강기 다시 켜기", "Lift running again", "エレベーターを動かす"),
            () => (outage = false),
          ]
        : barriers.length && barriers.every((b) => b.type === "closed")
          ? [
              T("닫은 문 열기", "Open it again", "扉を開ける"),
              () =>
                (closed = closed.filter(
                  (d) => !barriers.some((b) => b.door === d),
                )),
            ]
          : null;
    why.replaceChildren(
      ...(barriers.length
        ? barriers.map((b) =>
            el("p", { textContent: barrierText(g, b, width) }),
          )
        : [el("p", { textContent: noWay() })]),
      ...(fix
        ? [
            el("button", {
              type: "button",
              textContent: fix[0],
              onclick: () => {
                fix[1]();
                update();
                controls();
              },
            }),
          ]
        : []),
    );
  } else if (shortcut)
    why.replaceChildren(
      el("p", {
        textContent:
          shortcut.saves > 0
            ? T(
                `지름길보다 ${metres(shortcut.saves)} 더 걷습니다.`,
                `${metres(shortcut.saves)} longer than the nearest way.`,
                `近い経路より ${metres(shortcut.saves)} 長く歩きます。`,
              )
            : T(
                "지름길로는 갈 수 없습니다.",
                "A nearer way exists but cannot be used.",
                "より近い経路は使えません。",
              ),
      }),
      ...shortcut.issues.map((b) =>
        el("p", { textContent: barrierText(g, b, width) }),
      ),
    );
  $("steps").replaceChildren(
    ...legs.map((leg, i) =>
      el(
        "li",
        {},
        el(
          "button",
          { type: "button", onclick: () => go(i) },
          icon(stepIcon(leg)),
          el("strong", { textContent: stepText(leg, legs, i) }),
          el("small", { textContent: stepPlace(g, leg) }),
        ),
      ),
    ),
    ...(result
      ? [
          el(
            "li",
            {},
            el(
              "button",
              { type: "button", onclick: () => go(-1) },
              icon("goal"),
              el("strong", {
                textContent: T("도착", "Arrive", "到着") + " · " + title(to),
              }),
              el("small", {
                textContent: floorName(floorOf(to)),
              }),
            ),
          ),
        ]
      : []),
  );
  walk();
}
function walk() {
  const { result, barriers } = found;
  const preview = $("preview"), number = nextMarker();
  preview.hidden = !number;
  preview.replaceChildren();
  if (number) {
    const end = result.path[legs[step].end];
    const room = landmarkAt(g, end);
    const at = room == null ? null : roomOf(g, room);
    const label = [floorName(g.nodes[end].f)];
    if (at && (at.name || at.description)) label.push(roomTitle(at));
    preview.append(
      T("다음 지점 ", "Next point ", "次の地点 "),
      el("span", { textContent: String(number) }),
      " " + label.join(" · ") + " — ",
      stepText(legs[step + 1], legs, step + 1),
    );
  }
  const check = $("routeCheck");
  check.hidden = !number;
  check.textContent = number ? T(
    "길이 다르면 층 표시와 주변 표지판을 확인하세요.",
    "If the route looks different, check the floor and nearby signs.",
    "道順が違うときは、階数と近くの案内表示を確認してください。",
  ) : "";
  $("back").disabled = step < 0;
  $("next").disabled = step >= legs.length - 1;
  $("now").textContent = !result
    ? $("total").textContent
    : step < 0
      ? metres(result.walk) +
        " · " +
        T(
          `안내 ${legs.length}단계`,
          `${legs.length} steps`,
          `案内 ${legs.length}ステップ`,
        )
      : `${step + 1}/${legs.length} ${stepText(legs[step], legs, step)}`;
  $("now").classList.toggle("bad-text", !result && !unmeasured(barriers));
  $("now").classList.toggle("warm-text", unmeasured(barriers));
  $("where").textContent = !result
    ? barriers.length
      ? barrierText(g, barriers[0], movers[who].profile.width)
      : noWay()
    : step < 0
      ? T(
          "오른쪽 화살표를 눌러 출발하세요.",
          "Use the arrows to go step by step.",
          "矢印で一歩ずつ確認できます。",
        )
      : stepPlace(g, legs[step]);
  $("steps")
    .querySelectorAll("button")
    .forEach((b, i) =>
      i === step
        ? b.setAttribute("aria-current", "step")
        : b.removeAttribute("aria-current"),
    );
}
function go(i) {
  step = i;
  const leg = legs[step];
  if (!leg || leg.kind !== "walk") view.show(g.levels.length > 1 ? null : 0);
  else
    view.focus(
      leg.fromFloor,
      found.result.path.slice(leg.start, leg.end + 1).map((n) => g.nodes[n].p),
    );
  draw();
  walk();
}
function nextMarker() {
  return legs[step]?.kind === "walk" && legs[step + 1] ? step + 2 : null;
}
$("preview").onclick = () => {
  if (!nextMarker()) return;
  go(step + 1);
  if ($("preview").hidden) $("back").focus({ preventScroll: true });
};
$("back").onclick = () => go(step - 1);
$("next").onclick = () => {
  go(step + 1);
  $("walk").scrollIntoView({ block: "nearest", behavior: "instant" });
};

function draw() {
  const profile = profileOf(who),
    c = view.colors();
  const used = new Set(found.result?.steps.flatMap((e) => e.doors ?? []));
  const doors = new Map();
  for (const d of g.meta?.doors ?? []) {
    const issue = doorIssue(d, profile)?.type;
    const state = !issue
      ? used.has(d.index) && "used"
      : /^ste/.test(issue)
        ? "narrow"
        : issue;
    if (state) doors.set(d.index, state);
  }
  // Without a route, show the way that would open if the obstacle went away.
  const route = found.result ?? found.relaxed;
  const start = route?.path[0] ?? middle(from),
    last = route?.path.at(-1) ?? middle(to);
  const leg = legs[step],
    ask = unmeasured(found.barriers);
  view.set({
    outage,
    routes: route
      ? [
          {
            steps: route.steps,
            faint: !found.result,
            color: found.result ? null : ask ? c.warm : c.bad,
            marker: nextMarker(),
            focus: leg && [leg.start, leg.end],
          },
        ]
      : [],
    doors,
    rooms: new Map(to.room ? [[to.room, { line: c.blue }]] : []),
    pins: [
      {
        node: start,
        hollow: true,
        label: T("출발", "Start", "出発"),
      },
      { node: last, label: to.room ? title(to) : T("도착", "Goal", "到着") },
    ].filter((p) => p.node != null),
  });
  const items = [
    [
      found.result ? "blue" : ask ? "warm" : "bad",
      "line",
      found.result
        ? T("길", "Route", "経路")
        : ask
          ? T("문 폭을 확인할 경로", "Way to measure", "計測が必要な経路")
          : T("막힌 길", "Blocked way", "通れない経路"),
    ],
    leg && ["step", "line", T("지금 구간", "This step", "今の区間")],
    [...doors.values()].includes("used") && [
      "green",
      "",
      T("지나는 문", "Door on the way", "通る扉"),
    ],
    (outage ||
      [...doors.values()].some((s) => s === "closed" || s === "narrow")) && [
      "bad",
      "dot",
      T("× 막힌 곳", "× Blocked", "× 通れない所"),
    ],
    [...doors.values()].includes("unknown") && [
      "warm",
      "dot",
      T("? 폭 기록 없는 문", "? Width not recorded", "? 幅の記録がない扉"),
    ],
    (g.meta?.spaces ?? []).some((s) => s.public === false) && [
      "staff",
      "",
      T("직원 구역", "Staff only", "職員用"),
    ],
    (g.meta?.spaces ?? []).some((s) => s.public == null) &&
      (g.meta?.spaces ?? []).some((s) => s.public != null) && [
        "unsure",
        "",
        T("개방 여부 기록 없음", "Access not recorded", "開放の記録なし"),
      ],
  ].filter(Boolean);
  $("legend").replaceChildren(
    ...items.map(([color, shape, text]) => {
      const mark = el("i", { className: shape });
      mark.style.background =
        color === "staff"
          ? "repeating-linear-gradient(135deg, var(--edge) 0 2px, var(--staff) 2px 5px)"
          : `var(--${color})`;
      return el("span", {}, mark, text);
    }),
  );
}

// Tapping the drawing offers what can be done with that door or room.
function pick(hit) {
  if (hit.door) {
    const d = hit.door,
      { value } = doorValue(d, {});
    const shut = closed.includes(d.index);
    return view.say(
      hit,
      doorTitle(g, d),
      [
        value == null
          ? T(
              "유효 폭 기록 없음",
              "Clear width not recorded",
              "有効幅の記録なし",
            )
          : T("유효 폭 ", "Clear width ", "有効幅 ") + metres(value, 2),
      ],
      [
        [
          shut
            ? T("이 문 열기", "Open this door", "この扉を開ける")
            : T("이 문 닫기", "Close this door", "この扉を閉める"),
          () => shutDoor(d.index, !shut),
          "primary",
        ],
      ],
    );
  }
  const end = hit.room
    ? { room: hit.room.index }
    : hit.node != null
      ? { node: hit.node }
      : null;
  if (!end) return;
  view.say(
    hit,
    hit.room ? title(end) : floorName(hit.f),
    hit.room?.public === false
      ? [T("직원 구역", "Staff only", "職員用")]
      : hit.room && hit.room.public == null
        ? [T("개방 여부 기록 없음", "Access not recorded", "開放の記録なし")]
        : [],
    [
      [T("여기서 출발", "Start here", "ここから出発"), () => set("from", end)],
      [
        T("여기로 가기", "Go here", "ここへ行く"),
        () => set("to", end),
        "primary",
      ],
    ],
  );
}
function shutDoor(index, shut) {
  closed = shut ? [...closed, index] : closed.filter((d) => d !== index);
  controls();
  update();
}
function set(which, end) {
  const other = which === "from" ? to : from;
  if (same(end, other)) [from, to] = [to, from];
  else if (which === "from") from = end;
  else to = end;
  controls();
  update();
}

function controls() {
  for (const [id, end] of [
    ["from", from],
    ["to", to],
  ]) {
    const select = $(id);
    select.replaceChildren(
      ...(end.room
        ? []
        : [new Option(title(end) + " · " + floorName(floorOf(end)), "point")]),
      ...g.levels.map((_, f) => {
        const group = el("optgroup", { label: floorName(f) });
        group.append(
          ...(g.meta?.spaces ?? [])
            .filter((s) => s.f === f)
            .map(
              (s) =>
                new Option(
                  roomTitle(s) +
                    (s.public === false
                      ? T(" · 직원 구역", " · staff only", " · 職員用")
                      : ""),
                  s.index,
                ),
            ),
        );
        return group.childElementCount ? group : "";
      }),
    );
    select.value = end.room ?? "point";
  }
  $("outage").checked = outage;
  $("outage").disabled = !g.links.some((l) => l.kind === "lift");
  const open = (g.meta?.doors ?? []).filter(
    (d) => d.mapped && !closed.includes(d.index),
  );
  $("shut").replaceChildren(
    new Option(T("문 닫아 보기…", "Close a door…", "扉を閉めてみる…"), ""),
    ...g.levels.map((_, f) => {
      const group = el("optgroup", { label: floorName(f) });
      group.append(
        ...open
          .filter((d) => d.f === f)
          .map((d) => new Option(doorTitle(g, d), d.index)),
      );
      return group.childElementCount ? group : "";
    }),
  );
  $("shut").hidden = !open.length;
  $("closed").hidden = !closed.length;
  $("closed").replaceChildren(
    ...closed.map((d) =>
      el("button", {
        type: "button",
        textContent:
          doorTitle(g, doorOf(g, d)) + T(" 닫음 ✕", " closed ✕", " 閉 ✕"),
        "aria-label":
          doorTitle(g, doorOf(g, d)) +
          T(" 다시 열기", ", open again", " を開ける"),
        onclick: () => shutDoor(d, false),
      }),
    ),
  );
  $("building").textContent = sample
    ? T(
        "예시 건물: 합성 3층 사무실",
        "Sample: synthetic three-floor office",
        "サンプル：合成の3階建てオフィス",
      )
    : T("내 도면", "Your plan", "自分の図面");
  const count = (n) => n.toLocaleString("en-US");
  $("buildingNote").textContent = T(
    `${g.levels.length}개 층 · 공간 ${count(g.meta?.spaces.length ?? 0)}곳 · 문 ${count(g.meta?.doors.length ?? 0)}개`,
    `${g.levels.length} floors · ${count(g.meta?.spaces.length ?? 0)} rooms · ${count(g.meta?.doors.length ?? 0)} doors`,
    `${g.levels.length}階分 · 部屋 ${count(g.meta?.spaces.length ?? 0)} · 扉 ${count(g.meta?.doors.length ?? 0)}`,
  );
  if (g.meta?.plan?.moved) $("buildingNote").textContent += gridNote(g);
  $("sample").hidden = $("kept").hidden = sample;
  $("kept").textContent = whereKept(inTab);
}
for (const id of ["from", "to"])
  $(id).onchange = () => set(id, { room: +$(id).value });
$("swap").onclick = () => {
  [from, to] = [to, from];
  controls();
  update();
};
$("outage").onchange = () => {
  outage = $("outage").checked;
  update();
};
$("shut").onchange = () => shutDoor(+$("shut").value, true);

/* The address keeps the trip, so a link opens the same answer. Only for the
   sample: rooms of a file someone opened stay out of the address bar. */
const number = (index) => roomOf(g, index).name;
function remember() {
  const url = new URL(location.href);
  for (const key of ["from", "to", "who", "lift", "closed"])
    url.searchParams.delete(key);
  if (sample) {
    if (from.room) url.searchParams.set("from", number(from.room));
    if (to.room) url.searchParams.set("to", number(to.room));
    if (who !== "foot") url.searchParams.set("who", who);
    if (outage) url.searchParams.set("lift", "off");
    if (closed.length) url.searchParams.set("closed", closed.join("-"));
  }
  history.replaceState(null, "", url);
}
function start(pieces, isSample) {
  const next = network(pieces, 1);
  g = next;
  sample = isSample;
  // Doors that the plan itself records as closed.
  closed = (g.meta?.doors ?? []).filter((d) => d.closed).map((d) => d.index);
  outage = false;
  const rooms = (g.meta?.spaces ?? []).filter(
    (s) => s.f != null && roomPoint(g, s) != null,
  );
  const asked = new URLSearchParams(isSample ? location.search : "");
  const named = (key, fallback) =>
    rooms.find((s) => s.name === asked.get(key)) ?? fallback;
  const open = rooms.filter((s) => s.public !== false);
  const pool = open.length > 1 ? open : rooms;
  if (pool.length > 1) {
    const a = isSample
        ? named(
            "from",
            rooms.find((s) => s.name === "112"),
          )
        : pool[0],
      b = isSample
        ? named(
            "to",
            rooms.find((s) => s.name === "301"),
          )
        : pool.at(-1);
    from = { room: a.index };
    to = { room: b === a ? pool.find((s) => s !== a).index : b.index };
  } else {
    from = { node: g.nearest(0, [g.x0 + g.w * 0.08, g.z0 + g.h * 0.88]) };
    to = {
      node: g.nearest(g.levels.length - 1, [
        g.x0 + g.w * 0.92,
        g.z0 + g.h * 0.12,
      ]),
    };
  }
  who = Object.hasOwn(movers, asked.get("who") ?? "")
    ? asked.get("who")
    : "foot";
  outage = asked.get("lift") === "off";
  if (isSample)
    closed = (asked.get("closed") ?? "")
      .split("-")
      .map(Number)
      .filter((n) => g.meta?.doors.some((d) => d.index === n && d.mapped));
  view.load(g);
  controls();
  update();
}
async function open(source, again) {
  const box = $("fileMessage");
  box.hidden = true;
  $("file").setAttribute("aria-busy", "true");
  $("open").disabled = true;
  const label = $("open").textContent;
  $("open").textContent = T("읽는 중…", "Reading…", "読み込み中…");
  try {
    // A trip in the address belongs to the sample.
    const own =
      source || !again || /[?&](from|to)=/.test(location.search)
        ? null
        : kept();
    const pieces = source
      ? await openFile(source)
      : (own ?? (await openSample()));
    start(pieces, !source && !own);
    // Only the visitor's own choice of the sample lets an opened plan go.
    if (source || !again) inTab = keep(source ? pieces : null);
    $("kept").textContent = whereKept(inTab);
  } catch (e) {
    box.textContent = e.message;
    box.hidden = false;
  } finally {
    $("open").textContent = label;
    $("open").disabled = false;
    $("file").removeAttribute("aria-busy");
    $("pick").value = "";
  }
}
$("open").onclick = () => $("pick").click();
$("pick").onchange = () => $("pick").files[0] && open($("pick").files[0]);
$("sample").onclick = () => open();
onLang(() => {
  if (!g) return;
  view.words();
  controls();
  const at = step;
  update();
  if (at >= 0) go(at);
});
open(null, true).finally(reveal);
