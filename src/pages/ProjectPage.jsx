import { Link, useParams } from "react-router";
import ShareButton from "../components/ShareButton.jsx";
import { projects } from "../data/projects.js";
import { buttonFilled, buttonOutline, pageTitle, sectionTitle } from "../styles.js";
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

// The article page for one project, found by the slug in the URL (/projects/:slug).
export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  usePageTitle(project ? `${project.title} – Stian Rostad` : "Page not found – Stian Rostad");
  if (!project) return <NotFound />;

  const { title, course, summary, image, imageAlt, imageCaption, liveUrl, readmeUrl, tech, body, improvements = [] } =
    project;

  return (
    <article className="mx-auto max-w-3xl">
      <meta name="description" content={summary} />
      <Link to="/#projects" className="text-sm font-semibold text-accent hover:underline">
        ← All projects
      </Link>

      <p className="mt-8 text-sm font-semibold text-accent">{course}</p>
      <h1 className={`${pageTitle} mt-1`}>{title}</h1>
      <p className="mt-4 text-lg leading-relaxed">{summary}</p>
      <div className="mt-6">
        <ShareButton title={title} />
      </div>

      <figure className="mt-10">
        <img src={image} alt={imageAlt} className="w-full rounded-lg shadow-card" />
        <figcaption className="mt-3 text-sm text-foreground/70 italic">{imageCaption}</figcaption>
      </figure>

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

      <div className="mt-8 space-y-5 leading-relaxed">
        {body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {improvements.length > 0 && (
        <section className="mt-16">
          <h2 className={sectionTitle}>What I improved</h2>
          <ol className="space-y-12">
            {improvements.map(({ text, commitUrl, before, after }) => (
              <li key={commitUrl}>
                <p className="leading-relaxed">{text}</p>
                <ExternalLink href={commitUrl} className="mt-2 inline-block font-semibold text-accent hover:underline">
                  See the commit on GitHub
                </ExternalLink>
                {before && after && (
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    {[
                      ["Before", before],
                      ["After", after],
                    ].map(([label, src]) => (
                      <figure key={label}>
                        <img src={src} alt={`${label}: ${text}`} className="w-full rounded-lg shadow-card" />
                        <figcaption className="mt-2 text-sm font-semibold">{label}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}
    </article>
  );
}
