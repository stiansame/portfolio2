import { Link, useParams } from "react-router";
import BeforeAfterSlider from "../components/BeforeAfterSlider.jsx";
import Improvements from "../components/Improvements.jsx";
import ShareButton from "../components/ShareButton.jsx";
import Tabs from "../components/Tabs.jsx";
import { measurementsFor } from "../data/measurements.js";
import { projects } from "../data/projects.js";
import { buttonFilled, buttonOutline, pageTitle, sectionTitle, subtitle } from "../styles.js";
import usePageTitle from "../usePageTitle.js";
import NotFound from "./NotFound.jsx";

/**
 * Link that opens in a new tab with `rel="noopener noreferrer"`, and says so to screen readers.
 * @param {object} props
 * @param {string} props.href Where the link goes.
 * @param {string} [props.className] Classes for the link.
 * @param {React.ReactNode} props.children Visible link text.
 * @returns {JSX.Element} The link.
 */
function ExternalLink({ href, className, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}

/**
 * Formats one table cell: "68 → 81", or just "68" while the after value is missing. A missing before value shows as a dash.
 * @param {number | null | undefined} beforeValue Value on the graded site.
 * @param {number | null | undefined} afterValue Value on the improved site.
 * @returns {string | number} The cell text.
 */
function beforeAfter(beforeValue, afterValue) {
  const show = (value) => (value === null || value === undefined ? "–" : value);
  return afterValue === null || afterValue === undefined ? show(beforeValue) : `${show(beforeValue)} → ${afterValue}`;
}

/**
 * Graded and improved version side by side, with the compare link for every change in between.
 * @param {object} props
 * @param {string} props.repo Repository name under github.com/stiansame.
 * @param {string} props.originalUrl Live site of the graded version.
 * @param {string} props.improvedUrl Live site of the improved version.
 * @returns {JSX.Element} Two version cards and the compare link.
 */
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
            <div className="mt-4 flex flex-wrap gap-3">
              <ExternalLink href={live} className={`${buttonFilled} text-sm`}>
                View live site
              </ExternalLink>
              <ExternalLink href={code} className={`${buttonOutline} text-sm`}>
                View code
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

/**
 * The "Description" tab: the article text, then the tech tags. Projects without a graded and improved version
 * also get live site and README buttons here.
 * @param {object} props
 * @param {string[]} props.body The paragraphs.
 * @param {string[]} props.tech Technologies used.
 * @param {string} [props.liveUrl] Live site; the buttons show only with both URLs.
 * @param {string} [props.readmeUrl] README on GitHub.
 * @returns {JSX.Element} The description content.
 */
function Description({ body, tech, liveUrl, readmeUrl }) {
  return (
    <>
      <div className="space-y-5 leading-relaxed">
        {body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {liveUrl && readmeUrl && (
        <div className="mt-8 flex flex-wrap gap-3">
          <ExternalLink href={liveUrl} className={buttonFilled}>
            View live site
          </ExternalLink>
          <ExternalLink href={readmeUrl} className={buttonOutline}>
            Read the README
          </ExternalLink>
        </div>
      )}
      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Built with">
        {tech.map((t) => (
          <li key={t} className="rounded-lg border-2 border-accent px-3 py-1 text-sm font-semibold">
            {t}
          </li>
        ))}
      </ul>
    </>
  );
}

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/**
 * "Measured results": Lighthouse (mobile, median of the runs in the data, 3 if missing) and WAVE,
 * before → after, one row per measured page.
 * @param {object} props
 * @param {Array<{ page: string, before: object, after: object | null }>} props.rows Rows from `measurementsFor`.
 * @returns {JSX.Element} The section with the table.
 */
function Measurements({ rows }) {
  const runs = rows[0]?.before?.runs ?? 3;
  return (
    <section className="mt-12 first:mt-0">
      <h3 className={`${subtitle} mb-6`}>Measured results</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="mb-3 text-left text-foreground/70">
            Lighthouse on mobile, median of {NUMBER_WORDS[runs] ?? runs} runs, and WAVE. Before is the graded site, after is the improved site.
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

/**
 * The article page for one project, found by the slug in the URL (/projects/:slug). Shows `NotFound` for an unknown slug.
 * @returns {JSX.Element} The article, or the 404 page.
 */
export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  usePageTitle(project ? `${project.title} – Stian Rostad` : "Page not found – Stian Rostad");
  if (!project) return <NotFound />;

  const { title, course, summary, image, imageAlt, imageCaption, beforeAfter: comparison, liveUrl, readmeUrl, tech, body, versions, improvements = [] } =
    project;
  const measurements = measurementsFor(project.slug);

  // Description is always the first tab; the other parts only when the project has them. A single part is shown under its own heading.
  const tabs = [
    {
      id: "description",
      label: "Description",
      // The live site and README links only for projects without versions; the others link from Before and after.
      content: <Description body={body} tech={tech} {...(versions ? {} : { liveUrl, readmeUrl })} />,
    },
  ];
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
      {/* One centred column for everything but the image at the top, which uses the full width. */}
      <div className="mx-auto max-w-prose">
        <Link to="/#projects" className="text-sm font-semibold text-accent hover:underline">
          ← All projects
        </Link>

        <p className="mt-8 text-sm font-semibold text-accent">{course}</p>
        <h1 className={`${pageTitle} mt-1`}>{title}</h1>
        <p className="mt-4 text-lg leading-relaxed">{summary}</p>
        <div className="mt-6">
          <ShareButton title={title} />
        </div>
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

      <div className="mx-auto max-w-prose">
        {tabs.length > 1 && (
          <section className="mt-12">
            <h2 className="sr-only">About the project</h2>
            <Tabs label="About the project" tabs={tabs} />
          </section>
        )}
        {tabs.length === 1 && (
          <section className="mt-12">
            <h2 className={sectionTitle}>{tabs[0].label}</h2>
            {tabs[0].content}
          </section>
        )}
      </div>
    </article>
  );
}
