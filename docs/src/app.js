import { english, interfaceText } from "./english.js";
import { fixtures, resolve } from "./model.js";

const $ = (id) => document.getElementById(id);
const url = new URL(location.href);
let en = url.searchParams.get("lang") === "en";
const t = (zh, eng) => (en ? eng : zh);
let lessons;
const chineseText = Object.fromEntries(
  Object.keys(interfaceText).map((selector) => [
    selector,
    document.querySelector(selector).textContent,
  ]),
);
function renderLanguage() {
  lessons = fixtures.map((lesson, i) =>
    en ? { ...lesson, ...english[i], title: lesson.en } : lesson,
  );
  document.documentElement.lang = en ? "en" : "zh-Hant";
  document.title = t("RefLab · Git 分支練習場", "RefLab · Git branch lab");
  for (const [selector, value] of Object.entries(
    en ? interfaceText : chineseText,
  )) {
    document.querySelector(selector).textContent = value;
  }
  document
    .querySelector("nav")
    .setAttribute("aria-label", t("練習目錄", "Exercises"));
  document
    .querySelector("[role=group]")
    .setAttribute("aria-label", t("圖表狀態", "Graph state"));
  $("language").lang = en ? "zh-Hant" : "en";
}
function linkFor(n) {
  const link = new URL(location.href);
  link.searchParams.set("lang", en ? "en" : "zh-Hant");
  link.searchParams.set("lab", String(n + 1));
  return link;
}
$("language").onclick = () => {
  const pick = document.querySelector("#options input:checked")?.value;
  const answered = attempted;
  const after = $("after").getAttribute("aria-pressed") === "true";
  en = !en;
  renderLanguage();
  openLesson(index);
  if (pick !== undefined) {
    document.querySelectorAll("#options input")[Number(pick)].checked = true;
    if (answered) {
      showAnswer(Number(pick) === lessons[index].answer);
      draw(after);
    }
  }
};
$("share").onclick = async () => {
  const link = linkFor(index).href;
  try {
    await navigator.clipboard.writeText(link);
    $("share-result").textContent = t("已複製此題連結", "Exercise link copied");
  } catch {
    const input = document.createElement("input");
    input.value = link;
    input.readOnly = true;
    input.setAttribute("aria-label", t("複製此題連結", "Copy exercise URL"));
    $("share-result").replaceChildren(input);
    input.select();
  }
};
const key = "reflab.v1.mastered";
let done = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(saved))
    done = new Set(saved.filter((n) => Number.isInteger(n) && fixtures[n]));
} catch {
  /* Practice also works without browser storage. */
}
let index = 0;
let attempted = false;
const nav = document.querySelector("nav");
function draw(after) {
  const lesson = lessons[index];
  const { commits, refs, head } = after ? resolve(lesson) : lesson;
  const active = typeof head === "string" ? refs[head] : head;
  const points = commits.map((parents, id) => {
    const split =
      parents.length === 1 &&
      commits.slice(0, id).some((ps) => ps.includes(parents[0]));
    return {
      x: 48 + id * 113,
      y: split || commits.some((ps) => ps[1] === id) ? 125 : 76,
    };
  });
  const edges = commits.flatMap((ps, i) =>
    ps.map((p) => {
      const a = points[p],
        b = points[i];
      return (
        '<path d="M' +
        a.x +
        " " +
        a.y +
        " C" +
        (a.x + 58) +
        " " +
        a.y +
        " " +
        (b.x - 58) +
        " " +
        b.y +
        " " +
        b.x +
        " " +
        b.y +
        '"/>'
      );
    }),
  );
  const nodes = points.map(({ x, y }, i) => {
    const names = Object.keys(refs).filter((k) => refs[k] === i);
    if (i === active) names.unshift("HEAD");
    const label = names.join(" · ");
    return (
      '<g transform="translate(' +
      x +
      " " +
      y +
      ')" class="' +
      (i === active ? "current" : "") +
      '"><circle r="9"/><text y="31">C' +
      i +
      "</text>" +
      (label ? '<text class="ref" y="-22">' + label + "</text>" : "") +
      "</g>"
    );
  });
  $("drawing").innerHTML =
    '<svg role="img" viewBox="-12 0 466 176"><title></title>' +
    edges.join("") +
    nodes.join("") +
    "</svg>";
  const ancestry = commits.map(
    (parents, i) =>
      "C" +
      i +
      " ← " +
      (parents.map((p) => "C" + p).join(", ") || t("根提交", "root")),
  );
  const branches = Object.entries(refs).map(([name, id]) => name + " → C" + id);
  $("drawing").querySelector("title").textContent = [
    ...ancestry,
    ...branches,
    "HEAD → " + (typeof head === "string" ? head : "C" + head),
  ].join(". ");
  $("after").disabled = !attempted;
  $("before").setAttribute("aria-pressed", String(!after));
  $("after").setAttribute("aria-pressed", String(after));
}
function progress() {
  $("count").textContent = done.size + " / " + lessons.length;
  $("meter").innerHTML = lessons
    .map((_, n) => '<i class="' + (done.has(n) ? "full" : "") + '"></i>')
    .join("");
  nav.replaceChildren(
    ...lessons.map((l, n) => {
      const btn = document.createElement("button");
      btn.innerHTML =
        "<small>" +
        String(n + 1).padStart(2, "0") +
        "</small><span>" +
        l.title +
        "<em>" +
        (en ? fixtures[n].title : l.en) +
        "</em></span><b>" +
        (done.has(n) ? "✓" : "›") +
        "</b>";
      btn.setAttribute("aria-current", n === index ? "step" : "false");
      btn.onclick = () => openLesson(n);
      return btn;
    }),
  );
}
function openLesson(n) {
  index = n;
  attempted = false;
  if (location.protocol !== "file:") history.replaceState(null, "", linkFor(n));
  $("share-result").textContent = "";
  $("feedback").className = "";
  const l = lessons[n];
  $("tag").textContent =
    "LAB " + String(n + 1).padStart(2, "0") + " / " + l.tag;
  $("title").textContent = l.title;
  $("scenario").textContent = l.scenario;
  $("cmd").textContent = l.command;
  $("options").innerHTML = l.options
    .map(
      (s, i) =>
        '<label><input required type="radio" name="guess" value="' +
        i +
        '"><span>' +
        s +
        "</span></label>",
    )
    .join("");
  $("feedback").textContent = "";
  $("next").hidden = true;
  $("submit").hidden = false;
  progress();
  draw(false);
}
document.querySelector(".exercise form").onsubmit = (e) => {
  e.preventDefault();
  const l = lessons[index];
  const correct = Number(new FormData(e.target).get("guess")) === l.answer;
  if (correct) {
    done.add(index);
    try {
      localStorage.setItem(key, JSON.stringify([...done]));
    } catch {}
    progress();
  }
  showAnswer(correct);
};
function showAnswer(correct) {
  const l = lessons[index];
  attempted = true;
  draw(true);
  $("feedback").textContent =
    (correct
      ? t("預測正確。", "Correct. ")
      : t("再看一次提交圖。", "Look at the graph again. ")) + l.why;
  $("feedback").className = correct ? "correct" : "retry";
  $("next").textContent = correct
    ? index === lessons.length - 1
      ? t("返回第一題 ↗", "Back to exercise 1 ↗")
      : t("下一個練習 →", "Next exercise →")
    : t("重新預測 ↺", "Try again ↺");
  $("next").hidden = false;
  $("submit").hidden = true;
  document
    .querySelectorAll("#options input")
    .forEach((el) => (el.disabled = true));
  $("next").onclick = () =>
    openLesson(correct ? (index + 1) % lessons.length : index);
}
$("before").onclick = () => draw(false);
$("after").onclick = () => draw(true);
$("help").onclick = () => document.querySelector("dialog").showModal();
if (location.protocol === "file:") $("share").hidden = true;
renderLanguage();
const requested = Number(url.searchParams.get("lab")) - 1;
openLesson(Number.isInteger(requested) && lessons[requested] ? requested : 0);
