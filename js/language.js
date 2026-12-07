const C = window.SITE_CONFIG;
const STORAGE_PREFIX = "rediscover-rajagala:";
const readStore = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(STORAGE_PREFIX + key)) ?? fallback; }
  catch { return fallback; }
};
function writeStore(key, value) {
  try { localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value)); return true; }
  catch { return false; }
}
const preferred = new URLSearchParams(location.search).get("lang") || readStore("language","en");
const language = preferred === "si" ? "si" : "en";
document.documentElement.lang = language;
const t = (english, sinhala) => Array.isArray(english)
  ? (language === "si" ? english[1] || english[0] : english[0])
  : (language === "si" ? sinhala || english : english);
const esc = value => String(value ?? "").replace(/[&<>"']/g, character => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[character]));
const x = (english, sinhala) => esc(t(english, sinhala));
const label = key => x(LABELS[key]);
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
function changeLanguage(value) {
  writeStore("language", value);
  const url = new URL(location.href);
  url.searchParams.set("lang",value);
  location.assign(url.href);
}
