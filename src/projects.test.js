import { statSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { projects } from "./data/projects.js";

// The limits from the Portfolio 2 brief.
const required = ["slug", "title", "course", "teaser", "summary", "image", "imageAlt", "imageCaption", "liveUrl", "readmeUrl"];

describe.each(projects)("$title", (project) => {
  test("has every required field", () => {
    for (const field of required) expect(project[field], field).toBeTruthy();
    expect(project.body.length).toBeGreaterThan(0);
  });

  test("teaser is 130 characters or fewer", () => {
    expect(project.teaser.length).toBeLessThanOrEqual(130);
  });

  test("image is webp, png or jpeg and 200 KB or smaller", () => {
    expect(project.image).toMatch(/\.(webp|png|jpe?g)$/);
    // 200 KB counted strictly as 200,000 bytes.
    expect(statSync(`public${project.image}`).size).toBeLessThanOrEqual(200_000);
  });
});

test("slugs are unique", () => {
  const slugs = projects.map((p) => p.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
});
