import { doorValue } from "./attributes.js";
import { network } from "./building-core.js";
import { dispatch, place, timing, liftTrips, liftReplay, separationTime, doorDetour, cornerExperiment } from "./fleet.js";
import { T, onLang, lang } from "./lang.js";
import { roomAt, roomPoint } from "./mobility.js";
import { kept, openSample } from "./model-file.js";
import {
  $,
  address,
  download,
  el,
  icon,
  keepHeight,
  onTheme,
  reveal,
  whereKept,
} from "./shell.js";
import { stage } from "./stage.js";
import {
  barrierText,
  doorOf,
  doorTitle,
  floorName,
  metres,
  noWay,
  roomOf,
  roomTitle,
} from "./wording.js";

const MOST = 6;
let g,
  sample = true,
  home,
  jobs = [],
  editing = null,
  closed = [],
  plan,
  together = true, // coordinated, or shortest routes only
  time = 0,
  end = 1,
  playing = null;

const clock = (s) =>
  Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
const seconds = (s) => T(`${s}초`, `${s} s`, `${s}秒`);
const rooms = () => (g.meta?.spaces ?? []).filter((r) => r.f != null);
const name = (index) => roomTitle(roomOf(g, index));
const colorOf = (id) => `var(--r${id + 1})`;
const paint = (id) =>
  getComputedStyle(document.documentElement)
    .getPropertyValue("--r" + (id + 1))
    .trim();
const kinds = {
  delivery: () => T("배송", "Delivery", "配送"),
  cleaning: () => T("청소", "Cleaning", "清掃"),
  patrol: () => T("순찰", "Patrol", "巡回"),
};
const badge = (id) => {
  const b = el("b", { className: "badge", textContent: id + 1 });
  b.style.setProperty("--c", colorOf(id));
  return b;
};
const timetable = (r) => (together ? r.plan : (r.alone ?? r.plan));

const view = stage($("stage"), {
  onPick: pick,
  describe: () =>
    plan
      ? T(
          `로봇 ${jobs.length}대, 시각 ${clock(time)}`,
          `${jobs.length} robots at ${clock(time)}`,
          `ロボット ${jobs.length}台、時刻 ${clock(time)}`,
        )
      : "",
});

function what(job) {
  return job.kind === "delivery"
    ? name(job.from) + " → " + name(job.to)
    : job.kind === "cleaning"
      ? name(job.room)
      : job.rooms.map(name).join(" → ");
}

let comparison;
function compute(keepTime, change = null) {
  comparison = change;
  plan = dispatch(g, jobs, {
    home,
    width: +$("width").value,
    outage: $("outage").checked,
    closed,
  });
  end = Math.max(1, plan.end, plan.endAlone);
  if (comparison) end = Math.max(end, comparison.before.end);
  $("seek").max = end;
  if (!keepTime) time = 0;
  time = Math.min(time, end);
  render();
}
/* Jobs, limits and closed doors go into the address by room number, but only
   for the sample: rooms of a file someone opened stay out of it. */
const letters = { d: "delivery", c: "cleaning", p: "patrol" };
const number = (index) => roomOf(g, index).name;
const written = (list) =>
  list
    .map(
      (j) =>
        j.kind[0] +
        (j.kind === "delivery"
          ? [j.from, j.to]
          : j.kind === "cleaning"
            ? [j.room]
            : j.rooms
        )
          .map(number)
          .join("-"),
    )
    .join("_");
function read(text) {
  const by = (n) => rooms().find((r) => r.name === n)?.index;
  return text
    .split("_")
    .slice(0, MOST)
    .map((part) => {
      const kind = letters[part[0]],
        stops = part.slice(1).split("-").map(by);
      if (!kind || stops.includes(undefined)) return null;
      if (kind === "cleaning") return { kind, room: stops[0] };
      if (stops.length < 2) return null;
      return kind === "delivery"
        ? { kind, from: stops[0], to: stops[1] }
        : { kind, rooms: stops };
    })
    .filter(Boolean);
}
function keep() {
  const text = sample ? written(jobs) : "";
  address({
    jobs: sample && text !== written(first()) ? text : null,
    width: sample && $("width").value !== "0.6" ? $("width").value : null,
    lift: sample && $("outage").checked ? "off" : null,
    closed: sample && closed.length ? closed.join("-") : null,
    alone: sample && !together ? 1 : null,
  });
}
function recall(asked) {
  const list = read(asked.get("jobs") ?? "");
  if (list.length) jobs = list;
  const width = asked.get("width");
  if ([...$("width").options].some((o) => o.value === width))
    $("width").value = width;
  $("outage").checked = asked.get("lift") === "off";
  closed = (asked.get("closed") ?? "")
    .split("-")
    .map(Number)
    .filter((n) => g.meta?.doors.some((d) => d.index === n && d.mapped));
  together = !asked.has("alone");
}
function render() {
  keep();
  compare();
  list();
  chart();
  waits();
  rideMenu();
  diffPanel();
  scene();
  tick();
}
function compare() {
  const option = (on, title, met, last) =>
    el(
      "button",
      {
        type: "button",
        "aria-pressed": String(on === together),
        onclick: () => {
          together = on;
          render();
          $("compare").querySelector("[aria-pressed=true]").focus();
        },
      },
      el("span", { textContent: title }),
      el("b", {
        className: met ? "bad-text" : "",
        textContent:
          T(
            `마주침 ${met}회`,
            `${met} ${met === 1 ? "meeting" : "meetings"}`,
            `鉢合わせ ${met}回`,
          ) +
          " · " +
          T(
            `${clock(last)}에 끝남`,
            `done at ${clock(last)}`,
            `${clock(last)}に終了`,
          ),
      }),
    );
  $("compare").replaceChildren(
    option(
      false,
      T("최단 경로만", "Shortest routes only", "最短経路のみ"),
      plan.before.length,
      plan.endAlone,
    ),
    option(
      true,
      T("서로 양보", "Giving way", "譲り合い"),
      plan.after.length,
      plan.end,
    ),
  );
}

