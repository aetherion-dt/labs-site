// Language choice shared by every page. Also runs in the parser worker and in
// Node, where there is no page and English is used unless setLang says so.
export const languages = { ko: "한국어", en: "English", ja: "日本語" };
const known = (v) => Object.hasOwn(languages, v);
const key = "labs-language";
function stored() {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function pick() {
  if (typeof document === "undefined") return "en";
  const asked = new URLSearchParams(location.search).get("lang");
  if (known(asked)) return asked;
  if (known(stored())) return stored();
  return (
    (navigator.languages ?? [navigator.language])
      .map((l) => String(l).toLowerCase().split("-")[0])
      .find(known) ?? "en"
  );
}
export let lang = pick();
export const T = (ko, en, ja) => ({ ko, en, ja })[lang];
const listeners = [];
export const onLang = (fn) => listeners.push(fn);
export function setLang(next) {
  if (!known(next)) return;
  lang = next;
  if (typeof document === "undefined") return;
  try {
    localStorage.setItem(key, next);
  } catch {}
  listeners.forEach((fn) => fn());
}
// Thousands separators and decimals read the same in all three languages.
export const num = (value, digits = 0) =>
  Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  });
