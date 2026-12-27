import { T, lang, languages, onLang, setLang } from "./lang.js";

/* Header, language and theme for every page. Fixed text sits in the markup in
   English, with data-ko and data-ja beside it; data-label="ko|en|ja" does the
   same for names that only assistive technology reads. */
const root = document.documentElement;
const pages = [
  ["index.html", "길찾기", "Routes", "経路"],
  ["building.html", "도면 점검", "Plan check", "図面点検"],
  ["robots.html", "로봇", "Robots", "ロボット"],
  ["arrival.html", "도착", "Arrivals", "到着"],
  ["studio.html", "안내판", "Signs", "案内板"],
];
const themeKey = "labs-theme";
function saved() {
  try {
    return localStorage.getItem(themeKey);
  } catch {
    return null;
  }
}
const system = matchMedia("(prefers-color-scheme: dark)");
const themeListeners = [];
export const onTheme = (fn) => themeListeners.push(fn);
function paint() {
  const dark = saved() ? saved() === "dark" : system.matches;
  root.dataset.theme = dark ? "dark" : "light";
  label();
  themeListeners.forEach((fn) => fn());
}

/* On Back or reload browsers fill the fields with earlier values, and the wrong
   ones where a script has added fields. The address says what was set. */
for (const field of document.querySelectorAll("select, input"))
  if (field.options) {
    const usual = [...field.options].findIndex((o) => o.defaultSelected);
    if (field.length) field.selectedIndex = Math.max(0, usual);
  } else if (field.type === "checkbox") field.checked = field.defaultChecked;
  else if (field.type !== "file") field.value = field.defaultValue;

const mast = document.querySelector(".mast");
const nav = document.createElement("nav"),
  brand = document.createElement("a"),
  language = document.createElement("select"),
  theme = document.createElement("button");
brand.className = "brand";
brand.textContent = "AETHERION\u2002/\u2002WAYFINDING";
theme.id = "theme";
theme.type = "button";
language.id = "language";
for (const [code, name] of Object.entries(languages))
  language.add(new Option(name, code));
mast?.append(brand, nav, language, theme);

/* A list or card that gets shorter keeps its height, so that the page below
   and the scroll position stay where they are. A new width starts again. */
export function keepHeight(node) {
  if (node.dataset.width !== String(innerWidth)) {
    node.dataset.width = innerWidth;
    node.style.minHeight = "";
  }
  node.style.minHeight = node.offsetHeight + "px";
}

const here = location.pathname
  .split("/")
  .pop()
  .replace(/\.html$/, "");
/* Keep the language in links only when this page was opened with one. */
export function link(page) {
  const asked = new URLSearchParams(location.search).has("lang");
  return page + (asked ? "?lang=" + lang : "");
}
/* What a visitor changed goes into the address, so a reload, Back or a shared
   link opens the same page again. Null takes a value out: it is the usual one,
   or it belongs to a file somebody opened. */
export function address(values) {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries(values))
    if (value == null) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  if (url.href !== location.href) history.replaceState(null, "", url);
}
// No address can hold a file, so the page says where an opened plan is.
export const whereKept = (inTab) =>
  inTab
    ? T(
        "이 탭에만 남아 있습니다. 새로고침하면 선택이 처음으로 돌아가고, 링크로는 예시가 열립니다.",
        "Stays in this tab only. A reload resets your choices, and a link opens the sample.",
        "このタブにだけ残ります。再読み込みすると選択は最初に戻り、リンクではサンプルが開きます。",
      )
    : T(
        "지금 이 화면에만 열려 있습니다. 새로고침하거나 다른 페이지로 가면 파일을 다시 열어 주세요.",
        "Open on this page only. After a reload or on another page, open the file again.",
        "今の画面でだけ開いています。再読み込みや別のページでは、ファイルを開き直してください。",
      );