function reason(r) {
  if (r.problem === "dock")
    return T(
      "로봇 대기실에 빈자리가 없습니다.",
      "No parking place is left in the robot bay.",
      "待機室に空きがありません。",
    );
  if (r.problem === "slot")
    return T(
      "다른 로봇과 시간이 겹칩니다. 이 임무의 순서를 앞당겨 보세요.",
      "Robots ahead leave no free time. Try sending this one earlier.",
      "先のロボットで空き時間がありません。先に通してみてください。",
    );
  const b = r.barriers?.[0];
  return b ? barrierText(g, b, +$("width").value) : noWay();
}
function list() {
  $("jobs").replaceChildren(
    ...plan.robots.map((r, id) =>
      el(
        "li",
        { className: "job" },
        badge(id),
        el(
          "div",
          {},
          el("strong", { textContent: kinds[r.kind]() + " " }),
          el("span", { textContent: what(r) }),
        ),
        el(
          "div",
          { className: "end" },
          r.done && together && r.delay
            ? el("small", {
                textContent:
                  T(
                    `${seconds(r.delay)} 늦음`,
                    `${seconds(r.delay)} later`,
                    `${seconds(r.delay)}遅れ`,
                  ) + " ",
              })
            : null,
          el("b", {
            className: r.done ? "" : "bad-text",
            textContent: r.done
              ? clock(together ? r.finish : r.finish - r.delay)
              : T("이동 불가", "Cannot go", "行けない"),
          }),
        ),
        el(
          "div",
          { className: "act" },
          el("div", {
            className: "now" + (r.done ? "" : " wait"),
            textContent: r.done ? "" : reason(r),
          }),
          el(
            "button",
            {
              type: "button",
              className: "sooner",
              title: T("먼저 보내기", "Send earlier", "先に通す"),
              "aria-label": T(
                `${id + 1}번 먼저 보내기`,
                `Send robot ${id + 1} earlier`,
                `${id + 1}番を先に通す`,
              ),
              disabled: id === 0,
              onclick: () => {
                jobs.splice(id - 1, 0, ...jobs.splice(id, 1));
                editing = null;
                compute(true);
                const row = $("jobs").children[id - 1];
                row.querySelector("button:enabled").focus();
              },
            },
            icon("sooner"),
          ),
          el("button", {
            type: "button",
            textContent:
              editing === id
                ? T("닫기", "Done", "閉じる")
                : T("바꾸기", "Edit", "変更"),
            "aria-expanded": String(editing === id),
            onclick: () => {
              editing = editing === id ? null : id;
              held(() => {
                list();
                tick();
              });
            },
          }),
        ),
        editing === id ? editor(jobs[id], id) : null,
      ),
    ),
  );
  $("add").disabled = jobs.length >= MOST;
}
// Redraw the list and put the keyboard back where it was.
function held(redraw) {
  const spots = () => [
    ...$("jobs").querySelectorAll("button:enabled, select:enabled"),
  ];
  const at = spots().indexOf(document.activeElement);
  redraw();
  if (at >= 0) spots()[Math.min(at, spots().length - 1)]?.focus();
}
function choose(label, value, change) {
  const select = el("select", { onchange: () => change(+select.value) });
  for (const f of g.levels.keys()) {
    const group = el("optgroup", { label: floorName(f) });
    group.append(
      ...rooms()
        .filter((r) => r.f === f)
        .map((r) => new Option(roomTitle(r), r.index)),
    );
    if (group.childElementCount) select.append(group);
  }
  select.value = value;
  return el(
    "label",
    { className: "field" },
    el("span", { textContent: label }),
    select,
  );
}
function editor(job, id) {
  const again = () => held(() => compute(true));
  const kind = el("select", {
    onchange: () => {
      const at = job.from ?? job.room ?? job.rooms[0];
      const other = rooms().find((r) => r.index !== at).index;
      Object.assign(
        job,
        { from: undefined, to: undefined, room: undefined, rooms: undefined },
        {
          delivery: { from: at, to: other },
          cleaning: { room: at },
          patrol: { rooms: [at, other] },
        }[kind.value],
        { kind: kind.value },
      );
      again();
    },
  });
  for (const [key, label] of Object.entries(kinds))
    kind.add(new Option(label(), key));
  kind.value = job.kind;
  return el(
    "div",
    { className: "edit" },
    el(
      "label",
      { className: "field" },
      el("span", { textContent: T("임무 종류", "Kind of work", "仕事の種類") }),
      kind,
    ),
    ...(job.kind === "delivery"
      ? [
          choose(T("싣는 곳", "Load at", "積む所"), job.from, (v) => {
            job.from = v;
            again();
          }),
          choose(T("내리는 곳", "Unload at", "降ろす所"), job.to, (v) => {
            job.to = v;
            again();
          }),
        ]
      : job.kind === "cleaning"
        ? [
            choose(T("청소할 곳", "Area", "清掃する所"), job.room, (v) => {
              job.room = v;
              again();
            }),
          ]
        : [
            ...job.rooms.map((r, i) =>
              choose(
                T(`${i + 1}번째 지점`, `Stop ${i + 1}`, `${i + 1}番目の地点`),
                r,
                (v) => {
                  job.rooms[i] = v;
                  again();
                },
              ),
            ),
            el(
              "div",
              { className: "row", style: "margin: 0" },
              el("button", {
                type: "button",
                textContent: T("지점 추가", "Add a stop", "地点を追加"),
                disabled: job.rooms.length >= 6,
                onclick: () => {
                  job.rooms.push(
                    rooms().find((r) => !job.rooms.includes(r.index)).index,
                  );
                  again();
                },
              }),
              el("button", {
                type: "button",
                textContent: T(
                  "마지막 지점 빼기",
                  "Drop the last",
                  "最後の地点を外す",
                ),
                disabled: job.rooms.length < 2,
                onclick: () => {
                  job.rooms.pop();
                  again();
                },
              }),
            ),
          ]),
    el("button", {
      type: "button",
      className: "quiet bad-text",
      textContent: T("로봇 삭제", "Remove this robot", "このロボットを外す"),
      disabled: jobs.length < 2,
      onclick: () => {
        jobs.splice(id, 1);
        editing = null;
        compute(true);
        $("add").focus();
      },
    }),
  );
}

