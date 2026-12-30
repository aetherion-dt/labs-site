import { calibrate } from "./calibration.js";
import { compare, defaults, legsFor } from "./journey.js";
import { T, num, onLang } from "./lang.js";
import { readTrip, transferKey } from "./mobility.js";
import { exitDefaults, exitStudy } from "./return-trip.js";
import { section } from "./section.js";
import { $, address, download, el, icon, link, reveal } from "./shell.js";

const ways = {
  desk: [
    () => T("전원 창구 접수", "Everyone at the desk", "全員が窓口で受付"),
    () => T("한 명씩 확인", "Checked one by one", "1人ずつ確認"),
  ],
  pass: [
    () => T("사전 등록", "Register ahead", "事前登録"),
    () =>
      T(
        "승인된 사람은 QR만",
        "Approved visitors scan a code",
        "承認済みはQRのみ",
      ),
  ],
  split: [
    () =>
      T(
        "사전 등록 + 교대 운행",
        "Ahead + lifts in turns",
        "事前登録＋交互運行",
      ),
    () =>
      T(
        "승강기 두 대가 번갈아 출발",
        "The two lifts leave in turns",
        "2台が交互に出発",
      ),
  ],
};
const outcomes = {
  ontime: () => T("정시 도착", "On time", "時間内"),
  late: () => T("지각", "Late", "遅刻"),
  denied: () => T("거절", "Refused", "拒否"),
  timeout: () => T("승인 만료", "Expired", "期限切れ"),
};
const parts = {
  move: () => T("걷기", "Walking", "歩く"),
  ride: () => T("승강기 타기", "In the lift", "乗車"),
  liftWait: () => T("승강기 대기", "Lift wait", "エレベーター待ち"),
  deskWait: () => T("접수 대기", "Desk queue", "受付の列"),
  check: () => T("접수 처리", "Check-in", "受付"),
  reply: () => T("승인 대기", "Waiting for approval", "承認待ち"),
};
const partOf = { walk: "move", stairs: "move", pass: "check" };
const part = (key) => partOf[key] ?? key;
const queues = ["liftWait", "deskWait", "reply"];
const clock = (s) =>
  s == null
    ? "—"
    : Math.floor(Math.round(s) / 60) +
      ":" +
      String(Math.round(s) % 60).padStart(2, "0");
const people = (n) => T(`${num(n)}명`, num(n), `${num(n)}人`);
const cars = (n) => T(`${num(n)}대`, num(n), `${num(n)}台`);
const minutes = (n) => T(`${n}분`, `${n} min`, `${n}分`);
const tag = (id) => "#" + String(id + 1).padStart(3, "0");
const name = (id) => ways[id][0]();

let cfg,
  trip = null,
  missing = false,
  models,
  policy = 0,
  visitor = null, // null shows the average of those who arrived
  picture,
  time = 0,
  end = 1,
  playing = null,
  study,
  tab = "arriving",
  extraLane = false;

/* ---------- arriving ---------- */
function recalc(keepTime) {
  pause();
  for (const key of ["rate", "deadline", "pace"]) cfg[key] = +$(key).value;
  cfg.units = +$("units").value;
  cfg.access = $("access").value;
  const manual = cfg.pace;
  if (cfg.calibration) cfg.pace = cfg.calibration.pace;
  if (trip) {
    cfg.trip = trip;
    delete cfg.distance;
  } else cfg.distance = +$("distance").value;
  models = compare(cfg);
  end = Math.ceil(
    Math.max(...models.flatMap((m) => m.rows.map((r) => r.time + r.elapsed))),
  );
  $("seek").max = end;
  if (visitor != null && !group().some((r) => r.id === visitor)) visitor = null;
  if (visitor == null) $("cases").value = "average";
  $("statsNote").textContent = cfg.calibration
    ? T(
        `걷는 속도 ${cfg.pace.toFixed(2)} m/s, 창구 평균 ${cfg.calibration.deskMean.toFixed(1)}초. 전원 창구 접수일 때 정시 도착: `,
        `Walking ${cfg.pace.toFixed(2)} m/s, desk ${cfg.calibration.deskMean.toFixed(1)} s on average. On time when everyone uses the desk: `,
        `歩く速さ ${cfg.pace.toFixed(2)} m/s、窓口は平均 ${cfg.calibration.deskMean.toFixed(1)}秒。全員が窓口の場合の時間内到着：`,
      ) +
      compare({ ...cfg, calibration: null, pace: manual })[0].summary.ontime +
      " → " +
      people(models[0].summary.ontime)
    : "";
  render();
  if (tab === "leaving") return;
  picture = section($("section"), legsFor(cfg), places());
  go(keepTime ? time : peak());
}
const places = () =>
  trip
    ? {
        start: ["flag", T("출발", "Start", "出発")],
        gate: ["desk", T("접수", "Reception", "受付")],
        end: ["room", T("도착", "Goal", "到着")],
      }
    : {
        start: ["car", T("주차", "Parking", "駐車")],
        gate: ["desk", T("접수", "Reception", "受付")],
        end: ["room", T("회의실", "Meeting room", "会議室")],
      };
