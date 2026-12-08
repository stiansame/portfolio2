import { statSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { measurementsFor } from "./data/measurements.js";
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

  test("versions name a repository and two different live sites", () => {
    if (!project.versions) return;
    const { repo, originalUrl, improvedUrl } = project.versions;
    expect(repo).toMatch(/^[\w.-]+$/);
    expect(originalUrl).toMatch(/^https:\/\/[\w.-]+\.netlify\.app\//);
    expect(improvedUrl).toMatch(/^https:\/\/[\w.-]+\.netlify\.app\//);
    expect(improvedUrl).not.toBe(originalUrl);
  });

  test("before/after pair has both screenshots, valid images, alt text and a caption", () => {
    if (!project.beforeAfter) return;
    const { before, after, alt, caption } = project.beforeAfter;
    [before, after].forEach(expectValidImage);
    expect(before).not.toBe(after);
    expect(alt).toBeTruthy();
    expect(caption).toBeTruthy();
  });

  test("improvements have a title, feedback, a solution, a source, a commit link in the project's own repository and a before → after metric when present", () => {
    for (const { title, problem, solution, commitUrl, source, metric } of project.improvements ?? []) {
      expect(title).toBeTruthy();
      expect(problem).toBeTruthy();
      expect(solution).toBeTruthy();
      expect(["feedback", "own"]).toContain(source);
      if (metric) expect(metric).toMatch(/\d+ → \d+/);
      if (project.versions) expect(commitUrl).toContain(`/stiansame/${project.versions.repo}/commit/`);
      expect(commitUrl).toMatch(/^https:\/\/github\.com\/stiansame\/[^/]+\/commit\/[0-9a-f]{7,40}$/);
    }
  });
});

test("every measured page belongs to a project, and every project with versions has before measurements", () => {
  for (const project of projects.filter((p) => p.versions)) {
    const rows = measurementsFor(project.slug);
    expect(rows.length, project.slug).toBeGreaterThan(0);
    for (const { before } of rows) {
      expect(before.performance).toBeGreaterThanOrEqual(0);
      expect(before.accessibility).toBeGreaterThanOrEqual(0);
    }
  }
});

test("slugs are unique", () => {
  const slugs = projects.map((p) => p.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
});
