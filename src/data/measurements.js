// Lighthouse and WAVE results for the graded ("before") and improved ("after") version of each project.
// The raw data, with every Lighthouse run, lives in documentation/measurements/. after.json is added when the after run is done.
import before from "../../documentation/measurements/before.json";

const afterFiles = import.meta.glob("../../documentation/measurements/after.json", { eager: true, import: "default" });
const after = Object.values(afterFiles)[0] ?? [];

/** The numbers shown on the article page for one measured page, or null when that page was not measured. */
function summarise(entry) {
  if (!entry) return null;
  const { performance, accessibility } = entry.lighthouse.median;
  const { errors = null, contrastErrors = null } = entry.wave ?? {};
  return { performance, accessibility, waveErrors: errors, waveContrastErrors: contrastErrors, runs: entry.lighthouse.runs?.length ?? 3 };
}

/**
 * Before/after rows for one project, one per measured page, in the order they were measured.
 * after is null until that page has been measured on the improved site.
 */
export function measurementsFor(slug) {
  return before
    .filter((entry) => entry.slug === slug)
    .map((entry) => ({
      page: entry.page,
      before: summarise(entry),
      after: summarise(after.find((a) => a.slug === slug && a.page === entry.page)),
    }));
}
