import { Link } from "react-router";

/**
 * Teaser card from the portfolio section on stianrostad.no. The whole card is one link to the article page.
 * The image is black and white, and gets colour on hover or when the card is the active one in the carousel.
 * @param {object} props
 * @param {{ slug: string, title: string, teaser: string, image: string, imageAlt: string }} props.project The project to show.
 * @param {boolean} props.active Whether this is the active card in the carousel.
 * @returns {JSX.Element} The card as a link to `/projects/:slug`.
 */
export default function ProjectCard({ project, active }) {
  const { slug, title, teaser, image, imageAlt } = project;
  return (
    <Link
      to={`/projects/${slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg bg-surface p-4 shadow-card dark:border dark:border-accent/60"
    >
      <div className="mb-4 overflow-hidden rounded-lg">
        <img
          src={image}
          alt={imageAlt}
          width="600"
          height="338"
          loading="lazy"
          className={`block aspect-video w-full object-cover object-top grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0 motion-reduce:transition-none ${active ? "grayscale-0" : ""}`}
        />
      </div>
      <h3 className="font-semibold group-hover:text-accent">{title}</h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed">{teaser}</p>
      <span className="mt-auto pt-4 font-semibold text-accent">Read more →</span>
    </Link>
  );
}