// The moment most people wait, so the picture opens on the problem.
function peak() {
  const { counts, step } = waiting(models[policy]);
  const total = counts.map((c) => c.reduce((a, b) => a + b, 0));
  return total.indexOf(Math.max(...total)) * step;
}
function waiting(model) {
  const step = Math.max(5, Math.ceil(end / 600)),
    counts = Array.from({ length: Math.ceil(end / step) + 1 }, () => [0, 0, 0]);
  for (const v of model.rows)
    for (const e of v.events) {
      const k = queues.indexOf(e.key);
      if (k < 0) continue;
      const from = Math.ceil((v.time + e.start) / step),
        to = Math.ceil((v.time + e.end) / step);
      for (let i = from; i < to; i++) counts[i][k]++;
    }
  return { counts, step };
}

function render() {
  const all = models.map((m) => m.summary);
  $("policies").replaceChildren(
    ...models.map((m, k) =>
      el(
        "button",
        {
          type: "button",
          "aria-pressed": String(k === policy),
          onclick: () => choose(k),
        },
        el("span", { textContent: name(m.id) }),
        el(
          "b",
          {},
          m.summary.onTimePct.toFixed(0) + "% ",
          el("i", { textContent: T("정시", "on time", "時間内") }),
        ),
        el("small", {
          textContent:
            ways[m.id][1]() +
            " · " +
            T(
              `${m.summary.total}명 중 ${m.summary.ontime}명`,
              `${m.summary.ontime} of ${m.summary.total}`,
              `${m.summary.total}人中 ${m.summary.ontime}人`,
            ),
        }),
      ),
    ),
  );
  $("rateText").textContent = people(cfg.rate);
  $("paceText").textContent =
    cfg.pace.toFixed(cfg.calibration ? 2 : 1) + " m/s";
  $("pace").disabled = !!cfg.calibration;
  $("clearStats").disabled = !cfg.calibration;
  $("deadlineText").textContent = minutes(cfg.deadline);
  $("data").replaceChildren(
    ...models.map((m, k) =>
      el(
        "tr",
        {},
        ...[
          name(m.id),
          clock(all[k].median),
          clock(all[k].p90),
          clock(all[k].liftMean),
          all[k].late,
          all[k].denied,
          all[k].timeout,
        ].map((v) => el("td", { textContent: v })),
      ),
    ),
  );
  const slower = models[2].rows.find(
    (r, i) => r.elapsed > models[1].rows[i].elapsed + 0.001,
  );
  $("exception").disabled = !slower;
  $("exception").textContent = slower
    ? T(
        "교대 운행 때 더 늦게 도착한 방문자",
        "Who gets slower when the lifts take turns?",
        "交互運行で遅くなった人を見る",
      )
    : T(
        "교대 운행으로 늦어진 방문자가 없습니다",
        "Nobody gets slower when the lifts take turns",
        "交互運行で遅くなった人はいません",
      );
  $("exception").onclick = () => {
    policy = 2;
    $("way").value = 2;
    $("cases").value = "";
    follow(slower.id);
    keep();
  };
  legend($("legend"), [
    ["move", T("이동", "Moving", "移動")],
    ...queues.map((q) => [q, parts[q]()]),
  ]);
  chart();
  who();
  leaving();
}
function legend(host, items) {
  host.replaceChildren(
    ...items.map(([kind, text, style]) => {
      const mark = el("i", { className: kind });
      if (style) mark.style.background = style;
      return el("span", {}, mark, text);
    }),
  );
}
function choose(k) {
  policy = k;
  $("way").value = k;
  if (
    visitor != null &&
    $("cases").value &&
    !group().some((r) => r.id === visitor)
  )
    $("cases").value = "";
  render();
  keep();
  go(time);
  $("policies").children[k].focus({ preventScroll: true });
}

