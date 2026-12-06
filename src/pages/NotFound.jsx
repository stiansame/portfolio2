import { useEffect, useState } from "react";
import { Link } from "react-router";
import { projectNumber, projects } from "../data/projects.js";
import { buttonOutline, subtitle } from "../styles.js";
import usePageTitle from "../usePageTitle.js";

const terminal = [
  "$ cd /projects/the-page-you-wanted",
  "cd: no such page or directory (404)",
  "$ ls projects",
  ...projects.map((p, i) => `${projectNumber(i)}-${p.slug}`),
  "$ cd ~   # back to the home page",
].join("\n");

/** Returns `text` typed out one character at a time; all of it at once when the visitor prefers reduced motion. */
function useTyping(text) {
  const [count, setCount] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? text.length : 0,
  );
  useEffect(() => {
    if (count >= text.length) return;
    // Pause a little at the end of each line, like someone typing.
    const timer = setTimeout(() => setCount(count + 1), text[count] === "\n" ? 350 : 30);
    return () => clearTimeout(timer);
  }, [count, text]);
  return text.slice(0, count);
}

export default function NotFound() {
  const typed = useTyping(terminal);
  usePageTitle("Page not found – Stian Rostad");

  return (
    <section className="mx-auto max-w-3xl">
      <h1 className="text-[clamp(5rem,16vw,9rem)] leading-none font-bold tracking-tight text-accent">
        <span className="sr-only">404: page not found</span>
        <span aria-hidden="true" className="inline-flex motion-reduce:*:animate-none">
          <span className="animate-drop">4</span>
          <span className="animate-drop [animation-delay:120ms]">
            <span className="inline-block animate-tilt motion-reduce:animate-none">0</span>
          </span>
          <span className="animate-drop [animation-delay:240ms]">4</span>
        </span>
      </h1>
      <p className={`${subtitle} mt-6`}>This page wandered off</p>
      <p className="mt-2 leading-relaxed">The link might be old, or the page never existed.</p>

      {/* Typed out for show; screen readers get the whole text at once from the sr-only copy. */}
      <pre aria-hidden="true" className="mt-8 min-h-56 overflow-x-auto rounded-lg bg-foreground/5 p-5 font-mono text-sm leading-relaxed">
        {typed.split("\n").map((line, i) => (
          <span key={i} className={`block ${line.startsWith("$") ? "" : line.includes("404") ? "text-accent" : "text-foreground/70"}`}>
            {line}
          </span>
        ))}
        <span className="animate-pulse">█</span>
      </pre>
      <p className="sr-only">{terminal}</p>

      <p className="mt-10 font-semibold">Maybe you were looking for one of these?</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Link
              to={`/projects/${p.slug}`}
              className="block rounded-lg border-2 border-foreground/10 px-4 py-3 font-semibold hover:border-accent"
            >
              <span className="text-accent">{projectNumber(i)}</span> {p.title}
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/" className={`${buttonOutline} mt-8`}>
        Back to the home page
      </Link>
    </section>
  );
}
