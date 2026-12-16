// Lighthouse and WAVE results for the graded ("before") and improved ("after") version of each project.
// The raw data, with every Lighthouse run, lives in documentation/measurements/. after.json is added when the after run is done.
import before from "../../documentation/measurements/before.json";

const afterFiles = import.meta.glob("../../documentation/measurements/after.json", { eager: true, import: "default" });
const after = Object.values(afterFiles)[0] ?? [];

/**
 * The numbers shown on the article page for one measured page.
 * @param {object | undefined} entry One raw measurement from before.json or after.json.
 * @returns {{ performance: number, accessibility: number, waveErrors: number | null, waveContrastErrors: number | null, runs: number } | null}
 *   Lighthouse medians, WAVE errors and the number of Lighthouse runs (3 when the data has none), or null when the page was not measured.
 */
function summarise(entry) {
  if (!entry) return null;
  const { performance, accessibility } = entry.lighthouse.median;
  const { errors = null, contrastErrors = null } = entry.wave ?? {};
  return { performance, accessibility, waveErrors: errors, waveContrastErrors: contrastErrors, runs: entry.lighthouse.runs?.length ?? 3 };
}

/**
 * Before/after rows for one project, one per measured page, in the order they were measured.
 * after is null until that page has been measured on the improved site.
 * @param {string} slug The project's slug.
 * @returns {Array<{ page: string, before: object, after: object | null }>} One row per measured page; empty when the project has no measurements.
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
