import { statSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { projects } from "./data/projects.js";

// The limits from the Portfolio 2 brief.
const required = ["slug", "title", "course", "teaser", "summary", "image", "imageAlt", "imageCaption", "liveUrl", "readmeUrl"];

/** An image is webp, png or jpeg and 200 KB or smaller, counted strictly as 200,000 bytes. */
function expectValidImage(path) {
  expect(path).toMatch(/\.(webp|png|jpe?g)$/);
  expect(statSync(`public${path}`).size, path).toBeLessThanOrEqual(200_000);
}

describe.each(projects)("$title", (project) => {
  test("has every required field", () => {
    for (const field of required) expect(project[field], field).toBeTruthy();
    expect(project.body.length).toBeGreaterThan(0);
  });

  test("teaser is 130 characters or fewer", () => {
    expect(project.teaser.length).toBeLessThanOrEqual(130);
  });

  test("image is webp, png or jpeg and 200 KB or smaller", () => {
    expectValidImage(project.image);
  });

  test("improvements have text, a GitHub commit link and both or no screenshots", () => {
    for (const { text, commitUrl, before, after } of project.improvements ?? []) {
      expect(text).toBeTruthy();
      expect(commitUrl).toMatch(/^https:\/\/github\.com\/stiansame\/[^/]+\/commit\/[0-9a-f]{7,40}$/);
      expect(Boolean(before)).toBe(Boolean(after));
      if (before) [before, after].forEach(expectValidImage);
    }
  });
});

test("slugs are unique", () => {
  const slugs = projects.map((p) => p.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
});
