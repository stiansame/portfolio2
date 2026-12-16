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

/**
 * Hook that types out `text` like a terminal: lines starting with "$" one character at a time,
 * other lines whole, with a short pause at each line end.
 * Shows all of it at once when the visitor prefers reduced motion.
 * @param {string} text The full text.
 * @returns {string} The part typed so far.
 */
function useTyping(text) {
  const [count, setCount] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? text.length : 0,
  );
  useEffect(() => {
    if (count >= text.length) return;
    // Like a real terminal: commands ($ lines) are typed, output lines appear whole.
    const lineStart = text.lastIndexOf("\n", count - 1) + 1;
    let next = count + 1;
    let delay = text[count] === "\n" ? 200 : 20;
    if (!text.startsWith("$", lineStart)) {
      const lineEnd = text.indexOf("\n", count);
      next = lineEnd === -1 ? text.length : lineEnd + 1;
      delay = 60;
    }
    const timer = setTimeout(() => setCount(next), delay);
    return () => clearTimeout(timer);
  }, [count, text]);
  return text.slice(0, count);
}

/**
 * 404 page: animated 404, a terminal that types out the error, links to every project and a button home.
 * Shown for unknown URLs and unknown project slugs.
 * @returns {JSX.Element} The 404 page content.
 */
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

      {/* Typed out for show; screen readers get the whole text at once from the sr-only copy.
          White box in the light theme: the red 404 line on a grey tint fell below 4.5:1. */}
      <pre aria-hidden="true" className="mt-8 min-h-56 overflow-x-auto rounded-lg border border-foreground/10 bg-white p-5 dark:border-0 dark:bg-foreground/5 font-mono text-sm leading-relaxed">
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