/* People waiting over time, on one scale for all three ways. */
function chart() {
  const svg = $("waiting").querySelector("svg"),
    { width: w, height: h } = svg.getBoundingClientRect();
  if (!w) return;
  const left = 44,
    foot = h - 20;
  const sets = models.map(waiting);
  const top = Math.max(
    4,
    ...sets.flatMap((s) => s.counts.map((c) => c[0] + c[1] + c[2])),
  );
  const { counts, step } = sets[policy];
  const x = (t) => left + (t / end) * (w - left),
    y = (n) => foot - (n / top) * (foot - 8);
  const layer = (k) => {
    const sum = (c, n) => c.slice(0, n).reduce((a, b) => a + b, 0);
    let d = `M${x(0)} ${foot}`;
    counts.forEach((c, i) => {
      d += `L${x(Math.min(end, i * step)).toFixed(1)} ${y(sum(c, k + 1)).toFixed(1)}`;
    });
    for (let i = counts.length - 1; i >= 0; i--)
      d += `L${x(Math.min(end, i * step)).toFixed(1)} ${y(sum(counts[i], k)).toFixed(1)}`;
    return `<path d="${d}Z" fill="var(--w${k + 1})"/>`;
  };
  const every = [5, 10, 15, 30, 60].find((m) => x(m * 60) - left >= 52) ?? 120;
  let ticks = "";
  for (let m = 0; m * 60 <= end; m += every) {
    const at = x(m * 60);
    ticks += `<path d="M${at} ${foot}v4" stroke="var(--wall-a)"/>`;
    if (at < w - 16)
      ticks += `<text x="${at}" y="${h - 3}" text-anchor="${m ? "middle" : "start"}">${minutes(m)}</text>`;
  }
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.innerHTML = `<rect x="${left}" y="8" width="${w - left}" height="${foot - 8}" rx="4" fill="var(--bg)"/>
    ${[0, 1, 2].map(layer).join("")}
    <path d="M${left} ${foot}H${w}" stroke="var(--wall-a)"/>
    <text x="${left - 6}" y="19" text-anchor="end">${people(top)}</text>
    <text x="${left - 6}" y="${foot}" text-anchor="end">0</text>${ticks}`;
}

