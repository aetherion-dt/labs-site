import * as W from "./web-ifc-api.js";
import { extract } from "./building-core.js";
import { T, setLang } from "./lang.js";
self.onmessage = async ({ data }) => {
  setLang(data.lang);
  try {
    const api = new W.IfcAPI();
    api.SetWasmPath(new URL("./", import.meta.url).href, true);
    await api.Init(undefined, true);
    self.postMessage({ pieces: await extract(W, api, data.bytes) });
  } catch (e) {
    self.postMessage({
      error: e?.expected
        ? e.message
        : T(
            "IFC 형상을 해석하지 못했습니다. 다른 버전으로 내보내거나 구역을 나눠 보세요.",
            "The IFC geometry could not be read. Try another export version or a smaller zone.",
            "IFCの形状を解析できませんでした。別のバージョンで書き出すか、区画を分けてお試しください。",
          ),
    });
  }
};
