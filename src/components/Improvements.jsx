import { projectNumber } from "../data/projects.js";
import GitHubLink from "./GitHubLink.jsx";

// Line icons from Lucide (ISC licence, lucide.dev), one per kind of improvement. The key is the improvement's icon field.
const icons = {
  form: (
    <>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </>
  ),
  accessibility: (
    <>
      <path d="M13.76 17.5a5 5 0 0 0-6.88-6" />
      <path d="M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13" />
      <path d="M4.24 14.5a5 5 0 0 0 6.88 6" />
      <path d="m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5" />
      <circle cx="16" cy="4" r="1" fill="currentColor" />
    </>
  ),
  code: (
    <>
      <path d="m18 16 4-4-4-4" />
      <path d="m6 8-4 4 4 4" />
      <path d="m14.5 4-5 16" />
    </>
  ),
  type: (
    <>
      <path d="M12 4v16" />
      <path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" />
      <path d="M9 20h6" />
    </>
  ),
  palette: (
    <>
      <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    </>
  ),
  alert: (
    <>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </>
  ),
  sparkles: (
    <>
      <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
      <path d="M20 2v4" />
      <path d="M22 4h-4" />
      <circle cx="4" cy="20" r="2" />
    </>
  ),
  images: (
    <>
      <path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
      <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />
      <circle cx="13" cy="7" r="1" fill="currentColor" />
      <rect x="8" y="2" width="14" height="14" rx="2" />
    </>
  ),
  gauge: (
    <>
      <path d="m12 14 4-4" />
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
    </>
  ),
};

/**
 * The first 7 characters of the hash at the end of a GitHub commit URL.
 * @param {string} commitUrl A URL ending in `/commit/<hash>`.
 * @returns {string} The short hash, e.g. "68647a8".
 */
const shortHash = (commitUrl) => commitUrl.split("/").pop().slice(0, 7);

const chip = "rounded-full px-2.5 py-0.5 text-xs font-semibold";
const sources = {
  feedback: ["Feedback", `${chip} bg-foreground/10 text-foreground`],
  // Solid accent: accent text on a tint would fall below 4.5:1 in the light theme
  own: ["Own improvement", `${chip} bg-accent text-background`],
};

/**
 * "What I improved" as a numbered timeline of cards. Each card has an icon badge, the title with a source chip
 * (and a metric chip when one was measured), the feedback, what I did and the commit.
 * @param {object} props
 * @param {Array<{ title: string, problem: string, solution: string, commitUrl: string, icon?: string, source?: "feedback" | "own", metric?: string }>} props.items
 *   The project's improvements, in the order they are shown.
 * @returns {JSX.Element} An ordered list with one card per improvement.
 */
export default function Improvements({ items }) {
  return (
    // The cards are as wide as the text above. The line runs through the centre of the number circles: inside the column on mobile (size-8), in the left margin from sm (size-10).
    <ol className="relative space-y-6 before:absolute before:inset-y-0 before:left-[15px] before:w-0.5 before:bg-accent/30 sm:space-y-8 sm:before:-left-[45px]">
      {items.map(({ title, problem, solution, commitUrl, icon, source, metric }, i) => (
        <li key={commitUrl} className="relative pl-11 sm:pl-0">
          {/* The list numbers the items for screen readers; the circle only shows the number. */}
          <span
            aria-hidden="true"
            className="absolute top-5 left-0 flex size-8 items-center justify-center rounded-full border-2 border-accent bg-background text-xs font-bold text-accent sm:top-6 sm:-left-16 sm:size-10 sm:text-sm"
          >
            {projectNumber(i)}
          </span>
          <div className="rounded-2xl bg-white p-4 shadow-card sm:p-6 dark:border dark:border-accent/60 dark:bg-surface">
            <div className="flex gap-3 sm:gap-4">
              {icons[icon] && (
                <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                    {icons[icon]}
                  </svg>
                </span>
              )}
              <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="text-xl font-bold">{title}</h3>
                {sources[source] && <span className={sources[source][1]}>{sources[source][0]}</span>}
                {metric && (
                  <span className={`${chip} bg-green-600/15 text-green-800 dark:bg-green-400/15 dark:text-green-300`}>{metric}</span>
                )}
              </div>
            </div>
            <dl className="mt-4 max-w-prose space-y-3 leading-relaxed">
              <div>
                <dt className="font-semibold">{source === "own" ? "Why" : "Feedback"}</dt>
                <dd>{problem}</dd>
              </div>
              <div>
                <dt className="font-semibold">What I did</dt>
                <dd>{solution}</dd>
              </div>
            </dl>
            <GitHubLink
              href={commitUrl}
              label={`Commit ${shortHash(commitUrl)} on GitHub: ${title} (opens in new tab)`}
              className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-accent px-3 py-1 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-background"
            >
              Commit {shortHash(commitUrl)}
            </GitHubLink>
          </div>
        </li>
      ))}
    </ol>
  );
}