/* One trip, or the average of the arrivals, as one bar for each way. */
function group() {
  const wanted = $("cases").value;
  return models[policy].rows.filter((r) =>
    wanted in outcomes ? r.outcome === wanted : true,
  );
}
function shares(model) {
  if (visitor != null) {
    const r = model.rows[visitor];
    return {
      total: r.elapsed,
      note: outcomes[r.outcome](),
      bad: r.outcome !== "ontime",
      list: r.events.map((e) => [part(e.key), e.end - e.start]),
    };
  }
  const came = model.rows.filter((r) => ["ontime", "late"].includes(r.outcome));
  const sums = Object.fromEntries(Object.keys(parts).map((k) => [k, 0]));
  for (const r of came)
    for (const e of r.events) sums[part(e.key)] += e.end - e.start;
  return {
    total: came.length
      ? came.reduce((s, r) => s + r.elapsed, 0) / came.length
      : null,
    note: "",
    list: Object.entries(sums).map(([k, s]) => [k, s / (came.length || 1)]),
  };
}
function who() {
  const { summary } = models[policy],
    select = $("cases"),
    held = select.value || (visitor == null ? "average" : "");
  const came = summary.ontime + summary.late;
  select.replaceChildren(
    new Option(
      T(
        `도착한 ${came}명 평균`,
        `Average of ${came} arrivals`,
        `到着した${came}人の平均`,
      ),
      "average",
    ),
    ...Object.entries(outcomes).map(([key, label]) => {
      const o = new Option(`${label()} (${summary[key]})`, key);
      o.disabled = !summary[key];
      return o;
    }),
  );
  if (visitor != null && !(held in outcomes))
    select.add(
      new Option(
        T("선택한 방문자", "Chosen visitor", "選んだ来客"),
        "",
        true,
        true,
      ),
    );
  select.value = held;
  $("person").textContent = visitor == null ? "" : tag(visitor);
  for (const id of ["prev", "person", "next"]) $(id).hidden = visitor == null;
  const all = models.map(shares),
    longest = Math.max(1, ...all.map((s) => s.total ?? 0));
  $("bars").replaceChildren(
    ...all.map((s, k) => {
      const track = el("span", { className: "track" });
      for (const [kind, seconds] of s.list) {
        const bar = el("i", { className: kind });
        bar.style.width = (seconds / longest) * 100 + "%";
        track.append(bar);
      }
      return el(
        "button",
        {
          type: "button",
          "aria-pressed": String(k === policy),
          onclick: () => {
            choose(k);
            $("bars").children[k].focus({ preventScroll: true });
          },
        },
        el("span", { textContent: name(models[k].id) }),
        el(
          "span",
          {},
          el("strong", { textContent: clock(s.total) }),
          el("small", {
            className: s.bad ? "bad-text" : "",
            textContent: " " + s.note,
          }),
        ),
        track,
      );
    }),
  );
  const used = new Set(
    all.flatMap((s) => s.list.filter((x) => x[1] > 0).map((x) => x[0])),
  );
  legend(
    $("barKey"),
    Object.entries(parts)
      .filter(([k]) => used.has(k))
      .map(([k, label]) => [k, label()]),
  );
}
function follow(id) {
  pause();
  visitor = id;
  render();
  const r = models[policy].rows[id];
  // Open where this trip waits longest.
  const waits = r.events.filter((e) => queues.includes(e.key));
  const wait = waits.length
    ? waits.reduce((a, b) => (b.end - b.start > a.end - a.start ? b : a))
    : r.events[0];
  go(r.time + (wait.start + wait.end) / 2);
}
$("cases").onchange = () => {
  if ($("cases").value === "average") {
    visitor = null;
    render();
    go(time);
  } else follow(group()[0].id);
};
const browse = (n) => {
  const list = group(),
    i = list.findIndex((r) => r.id === visitor);
  follow(list[(i + n + list.length) % list.length].id);
};
$("prev").onclick = () => browse(-1);
$("next").onclick = () => browse(1);

function go(t) {
  time = Math.min(end, Math.max(0, t));
  picture.draw(models[policy].rows, time, visitor);
  $("clock").textContent = clock(time);
  $("seek").value = time;
  $("seek").setAttribute("aria-valuetext", clock(time));
  $("waiting").querySelector(":scope > i").style.left =
    `calc(44px + (100% - 44px) * ${time / end})`;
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
    go(time + ((now - last) / 1000) * +$("speed").value);
    last = now;
    if (time >= end) pause();
    else playing = requestAnimationFrame(step);
  };
  playing = requestAnimationFrame(step);
  face();
};
$("seek").oninput = () => {
  pause();
  go(+$("seek").value);
};

/* ---------- synthetic totals ---------- */
let revision = 0;
async function applyStats(file) {
  const id = ++revision;
  try {
    if (file?.size > 4096) throw Error();
    const data = calibrate(
      file
        ? JSON.parse(await file.text())
        : await (await fetch("./observations.json")).json(),
    );
    if (revision !== id) return;
    cfg.calibration = data;
    recalc();
  } catch (e) {
    if (revision !== id) return;
    $("statsNote").textContent =
      (e.message && !(e instanceof SyntaxError)
        ? e.message
        : T(
            "집계 파일을 읽을 수 없습니다.",
            "The totals could not be read.",
            "合計ファイルを読み取れませんでした。",
          )) +
      " " +
      T("설정은 그대로입니다.", "Nothing was changed.", "設定はそのままです。");
  }
}
$("openStats").onclick = () => $("stats").click();
$("stats").onchange = () => {
  if ($("stats").files[0]) applyStats($("stats").files[0]);
  $("stats").value = "";
};
$("sampleStats").onclick = () => applyStats();
$("clearStats").onclick = () => {
  revision++;
  delete cfg.calibration;
  recalc();
};

