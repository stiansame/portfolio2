import { buttonIcon } from "../styles.js";
import GitHubLink from "./GitHubLink.jsx";

// Fixed in the bottom-right corner, like the social links in Portfolio 1. Hidden on mobile, where the bottom menu has GitHub.
export default function FloatingLinks() {
  return (
    <div className="fixed right-8 bottom-8 z-10 hidden flex-col gap-2 sm:flex">
      <GitHubLink className={buttonIcon} />
      <a href="#" aria-label="Back to top" className={`${buttonIcon} text-lg`}>
        ↑
      </a>
    </div>
  );
}