// One bar per robot: moving, working, riding the lift, waiting.
function spans(r) {
  const p = timetable(r),
    s = plan.floor.tick,
    found = [];
  if (!p) return found;
  const add = (kind, a, b) => {
    if (b <= a) return;
    const last = found.at(-1);
    if (last?.kind === kind && last.to === a) last.to = b;
    else found.push({ kind, from: a, to: b });
  };
  const cleaning = (v) =>
    v?.stops.some((x) => r.stops[x.index].label === "clean");
  p.visits.forEach((v, i) => {
    const next = p.visits[i + 1];
    if (!next) return;
    let at = v.in;
    for (const x of v.stops) {
      add("work", x.at, x.until);
      at = x.until;
    }
    add("wait", Math.max(at, v.ready), v.out);
    const ride = p.rides.some((x) => x.depart === v.out && x.to === next.node);
    add(
      ride ? "ride" : cleaning(v) && cleaning(next) ? "work" : "move",
      v.out,
      next.in,
    );
  });
  return found.map((x) => ({ ...x, from: x.from * s, to: x.to * s }));
}
function chart() {
  const lanes = plan.robots.map((r, id) => {
    const lane = el("div", { className: "lane", "data-n": id + 1 });
    lane.style.setProperty("--c", colorOf(id));
    for (const x of spans(r)) {
      const bar = el("i", { className: x.kind });
      bar.style.left = (x.from / end) * 100 + "%";
      bar.style.width = ((x.to - x.from) / end) * 100 + "%";
      lane.append(bar);
    }
    return lane;
  });
  $("lanes").replaceChildren(...lanes);
  const key = (kind, text) => {
    const mark = el("i", { className: kind });
    mark.style.setProperty("--c", "var(--r1)");
    return el("span", {}, mark, text);
  };
  $("legend").replaceChildren(
    key("move", T("이동", "Moving", "移動")),
    key("work", T("작업", "Working", "作業")),
    key("ride", T("승강기", "In the lift", "エレベーター")),
    key("wait", T("기다림", "Waiting", "待機")),
  );
}
const where = (node) =>
  roomAt(g, node) ? name(roomAt(g, node)) : floorName(g.nodes[node].f);
const mark = (id) => T(`${id + 1}번`, `robot ${id + 1}`, `${id + 1}番`);
// Index the same stops shown in the detailed list, in seconds on the replay clock.
let review = [];
let eventIndex = -1;
function visitEvent(index) {
  if (index < 0 || index >= review.length) return;
  pause();
  eventIndex = index;
  const { t, w } = review[index];
  go(t + (w ? Math.min(1, w.seconds / 2) : 0));
}
function updateEvent() {
  if (!review.length) return;
  const active = ({ t, w }) =>
    time >= t && time < t + (w ? w.seconds : 1);
  const live = review.findIndex(active);
  const next = review.findIndex(({ t }) => t > time);
  const index = eventIndex >= 0 && active(review[eventIndex])
    ? eventIndex : live >= 0 ? live : next >= 0 ? next : review.length - 1;
  const item = review[index];
  const { id, m, t, w } = item;
  const on = active(item);
  const selected = on ? index : -1;
  const step = (dir) => selected >= 0 ? selected + dir :
    (next < 0 ? review.length : next) + (dir < 0 ? -1 : 0);
  const title = on ?
    (together ? T("대기 중", "Waiting", "待機中") : T("마주침", "Meeting", "鉢合わせ")) :
    next < 0 ? T("마지막", "Last", "最後") : T("다음", "Next", "次");
  const signature = index + ":" + on + ":" + (next < 0);
  const bar = document.querySelector(".stopReview");
  if (bar.dataset.event === signature) return;
  bar.dataset.event = signature;
  bar.dataset.active = String(on);
  const ids = m ? m.robots : [id];
  const name = ids.map(mark).join(" · ");
  const place = m?.kind === "lift" ? T("승강기", "Lift", "エレベーター") : where(item.node);
  $("eventTitle").textContent = `${title} · ${clock(t)} · ${index + 1}/${review.length}`;
  $("eventDetail").textContent = name + " · " + place + (w ? " · " + seconds(w.seconds) : "");
  for (const dir of [-1, 1]) {
    const b = $(dir === 1 ? "nextEvent" : "prevEvent");
    const to = step(dir);
    b.disabled = to < 0 || to >= review.length;
    b.onclick = () => visitEvent(to);
    const label = dir === 1 ? T("다음 장면", "Next event", "次の場面") : T("이전 장면", "Previous event", "前の場面");
    b.setAttribute("aria-label", label + (review[to] ? " · " + clock(review[to].t) : ""));
  }
  document.querySelectorAll("#chart .lane").forEach((row, i) =>
    row.classList.toggle("involved", on && ids.includes(i)));
}
function waits() {
  const items = together
    ? plan.robots
        .flatMap((r, id) =>
          (r.waits ?? []).map((w) => ({ id, t: w.at, node: w.node, w })),
        )
        .sort((a, b) => a.t - b.t)
    : plan.before.map((m) => ({ t: m.t, node: m.node, m }));
  review = items;
  eventIndex = -1;
  const bar = document.querySelector(".stopReview");
  bar.hidden = !items.length;
  delete bar.dataset.event;
  $("waitsTitle").textContent = together
    ? T("기다린 곳", "Where they waited", "待った場所")
    : T("마주친 곳", "Where they met", "鉢合わせた場所");
  $("noWaits").hidden = items.length > 0;
  $("noWaits").textContent = T(
    "서로 기다릴 일이 없습니다.",
    "Nobody has to wait.",
    "待つ必要はありません。",
  );
  keepHeight($("waits"));
  $("waits").replaceChildren(
    ...items.map(({ id, t, node, w, m }, index) => {
      const text = m
        ? m.robots.map((r) => mark(r)).join(" · ") +
          " · " +
          (m.kind === "lift"
            ? T("같은 승강기", "same lift", "同じエレベーター")
            : where(node))
        : mark(id) +
          " · " +
          where(node) +
          (w.cause
            ? " · " +
              (w.cause.kind === "lift"
                ? T(
                    `${mark(w.cause.robot)}이 승강기를 쓰는 중`,
                    `${mark(w.cause.robot)} has the lift`,
                    `${mark(w.cause.robot)}がエレベーターを使用中`,
                  )
                : T(
                    `${mark(w.cause.robot)}이 지나갈 때까지`,
                    `until ${mark(w.cause.robot)} has passed`,
                    `${mark(w.cause.robot)}が通るまで`,
                  ))
            : "");
      return el(
        "li",
        {},
        el(
          "button",
          {
            type: "button",
            onclick: () => visitEvent(index),
          },
          el("b", { textContent: clock(t) }),
          el("span", { textContent: text }),
          el("span", { textContent: w ? seconds(w.seconds) : "" }),
        ),
      );
    }),
  );
}