/* ---------- leaving ---------- */
function leaving() {
  const options = Object.fromEntries(
    Object.keys(exitDefaults).map((k) => [k, +$(k).value]),
  );
  study = {
    settings: options,
    policy: models[policy].id,
    ...exitStudy(models[policy], cfg, options),
  };
  const { selected, extra } = study;
  $("lanePick").replaceChildren(
    ...[selected, extra].map((r, i) =>
      el(
        "button",
        {
          type: "button",
          "aria-pressed": String(extraLane === !!i),
          onclick: () => {
            extraLane = !!i;
            leaving();
            $("lanePick").children[i].focus({ preventScroll: true });
          },
        },
        el("span", {
          textContent:
            T(
              `차로 ${r.lanes}개`,
              r.lanes === 1 ? "1 lane" : `${r.lanes} lanes`,
              `${r.lanes}車線`,
            ) + (i ? T(" (하나 더 열면)", " (one more)", "（1つ増やす）") : ""),
        }),
        el("b", {
          className: r.peak > options.ramp ? "bad-text" : "good-text",
          textContent: T(
            `최대 ${r.peak}대 대기`,
            `up to ${r.peak} waiting`,
            `最大 ${r.peak}台待ち`,
          ),
        }),
      ),
    ),
  );
  $("queues").replaceChildren(
    ...[selected, extra].map((r) =>
      el(
        "tr",
        {},
        ...[r.lanes, cars(r.peak), clock(r.p90), clock(r.overflow)].map((v) =>
          el("td", { textContent: v }),
        ),
      ),
    ),
  );
  const run = extraLane ? extra : selected;
  const car =
    visitor != null
      ? run.vehicles.find((v) => v.id === visitor)
      : run.vehicles.reduce((a, b) => (b.wait > a.wait ? b : a));
  $("returnCase").textContent =
    (visitor != null
      ? T("선택한 방문자 ", "Chosen visitor ", "選んだ来客 ")
      : T("가장 오래 기다린 차 ", "Longest wait: ", "最も長く待った車 ")) +
    tag(car.id) +
    " · " +
    [
      T("차까지 ", "to the car ", "車まで ") + clock(car.ready - car.release),
      T("출구 대기 ", "at the exit ", "出口の待ち ") + clock(car.wait),
      T("정산 ", "paying ", "精算 ") + clock(options.service),
    ].join(" · ");
  if (tab === "leaving") line();
}
function line() {
  const svg = $("queue").querySelector("svg"),
    { width: w, height: h } = svg.getBoundingClientRect();
  if (!w) return;
  const { selected, extra, settings } = study;
  const cap = settings.ramp,
    left = 44,
    foot = h - 22;
  const last = Math.max(selected.end, extra.end, 1),
    top = Math.max(selected.peak, extra.peak, cap) * 1.08;
  const x = (t) => left + (t / last) * (w - left),
    y = (n) => foot - (n / top) * (foot - 8);
  const curve = (r, close) =>
    r.series
      .map(([t, n], i) =>
        i
          ? `H${x(t).toFixed(1)}V${y(n).toFixed(1)}`
          : `M${x(t).toFixed(1)} ${y(n).toFixed(1)}`,
      )
      .join("") + (close ? `V${foot}H${left}Z` : "");
  const every = [10, 15, 30, 60].find((m) => x(m * 60) - left >= 56) ?? 120;
  let ticks = "";
  for (let m = 0; m * 60 <= last; m += every)
    if (x(m * 60) < w - 16)
      ticks += `<text x="${x(m * 60)}" y="${h - 4}" text-anchor="${m ? "middle" : "start"}">${minutes(m)}</text>`;
  const [main, other] = extraLane ? [extra, selected] : [selected, extra];
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.innerHTML = `<rect x="${left}" y="8" width="${w - left}" height="${foot - 8}" rx="4" fill="var(--bg)"/>
    <path d="${curve(main, true)}" fill="color-mix(in srgb, var(--blue) 35%, var(--bg))"/>
    <path d="${curve(main)}" fill="none" stroke="var(--blue)" stroke-width="2.4"/>
    <path d="${curve(other)}" fill="none" stroke="var(--mut)" stroke-width="1.8" stroke-dasharray="3 4"/>
    <path d="M${left} ${y(cap)}H${w}" stroke="var(--bad)" stroke-width="1.8"/>
    <path d="M${left} ${foot}H${w}" stroke="var(--wall-a)"/>
    ${[0, Math.round(Math.max(selected.peak, extra.peak, cap))].map((n) => `<text x="${left - 6}" y="${y(n) + (n ? 5 : 0)}" text-anchor="end">${cars(n)}</text>`).join("")}${ticks}`;
  legend($("queueKey"), [
    [
      "",
      T(`차로 ${main.lanes}개`, `Lanes: ${main.lanes}`, `${main.lanes}車線`),
      "var(--blue)",
    ],
    [
      "",
      T(`차로 ${other.lanes}개`, `Lanes: ${other.lanes}`, `${other.lanes}車線`),
      "repeating-linear-gradient(90deg, var(--mut) 0 3px, transparent 3px 6px)",
    ],
    [
      "line",
      T(`램프 ${cap}대`, `Ramp holds ${cap}`, `スロープ ${cap}台`),
      "var(--bad)",
    ],
  ]);
  inspect();
}
const queueAt = (r, t) => r.series.reduce((n, [s, v]) => (s <= t ? v : n), 0);
function inspect() {
  const { selected, extra, settings } = study;
  const last = Math.max(selected.end, extra.end, 1),
    t = (last * +$("probe").value) / 1000;
  const [main, other] = extraLane ? [extra, selected] : [selected, extra];
  const n = queueAt(main, t),
    over = Math.max(0, n - settings.ramp);
  $("queue").querySelector(":scope > i").style.left =
    `calc(44px + (100% - 44px) * ${t / last})`;
  $("probe").setAttribute("aria-valuetext", clock(t));
  $("qRead").textContent = [
    clock(t),
    T(`${n}대 대기`, `${n} waiting`, `${n}台待ち`),
    T(
      `차로 ${other.lanes}개면 ${queueAt(other, t)}대`,
      `${queueAt(other, t)} with ${other.lanes} ${other.lanes === 1 ? "lane" : "lanes"}`,
      `${other.lanes}車線なら ${queueAt(other, t)}台`,
    ),
  ].join(" · ");
  $("slots").replaceChildren(
    ...Array.from({ length: settings.ramp }, (_, i) =>
      el("i", { className: i < n ? "on" : "" }),
    ),
    ...(over
      ? [
          el("strong", {
            className: "bad-text",
            textContent: T(
              `램프 밖에 ${over}대`,
              `${over} outside the ramp`,
              `スロープの外に ${over}台`,
            ),
          }),
        ]
      : []),
  );
}
$("probe").oninput = inspect;
function toPeak() {
  const run = extraLane ? study.extra : study.selected;
  const last = Math.max(study.selected.end, study.extra.end, 1);
  const at = run.series.find(([, n]) => n === run.peak)[0];
  $("probe").value = (1000 * Math.min(last, at + 0.000001)) / last;
}
for (const key of Object.keys(exitDefaults))
  $(key).onchange = () => {
    leaving();
    toPeak();
    line();
    keep();
  };

