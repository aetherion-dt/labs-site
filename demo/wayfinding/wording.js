import { T, lang } from "./lang.js";

// Room names of the sample office. Names in other files are shown as written.
const known = {
  "Main entrance": ["정문", "正面玄関"],
  Lobby: ["로비", "ロビー"],
  Cafe: ["카페", "カフェ"],
  Toilets: ["화장실", "トイレ"],
  Stairs: ["계단실", "階段"],
  Lift: ["승강기", "エレベーター"],
  Corridor: ["복도", "廊下"],
  "East corridor": ["동쪽 복도", "東廊下"],
  "Service corridor": ["업무용 복도", "業務用通路"],
  Foyer: ["전실", "前室"],
  "Meeting room": ["회의실", "会議室"],
  Boardroom: ["대회의실", "大会議室"],
  "Reception office": ["안내 사무실", "受付事務室"],
  "Open office": ["사무실", "執務室"],
  "Design studio": ["디자인실", "デザイン室"],
  Workshop: ["작업실", "作業室"],
  "Parcel room": ["택배실", "荷物室"],
  "Print room": ["출력실", "印刷室"],
  "Server room": ["서버실", "サーバー室"],
  "Robot bay": ["로봇 대기실", "ロボット待機室"],
  "Goods in": ["물품 반입구", "搬入口"],
  Kitchen: ["탕비실", "給湯室"],
  Pantry: ["다과실", "パントリー"],
  Store: ["창고", "倉庫"],
  Reception: ["접수처", "受付"],
  "Waiting room": ["대기실", "待合室"],
  "Treatment 1": ["처치실 1", "処置室 1"],
  "Treatment 2": ["처치실 2", "処置室 2"],
  Toilet: ["화장실", "トイレ"],
  "Staff room": ["직원실", "職員室"],
  Storage: ["창고", "倉庫"],
};
export function roomName(room) {
  const raw = room.description || room.name || "";
  if (!raw) return T("이름 없는 공간", "Unnamed room", "名前のない部屋");
  return lang !== "en" && Object.hasOwn(known, raw)
    ? known[raw][lang === "ko" ? 0 : 1]
    : raw;
}
export const roomNumber = (room) =>
  room.description && room.name !== room.description ? room.name : "";
export const roomTitle = (room) =>
  [roomNumber(room), roomName(room)].filter(Boolean).join(" ");
export const floorName = (f) => T(f + 1 + "층", f + 1 + "F", f + 1 + "階");
// Half metres appear on the finer grid of a drawn plan.
export const metres = (
  v,
  digits = Math.abs(v - Math.round(v)) > 0.05 ? 1 : 0,
) => v.toFixed(digits) + " m";
export const list = (items) => items.join(T(", ", ", ", "、"));

export const roomOf = (g, index) => g.meta.spaces[index - 1];
export const doorOf = (g, index) => g.meta.doors[index - 1];
// Whether a drawing of one floor shows any of the way; passing in a lift is not.
export const walksOn = (g, way, f) =>
  !!way?.steps.some((e) => e.kind === "walk" && g.nodes[e.from].f === f);
/* A door is known by the rooms on both sides; D numbers match the drawing. */
export function doorPlace(g, door) {
  return door.adjacent
    ? door.adjacent.map((i) => roomName(roomOf(g, i))).join(" – ")
    : door.f == null
      ? T("위치 미상", "place unknown", "位置不明")
      : floorName(door.f);
}
export const doorTitle = (g, door) =>
  "D" + door.index + " " + doorPlace(g, door);

// Doors of a drawn plan sit on the lines of the grid that routes run on.
export const gridNote = ({ meta, step }) =>
  T(
    ` · 문 ${meta.plan.moved}개를 ${step} m 격자에 맞춰 최대 ${metres(meta.plan.most, 2)} 옮겨 계산`,
    ` · ${meta.plan.moved} doors moved by up to ${metres(meta.plan.most, 2)} to fit the ${step} m grid`,
    ` · 扉${meta.plan.moved}か所を ${step} m グリッドに合わせ、最大 ${metres(meta.plan.most, 2)} ずらして計算`,
  );

