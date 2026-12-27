import { T, lang } from "./lang.js";
import { readPlan } from "./plan-file.js";

// A parsed model is a list of shapes in local metres. Files keep each vertex
// once, in tenths of a millimetre, so the sample opens without the IFC parser.
const round = (v) => Math.round(v * 1e4) / 1e4;
export function pack(pieces) {
  return pieces.map((p) => {
    if (!p.triangles) return p;
    const seen = new Map(),
      v = [];
    const t = p.triangles.flat().map((q) => {
      const c = q.map(round),
        id = c.join();
      if (!seen.has(id)) {
        seen.set(id, seen.size);
        v.push(...c);
      }
      return seen.get(id);
    });
    return { kind: p.kind, ref: p.ref, v, t };
  });
}
export function unpack(items) {
  return items.map((p) => {
    if (!p.v) return p;
    const points = [],
      lo = [Infinity, Infinity, Infinity],
      hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < p.v.length; i += 3) {
      const q = p.v.slice(i, i + 3);
      points.push(q);
      q.forEach((n, a) => {
        lo[a] = Math.min(lo[a], n);
        hi[a] = Math.max(hi[a], n);
      });
    }
    const triangles = [];
    for (let i = 0; i < p.t.length; i += 3)
      triangles.push([points[p.t[i]], points[p.t[i + 1]], points[p.t[i + 2]]]);
    return { kind: p.kind, ref: p.ref, lo, hi, triangles };
  });
}

/* An opened file stays with this tab, so the other pages can use it too. It is
   gone when the tab closes. False if there is no room for it. */
const key = "wayfinding.model";
export function keep(pieces) {
  try {
    sessionStorage.removeItem(key);
    if (pieces) sessionStorage.setItem(key, JSON.stringify(pack(pieces)));
    return true;
  } catch {
    return false;
  }
}
export function kept() {
  try {
    const items = JSON.parse(sessionStorage.getItem(key));
    return items && unpack(items);
  } catch {
    return null;
  }
}

const beside = (name) => new URL(name, import.meta.url).href;
export async function openSample() {
  const reply = await fetch(beside("./office.json")).catch(() => null);
  if (!reply?.ok)
    throw Error(
      T(
        "예시 건물을 불러오지 못했습니다. 새로고침해 주세요.",
        "The sample building did not load. Reload the page.",
        "サンプルの建物を読み込めませんでした。再読み込みしてください。",
      ),
    );
  return unpack(await reply.json());
}
// What a visitor picks: an IFC model or a plan drawn in Floorplan Engine.
export async function openFile(file) {
  const plan = /^\s*[{[]/.test(await file.slice(0, 200).text());
  return plan ? unpack(readPlan(await file.text())) : openIfc(file);
}
// Parses in a separate worker. The file never leaves this browser.
export async function openIfc(source) {
  if (source?.size > 20000000)
    throw Error(
      T(
        "20 MB 이하의 IFC 파일을 선택하세요.",
        "Choose an IFC file of 20 MB or less.",
        "20 MB以下のIFCファイルを選んでください。",
      ),
    );
  const bytes = new Uint8Array(
    await (typeof source === "string"
      ? fetch(beside(source)).then((r) => r.arrayBuffer())
      : source.arrayBuffer()),
  );
  if (!new TextDecoder().decode(bytes.slice(0, 100)).includes("ISO-10303-21"))
    throw Error(
      T(
        "IFC 파일이 아닙니다. 확장자가 .ifc인 STEP 형식 파일이 필요합니다.",
        "This is not an IFC file. A STEP file ending in .ifc is needed.",
        "IFCファイルではありません。拡張子が.ifcのSTEP形式が必要です。",
      ),
    );
  return new Promise((resolve, reject) => {
    const worker = new Worker(beside("./ifc-worker.js"), { type: "module" });
    const done = (error, pieces) => {
      clearTimeout(timer);
      worker.terminate();
      if (error) reject(Error(error));
      else resolve(pieces);
    };
    const timer = setTimeout(
      () =>
        done(
          T(
            "30초 안에 읽지 못했습니다. 층이나 구역별로 나눈 파일로 다시 시도하세요.",
            "Reading took longer than 30 seconds. Try a file split by floor or zone.",
            "30秒以内に読み込めませんでした。階や区画ごとに分けたファイルでお試しください。",
          ),
        ),
      30000,
    );
    worker.onmessage = (e) => done(e.data.error, e.data.pieces);
    worker.onerror = () =>
      done(
        T(
          "IFC 해석 모듈을 불러오지 못했습니다. 설치 상태를 확인하세요.",
          "The IFC reader did not load. Check the installation.",
          "IFC解析モジュールを読み込めませんでした。インストール状態を確認してください。",
        ),
      );
    worker.postMessage({ bytes, lang }, [bytes.buffer]);
  });
}