/* ---------- tabs, choices, export ---------- */
const labels = {
  arriving: () => T("도착할 때", "Arriving", "到着のとき"),
  leaving: () => T("나갈 때", "Leaving", "帰るとき"),
};
function tabs() {
  $("tabs").replaceChildren(
    ...Object.entries(labels).map(([key, label]) =>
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
          show(key);
          $("tab-" + key).focus();
        },
        onkeydown: (e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          const other = tab === "arriving" ? "leaving" : "arriving";
          show(other);
          $("tab-" + other).focus();
        },
      }),
    ),
  );
  for (const key of Object.keys(labels)) $(key).hidden = key !== tab;
  $("policies").hidden = tab !== "arriving";
  $("lanePick").hidden = tab !== "leaving";
}
function show(next) {
  pause();
  tab = next;
  tabs();
  resize();
  keep();
}
function resize() {
  if (tab === "leaving") return line();
  picture = section($("section"), legsFor(cfg), places());
  chart();
  go(time);
}
function options() {
  const fill = (id, list) => {
    const held = $(id).value;
    $(id).replaceChildren(...list.map(([v, text]) => new Option(text, v)));
    if (held) $(id).value = held;
  };
  fill(
    "distance",
    trip
      ? [["", trip.walk + " m · IFC"]]
      : [
          [60, "A", 60],
          [120, "B", 120],
          [160, "C", 160],
        ].map(([v, zone, m]) => [
          v,
          T(
            `${zone} 구역 · ${m} m`,
            `Zone ${zone} · ${m} m`,
            `${zone}区画・${m} m`,
          ),
        ]),
  );
  fill("access", [
    ["mixed", T("혼합", "Mixed", "混在")],
    ["approved", T("모두 사전 승인", "All approved ahead", "全員が事前承認")],
    [
      "host",
      T("모두 담당자 확인", "All confirmed by the host", "全員が担当者確認"),
    ],
    ["denied", T("모두 거절", "All refused", "全員が拒否")],
  ]);
  fill("units", [
    [1, T("1자리 · 걸어서", "1 place, on foot", "1人分・徒歩")],
    [2, T("2자리 · 휠체어", "2 places, wheelchair", "2人分・車いす")],
    [
      3,
      T(
        "3자리 · 휠체어와 동반자",
        "3 places, wheelchair and companion",
        "3人分・車いすと同伴者",
      ),
    ],
  ]);
  $("way").replaceChildren(
    ...Object.keys(ways).map((id, k) => new Option(name(id), k)),
  );
  $("way").value = policy;
  fill(
    "meeting",
    [30, 60, 90].map((m) => [
      m,
      T(`시작 ${m}분 뒤`, `${m} min from the start`, `開始から${m}分後`),
    ]),
  );
  fill(
    "spread",
    [0, 8, 30, 60].map((m) => [
      m,
      m ? minutes(m) : T("모두 동시에", "All at once", "全員同時"),
    ]),
  );
  fill(
    "lanes",
    [1, 2, 3].map((n) => [n, T(`${n}개`, String(n), `${n}車線`)]),
  );
  fill("service", [
    [5, T("5초 · 사전 정산", "5 s, paid ahead", "5秒・事前精算")],
    [16, T("16초 · 출구 정산", "16 s, at the exit", "16秒・出口で精算")],
    [30, T("30초 · 느린 정산", "30 s, slow", "30秒・遅い精算")],
  ]);
  fill(
    "ramp",
    [6, 12, 24, 48].map((n) => [n, cars(n)]),
  );
  const box = $("source");
  box.hidden = !trip && !missing;
  if (missing)
    box.textContent = T(
      "도면에서 가져온 경로가 없어 예시 경로를 표시합니다.",
      "No route came over from the plan check, so this is the example trip.",
      "図面から渡された経路がないため、サンプルの経路を表示しています。",
    );
  if (trip) {
    const rides = trip.legs.filter((l) => l.kind === "lift").length,
      stairs = trip.legs.filter((l) => l.kind === "stairs").length,
      p = trip.profile;
    box.replaceChildren(
      el("span", {
        textContent: [
          trip.synthetic
            ? T(
                "예시 도면의 경로",
                "Route from a sample plan",
                "サンプル図面の経路",
              )
            : T("내 도면의 경로", "Route from your plan", "開いた図面の経路"),
          trip.walk + " m",
          rides &&
            T(`승강기 ${rides}회`, `lift ×${rides}`, `エレベーター${rides}回`),
          stairs &&
            T(`계단 ${stairs}회`, `stairs ×${stairs}`, `階段${stairs}回`),
          p.width &&
            T(`폭 ${p.width} m`, `${p.width} m wide`, `幅 ${p.width} m`),
        ]
          .filter(Boolean)
          .join(" · "),
      }),
      el("button", {
        id: "clearTrip",
        type: "button",
        textContent: T(
          "예시로 돌아가기",
          "Back to the example",
          "サンプルに戻る",
        ),
        onclick: () => {
          sessionStorage.removeItem(transferKey);
          trip = null;
          history.replaceState(null, "", link("arrival.html"));
          $("units").disabled = $("distance").disabled = false;
          $("distance").replaceChildren();
          $("tripNote").hidden = true;
          options();
          reset();
          keep();
        },
      }),
    );
    $("tripNote").hidden = !!p.width;
    $("tripNote").textContent = T(
      "휠체어는 도면 점검에서 폭을 고른 경로로만 계산합니다.",
      "For a wheelchair, choose a width in the plan check first.",
      "車いすは、図面点検で幅を選んだ経路だけで計算します。",
    );
  }
}
/* The settings go into the address. The trip of a plan and the totals of a
   file stay out of it. */