// One sentence per obstacle, ready to stand alone.
export function barrierText(g, b, width) {
  const need = width ? metres(width, 2) : "";
  if (b.type === "lift")
    return T(
      "승강기가 운행하지 않습니다.",
      "The lift is out of service.",
      "エレベーターが止まっています。",
    );
  if (b.type === "room")
    return T(
      `${roomTitle(roomOf(g, b.room))}: 방문자에게 열려 있지 않습니다.`,
      `${roomTitle(roomOf(g, b.room))} is not open to visitors.`,
      `${roomTitle(roomOf(g, b.room))}は来訪者に開放されていません。`,
    );
  if (b.door) {
    const name = doorTitle(g, doorOf(g, b.door));
    if (b.type === "closed")
      return T(
        `문 ${name}: 닫혀 있습니다.`,
        `Door ${name} is closed.`,
        `扉 ${name} が閉まっています。`,
      );
    if (b.type === "step")
      return T(
        `문 ${name}: 단차가 있어 바퀴로는 지날 수 없습니다.`,
        `Door ${name} has a step, which stops wheels.`,
        `扉 ${name} には段差があり、車輪では通れません。`,
      );
    if (b.type === "steep")
      return T(
        `문 ${name}: 경사 ${b.value}%. 바퀴로는 8%까지만 지날 수 있다고 봅니다.`,
        `Door ${name} slopes by ${b.value}%. Wheels are held to be stopped above 8%.`,
        `扉 ${name} の勾配は ${b.value}% です。車輪では8%までとみなします。`,
      );
    if (b.type === "unknown")
      return T(
        `문 ${name}: 통과 가능한 폭을 알 수 없습니다. 문을 열고 실제로 지나갈 수 있는 폭을 재세요.`,
        `Door ${name} has no recorded clear width, so it is not counted as passable until someone measures it.`,
        `扉 ${name} には有効幅の記録がありません。測るまでは通れるとみなしません。`,
      );
    return T(
      `문 ${name}: 유효 폭 ${metres(b.value, 2)}. 필요한 ${need}보다 좁습니다.`,
      `Door ${name} is ${metres(b.value, 2)} clear, narrower than the ${need} needed.`,
      `扉 ${name} の有効幅は ${metres(b.value, 2)} で、必要な ${need} より狭いです。`,
    );
  }
  return {
    "assumed-door": T(
      "입력한 문 폭이 필요한 폭보다 좁습니다. 이 파일에는 문이 없어 모든 구간에 같은 폭을 적용합니다.",
      "The door width you set is narrower than needed. This file has no doors, so one width applies everywhere.",
      "入力した扉幅が必要な幅より狭いです。このファイルには扉がないため、全区間に同じ幅を使います。",
    ),
    "assumed-sill": T(
      "입력한 문턱이 20 mm를 넘습니다.",
      "The door sill you set is higher than 20 mm.",
      "入力した段差が20 mmを超えています。",
    ),
    "assumed-slope": T(
      "입력한 경사가 8%를 넘습니다.",
      "The slope you set is steeper than 8%.",
      "入力した勾配が8%を超えています。",
    ),
  }[b.type];
}
// Nothing but missing door widths in the way: that is "not known", not "no".
export const unmeasured = (barriers) =>
  barriers.length > 0 && barriers.every((b) => b.type === "unknown");
export const mustMeasure = () =>
  T("문 폭을 확인하세요", "Measure first", "計測が必要です");
// A way runs from the edge of one room to the edge of the other.
export const edgeNote = () =>
  T(
    "두 방 안에서 걷는 거리는 제외",
    "the walk inside the two rooms is left out",
    "2つの部屋の中を歩く分は含まない",
  );
export const noWay = () =>
  T(
    "이어진 길이 없습니다. 바닥이나 층 연결이 끊겼거나 통로가 너무 좁습니다.",
    "No connected way. The floor or the link between floors is missing, or the passage is too narrow.",
    "つながった経路がありません。床や階の接続が途切れているか、通路が狭すぎます。",
  );

export function stepText(leg, legs, i) {
  const m = metres(leg.metres, leg.metres % 1 ? 1 : 0);
  if (leg.kind === "lift")
    return T(
      `승강기로 ${floorName(leg.toFloor)}까지`,
      `Take the lift to ${floorName(leg.toFloor)}`,
      `エレベーターで${floorName(leg.toFloor)}へ`,
    );
  if (leg.kind === "stairs")
    return T(
      `계단으로 ${floorName(leg.toFloor)}까지`,
      `Take the stairs ${leg.up > 0 ? "up" : "down"} to ${floorName(leg.toFloor)}`,
      `階段で${floorName(leg.toFloor)}へ`,
    );
  const lift = legs[i - 1]?.kind === "lift";
  return {
    start: T(`앞으로 ${m}`, `Go ${m}`, `前へ ${m}`),
    ahead: T(`계속 ${m}`, `Continue ${m}`, `そのまま ${m}`),
    left: T(`왼쪽으로 꺾어 ${m}`, `Turn left, ${m}`, `左へ曲がって ${m}`),
    right: T(`오른쪽으로 꺾어 ${m}`, `Turn right, ${m}`, `右へ曲がって ${m}`),
    back: T(`뒤로 돌아 ${m}`, `Turn back, ${m}`, `引き返して ${m}`),
    exit: T(
      `${lift ? "승강기" : "계단"}에서 나와 ${m}`,
      `Leave the ${lift ? "lift" : "stairs"}, ${m}`,
      `${lift ? "エレベーター" : "階段"}を出て ${m}`,
    ),
  }[leg.turn];
}
export const stepIcon = (leg) =>
  leg.kind === "walk"
    ? ({ left: "left", right: "right", back: "back" }[leg.turn] ?? "ahead")
    : leg.kind === "lift"
      ? "lift"
      : leg.up > 0
        ? "up"
        : "down";
// Rooms walked through and doors passed on one leg.
export function stepPlace(g, leg) {
  if (leg.kind !== "walk")
    return floorName(leg.fromFloor) + " → " + floorName(leg.toFloor);
  const rooms = leg.rooms.map((r) => roomName(roomOf(g, r)));
  const doors = leg.doors.length
    ? " · " +
      T("문 ", leg.doors.length > 1 ? "doors " : "door ", "扉 ") +
      list(leg.doors.map((d) => "D" + d))
    : "";
  return rooms.join(" → ") + doors;
}