// Thin lines show each robot's way; meetings are marked when nobody gives way.
let selectedRide;
function rideMenu() {
  const rides = plan.robots.flatMap((robot,id) =>
    liftTrips(plan.floor,timetable(robot)).map(trip => ({...trip,id,job:jobs[id].kind}))
  ).sort((a,b) => a.depart - b.depart);
  const pick = $("liftPick");
  pick.disabled = !rides.length;
  pick.replaceChildren(new Option(rides.length
    ? T("승강기 운행 선택", "Choose a lift ride", "エレベーターの運行を選択")
    : T("승강기 운행 없음", "No lift rides", "運行なし"), ""),
    ...rides.map((r,i) => new Option(
      clock(r.depart)+" · "+mark(r.id)+" "+kinds[r.job]()+" · "+
      floorName(r.fromFloor-1)+" → "+floorName(r.toFloor-1)+" · "+
      T("대기 ","wait ","待機 ")+seconds(r.waitSec), i)));
  function showRide(r) {
    selectedRide = r;
    const link = $("liftReplay"), url = liftReplay(lang,r?.job,r);
    link.hidden = !url;
    link.removeAttribute("href");
    $("liftPhases").replaceChildren();
    $("liftInfo").textContent = "";
    $("lanes").querySelectorAll(".lane").forEach((row,i) =>
      row.classList.toggle("selectedRide",i === r?.id));
    if (!r) return;
    if (url) {
      link.href = url;
      link.textContent = T("승강기 운행 자세히 보기 ↗","Replay in Elevator Lab ↗","エレベーターの詳細再生 ↗");
    }
    $("liftInfo").textContent = mark(r.id)+" · "+T("탑승 전 대기 ","Wait at landing ","乗り場での待ち時間 ")+
      seconds(r.waitSec)+" · "+T("승하차 포함 ","Ride incl. boarding and exit ","乗降を含む移動 ")+seconds(r.rideSec)+
      (url ? "" : T(" · 상세 재생 불가"," · Detailed replay unavailable"," · 詳細再生不可"));
    const labels = [T("대기 시작","Wait","待機開始"), T("탑승","Board","乗車"), T("이동","Travel","移動"), T("하차","Exit","降車")];
    [r.ready,r.depart,r.depart + Math.floor(r.rideSec/2),r.arrive].forEach((t,i) => {
      const button = el("button", {type:"button", disabled:i===0 && !r.waitSec,
        onclick:()=>{ pause(); view.show(null); go(t); }},
        labels[i], el("b",{textContent:i===0&&!r.waitSec?seconds(0):clock(t)}));
      $("liftPhases").append(button);
    });
  }
  showRide(null);
  pick.onchange = () => {
    pause();
    showRide(rides[pick.selectedIndex-1]);
    if (comparison && selectedRide) {
      comparison.overlay = false;
      comparison.id = selectedRide.id;
      diffPanel();
    }
    if (selectedRide) view.show(null);
    scene();
    go(selectedRide?.ready ?? time);
  };
}

function inspectBranch(part, door) {
  const trigger = $("traceDoor"), panel = $("branchView");
  panel.hidden = true;
  trigger.hidden = !part;
  trigger.setAttribute("aria-expanded","false");
  $("branchMap").replaceChildren();
  if (!part) return;
  const {original,alternative,crossing,floor} = part;
  const distance = n => metres(n * g.step);
  const label = "D" + door;
  trigger.textContent = T(label+" 갈림길",label+" detour",label+" 分岐");
  $("branchTitle").textContent = floorName(floor)+" · "+T("① 갈림 → ② 합류","① Split → ② Rejoin","① 分岐 → ② 合流");
  $("branchKeys").replaceChildren(
    el("span",{textContent:T("이전 ","Before ","変更前 ")+distance(original.length-1)}),
    el("span",{textContent:T("우회 ","Detour ","迂回 ")+distance(alternative.length-1)}));
  const board = $("branchMap");
  const points = row => row.map(i => g.nodes[i].p);
  const a = points(original), b = points(alternative);
  const midpoint = a[crossing].map((v,i) => (v+a[crossing+1][i])/2);
  const all = [...a,...b];
  const bounds = [0,1].map(k => {
    const values = all.map(p => p[k]);
    return [Math.min(...values),Math.max(...values)];
  });
  const scale = Math.min(...bounds.map(([lo,hi],k) =>
    hi === lo ? Infinity : (k ? 190 : 220)/(hi-lo)));
  const project = p => p.map((v,k) => (k?123:140)+(v-(bounds[k][0]+bounds[k][1])/2)*scale);
  const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("viewBox","0 0 280 246");
  svg.setAttribute("aria-hidden","true");
  for (const line of [a,b]) {
    const path = document.createElementNS(svg.namespaceURI,"polyline");
    path.setAttribute("points",line.map(project).join(" "));
    path.setAttribute("fill","none");
    path.setAttribute("stroke",line===a?"var(--r5)":"var(--blue)");
    path.setAttribute("stroke-width","5");
    path.setAttribute("stroke-linejoin","round");
    if (line===a) path.setAttribute("stroke-dasharray","7 5");
    svg.append(path);
  }
  board.append(svg);
  const halo = document.createElementNS(svg.namespaceURI,"circle");
  for (const [key,value] of Object.entries({r:26,stroke:"var(--blue)",fill:"none","stroke-dasharray":"3 4"}))
    halo.setAttribute(key,value);
  svg.append(halo);
  const names = [T("갈림","Split","分岐"),T("막힌 문","Closed door","閉鎖扉"),T("합류","Rejoin","合流")];
  const targets = [a[0],midpoint,a.at(-1)].map(project);
  const buttons = targets.map(([x,y],i) => {
    const text = ["1",label,"2"][i];
    const btn = el("button",{id:["fork","crossing","rejoin"][i],type:"button",
      textContent:text,"aria-label":text+" · "+names[i]});
    btn.style.left = "calc(50% + "+(x-140)+"px)";
    btn.style.top = y+"px";
    btn.onclick = () => {
      halo.setAttribute("cx",x);
      halo.setAttribute("cy",y);
      buttons.forEach(other=>other.setAttribute("aria-pressed",String(other===btn)));
      $("branchRead").textContent = names[i]+" · "+[
        T("여기서 실선을 따라가세요.","Follow the solid line from here.","ここから実線に沿って進みます。"),
        T("기존 경로는 이 문을 통과했습니다.","The dashed route crossed this doorway.","破線の経路が通っていた扉の区間です。"),
        T("갈림점부터 우회 거리 ","Detour from the split: ","分岐からの迂回距離 ")+distance(alternative.length-1)][i];
    };
    board.append(btn);
    return btn;
  });
  // On tight bends, use a separate control row instead of overlapping targets.
  const compact = $("detour").clientWidth < 320 || targets.some(([x,y],i)=>targets.slice(i+1).some(([u,v])=>Math.abs(x-u)<46 && Math.abs(y-v)<46));
  board.classList.toggle("compact",compact);
  if (compact) {
    buttons.forEach((btn,i)=>{

      const point = document.createElementNS(svg.namespaceURI,"text");
      point.setAttribute("x",targets[i][0]);point.setAttribute("y",targets[i][1]);
      point.setAttribute("fill","currentColor");point.setAttribute("text-anchor","middle");
      point.setAttribute("stroke","var(--card)");point.setAttribute("stroke-width","4");
      point.setAttribute("paint-order","stroke");point.textContent=btn.textContent;
      svg.append(point);
    });
  }
  trigger.onclick = () => {
    panel.hidden = !panel.hidden;
    trigger.setAttribute("aria-expanded",String(!panel.hidden));
    if (!panel.hidden) {
      pause(); buttons[1].click();
      panel.scrollIntoView({block:"nearest",behavior:"instant"});
    }
  };
}

