import { Link } from "react-router";
import { buttonFilled } from "../styles.js";
import GitHubLink from "./GitHubLink.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const links = [
  { href: "/#projects", label: "projects" },
  { href: "/#about", label: "about" },
];
const linkClass = "hover:text-accent";
const contact = (
  <a href="/#contact" className={`${buttonFilled} text-sm`}>
    get in touch
  </a>
);

/**
 * Sticky top bar with the name and the theme toggle. On desktop it also holds the links and "get in touch";
 * on mobile those move, with GitHub, to a fixed bar at the bottom of the screen.
 * @returns {JSX.Element} The header and the mobile bottom menu.
 */
export default function Header() {
  return (
    <>
      <header className="sticky top-0 z-20 bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4">
          <Link to="/" className="font-semibold hover:text-accent">
            Stian Rostad
          </Link>
          <div className="flex items-center gap-5">
            <nav className="hidden items-center gap-5 sm:flex">
              {links.map(({ href, label }) => (
                <a key={href} href={href} className={linkClass}>
                  {label}
                </a>
              ))}
            </nav>
            <ThemeToggle />
            <span className="hidden sm:inline-flex">{contact}</span>
          </div>
        </div>
      </header>
      <nav className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-around border-t border-foreground/10 bg-background px-4 py-2 sm:hidden">
        {links.map(({ href, label }) => (
          <a key={href} href={href} className={linkClass}>
            {label}
          </a>
        ))}
        {contact}
        <GitHubLink className={linkClass} />
      </nav>
    </>
  );
}