const links = pages.map(([page, ...names]) => {
  const a = document.createElement("a");
  const own = page.replace(".html", "");
  if ((here || "index") === own || (own === "studio" && here === "grid"))
    a.setAttribute("aria-current", "page");
  nav.append(a);
  return { a, page, names };
});
function label() {
  const dark = root.dataset.theme === "dark";
  theme.textContent = dark ? "☀" : "☾";
  theme.setAttribute(
    "aria-label",
    dark
      ? T("밝은 화면으로", "Switch to light", "明るい画面にする")
      : T("어두운 화면으로", "Switch to dark", "暗い画面にする"),
  );
}
function words() {
  root.lang = lang;
  language.value = lang;
  language.setAttribute("aria-label", T("언어", "Language", "言語"));
  nav.setAttribute("aria-label", T("페이지", "Pages", "ページ"));
  brand.href = link("index.html");
  for (const { a, page, names } of links) {
    a.href = link(page);
    a.textContent = T(...names);
  }
  for (const node of document.querySelectorAll("[data-ko]")) {
    node.dataset.en ??= node.textContent.trim().replace(/\s+/g, " ");
    node.textContent = node.dataset[lang];
  }
  for (const node of document.querySelectorAll("[data-label]"))
    node.setAttribute("aria-label", T(...node.dataset.label.split("|")));
  for (const a of document.querySelectorAll("a[data-page]"))
    a.href = link(a.dataset.page);
  label();
}
onLang(words);
language.onchange = () => {
  setLang(language.value);
  const url = new URL(location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
    words();
  }
};
theme.onclick = () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(themeKey, next);
    paint();
  } catch {
    root.dataset.theme = next;
    label();
    themeListeners.forEach((fn) => fn());
  }
};
system.addEventListener("change", paint);
addEventListener("storage", (e) => {
  if (e.key === themeKey || e.key === null) paint();
});
paint();
words();
// The title can show now. Each page calls reveal() when the rest works.
root.classList.add("titled");
export const reveal = () => root.classList.add("ready");

// Small DOM helpers shared by the pages.
export const $ = (id) => document.getElementById(id);
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props))
    if (key in node && key !== "list") node[key] = value;
    else if (value != null && value !== false) node.setAttribute(key, value);
  node.append(...children.filter((c) => c != null && c !== false));
  return node;
}
/* Taking the focused row out of a list makes the browser lay out the page while
   the list is empty, which pulls a long page up. So the focus leaves first. */
export function refill(list, ...rows) {
  if (list.contains(document.activeElement)) document.activeElement.blur();
  list.replaceChildren(...rows);
}
export function download(name, data) {
  const a = el("a", {
    download: name,
    href: URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 1)], { type: "application/json" }),
    ),
  });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
export const still = matchMedia("(prefers-reduced-motion: reduce)");

// Line icons drawn with one stroke width, so arrows match each other.
const shapes = {
  ahead: "M12 20V5M6 11l6-6 6 6",
  left: "M18 20v-9H5M10 6l-5 5 5 5",
  right: "M6 20v-9h13M14 6l5 5-5 5",
  back: "M7 20V9a5 5 0 0 1 10 0v9M13 14l4 4 4-4",
  lift: "M5 3h14v18H5zM9 10l3-3 3 3M9 14l3 3 3-3",
  up: "M3 20h5v-5h5v-5h5V5h3",
  down: "M21 20h-5v-5h-5v-5H6V5H3",
  goal: "M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.800-6 11-6 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  turn: "M20 12a8 8 0 1 1-2.500-5.800M20 3v5h-5",
  spread: "M12 3v6M9 6l3-3 3 3M4 12h16M12 15v6M9 18l3 3 3-3",
  swap: "M8 20V5M4 9l4-4 4 4M16 4v15M12 15l4 4 4-4",
  prev: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  sooner: "M6 15l6-6 6 6",
  play: "M8 5l11 7-11 7z",
  pause: "M8 5v14M16 5v14",
};
export function icon(name) {
  const ns = "http://www.w3.org/2000/svg",
    svg = document.createElementNS(ns, "svg"),
    path = document.createElementNS(ns, "path");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "icon");
  path.setAttribute("d", shapes[name]);
  svg.append(path);
  return svg;
}
for (const node of document.querySelectorAll("[data-icon]"))
  node.append(icon(node.dataset.icon));