function diffPanel() {
  const c = together && comparison;
  if (!c) inspectBranch(null);
  const available = sample && !closed.includes(7) && !$("outage").checked;
  $("detour").hidden = !together || (!c && !available);
  for (const key of ["routeDiff","diffRobot","diffTools","detourNote"]) $(key).hidden = !c;
  $("doorTrial").textContent = c
    ? T(`D${c.door} 다시 열기`,`Reopen D${c.door}`,`D${c.door}を開ける`)
    : T("D7 차단 · 우회 비교","Close D7 · compare routes","D7を閉じて迂回を比較");
  $("doorTrial").onclick = () => shutDoor(c ? c.door : 7, !c);
  if (!c) return;
  const before = c.before.robots;
  if (c.id == null) {
    const impact = (r,i) => r.done !== before[i].done ? Infinity :
      Math.abs((r.finish ?? 0) - (before[i].finish ?? 0));
    c.id = plan.robots.reduce((best,r,i) =>
      impact(r,i) > impact(plan.robots[best],best) ? i : best, 0);
  }
  const pick = $("diffRobot");
  pick.replaceChildren(...jobs.map((j,i) => new Option(mark(i)+" · "+kinds[j.kind](),i)));
  pick.value = String(c.id);
  pick.onchange = () => {
    c.id = +pick.value;
    c.overlay = true;
    rideMenu(); diffPanel(); jumpDiff();
  };
  const a = before[c.id], b = plan.robots[c.id];
  inspectBranch(doorDetour(g,a.plan,b.plan,c.door),c.door);
  const arrival = r => r.plan.visits.flatMap(v => v.stops)
    .find(s => s.index === r.stops.length - 2).at * plan.floor.tick;
  const metric = (title,key,format) => el("div",{}, title, el("b",{
    textContent:(a.done ? format(key ? a[key] : arrival(a)) : "—")+" → "+(b.done ? format(key ? b[key] : arrival(b)) : "—"),
  }));
  $("routeDiff").replaceChildren(
    metric(T("수평 이동 (m)","Travel (m)","水平移動 (m)"),"metres",String),
    metric(T("대기 (초)","Wait (s)","待機 (秒)"),"waited",String),
    metric(T("마지막 지점 도착","Last stop arrival","最終作業地点着"),null,clock),
    metric(T("복귀 시각","Bay return","帰着時刻"),"finish",clock));
  c.at = separationTime(c.before,plan,c.id);
  $("splitTime").disabled = c.at == null;
  $("splitTime").textContent = T("두 위치 비교","Positions","位置比較")+(c.at == null ? "" : " "+clock(c.at));
  $("splitTime").onclick = () => { c.overlay=true; rideMenu(); diffPanel(); jumpDiff(); };
  $("overlay").textContent = T("이전 경로 겹치기","Overlay original","元の経路を重ねる");
  $("overlay").setAttribute("aria-pressed",String(c.overlay));
  $("overlay").onclick = () => {
    c.overlay = !c.overlay;
    rideMenu(); diffPanel(); scene(); tick();
  };
  $("detourNote").textContent = !a.done || !b.done
    ? T("— 배정 불가 · 가능한 경로만 표시","— No assignment. Only available paths are shown.","— 割り当て不可。利用可能な経路のみ表示")
    : !c.overlay ? T("차단 전 → 후 · 변경 후 경로만 표시","Before → after · showing updated routes only","閉鎖前 → 後 · 変更後の経路のみ表示")
    : T("차단 전 → 후 · A는 차단 전 위치, 숫자는 차단 후 위치입니다.","Before → after · A marks the original position, the number marks the new one.","閉鎖前 → 後 · Aは元の位置、番号は変更後の位置です。");
}
function jumpDiff() {
  pause(); view.show(null); scene();
  go(comparison.at ?? time);
}
function scene() {
  const steps = (p) =>
    p.visits.slice(1).map((v, i) => {
      const from = p.visits[i].node;
      return {
        from,
        to: v.node,
        kind: g.nodes[from].f === g.nodes[v.node].f ? "walk" : "lift",
      };
    });
  // Mark only the doors that matter here: closed by hand, or stopping a robot.
  const doors = new Map(closed.map((d) => [d, "closed"]));
  for (const r of plan.robots)
    for (const b of r.barriers ?? [])
      if (b.door) doors.set(b.door, /^ste/.test(b.type) ? "narrow" : b.type);
  const c = together && comparison;
  const focus = selectedRide?.id ?? (c ? c.id : null);
  const old = c?.overlay && c.before.robots[c.id].plan;
  view.set({
    outage: $("outage").checked,
    doors,
    routes: [
      ...(old ? [{ steps:steps(old),color:paint(c.id===4?5:4),width:9,thin:true }] : []),
      ...plan.robots
      .map((r, id) => ({ r, id }))
      .filter(({ r }) => r.done || r.alone)
      .map(({ r, id }) => ({
        steps: steps(timetable(r)),
        color: paint(id),
        width: focus === id ? 5 : 3,
        faint: focus != null && focus !== id,
        thin: true,
      })),
    ],
    marks: together
      ? []
      : plan.before.map((m) => ({
          node: m.node,
          text: "!",
          color: view.colors().bad,
        })),
  });
}

