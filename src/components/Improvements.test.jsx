import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { projects } from "../data/projects.js";
import Improvements from "./Improvements.jsx";

const item = { title: "A fix", problem: "Broken", solution: "Fixed", commitUrl: "https://github.com/stiansame/repo/commit/68647a8abc" };
const render = (items) => renderToStaticMarkup(<Improvements items={items} />);
const count = (html, text) => html.split(text).length - 1;

test("every improvement in the data gets its icon badge and a source chip", () => {
  for (const { improvements = [] } of projects) {
    const html = render(improvements);
    expect(count(html, "<svg viewBox=\"0 0 24 24\" fill=\"none\"")).toBe(improvements.length);
    expect(count(html, ">Feedback</span>") + count(html, ">Own improvement</span>")).toBe(improvements.length);
  }
});

test("the source chip says where the improvement came from", () => {
  expect(render([{ ...item, source: "feedback" }])).toContain(">Feedback</span>");
  expect(render([{ ...item, source: "own" }])).toContain(">Own improvement</span>");
});

test("the metric chip is shown only when the improvement has a metric", () => {
  expect(render([{ ...item, metric: "WAVE errors 13 → 0" }])).toContain("WAVE errors 13 → 0");
  expect(render([item])).not.toContain("bg-green");
});

test("the commit link shows the short hash and names the improvement", () => {
  const html = render([item]);
  expect(html).toMatch(/Commit (<!-- -->)?68647a8</);
  expect(html).toContain('aria-label="Commit 68647a8 on GitHub: A fix (opens in new tab)"');
});