const settings = () => [
  "rate",
  "deadline",
  "pace",
  "access",
  "units",
  ...(trip ? [] : ["distance"]),
  ...Object.keys(exitDefaults),
];
const usual = (key) =>
  String(
    {
      ...defaults,
      ...exitDefaults,
      units: trip?.profile.width ? 2 : 1,
      ...(trip?.profile.width ? { pace: 0.9 } : {}),
    }[key],
  );
function keep() {
  address({
    ...Object.fromEntries(
      settings().map((key) => [
        key,
        $(key).value === usual(key) ? null : $(key).value,
      ]),
    ),
    ...(trip ? { distance: null } : {}),
    way: policy ? models[policy].id : null,
    tab: tab === "leaving" ? tab : null,
  });
}
function recall(asked) {
  for (const key of settings()) {
    const value = asked.get(key),
      input = $(key);
    if (!value || input.disabled) continue;
    if (
      input.options
        ? [...input.options].some((o) => o.value === value)
        : Number.isFinite(+value)
    )
      input.value = value;
  }
  policy = Math.max(0, Object.keys(ways).indexOf(asked.get("way")));
  $("way").value = policy;
  recalc();
  toPeak();
  if (tab === "leaving") line();
}
function reset() {
  revision++;
  cfg = { ...defaults };
  if (trip?.profile.width) cfg.pace = 0.9;
  for (const key of ["rate", "deadline", "pace", "access"])
    $(key).value = cfg[key];
  if (!trip) $("distance").value = cfg.distance;
  $("units").value = trip?.profile.width ? 2 : 1;
  $("units").disabled = !!trip && !trip.profile.width;
  $("distance").disabled = !!trip;
  for (const [k, v] of Object.entries(exitDefaults)) $(k).value = v;
  visitor = null;
  policy = 0;
  $("way").value = 0;
  extraLane = false;
  $("cases").value = "average";
  recalc();
  toPeak();
  if (tab === "leaving") line();
}
$("way").onchange = () => {
  policy = +$("way").value;
  render();
  toPeak();
  line();
  keep();
};
$("reset").onclick = () => {
  reset();
  keep();
};
for (const id of ["rate", "pace", "deadline"]) {
  $(id).oninput = () => recalc(true);
  $(id).onchange = keep;
}
for (const id of ["distance", "access", "units"])
  $(id).onchange = () => {
    recalc(true);
    keep();
  };
$("save").onclick = () =>
  download("arrivals.json", {
    schema: "arrival/3",
    synthetic: true,
    units: "seconds, metres",
    settings: cfg,
    legs: legsFor(cfg),
    models,
    departure: study,
  });

if (location.hash === "#ifc") {
  try {
    trip = readTrip(sessionStorage.getItem(transferKey));
  } catch {}
  missing = !trip;
}
const asked = new URLSearchParams(location.search);
if (location.hash === "#exits" || asked.get("tab") === "leaving")
  tab = "leaving";
cfg = { ...defaults };
options();
tabs();
reset();
recall(asked);
let seen = 0;
new ResizeObserver(([entry]) => {
  const width = Math.round(entry.contentRect.width);
  if (width !== seen) requestAnimationFrame(resize);
  seen = width;
}).observe(document.body);
onLang(() => {
  options();
  tabs();
  render();
  resize();
});
reveal();