const says = {
  move: () => T("이동 중", "Moving", "移動中"),
  work: (r) =>
    ({
      load: T("싣는 중", "Loading", "積み込み中"),
      drop: T("내리는 중", "Unloading", "荷下ろし中"),
      look: T("살펴보는 중", "Looking around", "点検中"),
      clean: T("청소 중", "Cleaning", "清掃中"),
    })[r],
  ride: () => T("승강기로 이동 중", "In the lift", "エレベーターで移動中"),
  done: () => T("대기실 복귀", "Back in the bay", "待機室に戻った"),
};
function tick() {
  const rows = $("jobs").querySelectorAll(".now");
  const movers = [];
  const c = together && comparison;
  if (c?.overlay && c.before.robots[c.id].plan) {
    const position = place(c.before.floor,c.before.robots[c.id].plan,time);
    movers.push({p:position.p,f:position.f,color:paint(c.id===4?5:4),text:"A",r:14});
  }
  plan.robots.forEach((r, id) => {
    const p = timetable(r);
    if (!p) {
      if (r.dock != null)
        movers.push({
          p: g.nodes[r.dock].p,
          f: g.nodes[r.dock].f,
          color: paint(id),
          text: String(id + 1),
        });
      return;
    }
    const now = place(plan.floor, p, time);
    const visit = p.visits[now.visit];
    const t = time / plan.floor.tick;
    const stop = visit.stops.find((x) => t >= x.at && t < x.until);
    const label = stop && r.stops[stop.index].label;
    movers.push({
      p: now.p,
      f: now.f,
      color: paint(id),
      text: String(id + 1),
      state: now.state,
      r: selectedRide?.id === id || c?.id === id ? 16 : 10,
    });
    const pause = together
      ? r.waits?.find((w) => time >= w.at && time < w.at + w.seconds)
      : null;
    const cleaning = r.stops[visit.stops[0]?.index]?.label === "clean";
    const text =
      now.state === "wait" && pause?.cause
        ? T(
            `${mark(pause.cause.robot)}을 기다리는 중`,
            `Waiting for ${mark(pause.cause.robot)}`,
            `${mark(pause.cause.robot)}を待っている`,
          )
        : now.state === "wait"
          ? T("기다리는 중", "Waiting", "待機中")
          : now.state === "work" || (cleaning && now.state === "move")
            ? says.work(label ?? "clean")
            : says[now.state]();
    rows[id].textContent =
      text +
      (now.state === "ride" || now.state === "done"
        ? ""
        : " · " + where(visit.node));
    rows[id].classList.toggle("wait", now.state === "wait");
  });
  if (selectedRide || c) movers.sort((a,b) => (a.r ?? 10) - (b.r ?? 10));
  if (selectedRide) {
    const { ready, depart, arrive } = selectedRide;
    const phase = time < ready || time > arrive ? -1 : time < depart ? 0 : time === depart ? 1 : time < arrive ? 2 : 3;
    Array.from($("liftPhases").children).forEach((btn,i) => {
      if (phase === i) btn.setAttribute("aria-current","step");
      else btn.removeAttribute("aria-current");
    });
  }
  view.set({ movers });
  updateEvent();
  $("clock").replaceChildren(
    clock(time),
    el("small", { textContent: " / " + clock(end) }),
  );
  $("seek").value = time;
  $("seek").setAttribute("aria-valuetext", clock(time));
  const lane = $("chart").querySelector(".lane");
  if (lane)
    $("cursor").style.left =
      `calc(30px + (100% - 30px) * ${Math.min(1, time / end)})`;
}
function go(t) {
  time = Math.min(end, Math.max(0, t));
  tick();
}
function face() {
  $("play").replaceChildren(
    icon(playing ? "pause" : "play"),
    playing ? T("멈춤", "Pause", "停止") : T("재생", "Play", "再生"),
  );
}
function pause() {
  cancelAnimationFrame(playing);
  playing = null;
  face();
}
$("play").onclick = () => {
  if (playing) return pause();
  if (time >= end) time = 0;
  let last = performance.now();
  const step = (now) => {
    go(time + (Math.min(200, now - last) / 1000) * +$("speed").value);
    last = now;
    if (time >= end) pause();
    else playing = requestAnimationFrame(step);
  };
  playing = requestAnimationFrame(step);
  face();
};
document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
$("seek").oninput = () => {
  pause();
  go(+$("seek").value);
};

