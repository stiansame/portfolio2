import { useRef, useState } from "react";
import { projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";

const n = projects.length;
const number = (i) => String(i + 1).padStart(2, "0");
// --edge lines the first card up with the page content (max-w-6xl minus its 1rem padding).
// The right padding lets every card, also the last one, scroll to that same spot.
const row =
  "[--card:85vw] [--edge:max(1rem,calc(50vw-35rem))] md:[--card:min(32rem,45vw)] pl-(--edge) scroll-pl-(--edge) pr-[calc(100vw-var(--card)-var(--edge))]";
const arrow = "grid size-9 shrink-0 place-items-center rounded-full text-accent hover:bg-accent/10";

// One full-width row of teaser cards that snaps card by card. Below it: previous/next arrows that wrap
// around (04 → 01) and numbered segments that fill up as you scroll and jump to a card when clicked.
export default function ProjectCarousel() {
  const list = useRef(null);
  const [active, setActive] = useState(0);

  function handleScroll() {
    const el = list.current;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    setActive(Math.round(el.scrollLeft / step));
  }

  function show(i) {
    const el = list.current;
    el.scrollTo({ left: el.children[i].offsetLeft - el.children[0].offsetLeft, behavior: "smooth" });
  }

  // Previous (step -1) and next (step 1) arrow; wraps around from the last card to the first and back.
  function arrowButton(step, label, path) {
    return (
      <button type="button" onClick={() => show((active + step + n) % n)} aria-label={label} className={arrow}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current stroke-2">
          <path d={path} />
        </svg>
      </button>
    );
  }

  return (
    <>
      {/* Breaks out of the page column to use the whole window width. */}
      <ul
        ref={list}
        onScroll={handleScroll}
        className={`mx-[calc(50%-50vw)] flex snap-x snap-mandatory gap-10 overflow-x-auto -mt-4 pt-4 pb-16 [scrollbar-width:none] md:gap-16 ${row}`}
      >
        {projects.map((project, i) => (
          <li key={project.slug} className="shrink-0 basis-(--card) snap-start">
            <ProjectCard project={project} active={i === active} />
          </li>
        ))}
      </ul>
      <div className="-mt-6 flex items-end gap-3">
        {arrowButton(-1, "Previous project", "m15 18-6-6 6-6")}
        <ol className="flex flex-1 gap-2">
          {projects.map((project, i) => (
            <li key={project.slug} className="flex-1">
              <button
                type="button"
                onClick={() => show(i)}
                aria-label={`Show project ${i + 1}: ${project.title}`}
                aria-current={i === active || undefined}
                className={`w-full pt-2 text-left text-sm font-semibold ${i === active ? "text-accent" : "text-foreground/50"}`}
              >
                {number(i)}
                <span className={`mt-2 block h-1 rounded-full ${i <= active ? "bg-accent" : "bg-foreground/15"}`} />
              </button>
            </li>
          ))}
        </ol>
        {arrowButton(1, "Next project", "m9 18 6-6-6-6")}
      </div>
    </>
  );
}
