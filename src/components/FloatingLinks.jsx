import { buttonIcon } from "../styles.js";
import GitHubLink from "./GitHubLink.jsx";

/**
 * GitHub link and back-to-top arrow, fixed in the bottom-right corner like the social links in Portfolio 1.
 * Hidden on mobile, where the bottom menu has GitHub. A labelled nav, so the links sit inside a landmark.
 * @returns {JSX.Element} The two round icon links.
 */
export default function FloatingLinks() {
  return (
    <nav aria-label="Quick links" className="fixed right-8 bottom-8 z-10 hidden flex-col gap-2 sm:flex">
      <GitHubLink className={buttonIcon} />
      <a href="#" aria-label="Back to top" className={`${buttonIcon} text-lg`}>
        ↑
      </a>
    </nav>
  );
}