function pick(hit) {
  if (hit.door) {
    const d = hit.door,
      { value } = doorValue(d, {}),
      shut = closed.includes(d.index);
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
  if (!hit.room) return;
  view.say(
    hit,
    roomTitle(hit.room),
    [],
    jobs.length < MOST
      ? [
          [
            T("여기로 배송 추가", "Add a delivery here", "ここへの配送を追加"),
            () => {
              const from = jobs.find((j) => j.kind === "delivery")?.from;
              jobs.push({
                kind: "delivery",
                from:
                  from != null && from !== hit.room.index
                    ? from
                    : rooms().find((r) => r.index !== hit.room.index).index,
                to: hit.room.index,
              });
              compute(true);
            },
            "primary",
          ],
          [
            T("여기 청소 추가", "Add cleaning here", "ここの清掃を追加"),
            () => {
              jobs.push({ kind: "cleaning", room: hit.room.index });
              compute(true);
            },
          ],
        ]
      : [],
  );
}
function shutDoor(index, shut) {
  closed = shut ? [...closed, index] : closed.filter((d) => d !== index);
  controls();
  compute(true, shut && together ? {before:plan,door:index,overlay:true} : null);
  if (comparison) {
    jumpDiff();
    const top = $("stage").getBoundingClientRect().top;
    const bottom = $("play").getBoundingClientRect().bottom;
    if (top < 0 || bottom > innerHeight) {
      $("stage").scrollIntoView({block:"start",behavior:"instant"});
    }
  }
}
function controls() {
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
  $("closed").hidden = !closed.length;
  $("closed").replaceChildren(
    ...closed.map((d) =>
      el("button", {
        type: "button",
        textContent:
          doorTitle(g, doorOf(g, d)) + T(" 닫음 ✕", " closed ✕", " 閉 ✕"),
        onclick: () => shutDoor(d, false),
      }),
    ),
  );
  $("building").textContent = sample
    ? T(
        "예시 건물 (합성)",
        "Sample building (synthetic)",
        "サンプル建物（合成）",
      )
    : T("내 도면. ", "Your plan. ", "自分の図面。") + whereKept(true);
  face();
}
$("outage").onchange = $("width").onchange = () => compute(true);
$("shut").onchange = () => shutDoor(+$("shut").value, true);
$("add").onclick = () => {
  const taken = jobs.map((j) => j.to);
  const free = rooms().filter(
    (r) => !taken.includes(r.index) && r.index !== home && r.public !== false,
  );
  const from = jobs.find((j) => j.kind === "delivery")?.from ?? home;
  jobs.push({
    kind: "delivery",
    from,
    to: (free.findLast((r) => r.index !== from) ?? rooms()[0]).index,
  });
  editing = jobs.length - 1;
  compute(true);
};
$("reset").onclick = () => {
  jobs = first();
  closed = recorded();
  editing = null;
  $("outage").checked = false;
  $("width").value = 0.6;
  together = true;
  controls();
  compute();
};
$("save").onclick = () => {
  const spot = (i) => [
    +(g.nodes[i].p[0] - g.x0).toFixed(3),
    +(g.nodes[i].p[1] - g.z0).toFixed(3),
    g.nodes[i].f + 1,
  ];
  const s = plan.floor.tick;
  download("robots.json", {
    schema: "wayfinding-robots/1",
    simulated: true,
    units: { distance: "m", time: "s" },
    axis: "x right, z down from the plan corner, floor number",
    assumptions: timing,
    width: +$("width").value,
    liftOutOfService: $("outage").checked,
    closedDoors: closed,
    robots: plan.robots.map((r, id) => ({
      priority: id + 1,
      kind: r.kind,
      job: what(r),
      possible: !!r.done,
      ...(r.done
        ? {
            finish: r.finish,
            delay: r.delay,
            metres: r.metres,
            timetable: r.plan.visits.map((v) => ({
              at: spot(v.node),
              arrive: v.in * s,
              leave: Number.isFinite(v.out) ? v.out * s : null,
            })),
            waits: r.waits.map((w) => ({
              at: w.at,
              seconds: w.seconds,
              for: w.cause ? w.cause.robot + 1 : null,
              because: w.cause?.kind ?? null,
            })),
          }
        : { reason: reason(r) }),
    })),
  });
};

function first() {
  const by = (n) => rooms().find((r) => r.name === n)?.index;
  if (sample)
    return [
      { kind: "delivery", from: by("114"), to: by("307") },
      { kind: "delivery", from: by("114"), to: by("204") },
      { kind: "patrol", rooms: [by("308"), by("310"), by("209")] },
      { kind: "cleaning", room: by("108") },
    ];
  const pool = rooms()
    .filter((r) => r.index !== home && roomPoint(g, r, 0.6) != null)
    .map((r) => r.index);
  return [
    { kind: "delivery", from: pool[0], to: pool.at(-1) },
    ...(pool.length > 2
      ? [
          {
            kind: "patrol",
            rooms: [pool[Math.floor(pool.length / 2)], pool.at(-2)],
          },
        ]
      : []),
  ];
}
// Doors that a drawn plan records as closed.
const recorded = () =>
  (g.meta?.doors ?? []).filter((d) => d.closed).map((d) => d.index);
async function start() {
  const asked = new URLSearchParams(location.search),
    shared = ["jobs", "width", "lift", "closed", "alone"].some((k) =>
      asked.has(k),
    );
  try {
    // Jobs in the address belong to the sample.
    const own = shared ? null : kept();
    if (own) {
      g = network(own, 1);
      sample = false;
    }
    // Jobs need at least three named rooms: a bay and two stops.
    if (!own || rooms().filter((r) => roomPoint(g, r)).length < 3) {
      if (own) {
        $("problem").hidden = false;
        $("problem").textContent = T(
          "연 파일에 이름 있는 공간이 부족해 예시 건물을 보여 줍니다.",
          "The file you opened has too few named rooms, so this is the sample building.",
          "開いたファイルには名前のある部屋が足りないため、サンプル建物を表示しています。",
        );
      }
      g = network(await openSample(), 1);
      sample = true;
    }
  } catch (e) {
    $("problem").hidden = false;
    $("problem").textContent = e.message;
    return;
  }
  home = sample
    ? rooms().find((r) => r.name === "113").index
    : rooms().find((r) => roomPoint(g, r, 0.6) != null).index;
  jobs = first();
  closed = recorded();
  if (shared) recall(asked);
  view.load(g);
  controls();
  compute();
  // Open on the first moment a robot waits, so the picture shows the point.
  const [soon] = plan.robots
    .flatMap((r) => r.waits ?? [])
    .filter((w) => w.cause?.kind === "lift")
    .sort((a, b) => a.at - b.at);
  if (soon) go(soon.at + 1);
}
onLang(() => {
  if (!g) return;
  view.words();
  controls();
  render();
});
onTheme(() => g && plan && render());
start().finally(reveal);

// An isolated two-route fixture, independent of the user's building and queue.
function crossingDemo() {
  let priority = "A", wall = true, run;
  const timeBar = $("crossTime");
  const colors = ["var(--r1)", "var(--r2)"];
  const xy = ([x,y]) => [176+x*25, 143+y*25];
  const label = i => ["A","B"][i];
  function seek(t) {
    timeBar.value = t;
    paintFrame();
  }
  function paintFrame() {
    const frame = run.frames[Math.round(+timeBar.value*2)];
    const { t, visible } = frame;
    const points = frame.points.map(xy);
    for (const id of ["crossSight","crossWait","crossPass"]) {
      const button = $(id);
      if (+button.dataset.time === t) button.setAttribute("aria-current","step");
      else button.removeAttribute("aria-current");
    }
    const sight = visible ? T("서로 보임","In sight","互いに見える") :
      T("벽에 가림","View blocked","壁で見えない");
    const waiting = run.actors.findIndex(r => r.wait && r.start<=t && t<r.start+r.wait);
    const passing = run.actors.flatMap((r,i) => r.enter===t ? [label(i)] : []);
    const status = [seconds(t),sight];
    if (waiting>=0) status.push(label(waiting)+T(" 대기 중"," waiting"," 待機中"));
    if (passing.length===2) status.push(T("동시 진입","Shared cell","同時進入"));
    else if (passing.length) status.push(passing[0]+T(" 통과"," crossing"," 通過"));
    $("crossStatus").textContent = status.join(" · ");
    timeBar.setAttribute("aria-valuetext",seconds(t));
    const svg = $("crossMap");
    svg.setAttribute("aria-label",status.join(" · ")+" · "+T("A는 오른쪽, B는 아래로 이동","A travels right, B travels down","Aは右へ、Bは下へ移動"));
    const conflict = passing.length===2;
    const corner = wall && xy(run.walls[0][1]);
    const tracks = run.actors.map((r,i) => {
      const a = xy(r.path[0]), b = xy(r.path.at(-1));
      return `<path d="M${a} L${b}" stroke="${colors[i]}" stroke-width="3" stroke-dasharray="5 4"/>
        <path d="M${a} L${points[i]}" stroke="${colors[i]}" stroke-width="4"/>
        <path transform="translate(${b}) rotate(${90*i})" d="M-5 -6 L6 0 -5 6Z" fill="${colors[i]}"/>`;
    });
    const bots = points.map(([x,y],i) => `<g transform="translate(${x} ${y})">
      ${waiting===i?'<circle r="14" fill="none" stroke="var(--warm)" stroke-width="2" stroke-dasharray="3 2"/>':""}
      <circle r="10.5" fill="${colors[i]}" stroke="var(--card)" stroke-width="1.5"/>
      <text y="5" fill="var(--card)">${label(i)}</text></g>`);
    svg.innerHTML = `<defs><pattern id="brick" width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M0 8L8 0" stroke="var(--wall)" stroke-opacity=".25"/></pattern></defs>
      <path d="M15 143H285 M176 0V240" stroke="var(--card)" stroke-width="66"/>
      <rect x="162" y="129" width="28" height="28" rx="6" stroke="var(--mut)" fill="var(--line)"/>
      ${tracks.join("")}
      ${wall?`<rect x="51" y="18" width="${corner[0]-51}" height="${corner[1]-18}" fill="url(#brick)"/>
        <path d="M${xy(run.walls[0][0])} L${corner} L${xy(run.walls[1][1])}" fill="none" stroke="var(--wall)" stroke-width="6"/>
        <text x="92" y="64" fill="var(--ink)">${T("벽","Wall","壁")}</text>`:""}
      <path d="M${points[0]} L${points[1]}" stroke="${visible?"var(--green)":"var(--bad)"}" stroke-width="2" stroke-dasharray="3 3"/>
      ${conflict?'<circle cx="176" cy="143" r="21" fill="var(--bad)"/><text x="176" y="148" fill="var(--card)">A+B</text>':bots.join("")}
      <text x="65" y="202" fill="var(--ink)">${seconds(t)}</text>
      <path d="M53 216h25m-25 -4v8m25 -8v8" stroke="var(--mut)" stroke-width="2"/>
      <text x="65" y="235" fill="var(--mut)">1 m</text>`;
  }
  function refresh() {
    run = cornerExperiment(priority,wall);
    timeBar.max = run.end;
    const yielding = run.actors.find(r=>r.wait);
    const last = Math.max(...run.actors.map(r=>r.enter));
    const modes = [T("각자 이동","No priority","個別に移動"),T("A 먼저","A first","A優先"),T("B 먼저","B first","B優先")];
    ["free","A","B"].forEach((mode,i)=>{
      const btn=$(["crossFree","crossA","crossB"][i]);
      btn.textContent=modes[i];
      btn.setAttribute("aria-pressed",String(priority===mode));
      btn.onclick=()=>{ priority=mode; refresh(); };
    });
    $("crossStats").replaceChildren(...run.actors.map((r,i)=>{
      const row=el("div",{},el("b",{textContent:label(i)+" · "+T("대기 ","Wait ","待機 ")+seconds(r.wait)}),
        T("교차점 도착 ","At crossing ","交差点到着 ")+seconds(r.enter));
      row.style.setProperty("--team",colors[i]);
      return row;
    }));
    $("crossWall").textContent=wall ? T("벽 없이 비교","Compare without wall","壁なしで比較") :
      T("벽 다시 세우기","Restore wall","壁を戻す");
    $("crossSight").textContent=T("처음 보임 ","First sight ","初めて見える ")+seconds(run.first);
    $("crossSight").dataset.time=run.first;
    $("crossWait").dataset.time=yielding?.start ?? -1;
    $("crossPass").dataset.time=last;
    $("crossSight").onclick=()=>seek(run.first);
    $("crossWait").disabled=!yielding;
    $("crossWait").textContent=yielding ? T("대기 시작 ","Wait starts ","待機開始 ")+seconds(yielding.start) :
      T("대기 없음","No wait","待機なし");
    $("crossWait").onclick=()=>yielding && seek(yielding.start);
    $("crossPass").textContent=(run.conflicts?T("동시 진입 ","Overlap ","同時進入 "):T("후속 통과 ","Second pass ","後続通過 "))+seconds(last);
    $("crossPass").onclick=()=>seek(last);
    $("crossNote").textContent=T(
      "별도 모의 경로 · 초속 1 m, 0.5초마다 두 점 사이의 시야를 확인합니다. 양보 순서는 출발 전에 정합니다. 벽은 시야에만 영향을 줍니다.",
      "Separate simulation at 1 m/s. Sight is sampled every 0.5 s. Priority is scheduled before departure. The wall affects visibility only.",
      "独立した模擬経路です。秒速1 mで、0.5秒ごとに見通しを確認します。優先順は出発前に決まり、壁は視界にのみ影響します。");
    paintFrame();
  }
  timeBar.oninput=paintFrame;
  $("crossWall").onclick=()=>{ wall=!wall; refresh(); };
  onLang(refresh);
  refresh();
}
crossingDemo();
