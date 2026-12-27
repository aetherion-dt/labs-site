import { T } from "./lang.js";

export function calibrate(input) {
  const keys = [
    "schema",
    "synthetic",
    "count",
    "walkMetres",
    "walkSeconds",
    "deskSeconds",
  ];
  if (
    !input ||
    Object.keys(input).length !== keys.length ||
    input.schema !== "synthetic-aggregate/1" ||
    input.synthetic !== true ||
    !Number.isSafeInteger(input.count) ||
    input.count < 20 ||
    keys.slice(3).some((k) => !Number.isFinite(input[k]) || input[k] <= 0)
  )
    throw Error(
      T(
        "예제와 같은 여섯 항목의 합성 집계 파일이 아닙니다.",
        "This is not a synthetic total with the six fields of the example.",
        "サンプルと同じ6項目の合成集計ファイルではありません。",
      ),
    );
  const pace = input.walkMetres / input.walkSeconds,
    deskMean = input.deskSeconds / input.count;
  if (!(pace >= 0.6 && pace <= 1.8 && deskMean >= 5 && deskMean <= 180))
    throw Error(
      T(
        "걷는 속도는 0.6~1.8 m/s, 창구 처리는 5~180초여야 합니다.",
        "Walking must come to 0.6–1.8 m/s and the desk to 5–180 s.",
        "歩く速さは0.6～1.8 m/s、窓口は5～180秒である必要があります。",
      ),
    );
  return { synthetic: true, pace, deskMean };
}
