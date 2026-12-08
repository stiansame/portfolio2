import { Link, useParams } from "react-router";
import BeforeAfterSlider from "../components/BeforeAfterSlider.jsx";
import GitHubLink from "../components/GitHubLink.jsx";
import ShareButton from "../components/ShareButton.jsx";
import Tabs from "../components/Tabs.jsx";
import { measurementsFor } from "../data/measurements.js";
import { projects } from "../data/projects.js";
import { buttonFilled, buttonOutline, pageTitle, sectionTitle, subtitle } from "../styles.js";
import usePageTitle from "../usePageTitle.js";
import NotFound from "./NotFound.jsx";

// Link that opens in a new tab, and says so to screen readers.
function ExternalLink({ href, className, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}

/** "68 → 81", or just "68" while the after value is missing. A missing before value shows as a dash. */
function beforeAfter(beforeValue, afterValue) {
  const show = (value) => (value === null || value === undefined ? "–" : value);
  return afterValue === null || afterValue === undefined ? show(beforeValue) : `${show(beforeValue)} → ${afterValue}`;
}

// Graded and improved version side by side, with the compare link for every change in between.
function Versions({ repo, originalUrl, improvedUrl }) {
  const github = `https://github.com/stiansame/${repo}`;
  const versions = [
    ["Graded version", "As submitted for assessment.", originalUrl, `${github}/tree/innlevert`],
    ["Improved version", "After the improvements.", improvedUrl, github],
  ];
  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2">
        {versions.map(([heading, note, live, code]) => (
          <div key={heading} className="rounded-lg border-2 border-accent p-5">
            <h3 className="text-lg font-bold">{heading}</h3>
            <p className="mt-1 text-sm text-foreground/70">{note}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-semibold text-accent">
              <ExternalLink href={live} className="hover:underline">
                Live site
              </ExternalLink>
              <ExternalLink href={code} className="hover:underline">
                Code
              </ExternalLink>
            </div>
          </div>
        ))}
      </div>
      <ExternalLink href={`${github}/compare/innlevert...main`} className="mt-4 inline-block font-semibold text-accent hover:underline">
        See every change on GitHub
      </ExternalLink>
    </div>
  );
}

// Lighthouse (mobile, median of 3 runs) and WAVE, before → after, one row per measured page.
function Measurements({ rows }) {
  return (
    <section className="mt-12 first:mt-0">
      <h3 className={`${subtitle} mb-6`}>Measured results</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="mb-3 text-left text-foreground/70">
            Lighthouse on mobile, median of three runs, and WAVE. Before is the graded site, after is the improved site.
          </caption>
          <thead>
            <tr className="border-b-2 border-accent">
              {["Page", "Performance", "Accessibility", "WAVE errors", "Contrast errors"].map((heading) => (
                <th key={heading} scope="col" className="py-2 pr-4 font-semibold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ page, before, after }) => (
              <tr key={page} className="border-b border-foreground/20">
                <th scope="row" className="py-2 pr-4 font-semibold capitalize">
                  {page}
                </th>
                <td className="py-2 pr-4">{beforeAfter(before.performance, after?.performance)}</td>
                <td className="py-2 pr-4">{beforeAfter(before.accessibility, after?.accessibility)}</td>
                <td className="py-2 pr-4">{beforeAfter(before.waveErrors, after?.waveErrors)}</td>
                <td className="py-2 pr-4">{beforeAfter(before.waveContrastErrors, after?.waveContrastErrors)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** The first 7 characters of the hash at the end of a GitHub commit URL. */
const shortHash = (commitUrl) => commitUrl.split("/").pop().slice(0, 7);

// "What I improved": the feedback, what I did and the commit for each improvement.
function Improvements({ items }) {
  return (
    <ol className="space-y-12">
      {items.map(({ title, problem, solution, commitUrl }) => (
        <li key={commitUrl}>
          <h3 className="text-xl font-bold">{title}</h3>
          <dl className="mt-3 max-w-prose space-y-3 leading-relaxed">
            <div>
              <dt className="font-semibold">Feedback</dt>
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
            className="mt-2 inline-flex items-center gap-2 font-semibold text-accent hover:underline"
          >
            Commit {shortHash(commitUrl)}
          </GitHubLink>
        </li>
      ))}
    </ol>
  );
}

// The article page for one project, found by the slug in the URL (/projects/:slug).
export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  usePageTitle(project ? `${project.title} – Stian Rostad` : "Page not found – Stian Rostad");
  if (!project) return <NotFound />;

  const { title, course, summary, image, imageAlt, imageCaption, beforeAfter: comparison, liveUrl, readmeUrl, tech, body, versions, improvements = [] } =
    project;
  const measurements = measurementsFor(project.slug);

  // Only the parts the project has become tabs; with a single part it is shown under its own heading.
  const tabs = [];
  if (versions || measurements.length > 0) {
    tabs.push({
      id: "before-after",
      label: "Before and after",
      content: (
        <>
          {versions && <Versions {...versions} />}
          {measurements.length > 0 && <Measurements rows={measurements} />}
        </>
      ),
    });
  }
  if (improvements.length > 0) {
    tabs.push({ id: "improved", label: "What I improved", content: <Improvements items={improvements} /> });
  }

  return (
    <article>
      <meta name="description" content={summary} />
      <Link to="/#projects" className="text-sm font-semibold text-accent hover:underline">
        ← All projects
      </Link>

      <p className="mt-8 text-sm font-semibold text-accent">{course}</p>
      <h1 className={`${pageTitle} mt-1`}>{title}</h1>
      <p className="mt-4 max-w-prose text-lg leading-relaxed">{summary}</p>
      <div className="mt-6">
        <ShareButton title={title} />
      </div>

      <div className="mt-10">
        {comparison ? (
          <BeforeAfterSlider before={comparison.before} after={comparison.after} alt={comparison.alt} caption={comparison.caption} />
        ) : (
          <figure>
            <img src={image} alt={imageAlt} className="w-full rounded-lg shadow-card" />
            <figcaption className="mt-3 text-sm text-foreground/70 italic">{imageCaption}</figcaption>
          </figure>
        )}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <ExternalLink href={liveUrl} className={buttonFilled}>
          View live site
        </ExternalLink>
        <ExternalLink href={readmeUrl} className={buttonOutline}>
          Read the README
        </ExternalLink>
      </div>

      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Built with">
        {tech.map((t) => (
          <li key={t} className="rounded-lg border-2 border-accent px-3 py-1 text-sm font-semibold">
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-8 max-w-prose space-y-5 leading-relaxed">
        {body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {tabs.length > 1 && (
        <section className="mt-16">
          <h2 className="sr-only">Before and after, and what I improved</h2>
          <Tabs label="Project improvements" tabs={tabs} />
        </section>
      )}
      {tabs.length === 1 && (
        <section className="mt-16">
          <h2 className={sectionTitle}>{tabs[0].label}</h2>
          {tabs[0].content}
        </section>
      )}
    </article>
  );
}
