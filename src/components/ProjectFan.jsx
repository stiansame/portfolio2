import { projects } from "../data/projects.js";

// Resting tilt and the spread-out position on hover, per card (left to right).
const spread = [
  "-rotate-8 group-hover:-translate-x-36 group-hover:-translate-y-2 group-hover:-rotate-14",
  "-rotate-3 group-hover:-translate-x-12 group-hover:-translate-y-6 group-hover:-rotate-5",
  "rotate-3 group-hover:translate-x-12 group-hover:-translate-y-6 group-hover:rotate-5",
  "rotate-8 group-hover:translate-x-36 group-hover:-translate-y-2 group-hover:rotate-14",
];

/**
 * Hero visual: the project screenshots stacked like cards. They float slowly, fan out and get colour on hover,
 * and the whole stack links to the projects section. Hidden on mobile (no hover there); lazy, so phones skip the download.
 * @returns {JSX.Element} A link to `#projects` holding the stacked screenshots.
 */
export default function ProjectFan() {
  return (
    <a href="#projects" aria-label="See my work" className="group relative hidden h-80 place-items-center md:grid">
      {projects.slice(0, spread.length).map((project, i) => (
        <span
          key={project.slug}
          className={`absolute w-52 transition-[translate,rotate] duration-700 ease-[cubic-bezier(0.3,1.4,0.6,1)] md:w-80 ${spread[i]}`}
        >
          <img
            src={project.image}
            alt=""
            loading="lazy"
            style={{ animationDelay: `${i * 0.5}s` }}
            className="block aspect-video w-full animate-float rounded-lg object-cover object-top shadow-card grayscale transition-[filter] duration-500 group-hover:grayscale-0 motion-reduce:animate-none"
          />
        </span>
      ))}
    </a>
  );
}
